/*
 * Branches: voedt de sectie Branches op de homepage en het template /branche/:slug.
 * Alleen structuur en voorbeeldvelden: de echte inhoud per branche volgt van XPSR.
 * TODO XPSR: alle teksten hieronder zijn voorstellen of placeholders; copy check per branche.
 *
 * Velden per branche:
 *   slug, name      url en naam
 *   icon            lijnicoon (components/clean/Icon.jsx) voor de homepage zolang niet elke branche een still heeft
 *   card            één zin voor de kaart op de homepage
 *   image           still uit src/assets/media voor kaart en hero (null = kaart verborgen op de homepage)
 *   onSite          alleen industrie en bouw: wat van de homepage hierheen ging (VCA Vol, C2-drone, doorwerken)
 *   heroSlot        media-slot voor de hero-video van de branchepagina (zie src/data/media.js)
 *   intro           korte intro bovenaan de branchepagina
 *   cases           functie die bepaalt welke cases bij deze branche horen (op data/cases.ts)
 *   services        dienstcodes uit content/home.js die hier het meest gevraagd worden
 *   faq             vragen en antwoorden
 *   meta            title en description voor deze pagina
 */
const draft = (name) => `[Intro ${name} volgt]`;

// Van de homepage hierheen verhuisd (5 december): VCA, drone en "jullie werken gewoon door".
const ON_SITE = {
  title: 'Op locatie',
  items: [
    'VCA Vol-gecertificeerd. Welkom op locaties waar anderen niet binnenkomen.',
    'Drone met C2-label (A1/A2/A3): het overzicht dat je vanaf de grond niet ziet.',
    'Eén dag op locatie, jullie werken gewoon door.',
  ],
};
const FAQ_LOCATIE = {
  q: 'Kunnen jullie filmen op industriële locaties?',
  a: 'Ja. We zijn VCA Vol-gecertificeerd en vliegen met een drone met C2-label (A1/A2/A3). Jullie werken gewoon door terwijl wij filmen.',
};

export const BRANCHES = [
  {
    slug: 'industrie',
    icon: 'factory',
    name: 'Industrie',
    card: 'Vakmensen vinden en laten zien wat je kunt. VCA Vol, dus ook op locaties waar anderen niet binnenkomen.',
    image: 'reym-locatie',
    heroSlot: 'branche-industrie',
    intro: draft('industrie'),
    onSite: ON_SITE,
    cases: (c) => c.industry,
    services: ['A-02', 'A-01', 'A-03', 'A-05'],
    faq: [FAQ_LOCATIE],
    meta: { title: 'Industrie', description: 'Film, foto en social content voor de industrie. Content- en marketingbureau uit Harderwijk.' },
  },
  {
    slug: 'bouw',
    icon: 'build',
    name: 'Bouw',
    card: 'Projecten die opdrachtgevers overtuigen en vakmensen aantrekken.',
    // Bestaand beeld uit de repo: steiger met vakman (bestandsnaam one-love-cruise). TODO XPSR: bevestigen.
    image: 'one-love-cruise',
    heroSlot: 'branche-bouw',
    intro: draft('bouw'),
    onSite: ON_SITE,
    cases: (c) => c.branch === 'Bouw',
    services: ['A-05', 'A-01', 'A-04'],
    faq: [FAQ_LOCATIE],
    meta: { title: 'Bouw', description: 'Film, foto en social content voor de bouw. Content- en marketingbureau uit Harderwijk.' },
  },
  {
    slug: 'horeca',
    icon: 'food',
    name: 'Horeca',
    card: 'Gasten die je vinden, reserveren en terugkomen.',
    image: 'rosel-de-lekkerste-broodjeszaak-van-amsterdam',
    heroSlot: 'branche-horeca',
    intro: draft('horeca'),
    cases: (c) => c.branch === 'Horeca',
    services: ['A-04', 'A-06', 'A-01'],
    faq: [{ q: '[Vraag]', a: '[Antwoord]' }],
    meta: { title: 'Horeca', description: 'Film, foto en social content voor de horeca. Content- en marketingbureau uit Harderwijk.' },
  },
  {
    slug: 'events',
    icon: 'ticket',
    name: 'Events',
    card: 'Kaartverkoop vóór het event, energie lang erna.',
    image: 'bij-rosa',
    heroSlot: 'branche-events',
    intro: draft('events'),
    cases: (c) => c.branch === 'Events',
    services: ['A-06', 'A-01', 'A-04'],
    faq: [{ q: '[Vraag]', a: '[Antwoord]' }],
    meta: { title: 'Events', description: 'Film, foto en social content voor events. Content- en marketingbureau uit Harderwijk.' },
  },
  {
    slug: 'zorg',
    icon: 'care',
    name: 'Zorg',
    card: 'Collega’s die bij jullie passen, en families die vertrouwen krijgen.',
    image: null,
    heroSlot: 'branche-zorg',
    intro: draft('zorg'),
    cases: (c) => c.branch === 'Zorg',
    services: ['A-02', 'A-01', 'A-04'],
    faq: [{ q: '[Vraag]', a: '[Antwoord]' }],
    meta: { title: 'Zorg', description: 'Film, foto en social content voor de zorg. Content- en marketingbureau uit Harderwijk.' },
  },
  {
    slug: 'retail',
    icon: 'bag',
    name: 'Retail',
    card: 'Producten die online verkopen, winkels waar mensen naartoe willen.',
    image: null,
    heroSlot: 'branche-retail',
    intro: draft('retail'),
    cases: (c) => c.branch === 'Retail',
    services: ['A-04', 'A-06', 'A-03'],
    faq: [{ q: '[Vraag]', a: '[Antwoord]' }],
    meta: { title: 'Retail', description: 'Film, foto en social content voor retail. Content- en marketingbureau uit Harderwijk.' },
  },
];

export const getBranche = (slug) => BRANCHES.find((b) => b.slug === slug);
