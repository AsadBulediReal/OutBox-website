import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { renderToStaticMarkup } from 'react-dom/server'
import { ArrowLeft, ArrowRight, Camera, FileCheck2, FolderDown, LogIn, RotateCcw } from 'lucide-react'
import MarkdownIt from 'markdown-it'
import { parse } from 'yaml'
import type { Plugin } from 'vite'

const site = 'https://outboxdownloader.com'
const markdown = new MarkdownIt({ html: false })
// Both rectangles use the original screenshot's pixel coordinates (left, top, width, height).
markdown.renderer.rules.link_open = (tokens, index, options, _env, renderer) => {
  const link = tokens[index]
  const title = String(link.attrGet('title') ?? '')
  const highlight = title.match(/^highlight(-right)? ([\d ]+) frame ([\d ]+) of (\d+)x(\d+)$/)
  if (highlight && tokens[index + 1]?.type === 'image') {
    const target = highlight[2].split(/ +/).map(Number)
    const frame = highlight[3].split(/ +/).map(Number)
    const [x, y, w, h] = target
    const [left, top, width, height] = frame
    const [sourceWidth, sourceHeight] = highlight.slice(4).map(Number)
    if (target.length !== 4 || frame.length !== 4 || !w || !h ||
        left + width > sourceWidth || top + height > sourceHeight ||
        x < left || y < top || x + w > left + width || y + h > top + height) {
      throw new Error('Invalid screenshot frame or highlight: ' + title)
    }
    link.attrSet('title', 'Open full-size screenshot')
    link.attrSet('class', highlight[1] ? 'step-photo from-right' : 'step-photo')
    const horizontal = (px: number) => 100 * px / width + '%'
    const vertical = (px: number) => 100 * px / height + '%'
    link.attrSet('style', [
      `aspect-ratio:${width}/${height}`, `max-width:${width}px`,
      `--photo-width:${horizontal(sourceWidth)}`, `--left:${horizontal(-left)}`, `--top:${vertical(-top)}`,
      `--x:${horizontal(x - left)}`, `--y:${vertical(y - top)}`, `--w:${horizontal(w)}`, `--h:${vertical(h)}`,
    ].join(';'))
  }
  return renderer.renderToken(tokens, index, options)
}
// Render optional instructions without enabling raw HTML in tutorials.
const renderFence = markdown.renderer.rules.fence!
markdown.renderer.rules.fence = (tokens, index, options, env, renderer) => {
  const { info, content } = tokens[index]
  const label = info.trim().match(/^details\s+(.+)$/)?.[1]
  if (!label) return renderFence(tokens, index, options, env, renderer)
  return `<details><summary>${markdown.utils.escapeHtml(label)}</summary>\n${markdown.render(content)}</details>\n`
}
const dateFormat = new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' })

interface Cover {
  src: string
  alt: string
  credit?: string
  source?: string
}

function parsePost(filename: string, text: string, previewPath?: string) {
  const parts = text.replaceAll('\r\n', '\n').match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)
  if (!parts) throw new Error(filename + ' needs a YAML header between --- lines')
  const meta = parse(parts[1])
  const path = '/blog/' + filename.replace(/\.md$/, '.html')
  if (meta?.draft === true && previewPath !== path) return
  if (meta?.draft !== undefined && typeof meta.draft !== 'boolean') throw new Error(filename + ' needs draft: true or false')
  const { title, summary, date, topic } = meta ?? {}
  if (![title, summary, topic, date].every(value => typeof value === 'string' && value.trim()) || !parts[2].trim()) {
    throw new Error(filename + ' needs a title, summary, topic, date and article body')
  }
  if (!/^\d{4}-\d\d-\d\d$/.test(date) || !Number.isFinite(Date.parse(date)) || new Date(date).toISOString().slice(0, 10) !== date) {
    throw new Error(filename + ' needs a valid YYYY-MM-DD publication date')
  }
  if (!/^[a-z0-9]+(-[a-z0-9]+)*\.md$/.test(filename) || filename === 'index.md') {
    throw new Error('Choose a lowercase, hyphenated filename for ' + filename + ' (index.md is reserved)')
  }
  const cover = meta.cover
  if (cover !== undefined) {
    if (typeof cover?.src !== 'string' || !/^\/images\/(?:[\w-]+\/)*[\w-]+\.(?:jpe?g|png|webp)$/i.test(cover.src)
        || !existsSync(join('public', cover.src)) || typeof cover.alt !== 'string' || !cover.alt.trim()) {
      throw new Error(filename + ' needs a local cover image under /images/ and descriptive alt text')
    }
    if ((cover.credit !== undefined && typeof cover.credit !== 'string')
        || (cover.source !== undefined && (!cover.credit || typeof cover.source !== 'string' || !/^https:\/\//.test(cover.source)))) {
      throw new Error(filename + ' needs a photographer credit and an HTTPS link when a photo source is provided')
    }
  }
  return {
    cover: cover as Cover | undefined,
    title: String(title), summary: String(summary), date: String(date), topic: String(topic),
    path,
    body: markdown.render(parts[2]),
    minutes: Math.ceil(parts[2].trim().split(/\s+/).length / 200),
  }
}

type Post = NonNullable<ReturnType<typeof parsePost>>

function renderMeta(post: Post) {
  return <div className="meta">
    <strong>{post.topic}</strong>
    <time dateTime={post.date}>{dateFormat.format(new Date(post.date))}</time>
    <span>{post.minutes} min read</span>
  </div>
}

const topicIcons = new Map([['Accounts', LogIn], ['Photography', Camera], ['Recovery', RotateCcw], ['Verification', FileCheck2]])

function renderStory(post: Post, index: number) {
  const Icon = topicIcons.get(post.topic) ?? FolderDown
  return <article className="story" key={post.path}>
    <a href={post.path}>
      {post.cover ? (
        <span className="photo">
          <img src={post.cover.src} alt="" loading={index === 0 ? 'eager' : 'lazy'} />
        </span>
      ) : <span className="art" aria-hidden="true"><Icon size={44} strokeWidth={1.6} /></span>}
      <div>
        {renderMeta(post)}
        <h2>{post.title}</h2>
        <p>{post.summary}</p>
        <span className="more">Read tutorial <ArrowRight size={17} /></span>
      </div>
    </a>
  </article>
}

function page(posts: Post[], post?: Post) {
  const title = post ? post.title + ' | Outbox Blog' : 'Outbox Blog | Dropbox download tutorials'
  const description = post?.summary ?? 'Practical tutorials for selecting Dropbox files, recovering interrupted downloads and verifying local copies.'
  const url = site + (post?.path ?? '/blog/')
  const cover = post ? post.cover : posts[0]?.cover
  const next = post && posts[(posts.indexOf(post) + 1) % posts.length]
  return '<!doctype html>' + renderToStaticMarkup(<html lang="en">
    <head>
      <meta charSet="utf-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content={post ? 'article' : 'website'} />
      <meta property="og:image" content={site + (cover?.src ?? '/outbox_icon.png')} />
      {cover && <meta property="og:image:alt" content={cover.alt} />}
      {cover && <meta name="twitter:card" content="summary_large_image" />}
      {post && <meta property="article:published_time" content={post.date} />}
      <link rel="icon" href="/outbox_icon.svg" />
      <link rel="stylesheet" href="/site-nav.css" />
      <link rel="stylesheet" href="/blog.css" />
      <script src="/site-nav.js"></script>
    </head>
    <body>
      <header className="obx-nav-header" data-obx-nav>
        <div className="obx-nav-inner">
          <a href="/" className="obx-nav-brand">
            <span className="obx-nav-logo-wrap">
              <span className="obx-nav-logo-box"><img src="/outbox_icon.svg" alt="Outbox Icon" /></span>
            </span>
            <span className="obx-nav-brand-text">
              <span className="obx-nav-brand-row">
                <span className="obx-nav-brand-name">Outbox</span>
                <span className="obx-nav-beta">Beta</span>
              </span>
              <span className="obx-nav-brand-sub">Downloader</span>
            </span>
          </a>
          <nav aria-label="Main navigation" className="obx-nav-links">
            <a href="/#simulator" className="obx-nav-link">Demo</a>
            <a href="/#features" className="obx-nav-link">Features</a>
            <a href="/verify.html" className="obx-nav-link">File Checker</a>
            <a href="/blog/" className="obx-nav-link is-active" aria-current={post ? undefined : 'page'}>Blog</a>
            <a href="/guide.html" className="obx-nav-link">Resources</a>
          </nav>
          <div className="obx-nav-actions">
            <a href="/#quickstart" className="obx-nav-cta">Download<span className="obx-nav-cta-extra"> Outbox</span></a>
          </div>
        </div>
      </header>
      {post ? <main className="reader">
        <a className="back" href="/blog/"><ArrowLeft size={16} /> All tutorials</a>
        <article>
          {renderMeta(post)}
          <h1>{post.title}</h1>
          {cover && <figure>
            <img src={cover.src} alt={cover.alt} />
            {cover.credit && <figcaption>
              Photo by {cover.source ? <a href={cover.source} rel="noreferrer">{cover.credit}</a> : cover.credit}
            </figcaption>}
          </figure>}
          <div className="prose" dangerouslySetInnerHTML={{ __html: post.body }} />
        </article>
        {next && next !== post && <aside>
          <strong>Read next</strong>
          <a href={next.path}>{next.title} <ArrowRight size={19} /></a>
        </aside>}
      </main> : <main>
        <header>
          <h1>Outbox Blog</h1>
          <p>{description}</p>
        </header>
        <div className="stories">{posts.map(renderStory)}</div>
      </main>}
      <footer><a href="/">Home</a><a href="/about.html">About</a><a href="/contact.html">Support</a>
        <a href="/privacy.html">Privacy</a><a href="/terms.html">Terms</a></footer>
    </body>
  </html>)
}

export function blogPages(directory = 'tutorials', previewPath?: string) {
  const posts = readdirSync(directory).filter(name => name.endsWith('.md'))
    .map(name => parsePost(name, readFileSync(join(directory, name), 'utf8'), previewPath))
    .filter((item): item is Post => !!item)
    .sort((a, b) => b.date.localeCompare(a.date) || a.path.localeCompare(b.path))
  if (!posts.length) throw new Error('The blog needs at least one published tutorial')
  const pages = new Map([['/blog/', page(posts)]])
  for (const post of posts) pages.set(post.path, page(posts, post))
  const entries = [...pages.keys()].map(path => '  <url><loc>' + site + path + '</loc></url>').join('\n')
  const base = readFileSync('public/sitemap.xml', 'utf8')
  pages.set('/sitemap.xml', base.replace('</urlset>', entries + '\n</urlset>'))
  return pages
}

export function tutorialBlog(): Plugin {
  return {
    name: 'outbox-tutorials',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const path = req.url?.split('?')[0]
        if (!path || !(path === '/sitemap.xml' || path === '/blog' || path.startsWith('/blog/'))) return next()
        const html = blogPages('tutorials', path).get(path === '/blog' || path === '/blog/index.html' ? '/blog/' : path)
        if (!html) {
          res.statusCode = 404
          return res.end('Tutorial not found')
        }
        res.setHeader('Content-Type', (path === '/sitemap.xml' ? 'application/xml' : 'text/html') + '; charset=utf-8')
        res.end(html)
      })
    },
    generateBundle() {
      for (const [path, source] of blogPages()) {
        const fileName = path === '/blog/' ? 'blog/index.html' : path.slice(1)
        this.emitFile({ type: 'asset', fileName, source })
      }
    },
  }
}
