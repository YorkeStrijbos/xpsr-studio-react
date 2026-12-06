# XPSR Studio website

Vite + React 19 + React Router 7 + GSAP + Lenis. Dev: `npm run dev` (localhost:5174). Preview: `npm run deploy` (GitHub Pages).
Plan en voortgang: `docs/redesign-plan.md`. Dit bestand is leidend voor het designsysteem (`docs/DESIGN.md` beschrijft een oudere versie).

## Positionering
- XPSR is een **content- en marketingbureau voor alle branches**: het bedenkt, maakt, verspreidt en meet (strategie, film, foto, social, advertenties).
- Industrie, **VCA en drone** zijn troeven, maar horen op `/branches/industrie` en `/branches/bouw` (`src/data/sectors.ts`, veld `why`). Op de homepage staat VCA bij Industrie, in FAQ 7, in de regel onder Over XPSR en in de USP's onder de cijfers (op verzoek, 6 december).
- "Draaidag" is geen knop of kop; op de homepage alleen in de rij Social content en in FAQ 6.

## Primaire CTA
- Eén bron: `src/config/cta.js` (`CTA_PRIMARY`: label "Plan een gratis contentscan", labelKort "Gratis contentscan", href `/contact?onderwerp=contentscan`, microcopy). Elke primaire knop leest daaruit. "Plan een draaidag" bestaat niet meer als knop of kop.

## Groen = klikbaar
- XPSR-groen #B3E7B0 (`--green`) staat alleen op klikbare dingen: knoppen, links bij hover, actieve keuzes, focusringen (2px, 3px afstand) en voortgangsbalken. Verder nergens groen.
- Knoppen via `components/Btn.jsx`. Primair: groene pil (48px), zwarte tekst en een zwarte REC-stip die pulseert; hover laat de stip groeien tot een pijl, rolt het label en geeft een groene gloed; op desktop beweegt hij max. 6px mee. Op crème omgekeerd (zwart met groen). Secundair: transparant met groene rand (op crème #141414).
- Rood (#CA2B39 en de verloopkleuren) alleen nog in de verlopen: manifest, doelpanelen, garantiekaart en footergloed. Geen rode knoppen.
- Boven video's (`data-cursor="kijk"`) een klein groen pilletje "▶ Kijk" (`components/VideoCursor.jsx`).

## Sector (de site past zich aan)
- `lib/sector.jsx`: sector uit ?sector=, een bezoek aan /branche/:slug, of localStorage; anders "alle". De geprerenderde HTML is altijd "alle".
- De sector bepaalt het label en de H1 in de hero (`HERO.heads` in `content/home.js`, clip via `HERO.clips`), de actieve reel-chip (`REEL_FOR_SECTOR` in `config/reels.js`), de volgorde van de doelen (`ORDER` in `config/goals.js`) en de volgorde van de cases (`bySector` in `data/cases.ts`).

## Cijfers onder de hero
- `PROOF.facts` in `content/home.js`: waarde, achtervoegsel, label en link naar het bewijs. Ze lopen op (1,8 s, easeOutExpo, 150 ms per kolom) zodra de rij voor 40% in beeld is. De eindwaarde staat altijd in de HTML (visueel verborgen span); alleen een aria-hidden span telt. Een cijfer met [IN TE VULLEN] wordt niet getoond.

## Databestanden
- `src/data/cases.ts`: cases met slug, client, sector, title, services, media, result en placeholder. Beeld alleen als het echt bij die klant hoort; zonder beeld een titelkaart (`blocks/TitleCard.jsx`). placeholder: true = tijdelijk beeld of tekst: noindex, niet in de sitemap, achteraan gesorteerd.
- Werk: de zwevende wall (`components/CasesWall.jsx`, op /cases en /branches) toont alle cases als tegels op drie dieptes (scroll-parallax, muis), beeld of titelkaart, filter op branche (?branche=) laat de match oplichten. Hoogte groeit mee met het aantal cases. Op /cases kan ook "Lijst" (`blocks/CasesFilter.jsx`: vier groot, drie kolommen, Toon meer).
- `src/data/prospects.ts`: persoonlijke pagina's /voor/:slug (noindex, niet in de sitemap). Het voorbeeld werkt alleen in development.
- Showreel: geen pin; de kaart groeit mee met de scroll tot zijn volle maat, met zwarte randen rondom.
- `src/config/reels.js`: chips (starttijden in de hoofdreel), Social-feed en "Ruw vs. XPSR"-paren; zonder data verborgen. Met ?demo=1 in development voorbeelddata.
- `src/config/goals.js`: de negen doelen en de volgorde per sector.

## Designsysteem (rustig en clean, opbouw naar identia.com; geen teksten, beelden, kleuren of vormen van identia)
- **Kleur:** zwart #0B0B0B (basis), off-white #EDE8DF (tekst op zwart), crème #EEE9E1 met #141414 (lichte secties, `.on-cream`), grijs #8B857E (tweede regels; kleine grijze tekst op crème #645F58 voor contrast). Rood alleen in de verlopen (zie Groen = klikbaar).
- **Letters:** één grotesk (Geist) voor alles, 400 of 500, koppen in zinsletters, nooit hoofdletters. Anton (`--font-wordmark`) alleen voor het XPSR-woordmerk in de footer.
- **Koppen in twee tinten** (`.head2`, `components/clean/Head2.jsx`): eerste zin hoofdkleur, tweede grijs; clamp 40 tot 72px, regelafstand 1.05, hooguit drie regels.
- **Labels** (`.lbl`): klein, mono, hoofdletters, 0.08em. Geen kader of hoekjes.
- **Containers:** hero, reel en cases als afgeronde kaarten, 8px van de rand, radius 20px. De footer heeft geen panelen: sitemap, woordmerk en juridische regel staan in witte tekst direct op de gloed. Andere secties zonder kaders, minstens 160px verticale ruimte (96px mobiel).
- **Scheidingen:** haarlijnen 1px op 10%. Geen boxen of gekleurde vlakken als scheiding.
- **Knoppen:** zie Groen = klikbaar.
- **Beweging:** rustig. Koppen per regel van grijs naar hun kleur (`motion/clean.js`). Geen eigen cursor, geen marquees, geen HUD of camera-overlay, geen video in letters, geen grote REC-knop.
- Homepage-componenten: `src/components/clean/`, stijlen `src/styles/clean.css`.
- Hero: alleen de video (`public/media/hero-reel.mp4`, uit eigen videoclips), label, grote kop linksonder, direct daaronder de tekst en de knop.

## Toon
- Kort, eigenwijs, met een mening. Spreek de lezer aan met "je"; "jullie" alleen voor het bedrijf van de lezer als geheel.
- Verboden in zichtbare tekst: full-service, resultaatgericht, in één team, passie, op maat, ontzorgen, naar een hoger niveau, toonaangevend.
- Nergens "de beste" of "nummer 1" als feit. Ambitie mag, als ambitie geformuleerd ("We willen het beste bureau van Europa worden").

## Verloop
- Palet: zwart #0B0B0B · nachtrood #1A0508 · karmijn #5E0B14 · XPSR-rood #CA2B39 · gloed #E4572E · amber #F2A65A · licht #F6E7D2 · crème #EEE9E1.
- Verloop alleen in: het manifest (`clean/Manifest.jsx`: een eigen, constant bewegende rood-zwarte gloed van vijf vlekken, los van de scroll, met een zacht verloop van links voor de leesbaarheid; alleen het slot hangt aan de scroll: een bloei naar #F6E7D2), direct onder de hero (`FluidGlow` in `clean/Proof.jsx`, gedempt, niet over de hero heen), het begin van "Wat we doen" (#F6E7D2 naar crème binnen 40%), de doel-tabs (eigen verloop per tab, crossfade 600 ms), de garantiekaart en de footer (`FluidGlow`). Hero, logo's, cases en FAQ blijven rustig.
- Over elk verloop korrel (`.fx-grain`, SVG-ruis op 7%, overlay). Alleen opacity en transform animeren, nooit blur. Reduced motion: vaste standen.
- Tekst op een verloop: contrast minstens 4.5:1 (`node scripts/check-manifest.mjs` meet het tegen de echte pixels).

## Copy
- Homepage-copy in `src/content/home.js`, dienstpagina's in `src/content/diensten.js`, cases in `src/data/cases.js`.
- Geen em dashes of en dashes als gedachtestreepje. "Eén/één" met accenten als het 1 betekent.
- Geen verzonnen cijfers, resultaten, quotes of prijzen. `[IN TE VULLEN]` en andere `[...]`-velden worden nooit getoond (`filled()` in `src/data/cases.js`).
- Ontbreekt beeld: geen leeg kader; element verbergen.

## Menu en routes
- Elke link in het menu is een eigen pagina: /diensten en /branches (`pages/Overview.jsx`), /cases, /over-ons, /contact. Geen ankers naar de homepage.
- Dienstpagina's: /diensten/:slug (`pages/Dienst.jsx`). Branchepagina's: /branches/:slug (`pages/Branche.jsx`). Het oude /branche/:slug stuurt door (in de app en als statische pagina na de prerender).

## Diensten en branches (één bron)
- `src/data/services.ts`: alle diensten (hoofdstuk, belofte, prijs, media, SEO, intro, wat je krijgt, in het kort, combineer met, afsluiter), de hoofdstukken, "Eén draaidag, uitgepakt", de tijdlijn en de vragen van /diensten.
- `src/data/sectors.ts`: twaalf branches (shortName voor de index en de sector-keuze, featured = op de homepage, hero-zin max 46 tekens = H1 op de branchepagina én in de hero van de homepage, sub, stellingen, diensten in volgorde = de matrix, een regel per dienst, waarom wij, vragen, afsluiter, media met placeholder-vlag). Zinnen die het aantal noemen rekenen het uit (`countWord`).
- Branche-index (`blocks/BrancheIndex.jsx`): het hover-effect (sluiter, rollende naam, groene pijl, "Bekijk") niet aanpassen; controleer met `node scripts/bi-styles.mjs`. Video's laden pas bij de eerste hover of focus; zonder beeld een verloop uit het lichtpalet.
- Homepage-zin, homepage-kolommen, overzichtspagina's, detailpagina's, footer, sitemap en JSON-LD lezen hieruit.
- Een bezoek aan /branches/:slug zet de sector (zelfde localStorage-key als de keuze in de hero); de knop daar draagt ?sector= mee en het formulier vult de branche in.
- Blokken in `src/components/blocks/`: IndexList (indexrijen met cursor-preview), Unpacked, Process, WordReveal, CaseCard, CasesFilter, BrancheIndex, Closing.
- Per pagina hooguit één homepage-sectie hergebruiken; mono-labels minimaal 12px.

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
- `node scripts/check-cijfers.mjs`: cijferrij onder de hero (voor, tijdens, na; vaste breedte; reduced motion).
- `node scripts/check-branches12.mjs`: branche-index en werk-sectie (screenshots 1440/1280/390, naam en hero-zin op één regel, geen video voor de hover, filter en Toon meer).
- `node scripts/check-pages.mjs`: dienst- en branchepagina's (screenshots, hover, H1, sector, reduced motion).
- `node scripts/check-groen.mjs`: groen alleen op klikbaar, sectorlogica, showreel (demo), "Ik wil ...", cases, formulier, /voor/, verdwenen zinnen.
