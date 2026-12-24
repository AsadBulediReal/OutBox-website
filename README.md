# Outbox Downloader — Official Website (outboxdownloader.com)

A modern, high-performance product landing page and interactive application simulator for **Outbox Downloader** (`https://outboxdownloader.com`), built with **React 19**, **TypeScript**, **Tailwind CSS v4**, and **Lucide Icons**.

## 🚀 Features

- **Interactive In-Browser App Simulator**:
  - **Step 1: Link & Credentials**: Test link input with preset real-world media packages (84 GB Cinema Reel, 24 GB Fashion RAWs, 16 GB Unreal 5 Project), destination folder picker, password-protected link unlock challenge, and animated loading dialog.
  - **Step 2: Interactive Directory Tree**: Expandable/collapsible folders, individual and batch checkbox selection, dynamic byte counters, file type icons, search filtering, and instant preview.
  - **Step 3: Transfers & Telemetry**: Live transfer simulation with dual progress bars (active file and batch), real-time MB/s metrics, pause/resume engine, SHA-256 block hash verification, and live terminal activity log.
  - **Slide-Over Settings Drawer**: Concurrency sliders, HTTP Range rewind safety buffers, and auto-repair toggle.
- **Local file checker**: Compare a file to a SHA-256 checksum or Dropbox content hash in the browser. The standalone page has no uploads or ad scripts.
- **Transfer guide**: Practice selecting files and estimate the time and disk space needed for a batch.
- **Engine Capabilities & Feature Grid**: Deep technical breakdown of byte-range resumption, SHA-256 content_hash block integrity, PKCE OAuth, smart directory normalization, and on-demand cloud audits.
- **Download options**: Compare Outbox, Dropbox web downloads, selective sync and rclone for different tasks.
- **Architecture Showcase**: Clean modular Python/PySide6 design pattern (≤400 lines/file rule, QThread non-blocking workers, pytest automation).
- **Tabbed Installation & Setup Guide**: Standalone Windows `.exe` and macOS `.dmg` setup guides.
- **Audience & Use Cases**: Video editors, commercial photographers, game developers, sound designers.
- **Interactive FAQ Accordion**: In-depth explanations of security, file integrity, and platform support.
- **Download Modal**: 1-click downloads for Windows installer and macOS disk image.
- **Responsive Dark/Light Aesthetics**: Polished dark mode with vibrant royal blue accents matching the native PySide6 desktop app theme.

---

## 🛠️ Tech Stack

- **Framework**: React 19 + TypeScript
- **Styling**: Tailwind CSS v4 + Plus Jakarta Sans & JetBrains Mono typography
- **Icons**: Lucide React + Official Outbox Vector Brand Assets
- **Bundler**: Vite 8 with `@tailwindcss/vite`

---

## Publishing a tutorial

1. Copy `tutorials/template.md` to a new file such as `tutorials/check-disk-space.md`. Use lowercase words separated by hyphens. The filename sets the permanent URL, in this case `/blog/check-disk-space.html`.
2. Edit the title, one-sentence summary, topic and publication date in the YAML header. Quote titles and summaries containing punctuation. The page supplies the main heading. Use `##` for sections, numbered lists for steps and Markdown for links.
3. To add a cover photo, save a landscape JPEG, PNG or WebP under `public/images/blog/` and fill in the optional `cover` section shown in the template. Include `src` and `alt`. You can add `credit` and an HTTPS `source` for attribution. A 16:9 photo with the subject near the center works well for both cards and articles. Posts without photos keep the topic icon.

   For screenshots, put files under `public/images/` and use a root-relative path such as `![Selected file count](/images/selected-files.png)`. Anything in `public/` ships with the site, even if the article is a draft. Remove private details first.
4. Run `npm.cmd run dev` and open the article URL on the local server to preview it. Refresh after edits. With `draft: true`, only the direct development URL displays the article.
5. Set `draft: false` when ready. Dates control sorting only. Future dates do not schedule publication.
6. Run `npm.cmd run build`, check `/blog/` with `npm.cmd run preview`, then deploy the contents of `dist/` through the usual hosting process. The blog index, article HTML and sitemap entries are generated automatically. If you remove a previously published tutorial, also remove its old HTML from the host.

## 💻 Development & Building

```bash
# Install dependencies
npm.cmd install

# Start local dev server
npm.cmd run dev

# Build for production
npm.cmd run build

# Preview production build locally
npm.cmd run preview
```
