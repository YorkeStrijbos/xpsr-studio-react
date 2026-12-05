/*
 * Controle van de ronde "groen en op maat" (5 december), op de dev-server (1440 breed).
 * Groen alleen op klikbare elementen, geen rode knoppen, sectorlogica, showreel (met ?demo=1), "Ik wil ...",
 * cases resultaat-eerst, formulier in drie stappen, /voor/voorbeeld, verdwenen zinnen, verboden woorden.
 * Gebruik: node scripts/check-groen.mjs
 */
import { chromium } from '@playwright/test';

const BASE = 'http://localhost:5174';
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const out = (k, v) => console.log(k.padEnd(34), typeof v === 'string' ? v : JSON.stringify(v));

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
await ctx.addInitScript(() => sessionStorage.setItem('xpsr-seen', '1'));
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));

const scrollAll = async () => {
  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < h; y += 600) {
    await page.evaluate((v) => scrollTo(0, v), y);
    await wait(60);
  }
  await page.evaluate(() => scrollTo(0, 0));
  await wait(300);
};

// 1. Groen alleen op klikbaar, geen rode knoppen.
await page.goto(`${BASE}/`, { waitUntil: 'networkidle' });
await scrollAll();
out(
  'Groen op niet-klikbaar',
  await page.evaluate(() => {
    const green = (c) => /179, 231, 176/.test(c);
    const bad = [];
    document.querySelectorAll('body *').forEach((el) => {
      const cs = getComputedStyle(el);
      if (cs.visibility === 'hidden' || cs.display === 'none') return;
      const hit = green(cs.backgroundColor) || (green(cs.color) && el.textContent.trim()) || (green(cs.borderTopColor) && parseFloat(cs.borderTopWidth) > 0);
      if (!hit) return;
      const ok = el.closest('a, button, [role="option"], [role="slider"], [role="progressbar"], .pick, .vcur');
      if (!ok) bad.push(el.className.toString().slice(0, 40) || el.tagName);
    });
    return [...new Set(bad)];
  }),
);
out(
  'Rode knoppen',
  await page.evaluate(() => [...document.querySelectorAll('a, button')].filter((b) => /202, 43, 57/.test(getComputedStyle(b).backgroundColor)).length),
);

// 2. Sector: label, H1, chip, doelvolgorde, cases; bewaard; ?sector=.
const state = () =>
  page.evaluate(() => ({
    label: document.querySelector('.ch-hero__label .pick__value')?.textContent,
    h1: document.querySelector('h1')?.textContent,
    firstGoal: document.querySelector('.gl__title .pick__value')?.textContent,
    firstCase: document.querySelector('.ch-case__meta')?.textContent,
  }));
out('Standaard', await state());
await page.click('.ch-hero__label .pick__btn');
await page.keyboard.press('ArrowDown');
await page.keyboard.press('Enter');
await wait(400);
out('Na keuze (pijl + enter)', await state());
await page.reload({ waitUntil: 'networkidle' });
await wait(500);
out('Na herladen', await state());
await page.goto(`${BASE}/?sector=industrie`, { waitUntil: 'networkidle' });
await wait(500);
out('?sector=industrie', await state());
await page.goto(`${BASE}/?sector=alle`, { waitUntil: 'networkidle' });

// 3. Ik wil: toetsenbord, automatisch wisselen, negen doelen, doel in de link.
await page.goto(`${BASE}/`, { waitUntil: 'networkidle' });
await page.evaluate(() => document.querySelector('#doel').scrollIntoView());
const g0 = await page.$eval('.gl__title .pick__value', (e) => e.textContent);
await wait(2800);
const g1 = await page.$eval('.gl__title .pick__value', (e) => e.textContent);
out('Wisselt automatisch', `${g0} -> ${g1}`);
await page.focus('.gl__title .pick__btn');
await page.keyboard.press('ArrowDown');
await wait(100);
const opts = await page.$$eval('.gl__title [role="option"]', (o) => o.map((x) => x.textContent));
out('Aantal doelen', opts.length);
await page.keyboard.press('ArrowDown');
await page.keyboard.press('Enter');
await wait(3000);
out('Na keuze, stopt met wisselen', await page.$eval('.gl__title .pick__value', (e) => e.textContent));
out('Knop draagt het doel', await page.$eval('.gl__body .btn--primary', (e) => e.getAttribute('href')));
const rm = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
const rp = await rm.newPage();
await rp.goto(`${BASE}/?sector=alle`, { waitUntil: 'networkidle' });
await rp.evaluate(() => document.querySelector('#doel').scrollIntoView());
const r0 = await rp.$eval('.gl__title .pick__value', (e) => e.textContent);
await wait(2800);
out('Reduced motion wisselt niet', r0 === (await rp.$eval('.gl__title .pick__value', (e) => e.textContent)));
await rm.close();

// 4. Showreel met demo-data (alleen development).
await page.goto(`${BASE}/?demo=1`, { waitUntil: 'networkidle' });
out('Chips (demo)', await page.$$eval('.rl__chip', (c) => c.map((x) => x.textContent)));
out('Chips zonder demo', await (async () => {
  const p2 = await ctx.newPage();
  await p2.goto(`${BASE}/`, { waitUntil: 'networkidle' });
  const n = await p2.$$eval('.rl__chip', (c) => c.length);
  await p2.close();
  return n;
})());
await page.evaluate(() => [...document.querySelectorAll('.rl__chip')].find((c) => c.textContent === 'Social').click());
await wait(400);
out('Social toont telefoonframe', await page.$$eval('.rl__phone .rl__feed video', (v) => v.length));
const handle = page.locator('.cmp__handle').first();
await handle.scrollIntoViewIfNeeded();
await handle.focus();
await page.keyboard.press('ArrowLeft');
await page.keyboard.press('ArrowLeft');
out('Slider met toetsen', await handle.getAttribute('aria-valuenow'));
const box = await page.locator('.cmp').first().boundingBox();
await page.mouse.move(box.x + box.width * 0.8, box.y + box.height / 2);
await page.mouse.down();
await page.mouse.move(box.x + box.width * 0.2, box.y + box.height / 2, { steps: 5 });
await page.mouse.up();
out('Slider met muis', await handle.getAttribute('aria-valuenow'));

// 5. Cases: resultaat eerst, terugval.
await page.goto(`${BASE}/`, { waitUntil: 'networkidle' });
out('Case-kaarten', await page.$$eval('.ch-case', (cs) => cs.map((c) => [c.querySelector('.ch-case__lead')?.textContent.slice(0, 40), c.querySelector('.ch-case__meta')?.textContent])));

// 6. Formulier.
await page.goto(`${BASE}/contact?onderwerp=contentscan&doel=event`, { waitUntil: 'networkidle' });
await page.fill('input[name="name"]', 'Test Persoon');
await page.fill('input[name="company"]', 'Testbedrijf');
await page.fill('input[name="email"]', 'test@example.com');
await page.click('.scan__nav .btn--primary');
await wait(200);
out('Stap 2 vooraf ingevuld', await page.evaluate(() => [document.querySelector('select[name="goal"]').value, document.querySelector('select[name="sector"]').value]));
await page.click('.scan__nav .btn--primary');
await wait(200);
out('Stap 3', await page.$eval('.scan__title', (e) => e.textContent));
await page.evaluate(() => {
  window.__mail = null;
  const orig = Object.getOwnPropertyDescriptor(window, 'location');
  void orig;
});
page.on('request', (r) => r.url().startsWith('mailto:') && out('mailto', r.url().slice(0, 60)));
await page.click('.scan__nav .btn--primary');
await wait(500);
out('Bevestiging', await page.$eval('.scan__done', (e) => e.innerText).catch(() => 'geen'));

// 7. Prospect.
await page.goto(`${BASE}/voor/voorbeeld`, { waitUntil: 'networkidle' });
out('/voor/voorbeeld (dev)', await page.evaluate(() => [document.querySelector('h1')?.textContent, document.querySelector('meta[name="robots"]')?.content]));

// 8. Verdwenen zinnen en verboden woorden op alle pagina's.
const gone = ['Begin met één project', 'Vullen. Of gratis.', 'Daarna Europa', 'beste bureau van Europa'];
const forbidden = ['full-service', 'resultaatgericht', 'in één team', 'passie', 'op maat', 'ontzorgen', 'naar een hoger niveau', 'toonaangevend', 'nummer 1'];
for (const u of ['/', '/over-ons', '/cases', '/contact', '/diensten/bedrijfsfilm', '/voor/voorbeeld']) {
  await page.goto(BASE + u, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.querySelectorAll('details').forEach((d) => (d.open = true)));
  const t = await page.evaluate(() => document.body.innerText);
  const hits = [...gone, ...forbidden].filter((w) => t.toLowerCase().includes(w.toLowerCase()));
  out(`Tekstcheck ${u}`, { hits, dashes: (t.match(/[–—]/g) || []).length, brackets: t.match(/\[[^\]]*\]/g) || [] });
}
out('Fouten', errors);
await browser.close();
