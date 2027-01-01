import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';

const vite = await createServer({
  cacheDir: 'node_modules/.vite-site-policy',
  server: { middlewareMode: true, hmr: false },
  optimizeDeps: { noDiscovery: true },
  appType: 'custom',
});
after(() => vite.close());
const { Footer } = await vite.ssrLoadModule('/src/components/Footer.tsx');
const { DownloadModal } = await vite.ssrLoadModule('/src/components/DownloadModal.tsx');
const { InstallerDetails } = await vite.ssrLoadModule('/src/components/InstallerDetails.tsx');
const { QuickStartTabs } = await vite.ssrLoadModule('/src/components/QuickStartTabs.tsx');
const { FAQS, PRESET_PROJECTS } = await vite.ssrLoadModule('/src/data/mockData.ts');
const { AboutSection } = await vite.ssrLoadModule('/src/components/AboutSection.tsx');
const { App } = await vite.ssrLoadModule('/src/App.tsx');

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');

const { blogPages } = await vite.ssrLoadModule('/blog.tsx');

test('published tutorials have direct links, complete HTML, and sitemap entries', () => {
  const pages = blogPages();
  const home = renderToStaticMarkup(React.createElement(App));
  assert.match(home, /<nav[^>]*>[\s\S]*?href="\/blog\/"[\s\S]*?<\/nav>/);
  const index = pages.get('/blog/');
  const sitemap = pages.get('/sitemap.xml');
  assert.match(sitemap, /<loc>https:\/\/outboxdownloader\.com\/blog\/<\/loc>/);
  for (const [path, html] of pages) {
    if (!path.endsWith('.html')) continue;
    assert.ok(index.includes('href="' + path + '"'));
    assert.ok(sitemap.includes('<loc>https://outboxdownloader.com' + path + '</loc>'));
    assert.ok(html.includes('rel="canonical" href="https://outboxdownloader.com' + path + '"'));
    assert.match(html, /<article>[\s\S]*<h1>[^<]+<\/h1>[\s\S]*<h2>/);
    assert.match(html, /href="\/blog\/"/);
  }
});

test('Windows installation help links to a published guide with an image for every step', () => {
  const path = '/blog/install-outbox-on-windows.html';
  const guide = blogPages().get(path);
  assert.ok(guide);
  const optional = guide.match(/<details><summary>[^<]*checksum[^<]*<\/summary>[\s\S]*?<\/details>/i)?.[0];
  assert.ok(optional, 'Checksum help starts collapsed');
  assert.match(optional, /href="\/verify\.html"/);
  assert.match(optional, /checksum\.png/);
  assert.match(optional, /match\.png/);
  const main = guide.replace(optional, '');
  assert.doesNotMatch(main, /SHA-256|checksum\.png|match\.png/);
  assert.match(main, /smartscreen-details\.png/);
  const steps = main.split(/<h2>\d+\. /).slice(1);
  assert.ok(steps.length > 0);
  for (const step of steps) {
    const image = step.match(/<a href="(\/images\/blog\/[^"]+)"><img src="\1" alt="[^"]+"/);
    assert.ok(image, 'Each step needs an accessible image that opens at full size');
    assert.ok(readFileSync(new URL('../public' + image[1], import.meta.url)).length > 0);
  }
  for (const initialOs of ['win', 'mac']) {
    const html = renderToStaticMarkup(React.createElement(DownloadModal, { isOpen: true, initialOs, onClose() {} }));
    assert.equal(html.includes('href="' + path + '"'), initialOs === 'win');
  }
});

test('each starter tutorial uses its credited local photo on the index, article and link preview', () => {
  const pages = blogPages();
  const images = new Set();
  for (const slug of ['choose-raw-photos', 'recover-a-download', 'two-checksums']) {
    const path = '/blog/' + slug + '.html';
    const html = pages.get(path);
    const src = html.match(/<figure><img src="([^"]+)" alt="[^"]+"/)?.[1];
    assert.ok(src?.startsWith('/images/blog/'));
    assert.ok(readFileSync(new URL('../public' + src, import.meta.url)).length > 0);
    assert.ok(pages.get('/blog/').includes('<a href="' + path + '"><span class="photo"><img src="' + src + '"'));
    assert.ok(html.includes('property="og:image" content="https://outboxdownloader.com' + src + '"'));
    assert.match(html, /<figcaption>Photo by <a href="https:\/\/unsplash\.com\/photos\//);
    images.add(src);
  }
  assert.equal(images.size, 3);
});

test('the draft template can be previewed directly but is excluded from publication', () => {
  const path = '/blog/template.html';
  const preview = blogPages('tutorials', path);
  assert.match(preview.get(path), /Your tutorial title/);
  assert.doesNotMatch(preview.get(path), /<figure>/);
  assert.ok(preview.get('/blog/').includes('<a href="' + path + '"><span class="art"'));
  const published = blogPages();
  assert.equal(published.has(path), false);
  for (const html of published.values()) assert.ok(!html.includes(path));
});

test('photography tutorial matches the simulator selection and file sizes', () => {
  const html = blogPages().get('/blog/choose-raw-photos.html');
  const photos = PRESET_PROJECTS.find(item => item.id === 'photos');
  const folder = photos.rootFolder.children.find(item => item.name === 'Client_Selects_5Star');
  assert.ok(html.includes(folder.name));
  for (const file of folder.children) assert.ok(html.includes(file.name));
  const selected = folder.children.filter(item => item.name.includes('Look1'));
  const size = selected.reduce((sum, item) => sum + item.sizeBytes, 0) / 2 ** 20;
  assert.ok(html.includes(selected.length + ' items and ' + size.toFixed(1) + ' MiB'));
});

test('homepage exposes help and release information without a client render', async () => {
  const html = renderToStaticMarkup(React.createElement(App));
  assert.match(html, /href="\/guide\.html"/);
  assert.doesNotMatch(html, /data-ad-slot|data-ad-client|type="password"|static-fallback/);
  assert.equal((html.match(/<details name="faq"/g) || []).length, FAQS.length);
  const release = JSON.parse(read('public/releaseInfo.json'));
  assert.ok(html.includes(release.winSha256));
  const page = await vite.transformIndexHtml('/', read('index.html'));
  const graph = JSON.parse(page.match(/<script type="application\/ld\+json">([\s\S]+?)<\/script>/)[1])['@graph'];
  const software = graph.find(item => item['@type'] === 'SoftwareApplication');
  assert.equal(software.softwareVersion, release.version);
  assert.equal(software.downloadUrl, release.winDownloadUrl);
  assert.ok(page.includes(release.macDownloadUrl));
  assert.equal(graph.find(item => item['@type'] === 'FAQPage').mainEntity.length, FAQS.length);
});

test('visitors can compare download methods and check limits without hover or JavaScript', () => {
  const html = renderToStaticMarkup(React.createElement(App));
  const comparison = html.match(/<section id="comparison"[\s\S]*?<\/section>/)[0];
  for (const url of ['help.dropbox.com/sync/download-entire-folders', 'help.dropbox.com/sync/selective-sync-overview', 'rclone.org/commands/rclone_copy/']) {
    assert.ok(comparison.includes('href="https://' + url + '"'));
  }
  assert.match(comparison, /under 250 GB/);
  assert.match(comparison, /fewer than 10,000 files/);
  assert.doesNotMatch(comparison, /Bypasses|All-or-one|20 GB|Restarts from 0%/);
});

test('the file checker is discoverable and keeps file handling separate from ads and network requests', () => {
  const home = renderToStaticMarkup(React.createElement(App));
  assert.match(home, /<nav[^>]*>[\s\S]*?href="\/verify\.html"[\s\S]*?<\/nav>/);
  assert.match(read('public/guide.html'), /href="\/verify\.html#dropbox"/);
  assert.match(read('public/sitemap.xml'), /<loc>https:\/\/outboxdownloader.com\/verify\.html<\/loc>/);
  const checker = read('public/verify.html');
  assert.match(checker, /default-src 'none'; script-src 'self'/);
  assert.match(checker, /form-action 'none'/);
  assert.doesNotMatch(checker, /adsbygoogle|connect-src|<script[^>]+src="https?:/);
  assert.match(checker, /href="\/#quickstart"/);
  assert.match(checker, /<input type="file"/);
});

test('the transfer guide sidebars link to the Windows and login tutorials and existing sections', () => {
  const guide = read('public/guide.html');
  const sidebar = guide.match(/<aside\b[^>]*>([\s\S]*?)<\/aside>/)?.[1];
  assert.ok(sidebar);
  const path = '/blog/install-outbox-on-windows.html';
  assert.ok(sidebar.includes('href="' + path + '"') && blogPages().has(path));
  const sections = [...sidebar.matchAll(/href="#([^"]+)"/g)].map(match => match[1]);
  assert.deepEqual(sections, [...guide.matchAll(/<h2 id="([^"]+)"/g)].map(match => match[1]));
  const related = guide.match(/<aside class="guide-related"[^>]*>([\s\S]*?)<\/aside>/)?.[1];
  assert.ok(related);
  const loginPath = '/blog/sign-up-or-log-in.html';
  assert.ok(related.includes('href="' + loginPath + '"') && blogPages().has(loginPath));
});

test('the transfer guide matches the simulator and is listed in the sitemap', () => {
  const folder = PRESET_PROJECTS[0].rootFolder.children.find(item => item.name === '02_ProRes_Proxies');
  assert.equal(folder.children.length, 3);
  assert.equal(folder.sizeBytes, 8 * 2 ** 30);
  assert.match(read('public/guide.html'), /02_ProRes_Proxies/);
  assert.match(read('public/sitemap.xml'), /outboxdownloader\.com\/guide\.html/);
});

test('the transfer calculator handles free space, a shortfall and invalid input', () => {
  const fields = { '#size': {valueAsNumber: 8}, '#speed': {valueAsNumber: 50}, '#free': {valueAsNumber: 12}, output: {} };
  const handlers = {};
  const form = {
    querySelector: key => fields[key],
    addEventListener: (key, fn) => { handlers[key] = fn; },
  };
  const script = read('public/guide.html').match(/<script>([\s\S]*?)<\/script>/)[1];
  runInNewContext(script, { document: {querySelector: () => form} });
  assert.equal(fields.output.value, 'About 23 min · 4 GiB left');
  fields['#free'].valueAsNumber = 6;
  handlers.input();
  assert.match(fields.output.value, /2 GiB short/);
  fields['#speed'].valueAsNumber = 0;
  handlers.input();
  assert.match(fields.output.value, /positive size and speed/);
});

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

test('each download dialog shows the matching published digest without a latest-release redirect', () => {
  const release = JSON.parse(read('public/releaseInfo.json'));
  for (const os of ['win', 'mac']) {
    const html = renderToStaticMarkup(React.createElement(DownloadModal, {
      isOpen: true, initialOs: os, onClose() {},
    }));
    assert.ok(html.includes(release[os + 'FileName']));
    assert.ok(html.includes(release[os + 'Sha256']));
    assert.ok(!html.includes(os === 'win' ? release.macSha256 : release.winSha256));
    assert.ok(html.includes(release.releaseDate));
    assert.match(html, os === 'win' ? /Get-FileHash/ : /shasum -a 256/);
    if (os === 'mac') assert.doesNotMatch(html, /SmartScreen|Unknown publisher/);
    assert.doesNotMatch(html, /releases\/latest/);
  }
});

test('both Windows download surfaces show the checksum before expanding installation help', () => {
  const release = JSON.parse(read('public/releaseInfo.json'));
  assert.match(release.winSha256, /^[a-f0-9]{64}$/i);
  for (const component of [QuickStartTabs, DownloadModal]) {
    const html = renderToStaticMarkup(React.createElement(component, { isOpen: true, onClose() {} }));
    const [visible, help] = html.split('<details');
    assert.ok(visible.includes('v' + release.version));
    assert.ok(visible.includes(release.winSizeFormatted));
    assert.match(visible, /Windows 10\s*\/\s*11 \(64-bit\)/);
    assert.match(visible, /Download[^<]*\(\.exe\)<\/span><\/button>.*SHA-256 checksum/);
    assert.ok(visible.includes('>' + release.winSha256 + '</code>'));
    assert.match(help, /<summary[^>]*>How to install on Windows<\/summary>/);
    assert.match(help, /SmartScreen.*Unknown publisher/);
    assert.match(help, /do not open the file/);
  }
});

test('a different installer gets only its own valid SHA-256, even if a checksum is missing', () => {
  const bundled = JSON.parse(read('public/releaseInfo.json'));
  const digest = 'ab'.repeat(32);
  for (const winSha256 of [undefined, 'abc', 'g'.repeat(64), digest]) {
    const release = { ...bundled, version: '2.0.0', winFileName: 'New.exe', winSha256,
      releaseUrl: 'https://example.org/releases/v2.0.0' };
    const html = renderToStaticMarkup(React.createElement(InstallerDetails, { os: 'win', release }));
    assert.ok(!html.includes(bundled.winSha256));
    assert.ok(html.includes(release.releaseUrl));
    if (winSha256 === digest) {
      assert.ok(html.includes(digest));
      assert.match(html, /Get-FileHash.*New\.exe/);
    } else {
      assert.match(html, /Checksum unavailable/);
      assert.doesNotMatch(html, /Get-FileHash/);
    }
  }
});

test('the host configuration serves DMG files as disk image attachments', () => {
  const config = read('public/.htaccess');
  assert.match(config, /AddType application\/x-apple-diskimage \.dmg/);
  const rule = config.match(/<FilesMatch "[^"]*dmg[^"]*">([\s\S]*?)<\/FilesMatch>/);
  assert.ok(rule);
  assert.match(rule[1], /Header set Content-Disposition "attachment"/);
  assert.match(rule[1], /Header set X-Content-Type-Options "nosniff"/);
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
