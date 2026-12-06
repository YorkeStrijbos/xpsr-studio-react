/*
 * Alle copy van de homepage op één plek, letterlijk uit de brief "rustig en clean" (5 december).
 * XPSR is een content- en marketingbureau voor alle branches: bedenken, maken, verspreiden, meten.
 * Regels: geen em dashes, geen verzonnen claims, cijfers of quotes. Industrie, VCA en drone horen op
 * /branche/industrie en /branche/bouw (src/content/branches.js). Primaire CTA: src/config/cta.js.
 * "[IN TE VULLEN]" en andere [...]-velden worden nooit getoond (filled() in src/data/cases.ts).
 * Koppen in twee tinten: [hoofdkleur, grijs].
 * Toon (5 december): kort, eigenwijs, met een mening. De lezer is "je"; "jullie" alleen voor het bedrijf van de lezer.
 * Verboden woorden: full-service, resultaatgericht, in één team, passie, op maat, ontzorgen, naar een hoger niveau,
 * toonaangevend. Nergens "de beste" of "nummer 1" als feit; ambitie mag, als ambitie.
 */

export const META = {
  title: 'Content- en marketingbureau | Video, foto en social | XPSR',
  description: 'XPSR maakt bedrijven zichtbaar: video, fotografie, social media en advertenties, zelf gemaakt en gemeten. Vanuit Harderwijk, voor heel Nederland.',
};

// Hero. Het label is een keuzemenu ("... voor [sector ▾]"); de H1 volgt de gekozen sector (lib/sector.jsx).
// clip: een passende clip uit src/assets/media voor die sector; zonder clip de standaard hero-video.
export const HERO = {
  labelBefore: 'Content- en marketingbureau voor',
  heads: {
    alle: 'Je bent beter dan je eruitziet.',
    horeca: 'Je keuken is beter dan je Instagram.',
    industrie: 'Je vakmensen zijn beter dan je vacaturetekst.',
    bouw: 'Je projecten zijn mooier dan je foto’s.',
    events: 'Je event is beter dan je aftermovie.',
    zorg: 'Je zorg is warmer dan je vacaturetekst.',
    retail: 'Je producten zijn beter dan je productfoto’s.',
  },
  clips: { horeca: 'reel-boterlap-tafel', industrie: 'loop-reym-juri' },
  sub: 'Zonde. XPSR is het content- en marketingbureau dat laat zien wat je echt in huis hebt. We bedenken het, maken het zelf en zorgen dat de juiste mensen het zien.',
};

export const PROOF = {
  label: 'Ze gingen je voor',
  // TODO XPSR: monochrome logo's in public/logos/. Tot die tijd de namen klein en grijs.
  clients: ['REYM', 'WIKO', 'E-tronic', 'HBM Machines', 'Lichtbedrijf', 'Bij RoSa', 'Verlan', 'De Zwarte Boer', 'Buitenplaats Het Loo', 'YOUNG Group'],
  // Cijfers die oplopen. value: het getal (of [IN TE VULLEN]), decimals: aantal decimalen (nl-NL, komma),
  // suffix: los van het getal; pop: true laat het achtervoegsel aan het eind in beeld ploppen ("+", "%"),
  // anders staat het er vanaf het begin (" dagen", " mln"). href: het bewijs.
  facts: [
    { value: 15, suffix: '+', pop: true, label: 'opdrachten van één klant in één jaar. Ze blijven terugkomen.', href: '/#werk' },
    { value: 25, suffix: '+', pop: true, label: 'merken in 2026, van bouwplaats tot borrel.', href: '/#werk' },
    { value: 14, suffix: ' dagen', label: 'van draaidag tot oplevering. Geen maanden wachten.', href: '/over-ons#zo-maken-we-het' },
    { value: 100, suffix: '%', pop: true, label: 'eigen beeld. Stock komt er bij ons niet in.', href: '/#reel' },
    // Optioneel vijfde cijfer, alleen als het is ingevuld. TODO XPSR: aantal weergaven in miljoenen (bijv. 2,4).
    { value: '[IN TE VULLEN]', decimals: 1, suffix: ' mln', label: 'weergaven voor klanten in 2026. Gezien, niet alleen gemaakt.', href: '/#werk' },
  ],
  // USP's onder de cijfers. icon: naam uit components/clean/Icon.jsx.
  usps: [
    { icon: 'shield', text: 'VCA Vol gecertificeerd' },
    { icon: 'drone', text: 'Drone met C2-label, bevoegd voor A1, A2 en A3' },
    { icon: 'people', text: 'Geen accountmanagers. Je belt direct met de maker' },
    { icon: 'reel', text: 'Bedenken, filmen, editen en adverteren door dezelfde mensen' },
    { icon: 'factory', text: 'Industrie, bouw, horeca, events, zorg en retail' },
    { icon: 'target', text: 'Vanuit Harderwijk, door heel Nederland' },
  ],
};

export const REEL = {
  label: 'Showreel',
  head: ['Niemand kijkt je bedrijfsfilm.', 'Behalve als hij gemaakt is om gezien te worden.'],
  body: 'Daarom maken we geen films voor op de plank. Elke video krijgt eerst een plan: voor wie hij is, waar hij komt te staan en wat hij moet opleveren. Dan pas gaat de camera aan.',
  button: 'Bekijk de reel',
};

// Manifest: vier stellingen, één tegelijk, dan het slot. Het verloop hoort bij deze sectie (zie Manifest.jsx).
export const MANIFEST = {
  label: 'Wat we vinden · Je mag het oneens zijn',
  lines: [
    ['Likes betalen geen salarissen.', 'We sturen op sollicitaties, aanvragen en gasten. Hartjes zijn bijzaak.'],
    ['Stockbeelden zijn leugens met een licentie.', 'We filmen jouw mensen, jouw vloer en jouw keuken. Nooit die van een ander.'],
    ['Niemand solliciteert op een opsomming.', 'Mensen solliciteren op mensen. Dus laten we die zien.'],
    ['Saai is het duurste wat je kunt posten.', 'Een post die niemand ziet, heb je voor niks betaald.'],
  ],
  turn: 'Laat er licht zijn.',
};

// Wat we doen: één grote zin. {sleutel} verwijst naar een dienst in src/config/services.js (link en preview).
export const WHAT_WE_DO = {
  label: 'Wat we doen',
  sentence:
    'We bedenken wat je moet laten zien en maken het zelf: {video}, {fotografie}, {drone}, {social content} en {AI-productbeelden}. Daarna zorgen we dat het gezien wordt, met {strategie}, {social media beheer}, {advertenties} en {vacaturecampagnes}. En elke maand laten we zien wat het opleverde.',
  method: 'Onze methode heet Vastleggen. Verspreiden. Vullen.',
  methodLink: 'Zo werken we',
};

export const SECTORS = {
  head: ['Van bouwplaats tot borrel.', 'Zes sectoren, één manier van werken.'],
  more: 'Bekijk',
};

// Kies je doel: de doelen zelf staan in src/config/goals.js.
export const GOALS = {
  before: 'Ik wil',
  sub: 'Kies je doel. Wij kiezen de middelen.',
  inside: 'Dit zit erin',
  fits: 'Past bij',
  prev: 'Vorig doel',
  next: 'Volgend doel',
};

export const WORK = {
  head: ['Werk dat gezien is.', 'Echte mensen, echte vloeren. Geen stock.'],
  all: 'Al het werk',
};

export const TOGETHER = {
  head: ['Een marketingafdeling.', 'Zonder vacature.'],
  body: 'Wij maken, posten en adverteren voor je alsof we bij je in dienst zijn. Zonder sollicitatieronde.',
  monthlyLabel: 'Maandelijks',
  monthly: [
    { name: 'Werving', line: 'Een vacaturecampagne die blijft lopen. Video, vacature-ads en elke maand een rapport over sollicitaties.', price: '[IN TE VULLEN]' },
    { name: 'Merk', line: 'Elke maand nieuwe content en een social kanaal dat loopt. Jullie hoeven niet zelf achter de camera of de planning.', price: '[IN TE VULLEN]' },
    { name: 'Partner', line: 'Strategie, content, social beheer en advertenties, door dezelfde mensen. Elke maand bijsturen op wat werkt.', price: '[IN TE VULLEN]' },
  ],
  project: 'Liever eerst één klus? Bedrijfsvideo · Ads Pack · Werving Pack · Launch Pack · Event Pack · Fotografie',
  guarantee: {
    head: ['Geen groei?', 'Dan is de volgende maand op ons.'],
    text: 'Geldt voor maandpartners. We vergelijken je bereik in Meta Insights met de drie maanden voordat we begonnen. Zo zeker zijn we van ons werk.',
  },
};

export const ABOUT = {
  head: ['Twee makers.', 'Geen accountmanagers.'],
  body: 'Je praat altijd met de mensen die het maken. Yorke doet strategie, klanten en fotografie. Liam doet film, productie en techniek. Waar een reclamebureau het beeld inkoopt, maken wij het zelf. Vanuit Harderwijk, door heel Nederland.',
  link: 'Over ons en hoe we werken',
  trust: 'VCA Vol · Drone A1/A2/A3 · Eigen klantportaal voor feedback en oplevering',
  // Portretten (4:5) volgen; tot dan zonder beeld. TODO XPSR: portretten en Liams contact.
  makers: [
    { name: 'Yorke', role: 'Strategie, klanten en fotografie', portrait: '[IN TE VULLEN]', call: { label: 'Bel Yorke', href: 'tel:+31655188054' } },
    { name: 'Liam', role: 'Film, productie en techniek', portrait: '[IN TE VULLEN]', call: { label: 'Contact Liam', href: '[IN TE VULLEN]' } },
  ],
};

// Alleen echte quotes, door XPSR aangeleverd: { text, name, role, company }. Leeg = sectie verborgen.
export const QUOTES = {
  head: 'Wat klanten zeggen.',
  items: [],
};

// Vragen. Antwoorden met [IN TE VULLEN] staan nog niet live (vraag 2, 3 en 8), ook niet in de FAQPage-JSON-LD.
export const FAQ = {
  head: 'Vragen die we vaak krijgen.',
  items: [
    {
      q: 'Wat doet een content- en marketingbureau?',
      a: 'We bedenken wat je moet laten zien, maken het zelf en zorgen dat het gezien wordt. Bij XPSR betekent dat video, fotografie, drone en social content, plus social media beheer, advertenties en vacaturecampagnes. Elke maand zie je wat het opleverde.',
    },
    {
      q: 'Wat kost een bedrijfsfilm laten maken?',
      a: 'Een bedrijfsfilm bij XPSR kost vanaf [IN TE VULLEN] excl. btw. Daarvoor krijg je het script, één draaidag, de montage en drie korte versies voor social. Je weet de prijs altijd vooraf.',
    },
    {
      q: 'Wat kost social media uitbesteden?',
      a: 'Een maandpakket bij XPSR begint bij [IN TE VULLEN] per maand. Daarin zitten content die we zelf maken, planning, posten en een maandrapport. Advertentiebudget komt er los bij.',
    },
    { q: 'Hoe snel is een video klaar?', a: 'Binnen twee weken na de draaidag.' },
    {
      q: 'Hoe werkt de garantie?',
      a: 'Als maandpartner meten we jullie weergaven in Meta Insights en vergelijken we die met het gemiddelde van de drie maanden voordat we begonnen. Zie je na drie maanden geen groei, dan is de volgende maand gratis. Daarvoor hebben we toegang tot jullie Meta Business-account nodig.',
    },
    { q: 'Werken jullie alleen in Harderwijk?', a: 'Nee. We zitten in Harderwijk en werken door heel Nederland.' },
    {
      q: 'Kunnen jullie filmen op industriële locaties?',
      a: 'Ja. We zijn VCA Vol-gecertificeerd en vliegen met een drone met C2-label (A1/A2/A3). Jullie werken gewoon door terwijl wij filmen.',
    },
    {
      q: 'Zit ik vast aan een contract?',
      a: 'Maandpakketten hebben een looptijd van [IN TE VULLEN] maanden, omdat resultaat tijd nodig heeft. Losse projecten hebben geen looptijd.',
    },
  ],
};

export const CLOSING = {
  label: 'Volgende stap',
  team: 'Je krijgt ons zelf aan de lijn.',
  whatsapp: { label: 'App ons', href: '[IN TE VULLEN]' }, // TODO XPSR: WhatsApp-link
  head: ['Genoeg gelezen.', 'Tijd om gezien te worden.'],
  call: { label: 'Bel Yorke', href: 'tel:+31655188054' },
};

export const FOOTER = {
  // Naar de dienstpagina's; diensten zonder eigen pagina wijzen naar de best passende.
  services: [
    { label: 'Strategie', to: '/diensten/social-media-uitbesteden' },
    { label: 'Social media beheer', to: '/diensten/social-media-uitbesteden' },
    { label: 'Advertenties', to: '/diensten/advertenties' },
    { label: 'Vacaturecampagnes', to: '/diensten/wervingsvideo' },
    { label: 'Video', to: '/diensten/bedrijfsfilm' },
    { label: 'Fotografie', to: '/diensten/fotografie' },
    { label: 'Drone', to: '/diensten/drone' },
  ],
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
