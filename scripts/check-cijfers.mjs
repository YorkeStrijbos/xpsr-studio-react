/*
 * Controle van de cijferrij onder de hero: screenshots voor, tijdens en na de animatie (1440 en 390), breedte
 * van elk getal tijdens het oplopen (mag niet verspringen) en reduced motion (meteen de eindwaarden).
 * Gebruik: node scripts/check-cijfers.mjs
 */
import { chromium } from '@playwright/test';
import { mkdir } from 'node:fs/promises';

const OUT = 'screenshots/cijfers/';
await mkdir(OUT, { recursive: true });
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const browser = await chromium.launch();

for (const [w, h] of [[1440, 900], [390, 844]]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, isMobile: w < 500 });
  await ctx.addInitScript(() => sessionStorage.setItem('xpsr-seen', '1'));
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('http://localhost:5174/', { waitUntil: 'networkidle' });
  await wait(800);
  // Net boven de rij: nog niet 40% in beeld.
  const top = await page.evaluate(() => document.querySelector('.pf__row').getBoundingClientRect().top + scrollY);
  await page.evaluate((y) => scrollTo(0, y - innerHeight + 10), top);
  await wait(400);
  await page.screenshot({ path: `${OUT}${w}-voor.png` });
  const before = await page.$$eval('.pf__count', (c) => c.map((x) => x.textContent));
  await page.evaluate((y) => scrollTo(0, y - innerHeight * 0.45), top);
  const widths = [];
  const samples = [];
  for (let i = 0; i < 12; i++) {
    await wait(150);
    widths.push(await page.$$eval('.pf__digits', (d) => d.map((x) => Math.round(x.getBoundingClientRect().width * 10) / 10)));
    samples.push(await page.$$eval('.pf__count', (c) => c.map((x) => x.textContent).join(' ')));
    if (i === 3) await page.screenshot({ path: `${OUT}${w}-tijdens.png` });
  }
  await wait(1200);
  await page.screenshot({ path: `${OUT}${w}-na.png` });
  const after = await page.evaluate(() => [...document.querySelectorAll('.pf')].map((p) => p.querySelector('.sr-only').textContent + ' | ' + p.querySelector('.pf__count').textContent + p.querySelector('.pf__suffix').textContent));
  const stable = widths.every((row) => row.every((v, i) => v === widths[0][i]));
  console.log(w, { before, during: samples.slice(0, 6), after, breedteStabiel: stable, errors });
  await ctx.close();
}

const rm = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
const rp = await rm.newPage();
await rp.goto('http://localhost:5174/', { waitUntil: 'networkidle' });
console.log('reduced motion', await rp.$$eval('.pf__count', (c) => c.map((x) => x.textContent)));
await browser.close();
