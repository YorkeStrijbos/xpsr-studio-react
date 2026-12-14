/*
 * Controle ronde "index, zin, doel" (14 december) op /licht/: kaders, iconen in diensten/branches/doelen, de footer
 * naast de vorige versie (BASE_VOOR), soepelheid van de cursorpreview op 1512 en hover op 390.
 * Gebruik: BASE_VOOR=http://localhost:5175 node scripts/check-ronde-index.mjs
 */
import { chromium } from '@playwright/test';
import { mkdir } from 'node:fs/promises';

const NA = 'http://localhost:5174';
const VOOR = process.env.BASE_VOOR;
const OUT = 'screenshots/licht-index';
await mkdir(OUT, { recursive: true });
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const b = await chromium.launch();
const ctxFor = async (w, h) => {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: w === 390, hasTouch: w === 390 });
  await ctx.addInitScript(() => {
    sessionStorage.setItem('xpsr-seen', '1');
    sessionStorage.setItem('xpsr-thema', 'licht');
    localStorage.setItem('xpsr-sector', 'recreatie');
  });
  return ctx;
};
const footerShot = async (base, file, w, h) => {
  const ctx = await ctxFor(w, h);
  const p = await ctx.newPage();
  await p.route(/player\.vimeo\.com/, (r) => r.abort());
  await p.goto(base + '/', { waitUntil: 'load' });
  await wait(1200);
  await p.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
  await wait(900);
  await p.evaluate(() => scrollBy(0, -4));
  await wait(600);
  await p.locator('.lf__card').screenshot({ path: file, animations: 'disabled' });
  await ctx.close();
};
const report = {};
for (const [w, h] of [[1512, 900], [390, 844]]) {
  if (VOOR) await footerShot(VOOR, `${OUT}/footer-voor-${w}.png`, w, h);
  await footerShot(NA, `${OUT}/footer-na-${w}.png`, w, h);

  const ctx = await ctxFor(w, h);
  const p = await ctx.newPage();
  await p.route(/player\.vimeo\.com/, (r) => r.abort());
  await p.goto(NA + '/', { waitUntil: 'load' });
  await wait(1200);
  const r = await p.evaluate(() => ({
    kaders: [...document.querySelectorAll('main *, .lf-end *')].filter((el) => {
      const cs = getComputedStyle(el);
      if (cs.display === 'none') return false;
      const bw = ['Top', 'Right', 'Bottom', 'Left'].some((x) => parseFloat(cs[`border${x}Width`]) > 0);
      return bw && parseFloat(cs.borderTopLeftRadius) > 0 && !el.closest('.btn, button, video, .lx-case__media, .lx-goal__stage, .lx-cta, .lf__card, .pick');
    }).map((el) => `${el.tagName.toLowerCase()}.${String(el.className).split(' ')[0]}`),
    iconen: Object.fromEntries(['#wat-we-doen', '#branches', '#doel'].map((s) => [s, document.querySelectorAll(`${s} svg:not(.pick__caret)`).length])),
    woorden: document.querySelector('main').innerText.split(/\s+/).filter(Boolean).length,
    schermen: +(document.documentElement.scrollHeight / innerHeight).toFixed(2),
    hscroll: document.documentElement.scrollWidth - innerWidth,
    preview: !!document.querySelector('.lx-preview'),
  }));

  // Hover over de diensten: framegaten meten terwijl de muis beweegt.
  if (w === 1512) {
    await p.evaluate(() => document.querySelector('#wat-we-doen').scrollIntoView({ block: 'center' }));
    await wait(800);
    const rows = await p.$$eval('.lx-index__row', (els) => els.map((e) => { const r = e.getBoundingClientRect(); return [r.left + r.width * 0.3, r.top + r.height / 2]; }));
    await p.evaluate(() => {
      window.__gaps = [];
      let last = performance.now();
      const f = (t) => { window.__gaps.push(t - last); last = t; if (window.__gaps.length < 400) requestAnimationFrame(f); };
      requestAnimationFrame(f);
    });
    for (let k = 0; k < 3; k++) for (const [x, y] of rows) await p.mouse.move(x + k * 40, y, { steps: 12 });
    await p.mouse.move(rows[0][0], rows[0][1], { steps: 8 });
    await wait(500);
    await p.screenshot({ path: `${OUT}/1512-diensten-hover.png` });
    r.frames = await p.evaluate(() => { const g = window.__gaps.slice(5).sort((a, b) => a - b); return { n: g.length, mediaan: +g[Math.floor(g.length / 2)].toFixed(1), p95: +g[Math.floor(g.length * 0.95)].toFixed(1), max: +g[g.length - 1].toFixed(1), boven50ms: g.filter((x) => x > 50).length }; });
    r.previewAan = await p.evaluate(() => document.querySelector('.lx-preview')?.classList.contains('is-on'));
    await p.evaluate(() => document.querySelector('#branches').scrollIntoView({ block: 'center' }));
    await wait(500);
    const ind = await p.locator('.lx-sentence__link', { hasText: 'industrie' }).boundingBox();
    await p.mouse.move(ind.x + ind.width / 2, ind.y + ind.height / 2, { steps: 10 });
    await wait(700);
    await p.screenshot({ path: `${OUT}/1512-branches-hover.png` });
    r.brancheHover = await p.evaluate(() => { const a = [...document.querySelectorAll('.lx-sentence__link')].find((x) => x.textContent === 'industrie'); const cs = getComputedStyle(a); return { kleur: cs.color, lijn: cs.textDecorationColor, preview: document.querySelector('.lx-preview').classList.contains('is-on') }; });
  } else {
    // Mobiel: tikken op een dienst mag geen blijvende hover-staat of preview geven.
    await p.evaluate(() => document.querySelector('#wat-we-doen').scrollIntoView({ block: 'center' }));
    await wait(500);
    r.mobielHover = await p.evaluate(() => { const n = document.querySelector('.lx-index__name'); return { translate: getComputedStyle(n).translate, kleur: getComputedStyle(n).color }; });
  }
  // Doel-sectie en de eindkaarten.
  await p.evaluate(() => document.querySelector('#doel').scrollIntoView({ block: 'start' }));
  await wait(900);
  await p.screenshot({ path: `${OUT}/${w}-doel.png` });
  await p.evaluate(() => document.querySelector('.lf-end').scrollIntoView({ block: 'start' }));
  await wait(700);
  await p.screenshot({ path: `${OUT}/${w}-eind.png` });
  await p.evaluate(() => document.querySelector('#wat-we-doen').scrollIntoView({ block: 'start' }));
  await wait(700);
  await p.screenshot({ path: `${OUT}/${w}-diensten-branches.png` });
  report[w] = r;
  await ctx.close();
}
await b.close();
console.log(JSON.stringify(report, null, 1));
