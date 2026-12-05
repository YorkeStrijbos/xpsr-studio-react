/*
 * Controle van de brief "rustig en clean" (5 december) op de homepage, 1440 en 390 breed.
 * Gebruik: node scripts/check-brief.mjs [--base http://localhost:5174] [--out screenshots/brief]
 * Meet: verboden onderdelen (HUD, marquee, cursor, video in letters), rood, koppen in hoofdletters, hero-inhoud,
 * primaire CTA's, draaidag/VCA, [IN TE VULLEN], lege kaders. Maakt hero-frames over de hele montage.
 */
import { chromium } from '@playwright/test';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { CTA_PRIMARY } from '../src/config/cta.js';

const arg = (n, d) => {
  const i = process.argv.indexOf(`--${n}`);
  return i > -1 ? process.argv[i + 1] : d;
};
const BASE = arg('base', 'http://localhost:5174');
const OUT = arg('out', 'screenshots/brief');
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

const browser = await chromium.launch();
for (const [name, viewport] of [['1440', { width: 1440, height: 900 }], ['390', { width: 390, height: 844 }]]) {
  const dir = path.join(OUT, name);
  await mkdir(dir, { recursive: true });
  const ctx = await browser.newContext({ viewport, isMobile: name === '390', hasTouch: name === '390' });
  await ctx.addInitScript(() => sessionStorage.setItem('xpsr-seen', '1'));
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  await page.goto(`${BASE}/`, { waitUntil: 'networkidle' });

  // Hero: elk fragment van de montage één keer.
  for (let t = 0; t < 11; t += 2) {
    await page.evaluate((tt) => {
      const v = document.querySelector('.ch-hero__video');
      if (v) v.currentTime = tt + 0.7;
    }, t);
    await wait(500);
    await page.screenshot({ path: path.join(dir, `hero-${String(t).replace('.', '_')}s.png`) });
  }

  const heroContents = await page.evaluate(() =>
    [...document.querySelectorAll('.ch-hero__card *')]
      .filter((el) => el.children.length === 0 && el.textContent.trim() && getComputedStyle(el).visibility !== 'hidden')
      .map((el) => el.textContent.trim()),
  );

  // Hele pagina doorlopen; daarna alle vragen open.
  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < h; y += 500) {
    await page.evaluate((yy) => window.scrollTo(0, yy), y);
    await wait(100);
  }
  await wait(1500);
  await page.evaluate(() => document.querySelectorAll('details').forEach((d) => (d.open = true)));

  const report = await page.evaluate((cta) => {
    const visible = (el) => {
      const cs = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      return cs.visibility !== 'hidden' && cs.display !== 'none' && r.width > 0 && r.height > 0;
    };
    const lines = document.body.innerText.split('\n').map((l) => l.trim()).filter(Boolean);
    const find = (re) => lines.filter((l) => re.test(l));
    const primaries = [...document.querySelectorAll('.btn--primary')].map((b) => ({ label: b.textContent.trim(), href: b.getAttribute('href') }));
    const isRed = (c) => {
      const m = c.match(/rgba?\(([^)]+)\)/);
      if (!m) return false;
      const [r, g, b, a = 1] = m[1].split(/[ ,/]+/).filter(Boolean).map(Number);
      return a > 0.2 && r > 150 && g < 90 && b < 100;
    };
    const reds = new Set();
    document.querySelectorAll('body *').forEach((el) => {
      if (!visible(el)) return;
      const cs = getComputedStyle(el);
      const ownText = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
      if ((isRed(cs.color) && ownText) || isRed(cs.backgroundColor) || /202, 43, 57|94, 11, 20/.test(cs.backgroundImage)) {
        reds.add((el.getAttribute('class') || el.tagName).split(' ')[0]);
      }
    });
    // Koppen in hoofdletters (behalve labels en het woordmerk).
    const upper = [...document.querySelectorAll('h1, h2, h3, .head2, .btn')]
      .filter(visible)
      .filter((el) => getComputedStyle(el).textTransform === 'uppercase' || (el.textContent.trim().length > 4 && el.textContent === el.textContent.toUpperCase() && /[A-Z]{4}/.test(el.textContent)))
      .map((el) => el.textContent.trim().slice(0, 40));
    const emptyFrames = [...document.querySelectorAll('.ch-case__media, .ch-sector__img, .ch-strip figure, .ch-reel, .ch-hero__card')]
      .filter(visible)
      .filter((el) => !el.querySelector('img, video')).length;
    return {
      forbidden: {
        hud: document.querySelectorAll('.hud').length,
        marquee: document.querySelectorAll('[class*="marquee"], .tk').length,
        cursor: document.querySelectorAll('.cursor').length,
        videoInLetters: document.querySelectorAll('.hz__cut, mask').length,
        recButton: document.querySelectorAll('.rec').length,
      },
      draaidag: find(/draaidag/i),
      vca: find(/VCA/),
      teVullen: (document.body.innerText.match(/\[[^\]]*\]/g) || []).length,
      planEenDraaidag: (document.body.innerText.match(/plan een draaidag/gi) || []).length,
      primaries: [...new Set(primaries.map((p) => `${p.label} -> ${p.href}`))],
      primaryOk: primaries.every((p) => (p.label === cta.label || p.label === cta.labelKort) && (p.href?.endsWith(cta.href) || p.href?.includes(`${cta.href}&doel=`))),
      reds: [...reds],
      upperHeadings: upper,
      emptyFrames,
      overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      title: document.title,
    };
  }, CTA_PRIMARY);

  console.log(`\n== ${name} ==`);
  console.log(JSON.stringify({ heroContents, ...report, errors }, null, 2));
  await ctx.close();
}
await browser.close();
