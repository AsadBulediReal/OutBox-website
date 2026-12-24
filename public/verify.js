import { checksum, compare } from './checksum.js';

const form = document.querySelector('#checker');
const file = document.querySelector('#file');
const method = document.querySelector('#method');
const expected = document.querySelector('#expected');
const start = document.querySelector('#start');
const cancel = document.querySelector('#cancel');
const progress = document.querySelector('progress');
const status = document.querySelector('#status');
const digest = document.querySelector('#digest');
let active;

if (location.hash === '#dropbox') method.value = 'dropbox';

function reset() {
  active?.abort();
  active = undefined;
  progress.hidden = cancel.hidden = true;
  start.disabled = false;
  digest.textContent = status.textContent = '';
}

function showComparison() {
  if (digest.textContent) status.textContent = compare(digest.textContent, expected.value);
}

file.addEventListener('change', reset);
method.addEventListener('change', reset);
expected.addEventListener('input', showComparison);
cancel.addEventListener('click', () => {
  reset();
  status.textContent = 'Check cancelled.';
});

form.addEventListener('submit', async event => {
  event.preventDefault();
  reset();
  const selected = file.files[0];
  if (!selected) return;
  if (!globalThis.crypto?.subtle) {
    status.textContent = 'Use a modern browser over HTTPS or follow the manual steps below.';
    return;
  }
  active = new AbortController();
  const { signal } = active;
  start.disabled = true;
  progress.max = selected.size || 1;
  progress.removeAttribute('value');
  progress.hidden = cancel.hidden = false;
  status.textContent = 'Checking ' + selected.size.toLocaleString() + ' bytes on this device…';
  try {
    digest.textContent = await checksum(selected, method.value, signal, bytes => {
      progress.value = bytes;
    });
    showComparison();
  } catch (error) {
    if (signal.aborted) return;
    status.textContent = error instanceof RangeError ? error.message
      : 'Could not read this file. Make sure the download finished and select the local copy again.';
  } finally {
    if (!signal.aborted) {
      active = undefined;
      progress.hidden = cancel.hidden = true;
      start.disabled = false;
    }
  }
});
form.hidden = false;
