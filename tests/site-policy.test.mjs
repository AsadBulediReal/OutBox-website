import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';

const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom' });
after(() => vite.close());
const { Footer } = await vite.ssrLoadModule('/src/components/Footer.tsx');
const { DownloadModal } = await vite.ssrLoadModule('/src/components/DownloadModal.tsx');

test('footer links visitors to the published privacy policy and terms', () => {
  const html = renderToStaticMarkup(React.createElement(Footer));
  assert.match(html, /href="\/privacy\.html"/);
  assert.match(html, /href="\/terms\.html"/);
});

test('download selection is available without an ad in the dialog', () => {
  const html = renderToStaticMarkup(React.createElement(DownloadModal, { isOpen: true, onClose() {} }));
  assert.match(html, /Download for Windows/);
  assert.doesNotMatch(html, /adsbygoogle|data-ad-client|Sample Sponsor/);
});
