/*
 * Alle copy van de homepage op één plek. Teksten uit de marketingbureau-brief (5 december), letterlijk overgenomen.
 * XPSR is een content- en marketingbureau voor alle branches: bedenken, maken, verspreiden, meten.
 * Regels: geen em dashes, geen verzonnen claims, cijfers of quotes. Industrie, VCA en drone horen op
 * /branche/industrie en /branche/bouw (src/content/branches.js), niet in de kern van de homepage.
 * Primaire CTA: src/config/cta.js. "[IN TE VULLEN]" wordt nooit getoond (zie filled in data/cases.js).
 */

export const META = {
  title: 'XPSR Studio | Content- en marketingbureau uit Harderwijk',
  description: 'Content- en marketingbureau uit Harderwijk. Strategie, film, foto, social en advertenties: wij bedenken, maken, verspreiden en meten.',
};

export const HERO = {
  eyebrow: 'Content- en marketingbureau · Harderwijk',
  claim: ['Jullie maken het.', 'Wij laten het zien.'],
  sub: 'Film, foto, social en advertenties voor bedrijven die beter zijn dan hun beeld nu laat zien. Eén team dat het bedenkt, maakt, verspreidt en meet.',
  fullReel: 'Bekijk de volledige reel',
};

export const MANIFEST = {
  // De doorstreping op "bedrijfsfilmpje." blijft.
  rows: [['Geen', { struck: 'bedrijfsfilmpje.' }], ['Een reden', 'om voor jullie'], ['te kiezen.']],
  accent: 'Geen stock. Geen toneel. Gewoon echt.',
  body: 'De meeste bedrijven doen mooier werk dan hun content laat zien. Wij draaien dat om. We bepalen wat jullie moeten laten zien, maken het, en zorgen dat het de juiste mensen bereikt: kandidaten, klanten en gasten.',
};

// Lichten aan: vier frames, elk in twee regels (het laatste in één).
export const STATEMENTS = {
  lines: [
    ['Je zoekt mensen.', 'Zij zoeken een plek die goed voelt.'],
    ['Je post elke week.', 'Alleen ziet niemand het.'],
    ['Je product is goed.', 'Alleen snapt niemand het in één keer.'],
  ],
  turn: 'Tijd om de lichten aan te zetten.',
};

export const WORK = {
  heading: 'Dit lieten we zien.',
  all: 'Al het werk',
  featured: 'Uitgelicht',
  open: 'Bekijk de case',
};

// Aanpak: vervangt de diensten ("Eén draaidag. Zes opbrengsten.") en de vijf stappen (die staan nu op /over-ons).
// media: loop of still uit src/assets/media. TODO XPSR: lijstitems linken zodra er dienstpagina's zijn.
export const AANPAK = {
  label: 'Onze aanpak',
  heading: 'Vastleggen. Verspreiden. Vullen.',
  intro: 'Mooie beelden zijn stap één. Pas als de juiste mensen ze zien, levert het iets op.',
  columns: [
    {
      no: '01',
      word: 'Vastleggen',
      line: 'Wat jullie maken, in beeld dat klopt.',
      items: ['Bedrijfsfilm', 'Wervingsvideo', 'Explainer en productfilm', 'Eventregistratie', 'Fotografie', 'Drone', 'Social content en reels', 'AI-productbeelden'],
      note: 'Één draaidag levert een maand aan content op.', // Één: in hoofdletters ÉÉN
      media: { type: 'motion', name: 'loop-boterlap-tafel', alt: 'Gerechten op tafel bij Boterlap' },
    },
    {
      no: '02',
      word: 'Verspreiden',
      line: 'Op het juiste kanaal, bij de juiste mensen.',
      items: ['Contentstrategie en planning', 'Social media beheer', 'Advertenties op Meta en LinkedIn', 'Vacaturecampagnes', 'Lanceringscampagnes'],
      media: { type: 'still', name: 'social-content-behind-the-scenes', alt: 'Achter de schermen bij een social-shoot' },
    },
    {
      no: '03',
      word: 'Vullen',
      line: 'Sollicitaties, aanvragen, reserveringen, tickets. Elke maand zie je wat het oplevert.',
      items: ['Maandrapport in gewone taal', 'Bijsturen op wat werkt', 'Garantie op bereik voor maandpartners'],
      media: { type: 'still', name: 'rodeo-film-bandshoot', alt: 'Band in rood licht' },
    },
  ],
};

// Diensten voor het aanvraagformulier en de branchepagina's (niet meer op de homepage).
export const SERVICES = [
  { code: 'A-01', title: 'Bedrijfsfilm', line: 'Wie jullie zijn, in 90 seconden.' },
  { code: 'A-02', title: 'Recruitmentfilm', line: 'Mensen die solliciteren omdat ze de film zagen.' },
  { code: 'A-03', title: 'Explainer / productfilm', line: 'Ingewikkeld wordt in één keer duidelijk.' },
  { code: 'A-04', title: 'Fotografie', line: 'Mensen, producten, locaties.' },
  { code: 'A-05', title: 'Drone', line: 'Het overzicht dat je vanaf de grond niet ziet.' },
  { code: 'A-06', title: 'Social content', line: 'Een maand aan content uit één dag.' },
];

export const SAMENWERKEN = {
  label: 'Samenwerken',
  heading: 'Begin met één project. Blijf voor het resultaat.',
  monthly: {
    title: 'Maandelijks',
    cards: [
      { name: 'Werving', line: 'Een vacaturecampagne die blijft lopen. Video, vacature-ads en elke maand een rapport over sollicitaties.', price: '[IN TE VULLEN]' },
      { name: 'Merk', line: 'Elke maand nieuwe content en een social kanaal dat loopt. Jullie hoeven niet zelf achter de camera of de planning.', price: '[IN TE VULLEN]' },
      { name: 'Partner', line: 'Strategie, content, social beheer en advertenties in één team. Elke maand bijsturen op wat werkt.', price: '[IN TE VULLEN]' },
    ],
  },
  project: {
    title: 'Per project',
    items: ['Bedrijfsvideo', 'Ads Pack', 'Werving Pack', 'Launch Pack', 'Event', 'Fotografie'],
    line: 'Liever eerst één project? Dat kan ook.',
  },
  guarantee: {
    heading: 'Vullen. Of gratis.',
    text: 'Meer weergaven binnen drie maanden, of de volgende maand is gratis. Geldt voor maandpartners. Hoe we meten lees je bij de vragen.',
  },
};

export const BRANCHES_SECTION = {
  label: 'Branches',
  heading: ['Elke sector', 'een eigen verhaal.'],
};

export const ABOUT = {
  label: 'Over XPSR',
  heading: 'Een bureau dat zelf draait.',
  lead: 'Yorke en Liam. Yorke doet strategie, klantcontact en fotografie, Liam film, productie en techniek. Waar een reclamebureau het beeld inkoopt, maken wij het zelf. Dat scheelt schakels, tijd en geld. Vanuit Harderwijk, door heel Nederland.',
  link: 'Over ons en hoe we werken',
  facts: [
    { big: '10+', small: 'Merken in ons portfolio' },
    { big: '6', small: 'Branches' },
    { big: '2 weken', small: 'Van opname tot oplevering' },
    { big: '1 team', small: 'Van idee tot rapport' },
  ],
  trust: 'VCA Vol · Drone A1/A2/A3 · Eigen klantportaal voor feedback en oplevering',
};

// TODO XPSR: toestemming per klant checken; monochrome SVG-logo's aanleveren (fase 5).
export const CLIENTS = {
  heading: 'Ze gingen je voor.',
  names: ['REYM', 'WIKO', 'E-tronic', 'HBM Machines', 'Lichtbedrijf', 'Bij RoSa', 'Verlan', 'De Zwarte Boer', 'Buitenplaats Het Loo', 'YOUNG Group'],
  // Alleen echte quotes, door XPSR aangeleverd: { text, name, role, company }. Leeg = sectie verborgen.
  quotes: [],
};

// Vragen. Vraag 5 bevat [IN TE VULLEN] en wordt tot die tijd niet getoond.
export const FAQ = {
  label: 'Vragen',
  heading: 'Vragen over samenwerken.',
  items: [
    {
      q: 'Maken jullie alleen de content, of doen jullie ook de marketing?',
      a: 'Allebei. We bedenken wat er moet gebeuren, maken de content en zorgen dat het gezien wordt, met social beheer, advertenties en vacaturecampagnes. Alleen een film of fotoshoot kan ook.',
    },
    { q: 'Wat kost het?', a: 'Dat hangt af van wat je nodig hebt. Je krijgt vooraf altijd een vaste prijs, zonder verrassingen achteraf.' },
    {
      q: 'Hoe weten we of het werkt?',
      a: 'Elke maand krijg je een kort rapport in gewone taal: bereik, reacties en wat het opleverde aan aanvragen of sollicitaties. Wat niet werkt, passen we aan.',
    },
    {
      q: 'Hoe werkt de garantie?',
      a: 'Als maandpartner meten we jullie weergaven in Meta Insights en vergelijken we die met het gemiddelde van de drie maanden voordat we begonnen. Zie je na drie maanden geen groei, dan is de volgende maand gratis. Daarvoor hebben we toegang tot jullie Meta Business-account nodig.',
    },
    {
      q: 'Zit ik vast aan een contract?',
      a: 'Maandpakketten hebben een looptijd van [IN TE VULLEN] maanden, omdat resultaat tijd nodig heeft. Losse projecten hebben geen looptijd.',
    },
    { q: 'Hoe snel is alles klaar?', a: 'Film, foto’s en reels heb je binnen twee weken na de draaidag.' },
    {
      q: 'Kunnen jullie filmen op industriële locaties?',
      a: 'Ja. We zijn VCA Vol-gecertificeerd en vliegen met een drone met C2-label (A1/A2/A3). Jullie werken gewoon door terwijl wij filmen.',
    },
  ],
};

export const CTA = {
  ask: 'Klaar om gezien te worden?',
  call: { before: 'Liever bellen? Yorke: ', number: '+31 6 551 880 54', href: 'tel:+31655188054' },
};

export const FOOTER = {
  tagline: 'Content- en marketingbureau uit Harderwijk. Strategie, film, foto, social en advertenties.',
  services: ['Strategie', 'Social media beheer', 'Advertenties', 'Werving', 'Bedrijfsfilm', 'Fotografie', 'Drone'],
  base: '© 2026 XPSR Studio · KVK 99889102',
};
