/*
 * Controle van de lichte homepage (/licht/, 14 december, derde ronde): acceptatiecijfers en screenshots.
 * Gebruik: node scripts/check-licht.mjs <label>   (screenshots in screenshots/licht-<label>/; BASE_URL kan een andere server zijn)
 * Meet op 1512, 1280 en 390: woorden in main, hero-rect, unieke kleuren, kopjes, dubbele video's, paginahoogte
 * (in schermhoogtes), horizontale scroll, en bij scroll 0, 50% en 100% of de nav ergens transparant over content valt.
 * Branche: Recreatie.
 */
import { chromium } from '@playwright/test';
import { mkdir } from 'node:fs/promises';

const label = process.argv[2] ?? 'na';
const OUT = `screenshots/licht-${label}`;
const BASE = process.env.BASE_URL ?? 'http://localhost:5174';
await mkdir(OUT, { recursive: true });
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const PALET = ['rgb(11, 11, 11)', 'rgb(255, 255, 255)', 'rgb(202, 43, 57)', 'rgb(163, 32, 45)', 'rgba(0, 0, 0, 0)'];
const okColor = (c) => PALET.includes(c) || /^rgba\((11, 11, 11|255, 255, 255), [\d.]+\)$/.test(c);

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
  await page.goto(`${BASE}/`, { waitUntil: 'load' });
  await wait(1200);
  const H0 = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < H0; y += 400) {
    await page.evaluate((v) => scrollTo(0, v), y);
    await wait(30);
  }
  await page.evaluate(() => scrollTo(0, 0));
  await wait(800);
  const r = await page.evaluate(() => {
    const main = document.querySelector('main');
    const hero = document.querySelector('.lx-hero')?.getBoundingClientRect();
    const colors = new Map();
    const add = (c, el) => colors.has(c) || colors.set(c, `${el.tagName.toLowerCase()}.${String(el.className?.baseVal ?? el.className).split(' ')[0]}`);
    for (const el of document.querySelectorAll('body *')) {
      const cs = getComputedStyle(el);
      if (cs.display === 'none' || cs.visibility === 'hidden') continue;
      const b = el.getBoundingClientRect();
      if (!b.width || !b.height) continue;
      if ([...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()) || el instanceof SVGElement) add(cs.color, el);
      add(cs.backgroundColor, el);
      for (const s of ['Top', 'Right', 'Bottom', 'Left']) if (parseFloat(cs[`border${s}Width`]) > 0) add(cs[`border${s}Color`], el);
    }
    const files = [...document.querySelectorAll('video')].map((v) => (v.currentSrc || v.querySelector('source')?.src || v.src || '').split('/').pop().split('?')[0]).filter(Boolean);
    return {
      words: main.innerText.split(/\s+/).filter(Boolean).length,
      heroRect: hero && { x: Math.round(hero.x), y: Math.round(hero.y + scrollY), w: Math.round(hero.width), h: Math.round(hero.height), vw: innerWidth, vh: innerHeight },
      colors: Object.fromEntries(colors),
      kopjes: document.querySelectorAll('h1, h2, h3, h4, h5, h6').length,
      display: document.querySelectorAll('.lx-display').length,
      h2: document.querySelectorAll('h2').length,
      // Kaders: border én radius, behalve knoppen, video-tegels en ronde dots.
      kaders: [...document.querySelectorAll('main *')].filter((el) => {
        const cs = getComputedStyle(el);
        if (cs.display === 'none') return false;
        const bw = ['Top', 'Right', 'Bottom', 'Left'].some((x) => parseFloat(cs[`border${x}Width`]) > 0);
        return bw && parseFloat(cs.borderTopLeftRadius) > 0 && !el.closest('.btn, button, .lx-case__media, .lx-tile__link') && cs.borderTopLeftRadius !== '50%';
      }).map((el) => `${el.tagName.toLowerCase()}.${String(el.className).split(' ')[0]}`),
      legeMedia: [...document.querySelectorAll('main video, main img')].filter((m) => (m.tagName === 'VIDEO' ? !m.poster : !(m.currentSrc || m.src))).length,
      beloftes: (document.body.innerText.match(/op ons|geen groei|garantie|zorgen dat/gi) || []),
      videos: files,
      dubbeleVideos: files.filter((f, i) => files.indexOf(f) !== i),
      schermen: +(document.documentElement.scrollHeight / innerHeight).toFixed(2),
      hoogte: document.documentElement.scrollHeight,
      horizontaleScroll: document.documentElement.scrollWidth - innerWidth,
      fonts: [...new Set([...document.querySelectorAll('body *')].map((e) => getComputedStyle(e).fontFamily.split(',')[0]))],
    };
  });
  r.vreemdeKleuren = Object.entries(r.colors).filter(([c]) => !okColor(c));
  delete r.colors;

  // Nav per sectie: omhoog scrollen haalt hem terug; transparant mag alleen boven de hero, het logo moet leesbaar zijn.
  r.nav = [];
  const tops = await page.evaluate(() => [...document.querySelectorAll('main > section, main > div, footer')].map((el) => [el.className.split(' ')[0] || el.tagName, Math.round(el.getBoundingClientRect().top + scrollY)]));
  for (const [name, top] of tops) {
    const y = Math.max(0, top + 40);
    for (let s = await page.evaluate(() => scrollY); Math.abs(s - y) > 300; s += Math.sign(y - s) * 300) {
      await page.evaluate((v) => scrollTo(0, v), s);
      await wait(15);
    }
    await page.evaluate((v) => scrollTo(0, v + 12), y);
    await wait(300);
    await page.evaluate(() => scrollBy(0, -12));
    await wait(600);
    r.nav.push(
      await page.evaluate((name) => {
        const navEl = document.querySelector('.nav');
        const inner = document.querySelector('.nav__inner');
        const nav = inner.getBoundingClientRect();
        const over = navEl.classList.contains('is-over');
        const bg = getComputedStyle(inner).backgroundColor;
        const logo = getComputedStyle(document.querySelector('.nav__logo')).color;
        const hero = document.querySelector('.lx-hero').getBoundingClientRect();
        const covered = hero.top <= nav.top && hero.bottom >= nav.bottom;
        const zichtbaar = nav.bottom > 0 && !navEl.classList.contains('is-hidden');
        const transparant = over || bg === 'rgba(0, 0, 0, 0)';
        return { sectie: name, zichtbaar, transparant, logo, ok: zichtbaar && (!transparant || covered) && logo !== bg };
      }, name),
    );
    if (w !== 1280) await page.screenshot({ path: `${OUT}/${w}-${String(r.nav.length).padStart(2, '0')}-${name}.png` });
  }
  report[w] = r;
  await ctx.close();
}
await browser.close();
console.log(JSON.stringify(report, null, 1));
