import { copyFile } from 'node:fs/promises'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { site, sitemap } from './src/site.js'

// Vercel answers unknown addresses with 404.html and a 404 status.
// It is a copy of the app, which then shows its own "Page not found" page.
const notFoundPage = {
  name: 'not-found-page',
  apply: 'build',
  closeBundle: () => copyFile('dist/index.html', 'dist/404.html'),
}

// sitemap.xml, for search engines, lists the same pages as the Sitemap page.
// Links to a part of a page (#) count as that page.
function sitemapXml() {
  const pages = new Set(sitemap.flatMap(group => group.links.map(link => link.to.split('#')[0])))
  const urls = [...pages].map(page => `  <url><loc>${new URL(page, site.url)}</loc></url>`)
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`
}

const sitemapFile = {
  name: 'sitemap-file',
  configureServer(server) {
    server.middlewares.use('/sitemap.xml', (request, response) => {
      response.setHeader('Content-Type', 'application/xml')
      response.end(sitemapXml())
    })
  },
  generateBundle() {
    this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemapXml() })
  },
}

export default defineConfig(({ mode }) => {
  const { API_URL } = loadEnv(mode, import.meta.dirname, 'API_URL')
  // The API is in the better-bohol-backend repository. On Vercel, vercel.json
  // sends /api requests to it instead.
  const proxy = { '/api': { target: API_URL || 'http://localhost:4000', changeOrigin: true } }
  return {
    plugins: [react(), notFoundPage, sitemapFile],
    server: { port: 3000, proxy },
    preview: { port: 3000, proxy },
  }
})
