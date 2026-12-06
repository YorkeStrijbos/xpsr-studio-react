/*
 * Branches: één bron voor de homepage-kolommen, /branches, /branches/:slug, de hero-zin per sector, footerlinks,
 * sitemap en JSON-LD. Copy uit de brief van 6 december. Alles met [IN TE VULLEN] wordt nooit getoond.
 *
 * Velden:
 *   slug, name, icon (components/clean/Icon.jsx), card (één zin voor de homepage-kolom)
 *   media: { motion, still, alt } voor de hero en de branche-index (geen media = alleen het verloop)
 *   seo: { title, description }, h1 (de hero-zin, ook in de hero van de homepage), sub
 *   statements: drie stellingen (Herkenning), services: diensten uit data/services.ts in volgorde (de matrix),
 *   lines: per dienst één eigen regel voor deze branche (matrix; leeg of [IN TE VULLEN] = de belofte van de dienst)
 *   why: "Waarom wij hier" (alleen ingevulde tegels), faq: vragen voor deze branche, closing: H2 van het afsluitblok
 */
const TBD = '[IN TE VULLEN]';

export const SECTORS_DATA = [
  {
    slug: 'industrie',
    name: 'Industrie',
    icon: 'factory',
    card: 'Vakmensen vinden en laten zien wat je kunt. VCA Vol, dus ook op locaties waar anderen niet binnenkomen.',
    media: { motion: 'loop-reym-juri', still: 'reym-locatie', alt: 'Luchtfoto van een REYM-locatie' },
    seo: {
      title: 'Video en content voor de industrie | XPSR',
      description: 'XPSR maakt video, foto en social content voor industriële bedrijven. Op de vloer, met je eigen mensen, VCA Vol en met een C2-drone.',
    },
    h1: 'Je vakmensen zijn beter dan je vacaturetekst.',
    sub: 'XPSR maakt video, foto en social content voor industriële bedrijven. Op de vloer, met je eigen mensen. Daarna zorgen we dat de juiste mensen het zien.',
    statements: ['Je vacature lijkt op die van de buren.', 'Je beste vakman staat nergens op.', 'Je site laat machines zien. Mensen kiezen voor mensen.'],
    services: ['wervingsvideo', 'bedrijfsfilm', 'drone', 'fotografie', 'advertenties', 'social-media-uitbesteden'],
    lines: { bedrijfsfilm: 'Laat zien wat er achter de poort gebeurt.' },
    why: [
      { label: 'VCA', text: 'VCA Vol-gecertificeerd' },
      { label: 'Drone', text: 'Drone met C2-label, A1/A2/A3' },
      { label: 'Op locatie', text: 'Eén dag op locatie, jullie werken gewoon door' },
    ],
    faq: [
      {
        q: 'Kunnen jullie filmen op industriële locaties?',
        a: 'Ja. We zijn VCA Vol-gecertificeerd en vliegen met een drone met C2-label (A1/A2/A3). Jullie werken gewoon door terwijl wij filmen.',
      },
      { q: 'Moet de productie stil tijdens het filmen?', a: 'Nee. Jullie werken gewoon door terwijl wij filmen.' },
      { q: 'Hoe snel is een wervingsvideo klaar?', a: 'Binnen 14 dagen na de draaidag.' },
    ],
    closing: 'Laat zien wat je vakmensen kunnen.',
  },
  {
    slug: 'bouw',
    name: 'Bouw',
    icon: 'build',
    card: 'Projecten die opdrachtgevers overtuigen en vakmensen aantrekken.',
    // Bestaand beeld: steiger met vakman (bestandsnaam one-love-cruise). TODO XPSR: bevestigen.
    media: { motion: null, still: 'one-love-cruise', alt: 'Vakman op een steiger bij een bouwproject' },
    seo: {
      title: 'Projectvideo, drone en werving voor de bouw | XPSR',
      description: 'XPSR maakt projectvideo’s, dronebeelden en wervingscontent voor bouwbedrijven. Van eerste paal tot oplevering, voor opdrachtgevers en vakmensen.',
    },
    h1: 'Je projecten zijn mooier dan je foto’s.',
    sub: 'XPSR maakt projectvideo’s, dronebeelden en wervingscontent voor bouwbedrijven. Van eerste paal tot oplevering. Daarna zorgen we dat opdrachtgevers en vakmensen het zien.',
    statements: ['Je mooiste project staat op een telefoonfoto.', 'Opdrachtgevers zien een offerte. Laat ze vakmanschap zien.', 'Vakmensen kiezen de bouwer met de beste verhalen.'],
    services: ['drone', 'bedrijfsfilm', 'fotografie', 'wervingsvideo', 'advertenties'],
    lines: {},
    why: [
      { label: 'VCA', text: 'VCA Vol-gecertificeerd' },
      { label: 'Drone', text: 'Drone met C2-label, A1/A2/A3' },
      { label: TBD, text: TBD },
    ],
    faq: [],
    closing: 'Laat zien wat je bouwt.',
  },
  {
    slug: 'horeca',
    name: 'Horeca',
    icon: 'food',
    card: 'Gasten die je vinden, reserveren en terugkomen.',
    media: { motion: 'reel-boterlap-tafel', still: 'rosel-de-lekkerste-broodjeszaak-van-amsterdam', alt: 'Gast van Rosèl met een broodje' },
    seo: {
      title: 'Foto, video en social media voor horeca | XPSR',
      description: 'XPSR maakt foto, video en social content voor restaurants en horeca: gerechten die je wilt bestellen en een kanaal dat elke week laat zien waarom je moet komen.',
    },
    h1: 'Je keuken is beter dan je Instagram.',
    sub: 'XPSR maakt foto, video en social content voor restaurants en horeca. Gerechten die je wilt bestellen, en een kanaal dat elke week laat zien waarom je moet komen.',
    statements: ['Gasten kiezen met hun ogen, op hun telefoon.', 'Je kaart verandert. Je foto’s niet.', 'Eén post per maand is geen kanaal.'],
    services: ['fotografie', 'social-media-uitbesteden', 'advertenties', 'bedrijfsfilm', 'wervingsvideo'],
    lines: {},
    why: [{ label: TBD, text: TBD }],
    faq: [],
    closing: 'Laat zien wat er uit je keuken komt.',
  },
  {
    slug: 'events',
    name: 'Events',
    icon: 'ticket',
    card: 'Kaartverkoop vóór het event, energie lang erna.',
    media: { motion: null, still: 'bij-rosa', alt: 'Publiek op een event van Bij RoSa' },
    seo: {
      title: 'Eventvideo, aftermovie en social voor events | XPSR',
      description: 'XPSR maakt aftermovies, eventfoto’s en social content voor festivals en evenementen. Gemaakt tijdens dit jaar, voor de kaartverkoop van volgend jaar.',
    },
    h1: 'Je event is beter dan je aftermovie.',
    sub: 'XPSR maakt aftermovies, eventfoto’s en social content voor festivals en evenementen. Gemaakt tijdens dit jaar, voor de kaartverkoop van volgend jaar.',
    statements: ['De beste reclame voor volgend jaar maak je dit jaar.', 'Je bezoekers filmen alles, behalve wat jij nodig hebt.', 'Een aftermovie die pas in maart komt, kijkt niemand meer.'],
    services: ['eventvideo', 'fotografie', 'social-media-uitbesteden', 'advertenties', 'drone'],
    lines: {},
    why: [],
    faq: [],
    closing: 'Maak van dit jaar de reclame voor volgend jaar.',
  },
  {
    slug: 'zorg',
    name: 'Zorg',
    icon: 'care',
    card: 'Collega’s die bij jullie passen, en families die vertrouwen krijgen.',
    media: { motion: null, still: null, alt: '' },
    seo: {
      title: 'Wervingsvideo en content voor de zorg | XPSR',
      description: 'XPSR maakt wervingsvideo’s en content voor zorgorganisaties: echte collega’s, met respect gefilmd, en zo neergezet dat de juiste mensen solliciteren.',
    },
    h1: 'Je zorg is warmer dan je vacaturetekst.',
    sub: 'XPSR maakt wervingsvideo’s en content voor zorgorganisaties. Echte collega’s, met respect gefilmd, en zo neergezet dat de juiste mensen solliciteren.',
    statements: ['Iedereen zoekt dezelfde verpleegkundige.', 'In je vacature staat ‘warm team’. Laat het zien.', 'Families kiezen op gevoel. Geef ze iets om te voelen.'],
    services: ['wervingsvideo', 'vacaturecampagnes', 'bedrijfsfilm', 'fotografie', 'social-media-uitbesteden'],
    lines: {},
    why: [{ label: TBD, text: TBD }],
    faq: [],
    closing: 'Laat zien hoe het is om bij jullie te werken.',
  },
  {
    slug: 'retail',
    name: 'Retail',
    icon: 'bag',
    card: 'Producten die online verkopen, winkels waar mensen naartoe willen.',
    media: { motion: null, still: null, alt: '' },
    seo: {
      title: 'Productfotografie, AI-productbeelden en ads voor retail | XPSR',
      description: 'XPSR maakt productfoto’s, AI-productbeelden, video en advertenties voor merken en winkels: beeld dat online verkoopt en mensen naar je winkel haalt.',
    },
    h1: 'Je producten zijn beter dan je productfoto’s.',
    sub: 'XPSR maakt productfoto’s, AI-productbeelden, video en advertenties voor merken en winkels. Beeld dat online verkoopt en mensen naar je winkel haalt.',
    statements: ['Online kan niemand je product vastpakken.', 'Je concurrent gebruikt dezelfde leveranciersfoto.', 'Een nieuwe collectie verdient meer dan een witte achtergrond.'],
    services: ['fotografie', 'ai-productbeelden', 'advertenties', 'social-media-uitbesteden', 'bedrijfsfilm'],
    lines: {},
    why: [],
    faq: [],
    closing: 'Laat zien wat je verkoopt.',
  },
];

// /branches: statement en de regel voor wie er niet tussen staat.
export const SECTORS_PAGE = {
  statement: 'Elke branche heeft zijn eigen taal. Die leren we voordat de camera aangaat.',
  missing: {
    head: 'Staat jouw branche er niet tussen?',
    lines: [`We werken ook in logistiek en recreatie ${TBD}.`, 'Bel ons, dan zeggen we eerlijk of we de juiste zijn.'],
  },
};

export const getSector = (slug) => SECTORS_DATA.find((s) => s.slug === slug);
