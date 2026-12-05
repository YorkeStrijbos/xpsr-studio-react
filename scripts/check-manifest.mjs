/*
 * Screenshots van het manifest bij elke stelling en bij "Laat er licht zijn." (1440 en 390), plus het contrast van
 * de tekst tegen de werkelijke pixels erachter (gemeten op een screenshot zonder tekst).
 * Gebruik: node scripts/check-manifest.mjs [--out screenshots/manifest]
 */
import { chromium } from '@playwright/test';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';

const OUT = process.argv.includes('--out') ? process.argv[process.argv.indexOf('--out') + 1] : 'screenshots/manifest';
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

const browser = await chromium.launch();
for (const [name, viewport] of [['1440', { width: 1440, height: 900 }], ['390', { width: 390, height: 844 }]]) {
  const dir = path.join(OUT, name);
  await mkdir(dir, { recursive: true });
  const ctx = await browser.newContext({ viewport, isMobile: name === '390' });
  await ctx.addInitScript(() => sessionStorage.setItem('xpsr-seen', '1'));
  const page = await ctx.newPage();
  await page.goto('http://localhost:5174/', { waitUntil: 'networkidle' });
  await wait(1200);
  const steps = await page.evaluate((mobile) => {
    const el = document.querySelector('.mf');
    const r = el.getBoundingClientRect();
    const top = r.top + scrollY;
    if (!mobile) {
      const span = r.height - innerHeight; // pin-ruimte
      // Elke eenheid (stelling) is 1/5.2 van de tijdlijn; meet midden in de stelling, na het oplichten.
      return [0.62, 1.62, 2.62, 3.62, 4.95].map((u) => Math.round(top + (u / 5.2) * span));
    }
    return [...document.querySelectorAll('.mf__item')].map((it) => {
      const b = it.getBoundingClientRect();
      return Math.round(b.top + scrollY + b.height / 2 - innerHeight / 2);
    });
  }, name === '390');
  const results = [];
  for (let i = 0; i < steps.length; i++) {
    for (let y = await page.evaluate(() => scrollY); Math.abs(y - steps[i]) > 300; y += Math.sign(steps[i] - y) * 300) {
      await page.evaluate((v) => scrollTo(0, v), y);
      await wait(40);
    }
    await page.evaluate((v) => scrollTo(0, v), steps[i]);
    await wait(1400);
    const file = path.join(dir, `stap-${i + 1}.png`);
    await page.screenshot({ path: file });
    // Contrast: tekstkleur van de zichtbare stelling tegen de donkerste/lichtste pixel achter haar kader (zonder tekst).
    const info = await page.evaluate(() => {
      // Alleen de stelling die nu aan de beurt is: die het dichtst bij het midden van het scherm staat.
      const items = [...document.querySelectorAll('.mf__item')]
        .filter((it) => getComputedStyle(it).visibility !== 'hidden')
        .map((it) => [it, Math.abs(it.getBoundingClientRect().top + it.getBoundingClientRect().height / 2 - innerHeight / 2)])
        .sort((a, b) => a[1] - b[1])
        .slice(0, 1)
        .map(([it]) => it);
      return items.map((it) => {
        const r = it.getBoundingClientRect();
        const spans = [...it.querySelectorAll('.mf__a .mf__w, .mf__b .mf__w')];
        const colorA = getComputedStyle(it.querySelector('.mf__a .mf__w')).color;
        const colorB = it.querySelector('.mf__b .mf__w') ? getComputedStyle(it.querySelector('.mf__b .mf__w')).color : null;
        return { box: [r.left, Math.max(0, r.top), r.width, Math.min(innerHeight, r.bottom) - Math.max(0, r.top)], colorA, colorB, n: spans.length };
      });
    });
    await page.addStyleTag({ content: '.mf__item{color:transparent!important}.mf__w{color:transparent!important}', }).then((h) => h);
    const bgShot = await page.screenshot({ type: 'png' });
    await page.evaluate(() => document.querySelectorAll('style').forEach((s) => s.textContent.includes('color:transparent!important') && s.remove()));
    // Pixels lezen in de browser zelf (canvas), geen extra pakket nodig.
    const worst = await page.evaluate(
      async ({ b64, info, vw }) => {
        const img = new Image();
        img.src = `data:image/png;base64,${b64}`;
        await img.decode();
        const cv = document.createElement('canvas');
        cv.width = img.width;
        cv.height = img.height;
        const g = cv.getContext('2d');
        g.drawImage(img, 0, 0);
        const dpr = img.width / vw;
        const lum = ([r, gg, b]) => {
          const f = (v) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
          return 0.2126 * f(r) + 0.7152 * f(gg) + 0.0722 * f(b);
        };
        const ratio = (a, b) => {
          const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
          return (x + 0.05) / (y + 0.05);
        };
        const parse = (c) => c.match(/\d+(\.\d+)?/g).slice(0, 3).map(Number);
        let w = null;
        for (const it of info) {
          const fgs = [parse(it.colorA), ...(it.colorB ? [parse(it.colorB)] : [])];
          const [x, y, bw, bh] = it.box.map((v) => Math.round(v * dpr));
          const data = g.getImageData(x, y, Math.max(1, bw), Math.max(1, bh)).data;
          for (let k = 0; k < data.length; k += 4 * 37) {
            const px = [data[k], data[k + 1], data[k + 2]];
            for (const fg of fgs) {
              const c = ratio(fg, px);
              if (w === null || c < w) w = c;
            }
          }
        }
        return w;
      },
      { b64: bgShot.toString('base64'), info, vw: viewport.width },
    );
    results.push({ stap: i + 1, items: info.length, minContrast: worst && +worst.toFixed(2) });
  }
  console.log(name, JSON.stringify(results));
  await ctx.close();
}
await browser.close();
