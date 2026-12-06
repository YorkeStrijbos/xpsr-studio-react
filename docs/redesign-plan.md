# XPSR Studio: redesign-plan (Awwwards-ronde)

Status: **in uitvoering.** Beslispunten B1 t/m B5 volgen de brief (akkoord 13 november). Fase 1 afgerond. Fase 2 afgerond op de keuze van de werk-kop na.

Leidende principes: beheersing boven effect, één idee per scherm, productiewaarde is de boodschap, één accentkleur, één typografisch systeem. Twijfel: weglaten.

Werkwijze per fase: bouwen, `node scripts/screenshots.mjs` draaien en de eigen screenshots kritisch beoordelen tegen de acceptatiecriteria, fixen, geen console errors of warnings, fase afvinken in dit document, git commit, korte samenvatting.

---

## Herprioritering (13 november): laten zien wat XPSR kan, en klanten aantrekken

Volgorde aangepast op het doel. Eerst het werk en de weg naar contact, daarna vorm.

- [x] Reel-player via media-slot (`/media/reel.mp4`), geen zichtbare placeholder, focus terug naar de knop bij sluiten; knop "Bekijk de volledige reel" aan het eind van de hero-zoom.
- [x] Cases: alleen gepubliceerd (met beeld) wordt getoond en gelinkt; lege velden nooit zichtbaar; velden voor bewijs (resultaat, quote, jaar, credits) klaar voor echte input; volgende case alleen gepubliceerd.
- [x] Geen NO SIGNAL meer op home, `/cases` en casepagina's (diensten zonder beeld tonen een formaatkaart).
- [x] `/contact`: aanvraagformulier (opent mailprogramma, geen externe dienst) en "Zo gaat het verder"; geen dubbele footer-CTA op die pagina.
- [ ] **Wacht op XPSR**: showreel, 4 à 6 cases met loop, stills, resultaat en quote, toestemming per klant.
- [ ] Formulierdienst kiezen (optioneel; nu mailto).

---

## Beslispunten (eerst beantwoorden)

Deze brief draait een paar recente, expliciete keuzes terug. Standaard volgt het plan de brief; per punt kies jij.

| # | Brief | Huidige stand (eerder door jou gevraagd) | Standaard in dit plan |
|---|---|---|---|
| B1 | Neutraal diep zwart, geen rode of bordeaux tint, geen rode gradients als achtergrond (uitzondering 13 november: rood-zwart verloop in de statements-scène, op verzoek) | Warm zwart met rode ondertoon, rood-zwart vlak in de statements, rode footer (ember) | Brief: neutraal zwart, rood alleen functioneel |
| B2 | Secundaire knop: outline in dezelfde off-white als de navtekst | Limoen-crème accent uit het kleurvoorbeeld | Brief: off-white |
| B3 | Camera-overlay in hero en statements, subtiel | Overlay uit de hero gehaald, versimpeld in de statements | Brief: subtiel terug in de hero |
| B4 | Statements als donkere video-scène die bij statement 4 opengaat | Rood-zwart gradientvlak | Brief: video-scène (met foto-fallback) |
| B5 | Huidig uncommitted werk (hero, kleuren, overgangen) | Nog niet gecommit | Eerst een checkpoint-commit vóór fase 1 |

Daarnaast vraagt de brief binnen de fases om keuzes van jou: de bodyfont (fase 1, drie opties), de kop van uitgelicht werk (fase 2, drie opties) en de hero-variant (fase 3, feature flag).

---

## Uitgangspositie (audit, 13 november)

Volledige bevindingen en screenshots: `screenshots/audit/` (1440 en 390, per sectie en full-page, `/cases` en alle casepagina's, plus `audit.json`).

- Industrie-taal in hero, manifest, statements, beeldwolk, diensten, cases-kop, klanten-kop en meta (`src/data/site.js`, `index.html`, `CasesRail.jsx`, `AboutCream.jsx`).
- 11 keer NO SIGNAL op de homepage, 13 op de casepagina's; 6 van de 7 casepagina's tonen letterlijk "[PLACEHOLDER]" en "[RESULTAAT]".
- Contrast onder AA: muted op crème (4,1), tweede rij klanten (2,67), kleine rode labels op zwart (3,0), HUD-tekst op rood (±4,2).
- Bodyfont is systeem-Arial; geladen fonts: alleen Anton 400 en JetBrains Mono 400/500.
- Lege scroll: einde hero-pin, begin en tussenpozen van de statements-pin, beeldwolk.
- Cursor "bekijk" op de hele beeldwolk zonder klikbare tegels.
- Nav: bovenaan transparant, daarna 92% dekkend; de vizier-REC-stip zweeft los in het crème paneel.
- Knoppen: verschillende hoogtes (36, 40, 52 px) en kleuren; dubbele CTA's ("Plan een draaidag" 3×, reel 2×).
- 390 px: geen horizontale scroll, maar de hero-kop staat krap op elkaar en de statements tonen vaak een leeg rood vlak.

---

## Fase 1: Design system ✓

**Taken**
- [x] `docs/DESIGN.md` als bron van waarheid: kleur, typografie, spacing, grid, knoppen, nav, motion.
- [x] Kleurtokens (`src/styles/tokens.css`): neutraal diep zwart, één warm off-white, één lichte crème, één accentrood. Alle andere kleuren en hardcoded hex/rgba uit componenten en CSS weg. Rood alleen voor REC/live, primaire CTA, actieve states en maximaal één accentwoord per kop.
- [x] Rode achtergronden en gradients weg (statements, footer, diensten-gloed, hero-zweem), afhankelijk van B1.
- [x] Display: Anton behouden, tracking zo dat letters elkaar nergens raken (controle in de kop van de hero en het manifest).
- [x] Bodyfont: Geist gekozen (13 november). Drie premium grotesk-opties met licentie-info en een screenshot van elk in de manifest-sectie; wachten op keuze; daarna laden (self-hosted, `font-display: swap`, preload).
- [x] Mono alleen voor camera-UI, labels en specs.
- [x] Vloeiende typeschaal met `clamp()`; body minimaal 17 px, regelhoogte 1,5, maximaal 65 tekens per regel; `hyphens: manual`, geen afbreekstreepjes midden in samengestelde woorden ("Vol-gecertificeerd" wordt niet meer afgebroken; non-breaking hyphen waar nodig).
- [x] Spacing: drie sectiehoogtes (s, m, l) en een 12-koloms grid met vaste marges; alle secties erop.
- [x] Knoppen: primair (rood, gevuld) en secundair (outline, zelfde off-white als navtekst); overal dezelfde hoogte (min. 48 px), padding, radius, hover en focus. Chips, accordion-knoppen en pauzeknop op minimaal 44 px.
- [x] Nav: groter logo; items Werk, Diensten, Branches, Over ons, Contact; primaire CTA "Plan een draaidag"; "Reel" als secundaire knop. Achtergrond dekkend (of voldoende blur) vanaf de eerste scroll. Losse vizier-REC-stip buiten hero en statements weg.
- [x] Motion tokens terugbrengen naar twee easings en drie duraties (`src/lib/motion.js` en `tokens.css`).

**Bestanden**: `docs/DESIGN.md`, `src/styles/tokens.css`, `src/styles/*.css`, `src/lib/motion.js`, `src/components/Nav.jsx`, `index.html` (font-preload), `public/fonts/`.

**Acceptatie**: geen hardcoded kleur, fontgrootte of spacing in componenten (grep op `#`, `rgb(`, `px` in component-CSS geeft alleen tokens); screenshots tonen één rustig, consistent systeem; alle tekst AA.

## Fase 2: Copy en structuur ✓

**Taken**
- [x] Alle copy in één content-bestand (`src/content/home.js`, later per pagina), met de teksten uit de brief: hero, manifest (doorstreping behouden), vier statements, zes diensten, klanten "Ze gingen je voor.", VCA-regel, CTA, footer en meta-description.
- [x] Kop uitgelicht werk: A, "Dit lieten we zien." (standaard, 13 november).
- [x] Volgorde homepage: hero, zoom naar reel, manifest, statements, uitgelicht werk, één draaidag zes opbrengsten, branches, werkwijze, over ons (met foto-strip), klanten, CTA, footer.
- [x] Beeldwolk met filters weg van de homepage; wordt `/cases` met toggle Wall / Lijst (uitgewerkt in fase 5).
- [x] Nieuwe sectie Branches: grote beeldkaarten (industrie, bouw, horeca, events, zorg, retail) met één zin en link naar `/branche/:slug`.
- [x] Branche-template `/branche/:slug`, gevoed door `src/content/branches.js` (titel, intro, hero-media, relevante cases, diensten, FAQ, meta). Alleen structuur en voorbeeldvelden.
- [x] Werkwijze-sectie op de homepage (kort; de uitgebreide draaidag-tijdlijn blijft op `/over-ons`).
- [x] Industrie-taal van de homepage en uit de meta; die komt terug op `/branche/industrie`.

**Bestanden**: `src/content/*.js`, `src/data/site.js` (afbouwen), `src/pages/Home.jsx`, nieuw `src/pages/Branche.jsx`, `src/components/home/Branches.jsx`, `src/components/home/Werkwijze.jsx`, `src/App.jsx`, `index.html`.

**Acceptatie**: grep op industrie-termen in homepage-copy en meta geeft niets; elke sectie is in één zin samen te vatten; geen copy buiten de brief gewijzigd zonder voorleggen.

## Fase 3: Hero en reel

**Taken**
- [ ] Hero-montage: footage in en achter de kop wisselt tussen sectoren; slots `hero-01` t/m `hero-08` in `/public/media`, 1 tot 2 s per shot, harde cuts op ritme. Fallback per slot op bestaande assets; slots zonder bestand worden overgeslagen.
- [ ] Video-in-letters: hoge resolutie, kleurgecorrigeerd, contrast zodat elk woord leesbaar is (lichte rand of minimale helderheid in de letters).
- [ ] Variant met effen off-white kop en inline video-pil achter een feature flag (`?hero=pil` en een constante in de config).
- [ ] Zoom door de letters naar fullscreen behouden; rustige easing, geen schokken; eindigt op een fullscreen reel met geluidsknop (standaard muted) en "Bekijk de volledige reel".
- [ ] Volledige reel in een toegankelijke fullscreen player: Esc sluit, focus trap, focus terug naar de knop.
- [ ] Hero toont geen tweede set knoppen die gelijk is aan de nav.

**Bestanden**: `src/components/home/HeroZoom.jsx`, `src/components/Reel.jsx`, `src/data/media.js`, `src/styles/home.css`, `src/styles/reel.css`, `public/media/README.md`.

**Acceptatie**: binnen vijf seconden zichtbaar dat XPSR voor meerdere sectoren werkt; kop op elk moment leesbaar; player volledig met toetsenbord te bedienen.

## Fase 4: Statements als één scène

**Taken**
- [ ] Eén gepinde scène met de vier statements; geen rode achtergrond.
- [ ] Achtergrond: scrubbare video `statement-scene.mp4` (preload none, src laden als de sectie nadert, korte GOP), donker en onderbelicht tijdens statement 1 t/m 3, zichtbaar open naar vol licht bij statement 4.
- [ ] Zolang de video ontbreekt: donkere foto die bij statement 4 overgaat in een lichte foto. Nooit een lege gradient.
- [ ] Elk statement licht woord voor woord op terwijl je scrolt en is op zijn eindpunt volledig leesbaar; geen lege scroll tussen statements.
- [ ] Reduced motion: alleen de eindframe met alle statements leesbaar. Mobiel: geen scrub, crossfade begin- naar eindframe.
- [ ] Camera-overlay subtieler, alleen hier en in de hero.

**Bestanden**: `src/components/home/Pain.jsx` (wordt `Statements.jsx`), `src/components/home/CameraHud.jsx`, `src/styles/home.css`, `src/data/media.js`.

**Acceptatie**: "Tijd om de lichten aan te zetten" heeft een duidelijk visueel effect; op geen enkel scrollpunt een scherm zonder inhoud (gecontroleerd met screenshots op 0, 10, 20 … 100% van de pin).

## Fase 5: Werk

**Taken**
- [ ] Homepage: uitgelicht werk met 4 tot 6 cases, groot, hover speelt een korte muted loop, cursor "Bekijk". Cases zonder media worden niet getoond.
- [ ] `/cases`: wall met filters (Alle plus alleen branches die cases hebben) en een Lijst-weergave (casenaam, branche, type, jaar) met een video-preview die de cursor volgt; filterwissel met GSAP Flip.
- [ ] NO SIGNAL maximaal één keer op de hele site, als bewuste knipoog.
- [ ] Casepagina's: shared element transition vanaf de thumbnail, hero-video, korte intro, beeldreeks, credits, naadloze overgang naar de volgende case. Geen zichtbare "[PLACEHOLDER]" of "[RESULTAAT]": lege velden worden niet getoond.
- [ ] Klanten: alle namen gelijkwaardig (zelfde grootte en gewicht), klaar voor monochrome SVG-logo's; hover toont een still uit het project.

**Bestanden**: `src/components/home/CasesRail.jsx` (wordt `FeaturedWork.jsx`), `src/pages/Cases.jsx`, `src/pages/CaseDetail.jsx`, `src/data/cases.js`, `src/components/home/AboutCream.jsx` (klanten), `src/components/Aperture.jsx` (overgang).

**Acceptatie**: nul placeholders zichtbaar; NO SIGNAL hoogstens één keer; shared element transition zonder sprong.

## Fase 6: Eén draaidag, zes opbrengsten

**Taken**
- [ ] Desktop: gepinde scène waarin één ruwe clip zich op scroll opsplitst in zes formaten (16:9 bedrijfsfilm, 9:16 social, foto-contactsheet, drone, recruitmentfilm, explainer), elk met mono-label en specs.
- [ ] Mobiel: verbeterde accordion, inactieve items op voldoende contrast.
- [ ] Kop schuift nooit zichtbaar onder de nav door.

**Bestanden**: nieuw `src/components/home/ServicesSplit.jsx`, `src/components/home/ServicesList.jsx` (mobiel), `src/styles/home.css`.

**Acceptatie**: elk formaat herkenbaar en gelabeld; geen lege scroll; mobiel zonder pin.

## Fase 7: Usability en toegankelijkheid

**Taken**
- [ ] Cursor alleen bij pointer: fine; "Play" alleen boven afspeelbare media, "Bekijk" alleen boven klikbare cases met inhoud, "Sleep" alleen boven sleepbare elementen; elders de kleine stip; nooit over tekst of knoppen.
- [ ] Zichtbare focus states, skip-link, logische tab-volgorde, alt-teksten, aria-labels op icoonknoppen.
- [ ] Contrastrapport van alle tekst, ook op rood en op footage (gemeten per sectie met het script).
- [ ] Mobiel: fullscreen menu, touch-targets minimaal 44 px, geen horizontale scroll, gepinde secties met vereenvoudigde varianten.

**Bestanden**: `src/components/Cursor.jsx`, `src/components/Nav.jsx`, `scripts/screenshots.mjs` (contrastrapport uitbreiden), diverse componenten.

**Acceptatie**: alle tekst AA; volledige site met toetsenbord te bedienen; geen cursor-state zonder actie.

## Fase 8: Afwerking en performance

**Taken**
- [ ] Paginaovergangen tussen home, `/cases`, casepagina's en branchepagina's in dezelfde bewegingstaal.
- [ ] Preloader alleen bij eerste bezoek per sessie, maximaal 1,5 s (nu 1,3 s, controleren).
- [ ] Favicon, Open Graph-afbeelding en meta per pagina (ook per branche), 404 in huisstijl.
- [ ] Afbeeldingen AVIF/WebP met srcset, video's met posters en lazy loading, display-font preloaden, `font-display: swap`; de JS-bundel van meer dan 500 kB opsplitsen per route.
- [ ] Lighthouse (mobiel) op home, `/cases`, een casepagina en een branchepagina. Doel: performance 85+, accessibility 95+, best practices 95+, SEO 95+.
- [ ] Laatste screenshotronde op 1440, 1024 en 390 px, met en zonder reduced motion; kritische lijst van wat nog beter kan.

**Bestanden**: `src/components/Aperture.jsx`, `src/lib/usePageTitle.js` (wordt meta per pagina), `index.html`, `public/`, `vite.config.js`, `scripts/build-media.sh`.

**Acceptatie**: Lighthouse-doelen gehaald en gerapporteerd; geen console errors of warnings op alle pagina's.

---

## Opleveren (na fase 8)
- Lijst van alle media-slots: bestandsnaam, waar gebruikt, afmetingen, lengte, formaat en encode-instellingen (scrub-video's met korte GOP, bijvoorbeeld een keyframe per frame of per twee frames).
- Lijst van open punten en bewuste keuzes.

## Indeling naar Pechschwarz (5 december)
- [x] Nav als zwevende pillen (logo, links, knoppen), geen balk
- [x] Hero: uitgelichte case rechtsonder
- [x] Klantenband tussen statements en werk
- [x] Werk als projectgrid (één groot, twee kolommen, tags) in plaats van de gepinde rail: minder scrollen
- [x] Diensten als rijen met pijlknop, regel, specs en beeld of formaatkader
- [x] Klanten op crème als tegels
- [x] Vragen (FAQ) uit bestaande copy, TODO XPSR copy check
- [x] Footer: doorlopende band "Plan een draaidag" en sitemap met diensten en branches
- Behouden: zoom door de letters, rood statementvlak met zoeker, crème paneel, formaatkaarten, REC-knop

## Marketingbureau (5 december, branch `marketingbureau`)
XPSR als content- en marketingbureau voor alle branches: bedenken, maken, verspreiden, meten. Industrie en VCA naar /branche/industrie en /branche/bouw.

Sectie → component:
| # | Sectie | Component | Wat |
|---|---|---|---|
| 1 | Hero | `home/HeroZoom.jsx` | eyebrow, nieuwe sub, CTA uit `config/cta.js`, montage `public/media/hero-reel.mp4` (ffmpeg, bestaande clips), lichte basis onder de video, masker faden tijdens de zoom, landen op Boterlap |
| 2 | Statement | `home/HeroZoom.jsx` (eind van de zoom) | nieuwe subkop en tekst, kleine stip boven tekst |
| 3 | Lichten aan | `home/Pain.jsx`, `home/CameraHud.jsx` | vier frames in twee regels, gloed naar warm wit #F3E6CF, tekst wordt donker, lopende timecode, laag `.pain__media` klaar voor video |
| 4 | Klanten | `home/ClientTicker.jsx` | tekstversie (geen logo's in `public/logos/`) |
| 5 | Aanpak | `home/Aanpak.jsx` (nieuw) | vervangt `ServicesRows` en `Werkwijze` |
| 6 | Cases | `home/WorkGrid.jsx`, `data/cases.js` | nieuwe regels, resultaatregel, Bij RoSa als maandklant, REYM-poster |
| 7 | Samenwerken | `home/Samenwerken.jsx` (nieuw) | drie maandkaarten, projectrij, garantieband |
| 8 | Branches | `home/Branches.jsx`, `content/branches.js` | nieuwe kaartzinnen, kaarten zonder beeld verborgen |
| 9 | Over XPSR | `home/AboutCream.jsx` | nieuwe copy, cijfers, trust-regel, labels op de fotostrip |
| 10 | Klantquotes | `home/AboutCream.jsx` | verborgen tot er echte quotes zijn; geen logo's, dus de marquee (4) blijft de enige klantenlijst |
| 11 | FAQ | `home/Faq.jsx` | zeven vragen, vraag 5 verborgen ([IN TE VULLEN]) |
| 12 | Eind-CTA | `Footer.jsx` | nieuwe kop, REC met labelKort en microcopy, bel-regel, marquee off-white |
| 13 | Footer | `Footer.jsx` | tagline, dienstenkolom, KVK |
| | Menu | `Nav.jsx` | Diensten naar #aanpak, Reel + labelKort |
| | Over ons | `pages/About.jsx` | vijf stappen onder "Zo maken we het" |
| | Branche | `pages/Branche.jsx`, `content/branches.js` | VCA Vol, C2-drone en "jullie werken gewoon door" op industrie en bouw |

Overig: koppen zonder rood accent (Accent wordt neutraal), variatie in schaal en uitlijning, meta title en description, rood alleen voor REC/live, primaire CTA, doorhaling en garantieband.

Uitgevoerd (5 december):
- [x] 1 Hero: eyebrow, nieuwe sub, CTA's uit `config/cta.js`, montage `public/media/hero-reel.mp4` (Boterlap, Bij RoSa, REYM, Stëlz, De Zwarte Boer, Rosèl, Boterlap; schaduwen opgelicht), lichte basis #E9E3D8, masker fadet tijdens de zoom, landing op Boterlap
- [x] 2 Statement: nieuwe subkop en tekst, off-white; stip in plaats van play-cursor boven tekst
- [x] 3 Lichten aan: vier frames, warm wit licht, donkere tekst, lopende timecode, `MEDIA`-slot in Pain.jsx
- [x] 4 Klanten: tekstband (geen logo's in `public/logos/`)
- [x] 5 Aanpak; vijf stappen op /over-ons onder "Zo maken we het"
- [x] 6 Cases: nieuwe regels, resultaatregel (verborgen tot ingevuld), Bij RoSa als maandklant, REYM-poster uit een goed belicht frame
- [x] 7 Samenwerken + garantieband (prijzen verborgen)
- [x] 8 Branches: nieuwe zinnen; Bouw met bestaand beeld; Zorg en Retail verborgen (geen beeld)
- [x] 9 Over XPSR: copy, cijfers, trust-regel, labels op de fotostrip
- [x] 10 Klantquotes: verborgen (geen quotes, geen logo's)
- [x] 11 FAQ: zeven vragen, vraag 5 verborgen
- [x] 12 Eind-CTA en 13 Footer
- [x] Menu, meta, kopritme, /branche/industrie en /branche/bouw

## Rustig en clean, opbouw naar identia (5 december, branch `clean-identia`)
Vervangt eerdere briefs. Referentie-screenshots: `screenshots/identia/` (alleen opbouw en ritme).

Designsysteem: zwart #0B0B0B, off-white #EDE8DF, crème #EEE9E1 met #141414, grijs #8B857E, rood #CA2B39 (REC-stip, primaire knop, doorhaling, footergloed). Eén grotesk (Geist) in zinsletters; Anton alleen voor het woordmerk. Koppen in twee tinten. Labels mono met vier zoekerhoekjes. Kaarten 8px van de rand, radius 20px. Haarlijnen 10%. Knoppen 40px, radius 10px. Geen cursor, marquee, HUD, video in letters.

| # | Sectie | Component (`src/components/clean/`) | Achtergrond |
|---|---|---|---|
| 1 | Menu + hero | `Nav.jsx`, `Hero.jsx`, montage + labels in `src/config/hero-clips.js` | zwart |
| 2 | Logo's + cijfers | `Proof.jsx` (namen, geen logo's in `public/logos/`) | zwart |
| 3 | Statement + reel | `Statement.jsx` | zwart |
| 4 | Lichten aan | `Lights.jsx` (gepind, eindigt in crème) | zwart → crème |
| 5 | Wat we doen | `Services.jsx` (lijst met lijniconen) | crème |
| 6 | Voor wie we werken | `Sectors.jsx` (iconen: stills voor Zorg en Retail ontbreken) | crème |
| 7 | Cases | `Work.jsx` (2 x 2) | zwart |
| 8 | Samenwerken + garantie | `Together.jsx` | zwart |
| 9 | Over XPSR | `AboutXpsr.jsx` | crème |
| 10 | Klantquotes | `Quotes.jsx` (verborgen tot er echte quotes zijn) | crème |
| 11 | FAQ | `Faq.jsx` | crème |
| 12 | Slot-CTA + footer | `Footer.jsx` | zwart met rode gloed |

Overig: geen eigen cursor en geen globale korrel meer (`App.jsx`); Over ons opnieuw opgebouwd in dezelfde stijl met "Zo maken we het."; branchepagina's industrie en bouw houden VCA Vol, C2-drone en "jullie werken gewoon door".

Uitgevoerd (5 december, `clean-identia`): alle twaalf secties, menu, footer, Over ons en de branchepagina's. Oude homepage-onderdelen (HeroZoom, Pain, HUD, cursor, korrel, vizier, marquees, REC-knop) verwijderd. Controle met `scripts/check-brief.mjs` en `scripts/screenshots.mjs`: geen fouten.

## Mening, verloop, Wat we doen en SEO (5 december, branch `mening-verloop-seo`)
Designsysteem blijft. Vier onderwerpen: teksten met een mening, een verloop dat het lichtverhaal draagt, een levendig "Wat we doen", SEO.

| # | Sectie | Component | Achtergrond |
|---|---|---|---|
| 1 | Hero | `clean/Hero.jsx` (label terug, nieuwe H1 en sub) | zwart |
| 2 | Logo's en cijfers | `clean/Proof.jsx` ("0 stockbeelden" i.p.v. "1 team") | zwart |
| 3 | Reel | `clean/Statement.jsx` → showreel | zwart |
| 4 | Manifest | `clean/Lights.jsx` (vier stellingen, verloop op scroll, bloei naar licht) | zwart → licht |
| 5 | Wat we doen | `clean/Services.jsx` (één grote zin, links, cursor-preview; config `src/config/services.js`) | licht → crème |
| 6 | Branches | `clean/Sectors.jsx` | crème |
| 7 | Kies je doel | `clean/Goals.jsx` (tabs, clip + eigen verloop, doel in de link) | zwart |
| 8 | Cases | `clean/Work.jsx` | zwart |
| 9 | Samenwerken | `clean/Together.jsx` | zwart |
| 10 | Over XPSR | `clean/AboutXpsr.jsx` | crème |
| 11 | FAQ | `clean/Faq.jsx` | crème |
| 12 | Slot-CTA + footer | `Footer.jsx` | zwart met gloed |

SEO: dienstpagina's via één template (`pages/Dienst.jsx`, content `src/content/diensten.js`), `/marketingbureau-harderwijk`, JSON-LD (ProfessionalService, Service, FAQPage, VideoObject), canonical en Open Graph per pagina, `sitemap.xml`, `robots.txt`, prerendering na de build (`scripts/prerender.mjs`, Playwright, geen nieuwe dependency).

Uitgevoerd (5 december, `mening-verloop-seo`): alle secties, dienstpagina's, /marketingbureau-harderwijk, JSON-LD, canonical en Open Graph, prerendering met sitemap, robots.txt. Controles: `check-round.mjs`, `check-manifest.mjs`, `check-brief.mjs`, curl na build en preview.

## Groen, op maat, showreel, doelen, cases (5 december, branch `groen-op-maat`)
| # | Onderdeel | Waar |
|---|---|---|
| 1 | Groen #B3E7B0 = klikbaar; knoppen (pil, REC-stip, hover met rollend label en pijl, magnetisch), focus, video-cursor "▶ Kijk"; rood alleen in verlopen | `tokens.css`, `base.css`, `components/Button.jsx`, `components/VideoCursor.jsx` |
| 2 | Sector-keuze (label in de hero, ?sector=, localStorage, branchepagina) | `lib/sector.jsx` |
| 3 | Hero: H1 per sector, nieuwe sub, clip per sector | `clean/Hero.jsx`, `content/home.js` |
| 4 | "0" telt af van 100 | `clean/Proof.jsx` |
| 5 | Showreel: kaart groeit naar schermvullend, chips, Social-telefoonframe, Ruw vs. XPSR | `clean/Statement.jsx`, `config/reels.js` |
| 6 | "Ik wil [doel ▾]." met negen doelen, volgorde per sector, vorige/volgende | `clean/Goals.jsx`, `config/goals.js` |
| 7 | Cases resultaat eerst, ook op de casepagina | `data/cases.ts`, `clean/Work.jsx`, `pages/CaseDetail.jsx` |
| 8 | Samenwerken en garantie: nieuwe copy | `clean/Together.jsx` |
| 9 | Over XPSR: twee makers | `clean/AboutXpsr.jsx` |
| 10 | Slot-CTA: regel en knoppen | `Footer.jsx` |
| 11 | Contentscan in drie stappen | `pages/Contact.jsx` |
| 12 | /voor/:slug voor prospects (noindex, niet in de sitemap) | `data/prospects.ts`, `pages/Prospect.jsx` |
| 13 | Live klok in de footer | `Footer.jsx` |

Uitgevoerd (5 december, `groen-op-maat`): alle dertien onderdelen. Controle: `scripts/check-groen.mjs` (groen, sector, doelen, showreel met demo, formulier, prospect, teksten), `check-round.mjs`, build met prerender.

## Dienst- en branchepagina's (6 december, branch `groen-op-maat`)
- [x] Eén bron: `src/data/services.ts` en `src/data/sectors.ts` (matrix, hero-zinnen, SEO)
- [x] Routes /diensten, /diensten/:slug, /branches, /branches/:slug; /branche/:slug stuurt door
- [x] /diensten: hero, drie hoofdstukken met indexrijen, "Eén draaidag, uitgepakt", doelkiezer, samenwerken, vragen
- [x] Dienst-template: In het kort, loop met ▶ Kijk, tijdlijn, Voor wie, Wat het kost (verborgen), Combineer met, afsluiter, JSON-LD
- [x] Nieuwe dienstpagina's: eventvideo, ai-productbeelden
- [x] /branches: branche-index met sluiter, statement, cases met filter, "Staat jouw branche er niet tussen?", vragen
- [x] Branche-template: hero, herkenning, diensten, bewijs, waarom wij, vragen, andere branches, afsluiter
- Controle: `scripts/check-pages.mjs`, curl na build en preview

## Twaalf branches en meer projecten (6 december)
- [x] sectors.ts van 6 naar 12 (shortName, featured, placeholder-media, verloop als fallback), hover-effect ongewijzigd
- [x] Video's in de branche-index laden pas bij hover of focus
- [x] Homepage: zes uitgelicht plus "Alle twaalf branches"; sector-keuze met alle twaalf; aantal in woorden
- [x] cases.ts: 24 cases, titelkaarten zonder beeld, placeholders op noindex en buiten de sitemap
- [x] Werk-sectie op /branches en /cases: chips met aantal, groot en klein, Toon meer, filter in de URL
- Controle: `scripts/check-branches12.mjs`, `scripts/bi-styles.mjs` (voor en na identiek), curl na build
