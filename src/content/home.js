/*
 * Alle copy van de homepage op één plek, letterlijk uit de brief "rustig en clean" (5 december).
 * XPSR is een content- en marketingbureau voor alle branches: bedenken, maken, verspreiden, meten.
 * Regels: geen em dashes, geen verzonnen claims, cijfers of quotes. Industrie, VCA en drone horen op
 * /branche/industrie en /branche/bouw (src/content/branches.js). Primaire CTA: src/config/cta.js.
 * "[IN TE VULLEN]" en andere [...]-velden worden nooit getoond (filled() in src/data/cases.js).
 * Koppen in twee tinten: [hoofdkleur, grijs].
 */

export const META = {
  title: 'XPSR Studio | Content- en marketingbureau uit Harderwijk',
  description: 'Content- en marketingbureau uit Harderwijk. Strategie, film, foto, social en advertenties: wij bedenken, maken, verspreiden en meten, voor elke branche.',
};

export const HERO = {
  label: 'Content- en marketingbureau · Harderwijk',
  head: ['Jullie maken het.', 'Wij laten het zien.'],
  sub: 'Film, foto, social en advertenties voor bedrijven die beter zijn dan hun beeld nu laat zien. Eén team dat het bedenkt, maakt, verspreidt en meet.',
};

export const PROOF = {
  label: 'Ze gingen je voor',
  // TODO XPSR: monochrome logo's in public/logos/. Tot die tijd de namen klein en grijs.
  clients: ['REYM', 'WIKO', 'E-tronic', 'HBM Machines', 'Lichtbedrijf', 'Bij RoSa', 'Verlan', 'De Zwarte Boer', 'Buitenplaats Het Loo', 'YOUNG Group'],
  facts: [
    { big: '10+', small: 'merken in ons portfolio' },
    { big: '6', small: 'branches' },
    { big: '2 weken', small: 'van opname tot oplevering' },
    { big: '1 team', small: 'van idee tot rapport' },
  ],
};

export const STATEMENT = {
  label: 'Geen stock · Geen toneel · Gewoon echt',
  // "bedrijfsfilmpje" krijgt de rode doorhaling.
  head: { before: 'Geen ', struck: 'bedrijfsfilmpje', after: '.', second: 'Een reden om voor jullie te kiezen.' },
  body: 'De meeste bedrijven doen mooier werk dan hun content laat zien. Wij draaien dat om. We bepalen wat jullie moeten laten zien, maken het, en zorgen dat het de juiste mensen bereikt: kandidaten, klanten en gasten.',
  fullReel: 'Bekijk de volledige reel',
  reelPill: 'Bekijk de reel',
};

// Lichten aan: drie regels in twee tinten, één tegelijk, dan het slot.
export const LIGHTS = {
  lines: [
    ['Je zoekt mensen.', 'Zij zoeken een plek die goed voelt.'],
    ['Je post elke week.', 'Alleen ziet niemand het.'],
    ['Je product is goed.', 'Alleen snapt niemand het in één keer.'],
  ],
  turn: 'Tijd om de lichten aan te zetten.',
};

// Wat we doen. icon: naam uit components/clean/Icon.jsx. href alleen als er een pagina of anker is.
// TODO XPSR: dienstpagina's; dan per rij een href.
export const SERVICES_LIST = {
  head: ['Wat we doen.', 'Alles om gezien te worden, in één team.'],
  groups: [
    {
      label: 'Vastleggen',
      rows: [
        { icon: 'video', name: 'Video', line: 'Bedrijfsfilm, wervingsvideo, explainer en aftermovie.' },
        { icon: 'camera', name: 'Fotografie', line: 'Mensen, producten, locaties en events.' },
        { icon: 'drone', name: 'Drone', line: 'Het overzicht dat je vanaf de grond niet ziet.' },
        { icon: 'reel', name: 'Social content', line: 'Reels en shorts. Een maand aan content uit één draaidag.' },
        { icon: 'spark', name: 'AI-productbeelden', line: 'Productbeelden in elke setting, zonder nieuwe shoot.' },
      ],
    },
    {
      label: 'Verspreiden',
      rows: [
        { icon: 'plan', name: 'Strategie en contentplan', line: 'Wat je laat zien, waar en wanneer.' },
        { icon: 'calendar', name: 'Social media beheer', line: 'Plannen en posten, elke week.' },
        { icon: 'target', name: 'Advertenties', line: 'Campagnes op Meta en LinkedIn die we testen en bijsturen.' },
        { icon: 'people', name: 'Vacaturecampagnes', line: 'Video, vacature-ads en een rapport over sollicitaties.' },
      ],
    },
    {
      label: 'Vullen',
      rows: [
        { icon: 'chart', name: 'Rapportage', line: 'Elke maand in gewone taal: bereik, reacties en aanvragen.' },
        { icon: 'shield', name: 'Garantie', line: 'Meer weergaven binnen drie maanden, of de volgende maand gratis.', href: '/#garantie' },
      ],
    },
  ],
};

export const SECTORS = {
  head: ['Voor wie we werken.', 'Elke sector een eigen verhaal.'],
  more: 'Bekijk',
};

export const WORK = {
  head: ['Dit lieten we zien.', 'Een greep uit het werk.'],
  all: 'Al het werk',
};

export const TOGETHER = {
  head: ['Begin met één project.', 'Blijf voor het resultaat.'],
  monthlyLabel: 'Maandelijks',
  monthly: [
    { name: 'Werving', line: 'Een vacaturecampagne die blijft lopen. Video, vacature-ads en elke maand een rapport over sollicitaties.', price: '[IN TE VULLEN]' },
    { name: 'Merk', line: 'Elke maand nieuwe content en een social kanaal dat loopt. Jullie hoeven niet zelf achter de camera of de planning.', price: '[IN TE VULLEN]' },
    { name: 'Partner', line: 'Strategie, content, social beheer en advertenties in één team. Elke maand bijsturen op wat werkt.', price: '[IN TE VULLEN]' },
  ],
  project: 'Liever eerst één project? Bedrijfsvideo · Ads Pack · Werving Pack · Launch Pack · Event · Fotografie',
  guarantee: {
    head: 'Vullen. Of gratis.',
    text: 'Meer weergaven binnen drie maanden, of de volgende maand is gratis. Geldt voor maandpartners. Hoe we meten lees je bij de vragen.',
  },
};

export const ABOUT = {
  head: ['Een bureau dat zelf draait.', 'Vanuit Harderwijk, door heel Nederland.'],
  body: 'Yorke en Liam. Yorke doet strategie, klantcontact en fotografie, Liam film, productie en techniek. Waar een reclamebureau het beeld inkoopt, maken wij het zelf. Dat scheelt schakels, tijd en geld.',
  link: 'Over ons en hoe we werken',
  trust: 'VCA Vol · Drone A1/A2/A3 · Eigen klantportaal voor feedback en oplevering',
};

// Alleen echte quotes, door XPSR aangeleverd: { text, name, role, company }. Leeg = sectie verborgen.
export const QUOTES = {
  head: 'Wat klanten zeggen.',
  items: [],
};

// Vraag 5 bevat [IN TE VULLEN] en staat tot die tijd niet live.
export const FAQ = {
  head: 'Vragen over samenwerken.',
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

export const CLOSING = {
  label: 'Volgende stap',
  head: 'Klaar om gezien te worden?',
  call: { label: 'Bel Yorke', href: 'tel:+31655188054' },
};

export const FOOTER = {
  services: ['Strategie', 'Social media beheer', 'Advertenties', 'Vacaturecampagnes', 'Video', 'Fotografie', 'Drone'],
  studio: [
    { to: '/cases', label: 'Werk' },
    { to: '/over-ons', label: 'Over ons' },
    { to: '/contact', label: 'Contact' },
  ],
  // TODO XPSR: Privacy en Algemene voorwaarden bestaan nog niet als pagina; tot dan niet getoond.
  legal: [
    { label: 'Privacy', to: '[IN TE VULLEN]' },
    { label: 'Algemene voorwaarden', to: '[IN TE VULLEN]' },
  ],
  kvk: 'KVK 99889102',
  copyright: '© 2026 XPSR Studio',
};

// Diensten voor het aanvraagformulier en de branchepagina's (niet op de homepage).
export const SERVICES = [
  { code: 'A-01', title: 'Bedrijfsfilm', line: 'Wie jullie zijn, in 90 seconden.' },
  { code: 'A-02', title: 'Recruitmentfilm', line: 'Mensen die solliciteren omdat ze de film zagen.' },
  { code: 'A-03', title: 'Explainer / productfilm', line: 'Ingewikkeld wordt in één keer duidelijk.' },
  { code: 'A-04', title: 'Fotografie', line: 'Mensen, producten, locaties.' },
  { code: 'A-05', title: 'Drone', line: 'Het overzicht dat je vanaf de grond niet ziet.' },
  { code: 'A-06', title: 'Social content', line: 'Een maand aan content uit één dag.' },
];
