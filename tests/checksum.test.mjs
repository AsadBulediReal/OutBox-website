import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { checksum, compare } from '../public/checksum.js';

const sha = bytes => createHash('sha256').update(bytes).digest();
const calculate = (blob, method) => checksum(blob, method, new AbortController().signal, () => {});

test('the same three bytes give distinct SHA-256 and Dropbox results', async () => {
  const file = new Blob(['abc']);
  assert.equal(await calculate(file, 'sha256'), 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');
  assert.equal(await calculate(file, 'dropbox'), '4f8b42c22dd3729b519ba6f68d2da7cc5b2d606d05daed5ad5128cc03e6c6358');
  assert.equal(await calculate(new Blob(), 'dropbox'), sha('').toString('hex'));
});

test('Dropbox uses raw block digests and reports progress for a partial final block', async () => {
  const first = Buffer.alloc(4194304, 7);
  const last = Buffer.from('end');
  assert.equal(await calculate(new Blob([first]), 'dropbox'), sha(sha(first)).toString('hex'));
  const progress = [];
  const result = await checksum(new Blob([first, last]), 'dropbox', new AbortController().signal, n => progress.push(n));
  assert.equal(result, sha(Buffer.concat([sha(first), sha(last)])).toString('hex'));
  assert.deepEqual(progress, [4194304, 4194307]);
});

test('cancelling a multi-block check suppresses results and oversized SHA-256 files are rejected before reading', async () => {
  const controller = new AbortController();
  const file = new Blob([Buffer.alloc(4194305)]);
  await assert.rejects(checksum(file, 'dropbox', controller.signal, () => controller.abort()), {name: 'AbortError'});
  await assert.rejects(calculate({size: 128 * 2 ** 20 + 1}, 'sha256'), /128 MiB/);
});

test('a file is only marked as matching a valid, identical reference', () => {
  const actual = 'ab'.repeat(32);
  assert.match(compare(actual, ' ' + actual.toUpperCase() + ' '), /^Match\./);
  assert.match(compare(actual, 'ab'.repeat(31) + 'ac'), /^Mismatch/);
  assert.match(compare(actual, ''), /Calculated only/);
  assert.match(compare(actual, 'g'.repeat(64)), /64 hexadecimal/);
  assert.match(compare(actual, actual.slice(1)), /64 hexadecimal/);
});
