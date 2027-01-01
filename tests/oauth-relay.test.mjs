import { request } from 'node:http';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash, randomBytes } from 'node:crypto';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { createServer } from 'node:net';
import { fileURLToPath } from 'node:url';

test('PHP hands the callback only to the waiting app and only once', async (t) => {
  const server = createServer().listen(0, '127.0.0.1');
  await once(server, 'listening');
  const address = '127.0.0.1:' + server.address().port;
  await new Promise(resolve => server.close(resolve));
  const php = spawn(process.env.PHP_BINARY || 'php', [
    '-S', address, '-t', fileURLToPath(new URL('../public', import.meta.url)),
  ], { windowsHide: true, stdio: ['ignore', 'ignore', 'pipe'] });
  t.after(() => php.kill());
  const started = await Promise.race([
    once(php.stderr, 'data'), once(php, 'error'), once(php, 'exit'),
  ]);
  assert.match(String(started[0]), /Development Server/);
  const post = body => fetch('http://' + address + '/oauth-relay.php', {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
  });
  const secret = randomBytes(32).toString('hex');
  const state = 'a'.repeat(22) + '==|web1.' + createHash('sha256').update(secret).digest('hex');
  const poll = { state, secret };
  const callback = { state, code: 'callback+123' };
  assert.equal((await post({ state: 'wrong', code: 'test' })).status, 400);
  assert.equal((await post(callback)).status, 409);
  assert.equal((await post(poll)).status, 202);
  const remoteStatus = await new Promise((resolve, reject) => {
    const other = request('http://' + address + '/oauth-relay.php', {
      localAddress: '127.0.0.2', method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Forwarded-For': '127.0.0.1' },
    }, response => {
      response.resume();
      resolve(response.statusCode);
    });
    other.on('error', reject);
    other.end(JSON.stringify(callback));
  });
  assert.equal(remoteStatus, 409);
  assert.equal((await post({ ...callback, error: 'access_denied' })).status, 400);
  assert.equal((await post(callback)).status, 204);
  assert.equal((await post(callback)).status, 409);
  assert.equal((await post({ state, secret: '0'.repeat(64) })).status, 403);
  const result = await post(poll);
  assert.equal(result.status, 200);
  assert.equal(result.headers.get('cache-control'), 'no-store');
  assert.deepEqual(await result.json(), callback);
  assert.equal((await post(poll)).status, 409);
  assert.equal((await post(callback)).status, 409);
});
