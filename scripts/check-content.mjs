/*
 * Tijdelijke inhoud per pagina (8 december): alles met check (controleren), dummy (verzonnen voorbeeld) of
 * [IN TE VULLEN] in de databestanden. Zie src/data/flags.ts.
 * Gebruik: npm run check:content            overzicht
 *          npm run check:content -- --strict faalt (exit 1) als er dummy-items zijn (gebruikt door de productiebuild)
 */
import { CASES } from '../src/data/cases.ts';
import { TEAM } from '../src/data/team.ts';
import { ABOUT_PAGE } from '../src/content/about.js';
import { CONTACT_FLOW } from '../src/content/contact.js';
import * as HOME from '../src/content/home.js';
import { SECTORS_DATA } from '../src/data/sectors.ts';
import { SERVICES } from '../src/data/services.ts';
import { CONTACT_ENDPOINT } from '../src/config/contact.ts';

const strict = process.argv.includes('--strict');
const TBD = /\[IN TE VULLEN[^\]]*\]/;
const short = (v) => {
  const t = typeof v === 'string' ? v : Array.isArray(v?.text) ? v.text.join(' · ') : (v?.text ?? v?.label ?? JSON.stringify(v));
  return String(t).replace(/\s+/g, ' ').slice(0, 90);
};

/** Loopt een waarde door en verzamelt { kind, path, text }. */
function walk(v, path, out) {
  if (v == null) return out;
  if (typeof v === 'string') {
    if (TBD.test(v)) out.push({ kind: 'in te vullen', path, text: short(v) });
    return out;
  }
  if (Array.isArray(v)) {
    v.forEach((x, i) => walk(x, `${path}[${i}]`, out));
    return out;
  }
  if (typeof v === 'object') {
    if (v.dummy) out.push({ kind: 'dummy', path, text: short(v.value != null ? `${v.pre ?? ''}${v.value}${v.suffix ?? ''} ${v.label}` : v) });
    else if (v.check) out.push({ kind: 'check', path, text: short(v.value != null ? `${v.pre ?? ''}${v.value}${v.suffix ?? ''} ${v.label}` : v.src ? `portret ${v.src}` : v) });
    if (v.dummy || v.check) {
      // Ook geneste [IN TE VULLEN] binnen een gemarkeerd item meenemen.
      if (typeof v.text === 'string' && TBD.test(v.text)) out.push({ kind: 'in te vullen', path, text: short(v.text) });
      return out;
    }
    for (const [k, x] of Object.entries(v)) walk(x, path ? `${path}.${k}` : k, out);
  }
  return out;
}

// Alleen de eigen velden van een case (niet de aliassen, die zouden alles dubbel tellen).
const CASE_KEYS = ['client', 'sector', 'title', 'services', 'result', 'outcome', 'intro', 'year', 'question', 'steps', 'made', 'results', 'quote'];
const pages = [
  ['/ (homepage)', walk({ HERO: HOME.HERO, PROOF: HOME.PROOF, TOGETHER: HOME.TOGETHER, CLOSING: HOME.CLOSING, FOOTER: HOME.FOOTER }, '', [])],
  ['Portretten (homepage, over ons, contact, slot-CTA)', walk(TEAM, 'team', [])],
  ['/over-ons', walk(ABOUT_PAGE, '', [])],
  ['/contact', walk({ CONTACT_FLOW, CONTACT_ENDPOINT }, '', [])],
  // Branchevragen (eigen of de algemene) staan live maar zijn nog niet definitief: check.
  ...SECTORS_DATA.map((s) => [
    `/branches/${s.slug}`,
    [...walk(s, '', []), ...(s.faq.length ? s.faq : HOME.FAQ.items).filter((f) => !/\[IN TE VULLEN/.test(f.a)).map((f, i) => ({ kind: 'check', path: `faq[${i}]`, text: short(f.q) }))],
  ]),
  ...SERVICES.map((s) => [`/diensten/${s.slug}`, walk(s, '', [])]),
  ...CASES.map((c) => [`/cases/${c.slug}${c.placeholder ? ' (placeholder, noindex)' : ''}`, walk(Object.fromEntries(CASE_KEYS.map((k) => [k, c[k]])), '', [])]),
];

const totals = { check: 0, dummy: 0, 'in te vullen': 0 };
for (const [page, items] of pages) {
  if (!items.length) continue;
  console.log(`\n${page}`);
  for (const it of items) {
    totals[it.kind]++;
    console.log(`  ${it.kind.padEnd(12)} ${it.path.padEnd(26)} ${it.text}`);
  }
}
console.log(`\nTotaal: ${totals.check} controleren, ${totals.dummy} dummy, ${totals['in te vullen']} in te vullen.`);
if (strict && totals.dummy > 0) {
  console.error(`\nProductiebuild geweigerd: er staan nog ${totals.dummy} dummy-items op de site (verzonnen cijfers en quotes).`);
  process.exit(1);
}
