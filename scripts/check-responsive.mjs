/*
 * Responsive controle van /licht/: telefoon, tablet, laptop en groot scherm. Per breedte: horizontale scroll,
 * elementen die buiten beeld vallen, hoogte in schermen, maat van hero-kop en casetegels, nav-modus. Screenshots per
 * scherm in screenshots/licht-responsive/<breedte>-NN.png. Gebruik: node scripts/check-responsive.mjs
 */
import { chromium } from '@playwright/test';
import { mkdir } from 'node:fs/promises';

const OUT = 'screenshots/licht-responsive';
await mkdir(OUT, { recursive: true });
const SIZES = [[360, 740, true], [390, 844, true], [768, 1024, true], [1024, 768, true], [1280, 800, false], [1512, 900, false], [1920, 1080, false], [2560, 1440, false]];
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const b = await chromium.launch();
const report = {};
for (const [w, h, touch] of SIZES) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: touch && w < 1024, hasTouch: touch });
  await ctx.addInitScript(() => {
    sessionStorage.setItem('xpsr-seen', '1');
    sessionStorage.setItem('xpsr-thema', 'licht');
  });
  const p = await ctx.newPage();
  await p.route(/player\.vimeo\.com/, (r) => r.abort());
  await p.goto('http://localhost:5174/', { waitUntil: 'load' });
  await wait(1200);
  const H = await p.evaluate(() => document.documentElement.scrollHeight);
  let i = 0;
  for (let y = 0; y < H && i < 14; y += h * 0.9, i++) {
    for (let s = await p.evaluate(() => scrollY); s < y; s += 300) {
      await p.evaluate((v) => scrollTo(0, v), s);
      await wait(15);
    }
    await p.evaluate((v) => scrollTo(0, v), y);
    await wait(450);
    await p.screenshot({ path: `${OUT}/${w}-${String(i).padStart(2, '0')}.png` });
  }
  report[w] = await p.evaluate(() => {
    const vw = document.documentElement.clientWidth;
    const out = [...document.querySelectorAll('body *')]
      .filter((el) => {
        const r = el.getBoundingClientRect();
        if (!r.width || getComputedStyle(el).position === 'fixed') return false;
        if (el.closest('.lx-cts, .lx-vimeo, .pick__list, dialog')) return false;
        return r.right > vw + 1 || r.left < -1;
      })
      .map((el) => `${el.tagName.toLowerCase()}.${String(el.className).split(' ')[0]}`)
      .slice(0, 8);
    const tile = document.querySelector('.lx-ct__link')?.getBoundingClientRect();
    document.querySelector('.lx-cts').scrollLeft = 0;
    return {
      hscroll: document.documentElement.scrollWidth - innerWidth,
      buitenBeeld: out,
      schermen: +(document.documentElement.scrollHeight / innerHeight).toFixed(2),
      heroKop: getComputedStyle(document.querySelector('.lx-display')).fontSize,
      tegel: tile && `${Math.round(tile.width)}x${Math.round(tile.height)}`,
      kolommen: getComputedStyle(document.querySelector('.lx-cts')).gridTemplateColumns.split(' ').length,
      navToggle: getComputedStyle(document.querySelector('.nav__toggle')).display !== 'none',
      smalleKolom: Math.round(document.querySelector('.lx-index').getBoundingClientRect().width),
      // Linkerrand van elk blok: logo, cases, cijfers, diensten, branches, doel, afsluiter.
      randen: ['.nav__logo', '.lx-cts', '.lx-stats', '.lx-index', '.lx-sentence', '.lx-goal__stage', '.lx-cta', '.lf__card'].map((s) => Math.round(document.querySelector(s)?.getBoundingClientRect().left ?? -1)),
    };
  });
  await ctx.close();
}
await b.close();
console.log(JSON.stringify(report, null, 1));
