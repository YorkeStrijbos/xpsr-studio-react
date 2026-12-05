# XPSR Studio website

Vite + React 19 + React Router 7 + GSAP + Lenis. Dev: `npm run dev` (localhost:5174). Preview: `npm run deploy` (GitHub Pages).
Plan en voortgang: `docs/redesign-plan.md`. Dit bestand is leidend voor het designsysteem (`docs/DESIGN.md` beschrijft een oudere versie).

## Positionering
- XPSR is een **content- en marketingbureau voor alle branches**: het bedenkt, maakt, verspreidt en meet (strategie, film, foto, social, advertenties).
- Industrie, **VCA en drone** zijn troeven, maar horen op `/branche/industrie` en `/branche/bouw` (`src/content/branches.js`, veld `onSite`). Op de homepage staat VCA alleen bij Industrie, in FAQ 7 en in de regel onder Over XPSR.
- "Draaidag" is geen knop of kop; op de homepage alleen in de rij Social content en in FAQ 6.

## Primaire CTA
- Eén bron: `src/config/cta.js` (`CTA_PRIMARY`: label "Plan een gratis contentscan", labelKort "Gratis contentscan", href `/contact?onderwerp=contentscan`, microcopy). Elke primaire knop leest daaruit. "Plan een draaidag" bestaat niet meer als knop of kop.

## Designsysteem (rustig en clean, opbouw naar identia.com; geen teksten, beelden, kleuren of vormen van identia)
- **Kleur:** zwart #0B0B0B (basis), off-white #EDE8DF (tekst op zwart), crème #EEE9E1 met #141414 (lichte secties, `.on-cream`), grijs #8B857E (tweede regels; kleine grijze tekst op crème #645F58 voor contrast). Rood #CA2B39 alleen voor de REC-stip, de primaire knoppen, de doorhaling in de statement-kop en de vloeiende rood-zwarte gloed (`components/FluidGlow.jsx`) achter de slot-CTA/footer en in de garantiekaart.
- **Letters:** één grotesk (Geist) voor alles, 400 of 500, koppen in zinsletters, nooit hoofdletters. Anton (`--font-wordmark`) alleen voor het XPSR-woordmerk in de footer.
- **Koppen in twee tinten** (`.head2`, `components/clean/Head2.jsx`): eerste zin hoofdkleur, tweede grijs; clamp 40 tot 72px, regelafstand 1.05, hooguit drie regels.
- **Labels** (`.lbl`): klein, mono, hoofdletters, 0.08em. Geen kader of hoekjes.
- **Containers:** hero, reel en cases als afgeronde kaarten, 8px van de rand, radius 20px. De footer heeft geen panelen: sitemap, woordmerk en juridische regel staan in witte tekst direct op de gloed. Andere secties zonder kaders, minstens 160px verticale ruimte (96px mobiel).
- **Scheidingen:** haarlijnen 1px op 10%. Geen boxen of gekleurde vlakken als scheiding.
- **Knoppen:** 40px hoog, radius 10px. Primair rood met witte REC-stip; secundair op zwart #1E1E1E; op crème zwart met crème tekst.
- **Beweging:** rustig. Koppen per regel van grijs naar hun kleur (`motion/clean.js`). Geen eigen cursor, geen marquees, geen HUD of camera-overlay, geen video in letters, geen grote REC-knop.
- Homepage-componenten: `src/components/clean/`, stijlen `src/styles/clean.css`.
- Hero: alleen de video (`public/media/hero-reel.mp4`, uit eigen videoclips), geen labels of eyebrow; grote kop linksonder, direct boven de tekst en de knop.

## Copy
- Homepage-copy in `src/content/home.js`, cases in `src/data/cases.js`.
- Geen em dashes of en dashes als gedachtestreepje. "Eén/één" met accenten als het 1 betekent.
- Geen verzonnen cijfers, resultaten, quotes of prijzen. `[IN TE VULLEN]` en andere `[...]`-velden worden nooit getoond (`filled()` in `src/data/cases.js`).
- Ontbreekt beeld: geen leeg kader; element verbergen.

## Controle
- `node scripts/screenshots.mjs --out screenshots/<naam>`: screenshots per sectie (1440 en 390) en `audit.json` (contrast, overflow, console).
- `node scripts/check-brief.mjs`: verboden onderdelen, rood, hoofdletters, hero-inhoud en -frames, CTA's, draaidag/VCA, `[...]`, lege kaders.
