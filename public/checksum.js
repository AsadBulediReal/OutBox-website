const blockSize = 4 * 1024 * 1024;
const sha256 = bytes => crypto.subtle.digest('SHA-256', bytes);

export async function checksum(file, method, signal, progress) {
  let bytes;
  signal.throwIfAborted();
  if (method === 'dropbox') {
    // Concatenate binary block digests. An empty file contributes zero blocks.
    bytes = new Uint8Array(Math.ceil(file.size / blockSize) * 32);
    for (let offset = 0; offset < file.size; offset += blockSize) {
      const block = await file.slice(offset, offset + blockSize).arrayBuffer();
      const digest = await sha256(block);
      signal.throwIfAborted();
      bytes.set(new Uint8Array(digest), (offset / blockSize) * 32);
      progress(Math.min(file.size, offset + blockSize));
    }
  } else if (method === 'sha256') {
    // Web Crypto needs the whole input in memory for a single SHA-256 operation.
    if (file.size > 128 * 1024 * 1024) {
      throw new RangeError('For SHA-256 above 128 MiB, use the command for your system below.');
    }
    bytes = await file.arrayBuffer();
  } else {
    throw new Error('Unknown checksum method');
  }
  signal.throwIfAborted();
  const result = await sha256(bytes);
  signal.throwIfAborted();
  return Array.from(new Uint8Array(result), byte => byte.toString(16).padStart(2, '0')).join('');
}

export function compare(actual, expected) {
  const value = expected.trim().toLowerCase();
  if (!value) return 'Calculated only. Paste a trusted reference to compare.';
  if (!/^[a-f0-9]{64}$/.test(value)) return 'Paste exactly 64 hexadecimal characters (0–9, A–F).';
  return actual === value
    ? 'Match. The file agrees with the reference you entered.'
    : 'Mismatch. Check the method and file version before using this copy.';
}
