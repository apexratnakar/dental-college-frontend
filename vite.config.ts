import fs from 'node:fs'
import path from 'node:path'
import type { Connect, Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// ── Docs: serve the workflow guide from documentation/ at /docs/ ─────────────
// Only the guide page and the images it uses are published; the Word
// documents and other files in documentation/ are not.
const DOCS_DIR = path.resolve(__dirname, 'documentation')
const DOCS_PAGE = 'CMS_Workflow_Guide.html'
const DOCS_FOLDERS = ['screenshots', 'diagrams']
const MIME: Record<string, string> = { '.html': 'text/html; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml' }

function resolveDocsFile(urlPath: string): string | null {
  const rel = decodeURIComponent(urlPath.replace(/^\/docs\/?/, '').split('?')[0])
  if (rel === '' || rel === 'index.html') return path.join(DOCS_DIR, DOCS_PAGE)
  const [folder] = rel.split('/')
  if (!DOCS_FOLDERS.includes(folder) || !/\.(png|jpe?g|svg)$/i.test(rel)) return null
  const file = path.resolve(DOCS_DIR, rel)
  return file.startsWith(DOCS_DIR + path.sep) && fs.existsSync(file) ? file : null
}

const docsMiddleware: Connect.NextHandleFunction = (req, res, next) => {
  if (!req.url?.startsWith('/docs')) return next()
  if (req.url === '/docs') { res.statusCode = 301; res.setHeader('Location', '/docs/'); return res.end() }
  const file = resolveDocsFile(req.url)
  if (!file) { res.statusCode = 404; return res.end('Not found') }
  res.setHeader('Content-Type', MIME[path.extname(file).toLowerCase()] ?? 'application/octet-stream')
  fs.createReadStream(file).pipe(res)
}

function docsPlugin(): Plugin {
  let outDir = 'dist'
  return {
    name: 'cms-docs',
    configResolved(config) { outDir = path.resolve(config.root, config.build.outDir) },
    configureServer(server) { server.middlewares.use(docsMiddleware) },
    configurePreviewServer(server) { server.middlewares.use(docsMiddleware) },
    closeBundle() {
      const target = path.join(outDir, 'docs')
      fs.mkdirSync(target, { recursive: true })
      fs.copyFileSync(path.join(DOCS_DIR, DOCS_PAGE), path.join(target, 'index.html'))
      for (const folder of DOCS_FOLDERS) {
        fs.cpSync(path.join(DOCS_DIR, folder), path.join(target, folder), {
          recursive: true,
          filter: (src) => fs.statSync(src).isDirectory() || /\.(png|jpe?g|svg)$/i.test(src),
        })
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), docsPlugin()],
  // Production: nginx proxies cms.apleixatechnologies.com to this preview server
  preview: {
    host: '127.0.0.1',
    port: 3030,
    allowedHosts: ['cms.apleixatechnologies.com'],
  },
})
