# Outbox Downloader — Selective Dropbox Downloader & Folder Extractor

> Official website: [https://outboxdownloader.com](https://outboxdownloader.com)
> Price: Free ($0 USD)
> Platforms: Windows 10/11 (`.exe`), macOS 11+ (`.dmg`), Linux (from source)
> Contact: [contact@outboxdownloader.com](mailto:contact@outboxdownloader.com)

Outbox Downloader is an independent desktop utility engineered for selective downloads with resume support and optional integrity checks from Dropbox shared links. It eliminates Dropbox's 20 GB / 10,000-file server-side ZIP limit by streaming selected files directly from Dropbox's official APIs to your local drive.

## Key Features

- **Selective Directory Tree**: Inspect massive shared links (`/scl/fo/...`, `/sh/...`, team folders, and password-protected links) and pick only the files or folders you need.
- **Resume Support**: Resumes many interrupted downloads using partial files and HTTP `Range` requests; some transfers may restart.
- **Optional Integrity Verification**: Checks file sizes and Dropbox content hashes when available.
- **No Cloud Quota Needed**: Works with any Dropbox account (including free Basic) without taking up space in your personal cloud storage.
- **Local-First Security**: Connects directly from your computer to Dropbox over encrypted HTTPS—no proxy servers, intermediate databases, or telemetry.

## Frequently Asked Questions

### Do I need a paid Dropbox subscription or cloud storage quota?
No. Outbox works with any Dropbox account (including free Basic) and requires zero storage quota in your own Dropbox account.

### How does the automatic pause and resume mechanism work?
Outbox can resume many interrupted downloads using partial files and HTTP Range requests. Some transfers may restart.

### How does cryptographic verification check downloads?
Outbox offers optional integrity verification using file sizes and Dropbox content hashes when available.

### Are my files, tokens, or links sent through any third-party servers?
File contents are not routed through an Outbox-operated transfer proxy. The default sign-in flow passes a Dropbox authorization code through an Outbox website page. The app also contacts Outbox for updates and advertising and may contact advertising partners. See the Privacy Policy for details.

## Site Navigation & Legal

- [About Us](https://outboxdownloader.com/about.html)
- [Contact Us](https://outboxdownloader.com/contact.html)
- [Privacy Policy](https://outboxdownloader.com/privacy.html)
- [Terms of Service](https://outboxdownloader.com/terms.html)
