/*
 * Dienstpagina's (/diensten/:slug) en de pagina /marketingbureau-harderwijk. Eén template: pages/Dienst.jsx.
 * Copy letterlijk uit de brief van 5 december. Opbouw: H1, eerste alinea met direct antwoord, Wat je krijgt,
 * Zo gaat het, Wat het kost (alleen met een echte vanaf-prijs), een passende case, drie vragen, de primaire knop.
 * [IN TE VULLEN] wordt nooit getoond: een lijstregel of prijs met [IN TE VULLEN] valt weg.
 * faq: indexen in FAQ.items (content/home.js); vragen met [IN TE VULLEN] vallen weg.
 */

// Zo gaat het: de vijf stappen die ook op /over-ons staan.
export const STEPS = [
  { no: '01', title: 'Plan', line: 'Eén gesprek op de vloer. Daarna weten we wat de film moet doen.' },
  { no: '02', title: 'Script', line: 'Elke zin staat vast voordat de camera aangaat.' },
  { no: '03', title: 'Storyboard', line: 'Elk shot getekend, elke seconde gepland.' },
  { no: '04', title: 'Draaidag', line: 'Eén dag op locatie, jullie werken gewoon door.' },
  { no: '05', title: 'Oplevering', line: 'Film, foto’s en reels binnen twee weken.' },
];

export const DIENSTEN = [
  {
    slug: 'bedrijfsfilm',
    name: 'Bedrijfsfilm',
    title: 'Bedrijfsfilm laten maken | XPSR',
    description: 'Een bedrijfsfilm die mensen wel afkijken: kort, met je eigen mensen en met een plan voor waar hij komt te staan. Binnen twee weken na de draaidag klaar.',
    h1: 'Bedrijfsfilm laten maken die mensen wel afkijken',
    intro:
      'Een bedrijfsfilm van XPSR is gemaakt om gezien te worden: kort, met je eigen mensen en met een plan voor waar hij komt te staan. Script, draaidag en montage doen we zelf, en binnen twee weken na de draaidag heb je hem.',
    get: ['script en draaiplan', 'één draaidag, drone optioneel', 'een hoofdfilm van 1:30 tot 2:30', 'drie korte versies voor social (9:16 en 1:1)'],
    price: '[IN TE VULLEN]',
    caseSlug: 'boterlap',
    faq: [0, 3, 5],
    image: 'boterlap-in-de-keuken',
  },
  {
    slug: 'wervingsvideo',
    name: 'Wervingsvideo',
    title: 'Wervingsvideo laten maken | XPSR',
    description: 'Personeel werven met beeld: een wervingsvideo met je eigen collega’s, vacature-ads op Meta en LinkedIn en een rapport op sollicitaties.',
    h1: 'Wervingsvideo laten maken: personeel werven met beeld',
    intro:
      'Een wervingsvideo laat zien hoe het is om bij je te werken, met je eigen collega’s op je eigen vloer. Wij maken de video, zetten hem met vacature-ads op Meta en LinkedIn neer en rapporteren op sollicitaties.',
    get: ['een wervingsvideo van 1:00 tot 1:30', 'drie korte testimonials van medewerkers', 'vier vacature-ads voor Meta en LinkedIn', 'foto’s van team en werkplek'],
    price: '[IN TE VULLEN]',
    caseSlug: 'reym',
    faq: [3, 6, 4],
    image: 'reym-een-dag-uit-het-leven-van-juri',
  },
  {
    slug: 'social-media-uitbesteden',
    name: 'Social media uitbesteden',
    title: 'Social media uitbesteden | XPSR',
    description: 'Social media uitbesteden aan een bureau dat zelf filmt: content, planning, posten, advertenties en elke maand een rapport in gewone taal.',
    h1: 'Social media uitbesteden aan een bureau dat zelf filmt',
    intro:
      'Bij XPSR maken we je content zelf, plannen en posten we elke week en adverteren we waar het loont. Elke maand krijg je een rapport in gewone taal, en als maandpartner geldt onze garantie op bereik.',
    get: ['elke maand een contentsessie', 'een vast aantal reels, foto’s en posts [IN TE VULLEN]', 'planning en posten', 'een maandrapport'],
    price: '[IN TE VULLEN]',
    caseSlug: 'bij-rosa',
    faq: [0, 4, 5],
    image: 'social-content-behind-the-scenes',
  },
  {
    slug: 'advertenties',
    name: 'Advertenties',
    title: 'Adverteren op Meta en LinkedIn | XPSR',
    description: 'Adverteren op Meta en LinkedIn met beeld dat we zelf maken. We testen meerdere openingen en sturen bij op kosten per aanvraag of sollicitatie.',
    h1: 'Adverteren op Meta en LinkedIn, met beeld dat we zelf maken',
    intro:
      'We maken de advertenties zelf, testen per advertentie meerdere openingen en sturen bij op kosten per aanvraag of sollicitatie, niet op likes.',
    get: ['acht ads van 6 tot 20 seconden in 9:16, 4:5 en 1:1', 'twee varianten van de opening per ad', 'ondertiteling en een eindkaart', 'als optie elke maand nieuwe varianten'],
    price: '[IN TE VULLEN]',
    caseSlug: 'de-zwarte-boer',
    faq: [0, 4, 3],
    image: 'stelz-hard-drinks-launch',
  },
  {
    slug: 'fotografie',
    name: 'Fotografie',
    title: 'Bedrijfsfotografie | XPSR',
    description: 'Bedrijfsfotografie voor je site, social en sales: je mensen, producten en locaties, op locatie geschoten en bewerkt in je eigen stijl.',
    h1: 'Bedrijfsfotografie voor je site, social en sales',
    intro:
      'Foto’s van je mensen, producten en locaties die je jaren gebruikt. Op locatie geschoten, bewerkt in je eigen stijl en aangeleverd via ons klantportaal.',
    get: [],
    price: '[IN TE VULLEN]',
    caseSlug: 'de-zwarte-boer',
    faq: [0, 3, 5],
    image: 'block-corporate',
  },
  {
    slug: 'drone',
    name: 'Drone',
    title: 'Dronebeelden laten maken | XPSR',
    description: 'Dronebeelden laten maken, ook op industriële locaties: met een drone met C2-label (A1/A2/A3) en VCA Vol op bouwplaatsen, terreinen en installaties.',
    h1: 'Dronebeelden laten maken, ook op industriële locaties',
    intro:
      'Met een drone met C2-label (A1/A2/A3) en VCA Vol filmen we ook waar het lastig is: bouwplaatsen, terreinen en installaties.',
    get: [],
    price: '[IN TE VULLEN]',
    caseSlug: 'reym',
    faq: [6, 3, 5],
    image: 'reym-locatie',
  },
];

// Lokale pagina. Zelfde template, zonder prijs en lijst.
export const HARDERWIJK = {
  slug: 'marketingbureau-harderwijk',
  name: 'Marketingbureau Harderwijk',
  title: 'Marketingbureau Harderwijk | XPSR',
  description: 'XPSR is een content- en marketingbureau in Harderwijk: video, foto en social content voor bedrijven op de Veluwe en in de rest van Nederland.',
  h1: 'Marketingbureau in Harderwijk',
  intro:
    'XPSR is een content- en marketingbureau in Harderwijk. We maken video, foto en social content voor bedrijven op de Veluwe en in de rest van Nederland, en zorgen dat het gezien wordt.',
  get: [],
  price: '[IN TE VULLEN]',
  caseSlug: 'boterlap',
  faq: [5, 0, 3],
  image: 'rosel-de-lekkerste-broodjeszaak-van-amsterdam',
  links: true, // toont de dienstpagina's als lijst
};

export const getDienst = (slug) => DIENSTEN.find((d) => d.slug === slug);
