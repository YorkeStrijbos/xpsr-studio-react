/*
 * Prerendering na `vite build`: elke route wordt in een headless browser gerenderd en als statische HTML in dist/
 * gezet (dist/<route>/index.html). Zo staat alle tekst, de titel, meta, canonical en JSON-LD in de HTML die de
 * server teruggeeft, ook voor crawlers zonder JavaScript. Daarna neemt React het gewoon over (createRoot).
 * Gerenderd met prefers-reduced-motion, zodat er geen animatie-beginstanden in de HTML terechtkomen.
 * Maakt ook dist/sitemap.xml. Persoonlijke pagina's (/voor/...) worden niet geprerenderd en staan niet in de sitemap. Gebruik: node scripts/prerender.mjs (na de build; GITHUB_PAGES=1 voor de Pages-base).
 */
import { chromium } from '@playwright/test';
import { spawn } from 'node:child_process';
import { mkdir, writeFile, copyFile } from 'node:fs/promises';
import path from 'node:path';
import { CASES } from '../src/data/cases.ts';
import { SECTORS_DATA } from '../src/data/sectors.ts';
import { PAGES, HARDERWIJK } from '../src/data/services.ts';
import { SITE_URL } from '../src/config/site.js';

const BASE = process.env.BASE_PATH ?? (process.env.GITHUB_PAGES ? '/xpsr-studio-react/' : '/');
const PORT = 4791;

// De homepage als laatste: vite preview valt voor onbekende paden terug op dist/index.html, en die moet tot het
// eind de kale shell blijven.
const ROUTES = [
  '/cases',
  ...CASES.map((c) => `/cases/${c.slug}`),
  '/over-ons',
  '/contact',
  '/diensten',
  '/branches',
  ...SECTORS_DATA.map((b) => `/branches/${b.slug}`),
  ...PAGES.map((d) => `/diensten/${d.slug}`),
  `/${HARDERWIJK.slug}`,
  '/',
];

// De kale SPA-shell bewaren als 404.html (voor routes die niet geprerenderd zijn).
await copyFile('dist/index.html', 'dist/404.html');

const server = spawn('npx', ['vite', 'preview', '--port', String(PORT), '--strictPort'], { stdio: 'ignore', env: process.env });
const origin = `http://localhost:${PORT}`;
for (let i = 0; i < 50; i++) {
  try {
    await fetch(`${origin}${BASE}`);
    break;
  } catch {
    await new Promise((r) => setTimeout(r, 200));
  }
}

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
// Altijd de standaardversie (Alle sectoren) in de HTML: geen bewaarde sector.
await ctx.addInitScript(() => {
  sessionStorage.setItem('xpsr-seen', '1');
  localStorage.clear();
});
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));

for (const route of ROUTES) {
  await page.goto(`${origin}${BASE}${route.slice(1)}`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(400);
  const html = await page.evaluate(() => {
    // Geen afspeelstatus of geladen bronnen van video's in de HTML.
    document.querySelectorAll('video').forEach((v) => v.removeAttribute('src'));
    return `<!doctype html>\n${document.documentElement.outerHTML}`;
  });
  const file = route === '/' ? 'dist/index.html' : path.join('dist', route, 'index.html');
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, html);
  console.log('prerender', route);
}

await browser.close();
server.kill();

// Cases met tijdelijk beeld of tekst (placeholder) staan op noindex en dus niet in de sitemap.
const NOINDEX = new Set(CASES.filter((c) => c.placeholder).map((c) => `/cases/${c.slug}`));
const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ROUTES.filter((r) => !NOINDEX.has(r)).map((r) => `  <url><loc>${SITE_URL}${r === '/' ? '/' : r}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`;
await writeFile('dist/sitemap.xml', sitemap);

// Oude adressen /branche/:slug: een statische doorverwijzing naar /branches/:slug (ook zonder JavaScript).
for (const b of SECTORS_DATA) {
  const to = `${BASE}branches/${b.slug}/`;
  const html = `<!doctype html><html lang="nl"><head><meta charset="utf-8"><title>Doorverwijzing</title><link rel="canonical" href="${SITE_URL}/branches/${b.slug}"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0; url=${to}"><script>location.replace(${JSON.stringify(to)} + location.search + location.hash)</script></head><body><a href="${to}">Ga naar ${b.name}</a></body></html>`;
  await mkdir(`dist/branche/${b.slug}`, { recursive: true });
  await writeFile(`dist/branche/${b.slug}/index.html`, html);
}
if (errors.length) {
  console.error('Fouten tijdens prerenderen:', errors);
  process.exit(1);
}
console.log(`Klaar: ${ROUTES.length} pagina's en sitemap.xml`);
