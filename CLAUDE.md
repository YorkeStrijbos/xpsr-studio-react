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
- Hero: alleen de video (`public/media/hero-reel.mp4`, uit eigen videoclips), label, grote kop linksonder, direct daaronder de tekst en de knop.

## Toon
- Kort, eigenwijs, met een mening. Spreek de lezer aan met "je"; "jullie" alleen voor het bedrijf van de lezer als geheel.
- Verboden in zichtbare tekst: full-service, resultaatgericht, in één team, passie, op maat, ontzorgen, naar een hoger niveau, toonaangevend.
- Nergens "de beste" of "nummer 1" als feit. Ambitie mag, als ambitie geformuleerd ("We willen het beste bureau van Europa worden").

## Verloop
- Palet: zwart #0B0B0B · nachtrood #1A0508 · karmijn #5E0B14 · XPSR-rood #CA2B39 · gloed #E4572E · amber #F2A65A · licht #F6E7D2 · crème #EEE9E1.
- Verloop alleen in: het manifest (`clean/Manifest.jsx`, scroll-gekoppeld: zwart, karmijn linksonder, rood met tweede gloed rechtsboven, gloed en amber onderin, warm en vol met een donker vlak achter de tekst, dan een bloei naar #F6E7D2), het begin van "Wat we doen" (#F6E7D2 naar crème binnen 40%), de doel-tabs (eigen verloop per tab, crossfade 600 ms), de garantiekaart en de footer (`FluidGlow`). Hero, logo's, cases en FAQ blijven rustig.
- Over elk verloop korrel (`.fx-grain`, SVG-ruis op 7%, overlay). Alleen opacity en transform animeren, nooit blur. Reduced motion: vaste standen.
- Tekst op een verloop: contrast minstens 4.5:1 (`node scripts/check-manifest.mjs` meet het tegen de echte pixels).

## Copy
- Homepage-copy in `src/content/home.js`, dienstpagina's in `src/content/diensten.js`, cases in `src/data/cases.js`.
- Geen em dashes of en dashes als gedachtestreepje. "Eén/één" met accenten als het 1 betekent.
- Geen verzonnen cijfers, resultaten, quotes of prijzen. `[IN TE VULLEN]` en andere `[...]`-velden worden nooit getoond (`filled()` in `src/data/cases.js`).
- Ontbreekt beeld: geen leeg kader; element verbergen.

## SEO
- Prerendering: `npm run build:seo` (vite build + `scripts/prerender.mjs`) zet elke route als statische HTML in `dist/`, plus `sitemap.xml`. `npm run deploy` doet dit ook. Nieuwe route? Voeg hem toe aan de lijst in het prerender-script. AI-crawlers voeren geen JavaScript uit.
- Per pagina: precies één H1, een H2 per sectie, een eigen title en meta description via `usePageTitle` (zet ook canonical en Open Graph). Domein in `src/config/site.js`.
- Dienstpagina's: één template (`pages/Dienst.jsx`): H1, eerste alinea met direct antwoord, Wat je krijgt, Zo gaat het, Wat het kost (alleen met een echte prijs), case, drie vragen, primaire knop.
- JSON-LD (`src/lib/schema.js`, `components/JsonLd.jsx`): ProfessionalService op de homepage, Service op dienstpagina's, FAQPage bij vragen, VideoObject bij de reel. Geen velden met [IN TE VULLEN].
- Elke afbeelding een beschrijvende Nederlandse alt-tekst. `public/robots.txt` blokkeert geen AI-crawlers.

## Controle
- `node scripts/screenshots.mjs --out screenshots/<naam>`: screenshots per sectie (1440 en 390) en `audit.json` (contrast, overflow, console).
- `node scripts/check-brief.mjs`: verboden onderdelen, rood, hoofdletters, hero-inhoud en -frames, CTA's, `[...]`, lege kaders.
- `node scripts/check-round.mjs`: verboden woorden, gedachtestreepjes, H1/title/description/canonical per pagina, JSON-LD, links en preview in "Wat we doen", doel-tabs.
- `node scripts/check-manifest.mjs`: manifest per stelling (screenshots en contrast).
