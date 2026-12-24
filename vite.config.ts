import { tutorialBlog } from './blog.tsx'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { createServer, defineConfig, loadEnv } from 'vite'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import release from './src/data/releaseInfo.json' with { type: 'json' }
import { FAQS } from './src/data/mockData.ts'

async function renderHomepage() {
  const vite = await createServer({
    configFile: false,
    appType: 'custom',
    mode: 'production',
    server: { middlewareMode: true, hmr: false, watch: null },
    optimizeDeps: { noDiscovery: true },
  })
  try {
    const { App } = await vite.ssrLoadModule('/src/App.tsx')
    return renderToString(createElement(App))
  } finally {
    await vite.close()
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const adsenseClientId = env.VITE_ADSENSE_CLIENT_ID?.trim()

  return {
    plugins: [
      react(),
      tailwindcss(),
      tutorialBlog(),
      {
        name: 'homepage',
        async transformIndexHtml(html, context) {
          const questions = FAQS.map(({ q, a }) => ({
            '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a },
          }))
          html = html
            .replace('%RELEASE_VERSION%', release.version)
            .replaceAll('%WINDOWS_DOWNLOAD_URL%', release.winDownloadUrl)
            .replace('%MAC_DOWNLOAD_URL%', release.macDownloadUrl)
            .replace('"mainEntity": []', () => '"mainEntity": ' + JSON.stringify(questions).replaceAll('<', '\\u003c'))

          if (context.bundle) {
            const markup = await renderHomepage()
            html = html.replace('<div id="root"></div>', () => `<div id="root">${markup}</div>`)
          }
          if (!adsenseClientId) return html
          const scriptTag = `    <!-- Google AdSense Auto Ads -->\n    <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseClientId}" crossorigin="anonymous"></script>`
          return html.replace('</head>', `${scriptTag}\n  </head>`)
        },
      },
    ],
  }
})
