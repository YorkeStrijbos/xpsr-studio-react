import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { existsSync } from 'node:fs'
import path from 'node:path'
import { execSync } from 'node:child_process'

// vite preview: /pad zonder slash serveert dist/pad/index.html (geprerenderd), zoals een statische host dat doet.
const prerendered = () => ({
  name: 'prerendered-index',
  configurePreviewServer(server) {
    server.middlewares.use((req, _res, next) => {
      const [p, q = ''] = req.url.split('?')
      const base = server.config.base
      const rel = p.startsWith(base) ? p.slice(base.length) : p.slice(1)
      if (rel && !path.extname(rel) && existsSync(path.join('dist', rel, 'index.html'))) {
        req.url = `${base}${rel.replace(/\/$/, '')}/index.html${q ? `?${q}` : ''}`
      }
      next()
    })
  },
})

// Tijdelijke inhoud (src/data/flags.ts): de preview krijgt sitewide noindex, en een productiebuild
// (VITE_SITE=production) faalt zolang er dummy-items zijn (verzonnen cijfers en quotes).
const production = process.env.VITE_SITE === 'production'
const contentGate = () => ({
  name: 'content-gate',
  buildStart() {
    if (production) execSync('node scripts/check-content.mjs --strict', { stdio: 'inherit' })
  },
  transformIndexHtml(html) {
    // Het lichte thema: geen Anton, en JetBrains Mono asynchroon (Google Fonts blokkeerde anders de render).
    // JetBrains Mono (labels en nummers) wel, maar zonder de render te blokkeren.
    if (process.env.VITE_THEME === 'light') html = html.replace(/<link rel="stylesheet" href="https:\/\/fonts\.googleapis\.com[^>]*>/g, '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&display=swap" media="print" onload="this.media=\'all\'" />')
    return production ? html : html.replace('</title>', '</title>\n    <meta name="robots" content="noindex" />')
  },
})

// https://vite.dev/config/
// Op GitHub Pages draait de site onder /xpsr-studio-react/ (zie scripts/deploy.sh); de lichte versie onder .../licht/
// (BASE_PATH). Thema: VITE_THEME=light (zie src/main.jsx en src/styles/theme-light.css).
export default defineConfig({
  base: process.env.BASE_PATH ?? (process.env.GITHUB_PAGES ? '/xpsr-studio-react/' : '/'),
  plugins: [react(), prerendered(), contentGate()],
})
