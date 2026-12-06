import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';

const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom' });
after(() => vite.close());
const { Footer } = await vite.ssrLoadModule('/src/components/Footer.tsx');
const { DownloadModal } = await vite.ssrLoadModule('/src/components/DownloadModal.tsx');
const { FAQS } = await vite.ssrLoadModule('/src/data/mockData.ts');
const { AboutSection } = await vite.ssrLoadModule('/src/components/AboutSection.tsx');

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


test('homepage privacy and feature information reflects the app disclosures', () => {
  const privacy = FAQS.find(item => item.q.includes('files, tokens, or links'))?.a;
  assert.match(privacy, /authorization code through an Outbox website page/);
  assert.match(privacy, /advertising partners/);
  assert.match(FAQS.find(item => item.q.includes('pause and resume'))?.a, /some transfers may restart/i);
  assert.match(FAQS.find(item => item.q.includes('verification'))?.a, /optional.*when available/i);
  const about = renderToStaticMarkup(React.createElement(AboutSection));
  assert.doesNotMatch(about, /zero telemetry|all network connections/i);
});
