/*
 * Screenshots van het lichte thema (?thema=licht) op 1440 en 390: per pagina een reeks schermen van boven naar beneden.
 * Gebruik: node scripts/shots-licht.mjs [pad ...]   (standaard de belangrijkste pagina's)
 */
import { chromium } from '@playwright/test';
import { mkdir } from 'node:fs/promises';

const OUT = 'screenshots/licht';
const PAGES = process.argv.slice(2).length ? process.argv.slice(2) : ['/', '/over-ons', '/cases', '/cases/reym', '/diensten', '/branches/industrie', '/contact'];
await mkdir(OUT, { recursive: true });
const b = await chromium.launch();
for (const [n, vp] of [['1440', { width: 1440, height: 900 }], ['390', { width: 390, height: 844 }]]) {
  const ctx = await b.newContext({ viewport: vp, isMobile: n === '390' });
  await ctx.addInitScript(() => {
    sessionStorage.setItem('xpsr-seen', '1');
    sessionStorage.setItem('xpsr-thema', 'licht');
  });
  const p = await ctx.newPage();
  for (const path of PAGES) {
    await p.goto('http://localhost:5174' + path, { waitUntil: 'networkidle' });
    await p.waitForTimeout(1200);
    const H = await p.evaluate(() => document.documentElement.scrollHeight);
    const slug = path === '/' ? 'home' : path.slice(1).replace(/\//g, '-');
    let i = 0;
    for (let y = 0; y < H && i < 2; y += vp.height * 0.9, i++) {
      for (let s = await p.evaluate(() => scrollY); s < y; s += 300) {
        await p.evaluate((v) => scrollTo(0, v), s);
        await p.waitForTimeout(25);
      }
      await p.evaluate((v) => scrollTo(0, v), y);
      await p.waitForTimeout(700);
      await p.screenshot({ path: `${OUT}/${n}-${slug}-${String(i).padStart(2, '0')}.png` });
    }
  }
  await ctx.close();
}
await b.close();
