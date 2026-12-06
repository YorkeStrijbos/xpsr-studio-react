/*
 * Controle van de dienst- en branchepagina's (6 december), op de dev-server.
 * Screenshots (1440 en 390, hele pagina) van /diensten, drie dienstpagina's, /branches en twee branchepagina's,
 * plus de hover-staat van een dienstrij en een brancherij. Daarnaast: één H1, [..] niet zichtbaar, gedachtestreepjes,
 * doorverwijzing /branche/, sector na een bezoek aan /branches/horeca, toetsenbord en reduced motion.
 * Gebruik: node scripts/check-pages.mjs
 */
import { chromium } from '@playwright/test';
import { mkdir } from 'node:fs/promises';

const BASE = 'http://localhost:5174';
const OUT = 'screenshots/paginas/';
await mkdir(OUT, { recursive: true });
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const PAGES = ['/diensten', '/diensten/bedrijfsfilm', '/diensten/eventvideo', '/diensten/ai-productbeelden', '/branches', '/branches/industrie', '/branches/horeca'];
const browser = await browser_();
async function browser_() {
  return chromium.launch();
}

for (const [w, h] of [[1440, 900], [390, 844]]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, isMobile: w < 500, hasTouch: w < 500 });
  await ctx.addInitScript(() => sessionStorage.setItem('xpsr-seen', '1'));
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  for (const u of PAGES) {
    await page.goto(BASE + u, { waitUntil: 'networkidle' });
    const total = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < total; y += 500) {
      await page.evaluate((v) => scrollTo(0, v), y);
      await wait(70);
    }
    await page.evaluate(() => scrollTo(0, 0));
    await wait(500);
    await page.screenshot({ path: `${OUT}${w}${u.replaceAll('/', '_')}.png`, fullPage: true });
    const info = await page.evaluate(() => {
      document.querySelectorAll('details').forEach((d) => (d.open = true));
      const t = document.body.innerText;
      return { h1: document.querySelectorAll('h1').length, brackets: t.match(/\[[^\]]*\]/g) || [], dashes: (t.match(/[–—]/g) || []).length, smallMono: [...document.querySelectorAll('.lbl')].filter((e) => parseFloat(getComputedStyle(e).fontSize) < 12).length };
    });
    console.log(w, u, JSON.stringify(info));
  }
  if (w === 1440) {
    await page.goto(`${BASE}/diensten`, { waitUntil: 'networkidle' });
    const row = page.locator('.chp .ix__row').first();
    await row.scrollIntoViewIfNeeded();
    await row.hover();
    await wait(700);
    await page.screenshot({ path: `${OUT}hover-dienstrij.png` });
    await page.goto(`${BASE}/branches`, { waitUntil: 'networkidle' });
    const br = page.locator('.bi__row').nth(2);
    await br.scrollIntoViewIfNeeded();
    await br.hover();
    await wait(800);
    await page.screenshot({ path: `${OUT}hover-brancherij.png` });
    // Toetsenbord: focus op een rij geeft dezelfde staat als hover.
    await page.mouse.move(5, 5);
    await page.focus('.bi__row >> nth=0');
    await wait(600);
    console.log('focus brancherij', await page.$eval('.bi__row', (r) => getComputedStyle(r.querySelector('.bi__line')).opacity));
  }
  console.log(w, 'fouten', errors);
  await ctx.close();
}

// Sector: na /branches/horeca toont de homepage de horeca-hero.
const sc = await browser.newContext({ viewport: { width: 1440, height: 900 } });
await sc.addInitScript(() => sessionStorage.setItem('xpsr-seen', '1'));
const sp = await sc.newPage();
await sp.goto(`${BASE}/branches/horeca`, { waitUntil: 'networkidle' });
console.log('knop draagt sector', await sp.$eval('.bp__text .btn--primary', (b) => b.getAttribute('href')));
await sp.goto(`${BASE}/`, { waitUntil: 'networkidle' });
await wait(400);
console.log('homepage na /branches/horeca', await sp.$eval('h1', (e) => e.textContent));
await sp.goto(`${BASE}/contact?onderwerp=contentscan&sector=industrie`, { waitUntil: 'networkidle' });
await sp.fill('input[name="name"]', 'Test');
await sp.fill('input[name="company"]', 'Test');
await sp.fill('input[name="email"]', 'test@example.com');
await sp.click('.scan__nav .btn--primary');
console.log('formulier sector vooraf', await sp.$eval('select[name="sector"]', (s) => s.value));
await sc.close();

// Reduced motion: lijnen en woorden meteen in eindstand.
const rm = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
const rp = await rm.newPage();
await rp.goto(`${BASE}/diensten`, { waitUntil: 'networkidle' });
console.log('reduced: uitgepakt aan', await rp.$eval('.up', (e) => e.classList.contains('is-on')));
await rp.goto(`${BASE}/branches/industrie`, { waitUntil: 'networkidle' });
console.log('reduced: woorden', await rp.$$eval('.bp__statement .wr__w', (ws) => ws.every((w) => getComputedStyle(w).opacity === '1')));
await browser.close();
