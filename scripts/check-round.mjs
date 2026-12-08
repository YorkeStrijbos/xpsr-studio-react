/*
 * Controle van de ronde "mening, verloop, SEO" (5 december), op de dev-server.
 * Verboden woorden, [..], gedachtestreepjes, links in "Wat we doen" (bestaande pagina's, preview alleen met media,
 * zichtbare focus), één H1 en eigen title/description per pagina,
 * geldige JSON-LD. Gebruik: node scripts/check-round.mjs
 */
import { chromium } from '@playwright/test';
import { SERVICE_LINKS } from '../src/config/services.js';

const BASE = 'http://localhost:5174';
const FORBIDDEN = ['full-service', 'resultaatgericht', 'in één team', 'passie', 'op maat', 'ontzorgen', 'naar een hoger niveau', 'toonaangevend', 'nummer 1'] // "de beste" alleen als feit verboden; handmatig gecontroleerd;
const PAGES = ['/', '/cases', '/over-ons', '/contact', '/branches/industrie', '/branches/bouw', '/diensten/bedrijfsfilm', '/diensten/wervingsvideo', '/diensten/social-media-uitbesteden', '/diensten/advertenties', '/diensten/fotografie', '/diensten/drone', '/diensten/eventvideo', '/diensten/ai-productbeelden', '/diensten', '/branches', '/marketingbureau-harderwijk'];

const browser = await browser_();
async function browser_() {
  return chromium.launch();
}
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
await ctx.addInitScript(() => sessionStorage.setItem('xpsr-seen', '1'));
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));

const seen = { titles: new Set(), descriptions: new Set() };
for (const p of PAGES) {
  await page.goto(BASE + p, { waitUntil: 'networkidle' });
  await page.waitForTimeout(600);
  await page.evaluate(() => document.querySelectorAll('details').forEach((d) => (d.open = true)));
  const r = await page.evaluate((forbidden) => {
    const text = document.body.innerText;
    // Letterlijk uit de brief van 8 december, op verzoek van XPSR: daar mogen "passie" en "op maat" staan.
    const ALLOW = ['met passie en liefde voor wat je doet', 'drie vormen, altijd op maat', 'we werken op maat en sluiten naadloos aan'];
    const low = ALLOW.reduce((t, a) => t.split(a).join(''), text.toLowerCase());
    const ld = [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => {
      try {
        const d = JSON.parse(s.textContent);
        return d['@type'];
      } catch (e) {
        return `FOUT: ${e.message}`;
      }
    });
    // "de beste" mag alleen als ambitie ("het beste bureau van Europa worden").
    const hits = forbidden.filter((w) => low.includes(w));
    return {
      h1: document.querySelectorAll('h1').length,
      title: document.title,
      description: document.querySelector('meta[name="description"]')?.content,
      canonical: document.querySelector('link[rel="canonical"]')?.href,
      og: document.querySelector('meta[property="og:image"]')?.content,
      forbidden: hits,
      brackets: text.match(/\[[^\]]*\]/g) || [],
      dashes: (text.match(/[–—]/g) || []).length,
      ld,
      imgNoAlt: [...document.querySelectorAll('img')].filter((i) => !i.hasAttribute('alt')).length,
    };
  }, FORBIDDEN);
  const dupe = seen.titles.has(r.title) || seen.descriptions.has(r.description);
  seen.titles.add(r.title);
  seen.descriptions.add(r.description);
  console.log(p, JSON.stringify({ ...r, uniek: !dupe }));
}

// Wat we doen: links, preview en focus.
await page.goto(BASE + '/', { waitUntil: 'networkidle' });
const links = await page.$$eval('.wd__link', (as) => as.map((a) => ({ text: a.textContent, href: a.getAttribute('href') })));
const bad = links.filter((l) => !PAGES.includes(l.href.split('#')[0]) && l.href !== '/#wat-we-doen');
console.log('Wat we doen: links', links.length, 'naar onbestaande pagina:', bad);
for (const l of links.slice(0, 9)) {
  const el = page.locator('.wd__link', { hasText: l.text }).first();
  await el.scrollIntoViewIfNeeded();
  await el.hover();
  await page.waitForTimeout(350);
  const on = await page.$eval('.wd__preview', (p) => p.classList.contains('is-on')).catch(() => false);
  const expect = !!SERVICE_LINKS[l.text]?.media;
  if (on !== expect) console.log('  preview klopt niet voor', l.text, { on, expect });
}
await page.mouse.move(5, 5);
const focus = await page.evaluate(() => {
  const a = document.querySelector('.wd__link');
  a.focus();
  const cs = getComputedStyle(a);
  return `${cs.outlineStyle} ${cs.outlineWidth}`;
});
console.log('Focusstijl link:', focus);

// Kies je doel wordt gecontroleerd in scripts/check-groen.mjs.
console.log('Fouten:', errors);
await browser.close();
