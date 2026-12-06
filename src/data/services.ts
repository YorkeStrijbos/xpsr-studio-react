/*
 * Diensten: één bron voor de homepage-zin, /diensten, /diensten/:slug, footerlinks, sitemap en JSON-LD.
 * Copy uit de briefs van 5 en 6 december. Alles met [IN TE VULLEN] wordt nooit getoond (filled() in cases.ts):
 * een lijstregel, zin of veld met [IN TE VULLEN] valt weg.
 *
 * Velden:
 *   slug, name, chapter ('vastleggen' | 'verspreiden' | 'vullen'), promise (één zin, grijs in de indexrij)
 *   page: true = eigen pagina /diensten/:slug; anders href (bijvoorbeeld een anker)
 *   price: vanaf-prijs (getal of [IN TE VULLEN]); priceFactors: wat de prijs bepaalt
 *   media: { motion, still, alt } voor preview, hero-loop en kaarten
 *   seo: { title, description, h1 }, intro: zinnen (een zin met [IN TE VULLEN] valt weg), get: "Wat je krijgt"
 *   short: "In het kort" (doorlooptijd, formaten, draaidagen; alleen ingevulde regels)
 *   combine: twee diensten uit een ander hoofdstuk, closing: de H2 van het afsluitblok
 *   caseSlug, faq: indexen in FAQ.items (content/home.js), anchor: id van "Wat je krijgt" (voor links)
 */
const TBD = '[IN TE VULLEN]';
const DOORLOOP = '14 dagen na de draaidag';

export const CHAPTERS = [
  { id: 'vastleggen', no: '01', name: 'Vastleggen', line: 'We maken het zelf. Geen stock.' },
  { id: 'verspreiden', no: '02', name: 'Verspreiden', line: 'Een goede video die niemand ziet, is een dure video.' },
  { id: 'vullen', no: '03', name: 'Vullen', line: 'Vacatures, agenda’s, zalen. Elke maand zien wat het opleverde.' },
];

export const SERVICES = [
  {
    slug: 'bedrijfsfilm',
    name: 'Bedrijfsfilm',
    chapter: 'vastleggen',
    page: true,
    promise: 'Een bedrijfsfilm die mensen wel afkijken.',
    price: TBD,
    priceFactors: ['draaidagen', 'locaties', 'versies'],
    media: { motion: 'reel-boterlap-tafel', still: 'boterlap-in-de-keuken', alt: 'Chef van Boterlap aan het werk in de keuken' },
    seo: {
      title: 'Bedrijfsfilm laten maken | XPSR',
      description: 'Een bedrijfsfilm die mensen wel afkijken: kort, met je eigen mensen en met een plan voor waar hij komt te staan. Binnen 14 dagen na de draaidag klaar.',
      h1: 'Bedrijfsfilm laten maken die mensen wel afkijken',
    },
    intro: [
      'Een bedrijfsfilm van XPSR is gemaakt om gezien te worden: kort, met je eigen mensen en met een plan voor waar hij komt te staan.',
      'Script, draaidag en montage doen we zelf, en binnen twee weken na de draaidag heb je hem.',
    ],
    get: ['script en draaiplan', 'één draaidag, drone optioneel', 'een hoofdfilm van 1:30 tot 2:30', 'drie korte versies voor social (9:16 en 1:1)'],
    short: { doorlooptijd: DOORLOOP, formaten: '1:30 tot 2:30, plus 9:16 en 1:1', draaidagen: 'Eén draaidag' },
    combine: ['advertenties', 'social-media-uitbesteden'],
    closing: 'Een film die wel wordt afgekeken?',
    caseSlug: 'boterlap',
    faq: [3, 5, 0],
  },
  {
    slug: 'wervingsvideo',
    name: 'Wervingsvideo',
    chapter: 'vastleggen',
    page: true,
    promise: 'Personeel werven met beeld.',
    price: TBD,
    priceFactors: ['draaidagen', 'locaties', 'versies'],
    media: { motion: 'loop-reym-juri', still: 'reym-een-dag-uit-het-leven-van-juri', alt: 'Juri van REYM zet zijn helm en masker op' },
    seo: {
      title: 'Wervingsvideo laten maken | XPSR',
      description: 'Personeel werven met beeld: een wervingsvideo met je eigen collega’s, vacature-ads op Meta en LinkedIn en een rapport op sollicitaties.',
      h1: 'Wervingsvideo laten maken: personeel werven met beeld',
    },
    intro: [
      'Een wervingsvideo laat zien hoe het is om bij je te werken, met je eigen collega’s op je eigen vloer.',
      'Wij maken de video, zetten hem met vacature-ads op Meta en LinkedIn neer en rapporteren op sollicitaties.',
    ],
    get: ['een wervingsvideo van 1:00 tot 1:30', 'drie korte testimonials van medewerkers', 'vier vacature-ads voor Meta en LinkedIn', 'foto’s van team en werkplek'],
    short: { doorlooptijd: DOORLOOP, formaten: '1:00 tot 1:30', draaidagen: TBD },
    combine: ['advertenties', 'social-media-uitbesteden'],
    closing: 'Klaar om je volgende collega te vinden?',
    caseSlug: 'reym',
    faq: [3, 6, 4],
    anchor: 'vacaturecampagne',
  },
  {
    slug: 'eventvideo',
    name: 'Eventvideo en aftermovie',
    chapter: 'vastleggen',
    page: true,
    promise: 'Een aftermovie die volgend jaar kaarten verkoopt.',
    price: TBD,
    priceFactors: ['draaidagen', 'locaties', 'versies'],
    media: { motion: null, still: 'bij-rosa', alt: 'Publiek op een event van Bij RoSa' },
    seo: {
      title: 'Eventvideo en aftermovie laten maken | XPSR',
      description: 'Een aftermovie die volgend jaar kaarten verkoopt: foto en video op de dag zelf, reels tijdens het event en oplevering binnen twee weken.',
      h1: 'Aftermovie laten maken die volgend jaar kaarten verkoopt',
    },
    intro: [
      'Een aftermovie van XPSR is geen herinnering.',
      'Het is de eerste advertentie voor de volgende editie.',
      'We filmen en fotograferen op de dag zelf, maken reels tijdens het event en leveren binnen twee weken op.',
    ],
    get: ['aftermovie', `foto’s ${TBD}`, `reels op de dag zelf ${TBD}`, 'korte versies voor ads'],
    short: { doorlooptijd: DOORLOOP, formaten: TBD, draaidagen: TBD },
    combine: ['social-media-uitbesteden', 'advertenties'],
    closing: 'Maak van dit jaar de reclame voor volgend jaar.',
    caseSlug: 'bij-rosa',
    faq: [3, 5, 0],
  },
  {
    slug: 'fotografie',
    name: 'Fotografie',
    chapter: 'vastleggen',
    page: true,
    promise: 'Mensen, producten, locaties en events.',
    price: TBD,
    priceFactors: ['draaidagen', 'locaties', 'aantal beelden'],
    media: { motion: null, still: 'block-corporate', alt: 'Teamfoto in een witte studio' },
    seo: {
      title: 'Bedrijfsfotografie | XPSR',
      description: 'Bedrijfsfotografie voor je site, social en sales: je mensen, producten en locaties, op locatie geschoten en bewerkt in je eigen stijl.',
      h1: 'Bedrijfsfotografie voor je site, social en sales',
    },
    intro: ['Foto’s van je mensen, producten en locaties die je jaren gebruikt.', 'Op locatie geschoten, bewerkt in je eigen stijl en aangeleverd via ons klantportaal.'],
    get: [],
    short: { doorlooptijd: DOORLOOP, formaten: TBD, draaidagen: TBD },
    combine: ['social-media-uitbesteden', 'advertenties'],
    closing: 'Foto’s die je jaren gebruikt?',
    caseSlug: 'de-zwarte-boer',
    faq: [0, 3, 5],
  },
  {
    slug: 'ai-productbeelden',
    name: 'AI-productbeelden',
    chapter: 'vastleggen',
    page: true,
    promise: 'Productbeelden in elke setting, zonder nieuwe shoot.',
    price: TBD,
    priceFactors: ['aantal beelden', 'settings'],
    media: { motion: null, still: null, alt: '' },
    seo: {
      title: 'AI-productbeelden laten maken | XPSR',
      description: 'AI-productbeelden laten maken, zonder fotostudio: je product in elke setting die je nodig hebt, seizoenen, sferen en doelgroepen.',
      h1: 'AI-productbeelden laten maken, zonder fotostudio',
    },
    intro: [
      'Je product in elke setting die je nodig hebt: seizoenen, sferen, doelgroepen.',
      `Op basis van foto’s van je eigen product ${TBD}.`,
      'Je product blijft je product.',
    ],
    get: [`pakketten per aantal beelden ${TBD}`],
    short: { doorlooptijd: TBD, formaten: TBD, draaidagen: null },
    combine: ['advertenties', 'social-media-uitbesteden'],
    closing: 'Je product in elke setting?',
    caseSlug: null,
    faq: [0, 5],
  },
  {
    slug: 'drone',
    name: 'Drone',
    chapter: 'vastleggen',
    page: true,
    promise: 'Het overzicht dat je vanaf de grond niet ziet.',
    price: TBD,
    priceFactors: ['draaidagen', 'locaties', 'versies'],
    media: { motion: null, still: 'reym-locatie', alt: 'Luchtfoto van een REYM-locatie' },
    seo: {
      title: 'Dronebeelden laten maken | XPSR',
      description: 'Dronebeelden laten maken, ook op industriële locaties: met een drone met C2-label (A1/A2/A3) en VCA Vol op bouwplaatsen, terreinen en installaties.',
      h1: 'Dronebeelden laten maken, ook op industriële locaties',
    },
    intro: ['Met een drone met C2-label (A1/A2/A3) en VCA Vol filmen we ook waar het lastig is: bouwplaatsen, terreinen en installaties.'],
    get: [],
    short: { doorlooptijd: DOORLOOP, formaten: TBD, draaidagen: TBD },
    combine: ['advertenties', 'social-media-uitbesteden'],
    closing: 'Laat zien hoe groot het is.',
    caseSlug: 'reym',
    faq: [6, 3, 5],
  },
  {
    slug: 'social-media-uitbesteden',
    name: 'Social media uitbesteden',
    chapter: 'verspreiden',
    page: true,
    promise: 'Plannen en posten, elke week.',
    price: TBD,
    priceFactors: ['aantal posts', 'kanalen', 'contentsessies'],
    media: { motion: null, still: 'social-content-behind-the-scenes', alt: 'Achter de schermen bij een social-shoot' },
    seo: {
      title: 'Social media uitbesteden | XPSR',
      description: 'Social media uitbesteden aan een bureau dat zelf filmt: content, planning, posten, advertenties en elke maand een rapport in gewone taal.',
      h1: 'Social media uitbesteden aan een bureau dat zelf filmt',
    },
    intro: [
      'Bij XPSR maken we je content zelf, plannen en posten we elke week en adverteren we waar het loont.',
      'Elke maand krijg je een rapport in gewone taal, en als maandpartner geldt onze garantie op bereik.',
    ],
    get: ['elke maand een contentsessie', `een vast aantal reels, foto’s en posts ${TBD}`, 'planning en posten', 'een maandrapport'],
    short: { doorlooptijd: null, formaten: TBD, draaidagen: null },
    combine: ['bedrijfsfilm', 'fotografie'],
    closing: 'Een kanaal dat elke week loopt?',
    caseSlug: 'bij-rosa',
    faq: [0, 4, 5],
  },
  {
    slug: 'advertenties',
    name: 'Advertenties op Meta en LinkedIn',
    chapter: 'verspreiden',
    page: true,
    promise: 'Campagnes op Meta en LinkedIn die we testen en bijsturen.',
    price: TBD,
    priceFactors: ['aantal ads', 'varianten', 'looptijd'],
    media: { motion: null, still: 'stelz-hard-drinks-launch', alt: 'Lancering van Stëlz Hard Drinks' },
    seo: {
      title: 'Adverteren op Meta en LinkedIn | XPSR',
      description: 'Adverteren op Meta en LinkedIn met beeld dat we zelf maken. We testen meerdere openingen en sturen bij op kosten per aanvraag of sollicitatie.',
      h1: 'Adverteren op Meta en LinkedIn, met beeld dat we zelf maken',
    },
    intro: ['We maken de advertenties zelf, testen per advertentie meerdere openingen en sturen bij op kosten per aanvraag of sollicitatie, niet op likes.'],
    get: ['acht ads van 6 tot 20 seconden in 9:16, 4:5 en 1:1', 'twee varianten van de opening per ad', 'ondertiteling en een eindkaart', 'als optie elke maand nieuwe varianten'],
    short: { doorlooptijd: null, formaten: '9:16, 4:5 en 1:1', draaidagen: null },
    combine: ['bedrijfsfilm', 'ai-productbeelden'],
    closing: 'Ads die je test tot ze werken?',
    caseSlug: 'de-zwarte-boer',
    faq: [0, 4, 3],
  },
  {
    // Geen eigen pagina: hoort bij de wervingsvideo.
    slug: 'vacaturecampagnes',
    name: 'Vacaturecampagnes',
    chapter: 'verspreiden',
    page: false,
    href: '/diensten/wervingsvideo#vacaturecampagne',
    promise: 'Video, vacature-ads en een rapport over sollicitaties.',
    price: TBD,
    media: { motion: 'loop-reym-juri', still: 'reym-een-dag-uit-het-leven-van-juri', alt: 'Juri van REYM aan het werk' },
  },
];

// 03 Vullen: de maandpartnerschappen; ze scrollen naar de samenwerken-sectie op /diensten.
export const MONTHLY_ROWS = [
  { slug: 'maand-werving', name: 'Maandpartner Werving', promise: 'Een vacaturecampagne die blijft lopen. Video, vacature-ads en elke maand een rapport over sollicitaties.', href: '/diensten#samenwerken', price: TBD, media: null },
  { slug: 'maand-merk', name: 'Merk', promise: 'Elke maand nieuwe content en een social kanaal dat loopt.', href: '/diensten#samenwerken', price: TBD, media: null },
  { slug: 'maand-partner', name: 'Partner', promise: 'Strategie, content, social beheer en advertenties, door dezelfde mensen.', href: '/diensten#samenwerken', price: TBD, media: null },
];

// "Eén draaidag, uitgepakt": alleen ingevulde regels worden getoond.
export const UNPACKED = {
  head: ['Eén draaidag,', 'uitgepakt.'],
  start: '1 draaidag',
  outputs: ['Hoofdfilm van 1:30 tot 2:30', '3 korte versies voor social (9:16 en 1:1)', `Foto’s ${TBD}`, `Advertentievarianten ${TBD}`],
  after: 'Binnen 14 dagen na de draaidag.',
};

// Zo gaat het: de tijdlijn op de dienstpagina's.
export const PROCESS = ['Gesprek', 'Script en storyboard', 'Draaidag', 'Oplevering binnen 14 dagen'];

// Vragen op /diensten. Een antwoord met [IN TE VULLEN] staat niet live.
export const SERVICES_FAQ = [
  { q: 'Kan ik ook één losse video laten maken?', a: 'Ja, met een pack: Bedrijfsvideo, Ads Pack, Werving Pack, Launch Pack, Event Pack of Fotografie.' },
  {
    q: 'Wat is het verschil tussen een los project en een maandpartner?',
    a: 'Een los project is één klus, zonder looptijd. Als maandpartner maken, posten en adverteren we elke maand voor je, sturen we bij op wat werkt en geldt onze garantie op bereik.',
  },
  { q: 'Wat kost een bedrijfsfilm?', a: `Vanaf € ${TBD}.` },
  { q: 'Hoe snel is het klaar?', a: 'Binnen 14 dagen na de draaidag.' },
];

// Lokale pagina /marketingbureau-harderwijk (zelfde template).
export const HARDERWIJK = {
  slug: 'marketingbureau-harderwijk',
  name: 'Marketingbureau Harderwijk',
  chapter: null,
  page: true,
  local: true,
  price: TBD,
  media: { motion: null, still: 'rosel-de-lekkerste-broodjeszaak-van-amsterdam', alt: 'Gast van Rosèl met een broodje' },
  seo: {
    title: 'Marketingbureau Harderwijk | XPSR',
    description: 'XPSR is een content- en marketingbureau in Harderwijk: video, foto en social content voor bedrijven op de Veluwe en in de rest van Nederland.',
    h1: 'Marketingbureau in Harderwijk',
  },
  intro: [
    'XPSR is een content- en marketingbureau in Harderwijk.',
    'We maken video, foto en social content voor bedrijven op de Veluwe en in de rest van Nederland, en zorgen dat het gezien wordt.',
  ],
  get: [],
  short: {},
  combine: [],
  closing: 'Een bureau om de hoek?',
  caseSlug: 'boterlap',
  faq: [5, 0, 3],
};

export const PAGES = SERVICES.filter((s) => s.page);
export const getService = (slug) => SERVICES.find((s) => s.slug === slug);
export const serviceHref = (s) => (s.page ? `/diensten/${s.slug}` : s.href);
