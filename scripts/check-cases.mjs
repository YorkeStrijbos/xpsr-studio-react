/*
 * Controle ronde "cases onder de hero" (15 december) op /licht/: positie en vorm van de casetegels, losse tegels bij
 * 4, 6 en 8 cases, "voorbeeld"- of placeholdercijfers, breedte van de smalle kolom, en screenshots op 1512, 1280, 390.
 * Gebruik: node scripts/check-cases.mjs
 */
import { chromium } from '@playwright/test';
import { mkdir } from 'node:fs/promises';

const OUT = 'screenshots/licht-cases';
await mkdir(OUT, { recursive: true });
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const b = await chromium.launch();
const report = {};
for (const [w, h] of [[1512, 900], [1280, 800], [390, 844]]) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: w === 390, hasTouch: w === 390 });
  await ctx.addInitScript(() => {
    sessionStorage.setItem('xpsr-seen', '1');
    sessionStorage.setItem('xpsr-thema', 'licht');
    localStorage.setItem('xpsr-sector', 'horeca');
  });
  const p = await ctx.newPage();
  await p.route(/player\.vimeo\.com/, (r) => r.abort());
  await p.goto('http://localhost:5174/', { waitUntil: 'load' });
  await wait(1200);
  const r = await p.evaluate(() => {
    const main = document.querySelector('main');
    const secs = [...main.querySelectorAll(':scope > section, :scope > div')];
    const tiles = [...document.querySelectorAll('.lx-ct__link')].map((t) => t.getBoundingClientRect());
    const cols = getComputedStyle(document.querySelector('.lx-cts')).gridTemplateColumns.split(' ').length;
    const narrow = document.querySelector('.lx-narrow').getBoundingClientRect();
    return {
      direktNaHero: secs[0].classList.contains('lx-hero') && secs[1].id === 'werk',
      tegels: tiles.length,
      vierkant: tiles.every((t) => Math.abs(t.width - t.height) < 1),
      tegelmaat: tiles[0] && `${Math.round(tiles[0].width)}x${Math.round(tiles[0].height)}`,
      kolommen: cols,
      volgorde: [...document.querySelectorAll('.lx-ct__link')].map((a) => a.getAttribute('aria-label').split(':')[0]),
      voorbeeld: (document.body.innerText.match(/voorbeeld|\[IN TE VULLEN|\+28%|\+22%|2,4%/gi) || []),
      smalleKolom: Math.round(narrow.width),
      hscroll: document.documentElement.scrollWidth - innerWidth,
    };
  });
  // Losse tegels bij 4, 6 en 8 cases: dezelfde regel als in Cases() (kolommen 2, 3, 4).
  r.raster = Object.fromEntries([4, 6, 8].map((n) => { const c = n === 8 ? 4 : n === 6 ? 3 : 2; return [n, { kolommen: c, losseTegels: n % c }]; }));
  await p.evaluate(() => document.querySelector('#werk').scrollIntoView({ block: 'start' }));
  await wait(900);
  await p.screenshot({ path: `${OUT}/${w}-cases.png` });
  await p.evaluate(() => document.querySelector('.lx-narrow').scrollIntoView({ block: 'start' }));
  await wait(900);
  await p.screenshot({ path: `${OUT}/${w}-cijfers-diensten.png`, fullPage: false });
  await p.evaluate(() => document.querySelector('#wat-we-doen').scrollIntoView({ block: 'start' }));
  await wait(700);
  await p.screenshot({ path: `${OUT}/${w}-diensten.png` });
  report[w] = r;
  await ctx.close();
}
await b.close();
console.log(JSON.stringify(report, null, 1));
