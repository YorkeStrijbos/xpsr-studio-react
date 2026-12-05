/*
 * Controle van de marketingbureau-brief (5 december) op de homepage, 1440 en 390 breed.
 * Gebruik: node scripts/check-brief.mjs [--base http://localhost:5174] [--out screenshots/brief]
 * Meet: draaidag/VCA-vermeldingen, primaire CTA's, [IN TE VULLEN], rood, lege beeldkaders, timecode en hero-leesbaarheid.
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

  // Hero op 0 tot 4 seconden.
  for (let t = 0; t <= 4; t++) {
    await page.screenshot({ path: path.join(dir, `hero-${t}s.png`) });
    if (t < 4) await wait(1000);
  }

  // Zoom (desktop): tussenframes.
  if (name === '1440') {
    await page.mouse.move(700, 450);
    await page.mouse.wheel(0, 100);
    for (const ms of [300, 600, 900, 1200, 1500]) {
      await wait(300);
      await page.screenshot({ path: path.join(dir, `zoom-${ms}.png`) });
    }
    await wait(2500);
  }

  // Hele pagina doorlopen zodat alles geladen en onthuld is.
  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < h; y += 500) {
    await page.evaluate((yy) => window.scrollTo(0, yy), y);
    await wait(120);
  }
  await wait(800);

  // Timecode: twee keer met 2 s ertussen.
  const tc = async () => {
    await page.evaluate(() => document.querySelector('.pain')?.scrollIntoView());
    await wait(300);
    return page.evaluate(() => document.querySelector('.hud__c--tl')?.textContent.trim() ?? '(geen hud)');
  };
  const tc1 = await tc();
  await wait(2000);
  const tc2 = await tc();

  const report = await page.evaluate((cta) => {
    const main = document.querySelector('#main') || document.body;
    const visible = (el) => {
      const cs = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      return cs.visibility !== 'hidden' && cs.display !== 'none' && r.width > 0 && r.height > 0;
    };
    const text = document.body.innerText;
    const lines = text.split('\n').map((l) => l.trim()).filter(Boolean);
    const find = (re) => lines.filter((l) => re.test(l));
    // Primaire knoppen: .btn--primary.
    const primaries = [...document.querySelectorAll('.btn--primary')].filter(visible).map((b) => ({ label: b.textContent.trim(), href: b.getAttribute('href') }));
    // Rood: elementen met rode tekst, achtergrond of rand.
    const isRed = (c) => {
      const m = c.match(/rgba?\(([^)]+)\)/);
      if (!m) return false;
      const [r, g, b, a = 1] = m[1].split(/[ ,/]+/).filter(Boolean).map(Number);
      return a > 0.2 && r > 150 && g < 90 && b < 90;
    };
    const reds = [];
    document.querySelectorAll('body *').forEach((el) => {
      if (!visible(el)) return;
      const cs = getComputedStyle(el);
      const hits = [];
      if (isRed(cs.color) && el.childNodes.length && [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) hits.push('tekst');
      if (isRed(cs.backgroundColor)) hits.push('vlak');
      if (isRed(cs.borderTopColor) && parseFloat(cs.borderTopWidth) > 0) hits.push('rand');
      if (el instanceof SVGElement && isRed(cs.fill) && cs.fill !== 'none') hits.push('fill');
      if (hits.length) reds.push(`${el.tagName.toLowerCase()}.${(el.getAttribute('class') || '').split(' ')[0]} (${hits.join(',')})`);
    });
    // Lege beeldkaders: media-containers zonder img/video.
    const emptyFrames = [...document.querySelectorAll('.wk__media, .ap__media, .br__card, .cream__shot, .sv__media')]
      .filter(visible)
      .filter((el) => !el.querySelector('img, video')).length;
    return {
      draaidag: find(/draaidag/i),
      vca: find(/VCA/),
      teVullen: (text.match(/\[IN TE VULLEN\]|\[PLACEHOLDER\]|\[RESULTAAT\]/g) || []).length,
      planEenDraaidag: (text.match(/plan een draaidag/gi) || []).length,
      primaries,
      primaryOk: primaries.every((p) => p.label === cta.label || p.label === cta.labelKort) && primaries.every((p) => p.href?.endsWith(cta.href)),
      reds: [...new Set(reds)],
      emptyFrames,
      noSignal: document.querySelectorAll('.nosignal').length,
      overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      title: document.title,
      description: document.querySelector('meta[name="description"]')?.content,
    };
  }, CTA_PRIMARY);

  console.log(`\n== ${name} ==`);
  console.log(JSON.stringify({ ...report, timecode: [tc1, tc2], errors }, null, 2));
  await ctx.close();
}
await browser.close();
