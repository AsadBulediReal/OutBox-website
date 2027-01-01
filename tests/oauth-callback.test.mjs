import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { test } from 'node:test';
import assert from 'node:assert/strict';

const html = readFileSync(new URL('../public/oauth-callback.html', import.meta.url), 'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];

function runCallback(search, fetch) {
  const elements = {
    heading: { textContent: '' },
    message: { textContent: '' },
    'open-app': { hidden: true },
  };
  const window = {
    location: { search, pathname: '/oauth-callback.html', href: '' },
    history: { replaceState(_state, _title, path) { this.path = path; } },
  };
  const pending = runInNewContext(script, { window, fetch, AbortSignal, document: { getElementById: id => elements[id] }, URL, URLSearchParams });
  return { window, elements, pending };
}

test('forwards the code and state safely to the app and clears the browser URL', () => {
  const { window, elements } = runCallback('?code=a%2Bb%26c&state=x%2Fy&extra=ignored');
  assert.equal(window.location.href, elements['open-app'].href);
  assert.equal(elements['open-app'].hidden, false);
  const target = new URL(elements['open-app'].href);
  assert.equal(target.protocol, 'outboxdownloader:');
  assert.equal(target.host, 'oauth');
  assert.equal(target.pathname, '/callback');
  assert.equal(target.searchParams.get('code'), 'a+b&c');
  assert.equal(target.searchParams.get('state'), 'x/y');
  assert.equal(target.searchParams.size, 2);
  assert.equal(window.history.path, '/oauth-callback.html');
});

test('does not open the app for failed, incomplete, or ambiguous callbacks', () => {
  for (const search of [
    '', '?error=access_denied&state=abc', '?code=abc', '?state=abc',
    '?code=abc&state=def&error=access_denied', '?code=abc&state=def&error=',
    '?code=&state=def', '?code=abc&state=%20', '?othercode=abc&state=def',
    '?code=abc&code=xyz&state=def', '?code=abc&state=def&state=xyz',
  ]) {
    const { window, elements } = runCallback(search);
    assert.equal(window.location.href, '');
    assert.equal(elements['open-app'].hidden, true);
    assert.equal(elements['open-app'].href, undefined);
    assert.equal(elements.heading.textContent, 'Could not connect Dropbox');
    assert.equal(window.history.path, '/oauth-callback.html');
  }
});

const webState = 'a'.repeat(22) + '==|web1.' + 'b'.repeat(64);

test('delivers website approval through the relay and then shows the app-open prompt', async () => {
  let request;
  const { window, elements, pending } = runCallback('?' + new URLSearchParams({
    code: 'a+b&c', state: webState, extra: 'ignore',
  }), async (url, options) => {
    request = { url, options };
    return { status: 204 };
  });
  assert.equal(window.history.path, '/oauth-callback.html');
  assert.equal(window.location.href, '');
  await pending;
  assert.equal(request.url, '/oauth-relay.php');
  assert.equal(request.options.method, 'POST');
  assert.deepEqual(JSON.parse(request.options.body), { state: webState, code: 'a+b&c' });
  assert.equal(window.location.href, 'outboxdownloader://oauth/done');
  assert.equal(elements['open-app'].href, window.location.href);
  assert.equal(elements['open-app'].hidden, false);
  assert.match(elements.message.textContent, /Your approval reached Outbox Downloader/);
});

test('sends Dropbox denial through the relay without opening the app', async () => {
  let request;
  const { window, pending } = runCallback('?' + new URLSearchParams({
    error: 'access_denied', state: webState,
  }), async (url, options) => {
    request = { url, options };
    return { status: 204 };
  });
  await pending;
  assert.equal(request.url, '/oauth-relay.php');
  assert.deepEqual(JSON.parse(request.options.body), { state: webState, error: 'access_denied' });
  assert.equal(window.location.href, '');
});

test('falls back to the direct app handoff if the relay is unavailable', async () => {
  const { window, elements, pending } = runCallback('?' + new URLSearchParams({
    code: 'fallback', state: webState,
  }), async () => ({ status: 503 }));
  await pending;
  const target = new URL(window.location.href);
  assert.equal(target.pathname, '/callback');
  assert.equal(target.searchParams.get('state'), webState);
  assert.equal(target.searchParams.get('code'), 'fallback');
  assert.equal(elements['open-app'].href, window.location.href);
});
