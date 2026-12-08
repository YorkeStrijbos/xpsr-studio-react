/*
 * Controle van de feedbackronde van 8 december (hero, manifest, samenwerken), op de dev-server.
 * Screenshots op 1440x900 en 390x844 in screenshots/feedback/, plus:
 * één groen element in de hero, navknoppen pas na de hero, lengte van het manifest, contrast van de subtekst,
 * geen FAQ op de homepage en reduced motion. Gebruik: node scripts/check-feedback.mjs
 */
import { chromium } from '@playwright/test';
import { mkdir } from 'node:fs/promises';

const BASE = 'http://localhost:5174';
const OUT = 'screenshots/feedback';
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
await mkdir(OUT, { recursive: true });

/** Rustig naar een scrollpositie, zodat ScrollTrigger elke stap ziet. */
async function scrollTo(page, target) {
  for (let y = await page.evaluate(() => scrollY); Math.abs(y - target) > 250; y += Math.sign(target - y) * 250) {
    await page.evaluate((v) => window.scrollTo(0, v), y);
    await wait(30);
  }
  await page.evaluate((v) => window.scrollTo(0, v), target);
}
const topOf = (page, sel) => page.evaluate((s) => document.querySelector(s).getBoundingClientRect().top + scrollY, sel);

// Contrast van wit tegen de pixels achter een tekstkader (tekst onzichtbaar gemaakt): de 95e percentiel van de helderheid.
async function contrastBehind(page, sel, vw) {
  const box = await page.evaluate((s) => {
    const r = document.querySelector(s).getBoundingClientRect();
    return [r.left, r.top, r.width, r.height];
  }, sel);
  const h = await page.addStyleTag({ content: '.ch-hero__text{visibility:hidden!important}' });
  const png = await page.screenshot({ type: 'png' });
  await h.evaluate((n) => n.remove());
  return page.evaluate(
    async ({ b64, box, vw }) => {
      const img = new Image();
      img.src = `data:image/png;base64,${b64}`;
      await img.decode();
      const cv = Object.assign(document.createElement('canvas'), { width: img.width, height: img.height });
      const g = cv.getContext('2d');
      g.drawImage(img, 0, 0);
      const k = img.width / vw;
      const [x, y, w, hh] = box.map((v) => Math.round(v * k));
      const d = g.getImageData(x, y, w, hh).data;
      const f = (v) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
      const L = [];
      for (let i = 0; i < d.length; i += 4 * 7) L.push(0.2126 * f(d[i]) + 0.7152 * f(d[i + 1]) + 0.0722 * f(d[i + 2]));
      L.sort((a, b) => a - b);
      const p95 = L[Math.floor(L.length * 0.95)];
      return +(1.05 / (p95 + 0.05)).toFixed(2);
    },
    { b64: png.toString('base64'), box, vw },
  );
}

const browser = await chromium.launch();
const report = {};

for (const [name, viewport] of [['1440', { width: 1440, height: 900 }], ['390', { width: 390, height: 844 }]]) {
  const mobile = name === '390';
  const ctx = await browser.newContext({ viewport, isMobile: mobile, hasTouch: mobile });
  await ctx.addInitScript(() => sessionStorage.setItem('xpsr-seen', '1'));
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  await wait(1500);
  const r = (report[name] = { errors });

  // 1 Hero bovenaan: groene elementen in de hero en de navknoppen.
  await page.screenshot({ path: `${OUT}/${name}-01-hero.png` });
  r.greenInHero = await page.evaluate(() => {
    const G = 'rgb(179, 231, 176)';
    const hits = new Set();
    for (const el of document.querySelectorAll('.ch-hero *')) {
      const cs = getComputedStyle(el);
      const b = el.getBoundingClientRect();
      if (!b.width || cs.visibility === 'hidden' || +cs.opacity === 0) continue;
      const green = [cs.color, cs.backgroundColor, cs.borderTopColor, cs.borderBottomColor].includes(G);
      // Tekstkleur telt alleen als het element zelf tekst toont.
      const textOnly = cs.color === G && ![cs.backgroundColor, cs.borderTopColor, cs.borderBottomColor].includes(G);
      if (!green || (textOnly && !el.textContent.trim())) continue;
      hits.add(el.closest('a,button') ?? el);
    }
    return [...hits].map((e) => e.textContent.trim().slice(0, 40));
  });
  const late = () => page.evaluate(() => [...document.querySelectorAll('.nav__late')].map((e) => +getComputedStyle(e).opacity));
  const toggle = () => page.evaluate(() => getComputedStyle(document.querySelector('.nav__toggle')).display !== 'none' && +getComputedStyle(document.querySelector('.nav__toggle')).opacity);
  r.navInHero = { late: await late(), menu: await toggle() };
  r.heroSubContrast = [];
  for (const t of [0, 2, 4, 6, 8]) {
    await page.evaluate((t) => {
      const v = document.querySelector('.ch-hero video');
      if (v) {
        v.pause();
        v.currentTime = t;
      }
    }, t);
    await wait(500);
    r.heroSubContrast.push(await contrastBehind(page, '.ch-hero__sub', viewport.width));
  }
  await page.evaluate(() => document.querySelector('.ch-hero video')?.play());

  // Net na de hero: de knoppen zijn er.
  const heroEnd = await page.evaluate(() => document.querySelector('.ch-hero__card').getBoundingClientRect().bottom + scrollY);
  await scrollTo(page, heroEnd - 40);
  await wait(700);
  // Scrollen naar beneden verbergt de nav; even omhoog haalt hem terug.
  await page.evaluate(() => window.scrollBy(0, -10));
  await wait(700);
  await page.screenshot({ path: `${OUT}/${name}-02-na-hero.png` });
  r.navAfterHero = { late: await late(), menu: await toggle() };

  // 2 Showreel.
  await scrollTo(page, (await topOf(page, '#reel')) - 40);
  await wait(1200);
  await page.screenshot({ path: `${OUT}/${name}-03-showreel.png` });

  // 3 Manifest: drie stellingen en het slot.
  const mf = await page.evaluate(() => {
    const el = document.querySelector('.mf');
    const spacer = el.querySelector('.pin-spacer') ?? el;
    return { top: el.getBoundingClientRect().top + scrollY, h: spacer.getBoundingClientRect().height, vh: innerHeight };
  });
  r.manifestScreens = +(mf.h / mf.vh).toFixed(2);
  const stops = mobile
    ? await page.evaluate(() => [...document.querySelectorAll('.mf__item')].map((it) => { const b = it.getBoundingClientRect(); return Math.round(b.top + scrollY + b.height / 2 - innerHeight / 2); }))
    : [0.6, 1.6, 2.6, 3.4].map((u) => Math.round(mf.top + (u / 3.5) * (mf.h - mf.vh)));
  for (let i = 0; i < stops.length; i++) {
    await scrollTo(page, stops[i]);
    await wait(i === stops.length - 1 ? 2000 : 1200);
    await page.screenshot({ path: `${OUT}/${name}-04-manifest-${i + 1}.png` });
  }
  r.turn = await page.evaluate(() => ({
    words: [...document.querySelectorAll('.mf__t')].map((t) => getComputedStyle(t).visibility),
    rec: getComputedStyle(document.querySelector('.mf__rec')).visibility,
    bloom: getComputedStyle(document.querySelector('.mf__bloom')).transform,
  }));

  // 5 Samenwerken: voor en na het naadloos-effect.
  const tg = await topOf(page, '#tg-title');
  await scrollTo(page, tg - viewport.height * 0.9);
  await wait(400);
  const seam = () => page.evaluate(() => [...document.querySelectorAll('.seam__half')].map((h) => new DOMMatrix(getComputedStyle(h).transform).m41));
  r.seamBefore = await seam();
  await page.evaluate((y) => window.scrollTo(0, y), tg - viewport.height * 0.4);
  // De kop komt eerst in beeld; de naad gaat pas na 0,5 s dicht.
  await wait(450);
  await page.screenshot({ path: `${OUT}/${name}-05-samenwerken-voor.png` });
  await wait(1300);
  await page.screenshot({ path: `${OUT}/${name}-06-samenwerken-na.png` });
  r.seamAfter = await seam();

  // Slot-CTA.
  await scrollTo(page, (await topOf(page, '.ft__closing')) - 80);
  await wait(900);
  await page.screenshot({ path: `${OUT}/${name}-07-slot-cta.png` });

  // Geen FAQ op de homepage.
  r.faq = await page.evaluate(() => ({
    section: !!document.querySelector('#vragen'),
    ld: [...document.querySelectorAll('script[type="application/ld+json"]')].some((s) => s.textContent.includes('FAQPage')),
  }));

  // Over ons, hero.
  await page.goto(BASE + '/over-ons', { waitUntil: 'networkidle' });
  await wait(1200);
  await page.screenshot({ path: `${OUT}/${name}-08-over-ons.png` });
  await ctx.close();
}

// Reduced motion: geen gloedbeweging, geen naad-animatie, het slot staat er meteen.
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  await ctx.addInitScript(() => sessionStorage.setItem('xpsr-seen', '1'));
  const page = await ctx.newPage();
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  await wait(1000);
  const glow = await page.evaluate(() => getComputedStyle(document.querySelector('.ch-hero__glow span')).animationName);
  await page.evaluate(() => document.querySelector('.mf__item--turn').scrollIntoView({ block: 'center' }));
  await wait(150);
  const turn = await page.evaluate(() => [...document.querySelectorAll('.mf__t')].map((t) => getComputedStyle(t).visibility + '/' + getComputedStyle(t).opacity));
  await page.evaluate(() => document.querySelector('#tg-title').scrollIntoView({ block: 'center' }));
  await wait(100);
  const seam = await page.evaluate(() => [...document.querySelectorAll('.seam__half')].map((h) => new DOMMatrix(getComputedStyle(h).transform).m41));
  report.reduced = { glow, turn, seam };
  await page.screenshot({ path: `${OUT}/reduced-samenwerken.png` });
  await ctx.close();
}
await browser.close();
console.log(JSON.stringify(report, null, 1));
