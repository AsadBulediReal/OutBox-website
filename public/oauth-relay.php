<?php
// Temporary Dropbox PKCE callbacks. Only the desktop app knows the read secret.
declare(strict_types=1);
ini_set('display_errors', '0');
header('Content-Type: application/json');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function respond(int $status, ?array $data = null): void {
    http_response_code($status);
    if ($data !== null) {
        echo json_encode($data);
    }
    exit;
}

function unavailable(string $reason): void {
    // Log only operational causes. OAuth codes, state, secrets, and addresses
    // must never be written to server logs.
    error_log('[oauth-relay] ' . $reason);
    respond(503);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(405);
}
if (strtolower(trim(explode(';', $_SERVER['CONTENT_TYPE'] ?? '')[0])) !== 'application/json') {
    respond(415);
}
$body = file_get_contents('php://input', false, null, 0, 4097);
if (!$body || strlen($body) > 4096) {
    respond(400);
}
$data = json_decode($body, true);
$state = $data['state'] ?? null;
if (!is_array($data) || count($data) !== 2 || !is_string($state) ||
    !preg_match('/^[A-Za-z0-9_-]{22}==\|web1\.([a-f0-9]{64})$/D', $state, $match)) {
    respond(400);
}
$poll = array_key_exists('secret', $data);
if ($poll) {
    $secret = $data['secret'];
    if (!is_string($secret) || !preg_match('/^[a-f0-9]{64}$/D', $secret) ||
        !hash_equals($match[1], hash('sha256', $secret))) {
        respond(403);
    }
} elseif (($data['error'] ?? '') !== 'access_denied' &&
          (!is_string($data['code'] ?? null) || !preg_match('/^[!-~]{1,2048}$/D', $data['code']))) {
    respond(400);
}

try {
    // Keep the database outside the public directory. Neither state nor the
    // read secret is persisted. The unexpired state is required to decrypt.
    umask(0077);
    $dir = sys_get_temp_dir() . '/outbox-' . hash('sha256', __DIR__);
    if (!is_dir($dir) && !@mkdir($dir, 0700) && !is_dir($dir)) {
        unavailable('cannot create private temporary directory');
    }
    if (is_link($dir)) {
        unavailable('private temporary directory is a symlink');
    }
    $directoryOwner = @fileowner($dir);
    $scriptOwner = @fileowner(__FILE__);
    if ($directoryOwner === false || $scriptOwner === false || $directoryOwner !== $scriptOwner) {
        unavailable('private temporary directory ownership check failed');
    }
    if (!extension_loaded('openssl') ||
        !in_array('aes-256-gcm', array_map('strtolower', openssl_get_cipher_methods()), true)) {
        unavailable('PHP OpenSSL AES-256-GCM support is unavailable');
    }
    if (!in_array('sqlite', PDO::getAvailableDrivers(), true)) {
        unavailable('PDO SQLite driver is unavailable');
    }
    $db = new PDO('sqlite:' . $dir . '/callbacks.sqlite', null, null, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_TIMEOUT => 2,
    ]);
    $db->exec('CREATE TABLE IF NOT EXISTS callbacks (id TEXT PRIMARY KEY, expires INTEGER, payload TEXT)');
    $db->exec('BEGIN IMMEDIATE');
    $db->prepare('DELETE FROM callbacks WHERE expires <= ?')->execute([time()]);
    // Match the server-observed address so a forwarded authorization link
    // cannot silently approve a session on a different network. Never trust
    // client-supplied forwarding headers or store the address in the table.
    $address = inet_pton($_SERVER['REMOTE_ADDR'] ?? '');
    if ($address === false) {
        unavailable('server did not provide a valid remote address');
    }
    $id = hash_hmac('sha256', $address, $state);
    $key = hash('sha256', $state, true);
    $query = $db->prepare('SELECT payload FROM callbacks WHERE id = ?');
    $query->execute([$id]);
    $row = $query->fetch(PDO::FETCH_ASSOC);
    $query->closeCursor();
    $output = null;
    $status = 409;
    if ($poll && !$row) {
        // Only a waiting client can register a slot. Bound disk usage.
        $status = 503;
        if ($db->query('SELECT COUNT(*) FROM callbacks')->fetchColumn() < 2048) {
            $db->prepare('INSERT INTO callbacks (id, expires) VALUES (?, ?)')->execute([$id, time() + 180]);
            $status = 202;
        } else {
            error_log('[oauth-relay] pending callback capacity reached');
        }
    } elseif ($poll && $row['payload'] === null) {
        $status = 202;
    } elseif ($poll && $row['payload'] !== '') {
        $sealed = base64_decode($row['payload'], true);
        $nonceSize = 12;
        $tagSize = 16;
        if (strlen($sealed) < $nonceSize + $tagSize) {
            throw new RuntimeException('Invalid encrypted callback payload');
        }
        $nonce = substr($sealed, 0, $nonceSize);
        $tag = substr($sealed, $nonceSize, $tagSize);
        $ciphertext = substr($sealed, $nonceSize + $tagSize);
        $plain = openssl_decrypt($ciphertext, 'aes-256-gcm', $key, OPENSSL_RAW_DATA, $nonce, $tag);
        if ($plain === false) {
            throw new RuntimeException();
        }
        $output = json_decode($plain, true);
        $output['state'] = $state;
        // Leave a spent marker until expiry to prevent a second delivery.
        $db->prepare("UPDATE callbacks SET payload = '' WHERE id = ?")->execute([$id]);
        $status = 200;
    } elseif (!$poll && $row && $row['payload'] === null) {
        unset($data['state']);
        $nonce = random_bytes(12);
        $tag = '';
        $ciphertext = openssl_encrypt(json_encode($data), 'aes-256-gcm', $key, OPENSSL_RAW_DATA, $nonce, $tag, '', 16);
        if ($ciphertext === false || strlen($tag) !== 16) {
            throw new RuntimeException('Could not encrypt callback payload');
        }
        $sealed = $nonce . $tag . $ciphertext;
        $db->prepare('UPDATE callbacks SET payload = ? WHERE id = ?')->execute([base64_encode($sealed), $id]);
        $status = 204;
    }
    $db->exec('COMMIT');
    respond($status, $output);
} catch (Throwable $e) {
    error_log('[oauth-relay] ' . get_class($e) . ': ' . $e->getMessage());
    respond(503);
}
