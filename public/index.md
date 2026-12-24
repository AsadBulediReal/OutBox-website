# Outbox Downloader (Beta) — Selective Dropbox Downloader & Folder Extractor

> Official website: [https://outboxdownloader.com](https://outboxdownloader.com)
> Status: Public Beta
> Price: Free ($0 USD)
> Platforms: Windows 10/11 (`.exe`), macOS 12+ (`.dmg`), Linux (from source)
> Contact: [contact@outboxdownloader.com](mailto:contact@outboxdownloader.com)

Outbox Downloader is an independent desktop utility (currently in public beta) engineered for selective downloads with resume support and optional integrity checks from Dropbox shared links. It transfers selected files individually to your local drive.

## Key Features

- **Selective Directory Tree**: Inspect massive shared links (`/scl/fo/...`, `/sh/...`, team folders, and password-protected links) and pick only the files or folders you need.
- **Resume Support**: Resumes many interrupted downloads using partial files and HTTP `Range` requests; some transfers may restart.
- **Optional Integrity Verification**: Checks file sizes and Dropbox content hashes when available.
- **No Cloud Quota Needed**: Works with any Dropbox account (including free Basic) without taking up space in your personal cloud storage.
- **Local-First Security**: Connects directly from your computer to Dropbox over encrypted HTTPS for file transfers. See the privacy policy for other network requests.

## Frequently Asked Questions

### Do I need a paid Dropbox subscription or cloud storage quota?
No. Outbox works with any Dropbox account (including free Basic) and requires zero storage quota in your own Dropbox account.

### How does the automatic pause and resume mechanism work?
Outbox can resume many interrupted downloads using partial files and HTTP Range requests. Some transfers may restart.

### How does cryptographic verification check downloads?
Outbox offers optional integrity verification using file sizes and Dropbox content hashes when available.

### Are my files, tokens, or links sent through any third-party servers?
File contents are not routed through an Outbox-operated transfer proxy. The default sign-in flow passes a Dropbox authorization code through an Outbox website page. The app also contacts Outbox for updates and advertising and may contact advertising partners. See the Privacy Policy for details.

### What does it mean that Outbox Downloader is in beta?
Outbox Downloader is currently in public beta while we continue refining edge-case handling, performance, and platform polish. Core features work today, and you can report bugs or share feedback anytime through our contact form.

## Site Navigation & Legal

- [Outbox Blog and tutorials](https://outboxdownloader.com/blog/)
- [Transfer guide and calculator](https://outboxdownloader.com/guide.html)
- [Dropbox content hash and SHA-256 file checker](https://outboxdownloader.com/verify.html)
- [About Us](https://outboxdownloader.com/about.html)
- [Contact Us](https://outboxdownloader.com/contact.html)
- [Privacy Policy](https://outboxdownloader.com/privacy.html)
- [Terms of Service](https://outboxdownloader.com/terms.html)
