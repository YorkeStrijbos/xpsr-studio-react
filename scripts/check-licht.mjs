/*
 * Controle van de lichte homepage (/licht/, 14 december): acceptatiecijfers en per sectie een screenshot.
 * Gebruik: node scripts/check-licht.mjs <label>   (bijvoorbeeld "voor" of "na"); screenshots in screenshots/licht-<label>/
 * Meet op 1512, 1280 en 390: woorden in main, border-radius, font-sizes, dubbele videobestanden, paginahoogte,
 * horizontale scroll. Branche: Recreatie (zoals in de feedback).
 */
import { chromium } from '@playwright/test';
import { mkdir } from 'node:fs/promises';

const label = process.argv[2] ?? 'na';
const OUT = `screenshots/licht-${label}`;
await mkdir(OUT, { recursive: true });
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

const browser = await chromium.launch();
const report = {};
for (const w of [1512, 1280, 390]) {
  const vp = { width: w, height: w === 390 ? 844 : 900 };
  const ctx = await browser.newContext({ viewport: vp, isMobile: w === 390, hasTouch: w === 390 });
  await ctx.addInitScript(() => {
    sessionStorage.setItem('xpsr-seen', '1');
    sessionStorage.setItem('xpsr-thema', 'licht');
    localStorage.setItem('xpsr-sector', 'recreatie');
  });
  const page = await ctx.newPage();
  await page.goto(`${process.env.BASE_URL ?? 'http://localhost:5174'}/`, { waitUntil: 'networkidle' });
  await wait(1200);
  // Eén keer rustig naar beneden en terug, zodat alles wat bij scrollen laadt er staat.
  const H0 = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < H0; y += 400) {
    await page.evaluate((v) => scrollTo(0, v), y);
    await wait(30);
  }
  await wait(800);
  const r = await page.evaluate((vw) => {
    const main = document.querySelector('main');
    const words = main.innerText.split(/\s+/).filter(Boolean).length;
    const radii = new Map();
    const sizes = new Map();
    for (const el of document.querySelectorAll('body *')) {
      const cs = getComputedStyle(el);
      if (cs.display === 'none') continue;
      const b = el.getBoundingClientRect();
      if (!b.width || !b.height) continue;
      const rad = cs.borderTopLeftRadius;
      if (rad !== '0px') {
        const v = rad.endsWith('%') ? rad : Math.abs(parseFloat(rad) - Math.min(b.width, b.height) / 2) < 1 && parseFloat(rad) > 0 ? '50%' : rad;
        radii.set(v, (radii.get(v) ?? 0) + 1);
      }
      if ([...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) {
        const fs = cs.fontSize;
        sizes.set(fs, (sizes.get(fs) ?? 0) + 1);
      }
    }
    const files = [...document.querySelectorAll('video')].map((v) => (v.currentSrc || v.querySelector('source')?.src || v.src || '').split('/').pop().split('?')[0]).filter(Boolean);
    const dup = files.filter((f, i) => files.indexOf(f) !== i);
    const cta = (document.body.innerText.match(/Plan je gratis contentscan/g) || []).length;
    return {
      words,
      radii: Object.fromEntries(radii),
      fontSizes: Object.fromEntries([...sizes].sort((a, b) => parseFloat(a[0]) - parseFloat(b[0]))),
      videos: files,
      dubbeleVideos: dup,
      ctaPrimair: cta,
      hoogte: document.documentElement.scrollHeight,
      horizontaleScroll: document.documentElement.scrollWidth - vw,
      fonts: [...new Set([...document.querySelectorAll('body *')].map((e) => getComputedStyle(e).fontFamily.split(',')[0]))],
    };
  }, w);
  report[w] = r;

  // Per sectie een screenshot (alleen op 1512 en 390).
  if (w !== 1280) {
    const n = await page.evaluate(() => document.querySelectorAll('main > section, main > header, footer').length);
    for (let i = 0; i < n; i++) {
      const info = await page.evaluate((i) => {
        const el = document.querySelectorAll('main > section, main > header, footer')[i];
        const r = el.getBoundingClientRect();
        const top = r.top + scrollY;
        window.scrollTo(0, Math.max(0, top - 1));
        return { top, h: r.height, name: (el.id || el.className.split(' ').find((c) => !/^(ch-section|on-cream|container|lx-sec)$/.test(c)) || el.tagName).toLowerCase() };
      }, i);
      await wait(1000);
      // Hoge secties: hooguit anderhalf scherm, anders worden de bestanden te groot.
      await page.screenshot({ path: `${OUT}/${w}-${String(i + 1).padStart(2, '0')}-${info.name}.png`, fullPage: true, clip: { x: 0, y: info.top, width: vp.width, height: Math.min(info.h, vp.height * 1.5) } });
    }
  }
  await ctx.close();
}
await browser.close();
console.log(JSON.stringify(report, null, 1));
