/*
 * Controle van /branches met twaalf branches en de werk-sectie (6 december).
 * Screenshots op 1440, 1280 en 390: hele index, hover op een oude rij (video) en nieuwe rijen (still en verloop),
 * werk-sectie met "Alle" en "Industrie", en na "Toon meer". Daarnaast: past elke naam en hero-zin in .bi__roll
 * (1280 en 1440), worden er video's geladen voor de eerste hover, en de computed styles van het hover-effect.
 * Gebruik: node scripts/check-branches12.mjs
 */
import { chromium } from '@playwright/test';
import { mkdir } from 'node:fs/promises';

const BASE = 'http://localhost:5174';
const OUT = 'screenshots/branches12/';
await mkdir(OUT, { recursive: true });
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const browser = await chromium.launch();

for (const [w, h] of [[1440, 900], [1280, 800], [390, 844]]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, isMobile: w < 500, hasTouch: w < 500 });
  await ctx.addInitScript(() => sessionStorage.setItem('xpsr-seen', '1'));
  const page = await ctx.newPage();
  const videos = [];
  // Alleen echte videodownloads tellen; Vite-modules (?import) in development zijn geen download.
  page.on('request', (r) => /\.(mp4|webm)(\?|$)/.test(r.url()) && !r.url().includes('?import') && videos.push(r.url().split('/').pop()));
  await page.goto(`${BASE}/branches`, { waitUntil: 'networkidle' });
  const list = page.locator('.bi__list');
  await list.scrollIntoViewIfNeeded();
  await wait(800);
  // Branchevideo's zijn de loops in de index; de werk-sectie verderop laadt zijn eigen video's pas bij scrollen.
  const beforeHover = [...videos];
  await list.screenshot({ path: `${OUT}${w}-index.png` });

  // Past alles in .bi__roll? Naam en hero-zin op één regel, zonder overloop.
  const fit = await page.evaluate(() =>
    [...document.querySelectorAll('.bi__row')].map((r) => {
      const roll = r.querySelector('.bi__roll').getBoundingClientRect();
      const check = (el) => {
        const range = document.createRange();
        range.selectNodeContents(el);
        const rects = [...range.getClientRects()];
        const lines = new Set(rects.map((x) => Math.round(x.top))).size;
        return { lines, overflow: el.scrollWidth > el.clientWidth + 1, h: Math.round(el.getBoundingClientRect().height), roll: Math.round(roll.height) };
      };
      return { name: r.querySelector('.bi__name').textContent, nameCheck: check(r.querySelector('.bi__name')), lineCheck: check(r.querySelector('.bi__line')) };
    }),
  );
  const bad = fit.filter((f) => f.nameCheck.lines > 1 || f.nameCheck.overflow || f.lineCheck.lines > 1 || f.lineCheck.overflow);

  if (w !== 390) {
    for (const [name, i] of [['oud-video', 0], ['nieuw-verloop', 2], ['nieuw-still', 11]]) {
      const row = page.locator('.bi__row').nth(i);
      await row.scrollIntoViewIfNeeded();
      await row.hover();
      await wait(900);
      await page.screenshot({ path: `${OUT}${w}-hover-${name}.png` });
    }
  }
  const afterHover = [...videos];

  // Werk-sectie: Alle, Industrie, Toon meer.
  const cf = page.locator('.cf');
  await cf.scrollIntoViewIfNeeded();
  await wait(800);
  await cf.screenshot({ path: `${OUT}${w}-werk-alle.png` });
  await page.locator('.cf__chip', { hasText: 'Industrie' }).click();
  await wait(600);
  const url = page.url();
  await cf.screenshot({ path: `${OUT}${w}-werk-industrie.png` });
  await page.locator('.cf__chip', { hasText: 'Alle' }).click();
  await wait(400);
  const before = await page.$$eval('.cf .ch-case', (c) => c.length);
  await page.locator('.cf__more .btn').click();
  await wait(600);
  const after = await page.$$eval('.cf .ch-case', (c) => c.length);
  await cf.screenshot({ path: `${OUT}${w}-werk-meer.png` });

  console.log(w, JSON.stringify({ videosVoorHover: beforeHover, videosNaHover: afterHover.length, past: bad.length === 0 ? 'ja' : bad, filterUrl: url.replace(BASE, ''), kaarten: `${before} -> ${after}` }));
  await ctx.close();
}
await browser.close();
