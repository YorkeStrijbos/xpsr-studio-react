/*
 * Legt de computed styles van het hover-effect in de branche-index vast (.bi__media, .bi__name, .bi__line,
 * .bi__arrow), in rust en bij hover, voor de eerste rij. Gebruik: node scripts/bi-styles.mjs <uitvoer.json>
 */
import { chromium } from '@playwright/test';
import { writeFile } from 'node:fs/promises';

const out = process.argv[2] ?? 'screenshots/branches12/bi-styles.json';
const PROPS = ['clipPath', 'transitionProperty', 'transitionDuration', 'transitionTimingFunction', 'transform', 'opacity', 'position', 'inset', 'zIndex'];
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.addInitScript(() => sessionStorage.setItem('xpsr-seen', '1'));
await page.goto('http://localhost:5174/branches', { waitUntil: 'networkidle' });
const row = page.locator('.bi__row').first();
await row.scrollIntoViewIfNeeded();
const read = () =>
  page.evaluate((props) => {
    const r = document.querySelector('.bi__row');
    const pick = (sel) => {
      const cs = getComputedStyle(r.querySelector(sel));
      return Object.fromEntries(props.map((p) => [p, cs[p]]));
    };
    const after = getComputedStyle(r.querySelector('.bi__media'), '::after');
    return { media: pick('.bi__media'), mediaAfter: after.background.slice(0, 120), name: pick('.bi__name'), line: pick('.bi__line'), arrowStroke: getComputedStyle(r.querySelector('.bi__arrow')).stroke };
  }, PROPS);
await page.mouse.move(5, 5);
await page.waitForTimeout(700);
const rest = await read();
await row.hover();
await page.waitForTimeout(900);
const hover = await read();
await writeFile(out, JSON.stringify({ rest, hover }, null, 2));
console.log('opgeslagen', out);
await browser.close();
