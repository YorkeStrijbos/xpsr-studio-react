# XPSR Studio website

Vite + React 19 + React Router 7 + GSAP + Lenis. Dev: `npm run dev` (localhost:5174). Preview: `npm run deploy` (GitHub Pages).
Ontwerp: `docs/DESIGN.md`. Plan en voortgang: `docs/redesign-plan.md`.

## Positionering
- XPSR is een **content- en marketingbureau voor alle branches**: het bedenkt, maakt, verspreidt en meet (strategie, film, foto, social, advertenties).
- Industrie, **VCA en drone** zijn troeven, maar horen op `/branche/industrie` en `/branche/bouw` (`src/content/branches.js`, veld `onSite`), niet in de kern van de homepage. Op de homepage staat VCA alleen in de Industrie-kaart, FAQ 7 en de trust-regel bij Over XPSR.
- "Draaidag" is geen knop of kop meer; op de homepage alleen in de regel onder Vastleggen en in FAQ 6.

## Primaire CTA
- Eén bron: `src/config/cta.js` (`CTA_PRIMARY`: label "Plan een gratis contentscan", labelKort "Gratis contentscan", href `/contact?onderwerp=contentscan`, microcopy). Elke primaire knop leest daaruit.
- Secundair overal: "Bekijk de reel" (outline, `CTA_SECONDARY`).

## Rood
Rood (`--red`) alleen voor: REC- en live-indicatoren (REC-stip in de zoeker, cursor), de primaire CTA, de doorhaling in "Geen bedrijfsfilmpje", de garantieband en het rood-zwarte vlak van "Lichten aan" (op verzoek, ook in het laatste frame). Alle koppen off-white, ook het laatste woord (`Accent` kleurt niet meer). Controle: `node scripts/check-brief.mjs`.

## Vlakken
- Zwart is de basis. Witte secties (`.is-paper`, tokens omgekeerd): Aanpak, Samenwerken en Over XPSR (`--cream` is wit). De REC-knop in de footer is weg; de eind-CTA is een gewone primaire knop.
- Hero: eerst de reel schermvullend, daarna vliegen de letters binnen; de zoom door de letters duurt kort (zie `HeroZoom.jsx`).

## Copy
- Homepage-copy in `src/content/home.js`, cases in `src/data/cases.js`.
- Geen em dashes of en dashes als gedachtestreepje. "Eén/één" met accenten als het 1 betekent; in hoofdletters ÉÉN (schrijf "Één" waar de tekst in hoofdletters getoond wordt).
- Geen verzonnen cijfers, resultaten, quotes of prijzen. `[IN TE VULLEN]` en andere `[...]`-velden worden nooit getoond (`filled()` in `src/data/cases.js`).
- Ontbreekt beeld: geen leeg kader; element verbergen.

## Controle
- `node scripts/screenshots.mjs --out screenshots/<naam>`: screenshots per sectie (1440 en 390) en `audit.json` (contrast, overflow, console).
- `node scripts/check-brief.mjs`: brief-checks (draaidag, VCA, CTA's, rood, lege kaders, timecode, hero-frames).
