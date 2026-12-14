/*
 * Copy van de lichte homepage (/licht/, 14 december): zo kort mogelijk (rond 150 woorden in main, tweede ronde). Iconen (Lucide-namen) vervangen
 * zinnen. Geen em dashes. Cijfers alleen als ze echt zijn: verzonnen voorbeelden ("voorbeeld") komen hier niet.
 * Clips: elke clip hooguit één keer op de pagina; wat nog ontbreekt staat in public/video/README.md.
 */

export const LX_HERO = {
  labelBefore: 'Content- en marketingbureau voor',
  sound: 'Speel de showreel af met geluid',
  full: 'Bekijk de volledige showreel',
  // Kop per branche (brief 14 december); overige branches en "alle": de standaardkop.
  head: 'Je bent beter dan je eruitziet.',
  heads: {
    industrie: 'Je vakmanschap is sterker dan je website.',
    bouw: 'Je projecten zijn mooier dan je portfolio.',
    horeca: 'Je gerechten zijn mooier dan je Instagram.',
    zorg: 'Je zorg is warmer dan je vacaturetekst.',
    recreatie: 'Je park is mooier dan je boekingssite.',
    events: 'Je event is luider dan je feed.',
    retail: 'Je product is beter dan je productfoto.',
  },
};

// TODO XPSR: monochrome klantlogo's als SVG in public/logos/; tot dan geen logobalk ("Ze gingen je voor" is weg).
export const LX_PROOF = {
  stats: [
    { value: 15, suffix: '+', label: 'opdrachten REYM' },
    { value: 25, suffix: '+', label: 'merken' },
    { value: 14, suffix: '\u00a0dagen', label: 'tot oplevering' },
    { value: 100, suffix: '%', label: 'eigen beeld' },
  ],
};

// Diensten als typografische index. clip: preview bij hover (desktop); null = nog geen clip (TODO XPSR).
export const LX_SERVICES = {
  head: 'Bedenken. Maken. Verspreiden.',
  rows: [
    { name: 'Video', to: '/diensten/bedrijfsfilm', clip: 'hero-reel' },
    { name: 'Fotografie', to: '/diensten/fotografie', clip: null },
    { name: 'Drone', to: '/diensten/drone', clip: null },
    { name: 'Social media', to: '/diensten/social-media-uitbesteden', clip: 'reel-boterlap-tafel' },
    { name: 'Advertenties', to: '/diensten/advertenties', clip: null },
    { name: 'Vacaturecampagnes', to: '/diensten/wervingsvideo', clip: 'loop-reym-juri' },
  ],
};

// Branches als één zin: [woord, slug]. De preview komt uit media.motion van de branche (src/data/sectors.ts).
export const LX_SECTORS = {
  before: 'Voor',
  words: [
    ['industrie', 'industrie'],
    ['bouw', 'bouw'],
    ['logistiek', 'logistiek'],
    ['techniek', 'techniek'],
    ['horeca', 'horeca'],
    ['events', 'events'],
    ['sport en wellness', 'sport-en-wellness'],
    ['recreatie', 'recreatie'],
    ['zorg', 'zorg'],
    ['retail', 'retail'],
    ['vastgoed', 'vastgoed'],
    ['dienstverlening', 'zakelijke-dienstverlening'],
  ],
};

// "Ik wil [doel]." Alleen doelen met een clip worden getoond (clip: null = verborgen tot er een is; TODO XPSR).
export const LX_GOALS = {
  before: 'Ik wil',
  items: [
    { id: 'klanten', phrase: 'meer klanten', line: 'Je klanten scrollen. Geef ze iets om voor te stoppen.', clip: 'reel-boterlap-tafel' },
    { id: 'merk', phrase: 'een sterker merk', line: 'Mensen onthouden geen slogans. Wel beelden.', clip: 'hero-reel' },
    { id: 'sollicitaties', phrase: 'meer sollicitaties', line: 'Je volgende collega zit nu te scrollen.', clip: 'loop-reym-juri' },
    { id: 'lancering', phrase: 'een lancering', line: 'Een lancering doe je maar één keer.', clip: null },
    { id: 'event', phrase: 'een vol event', line: 'De reclame voor volgend jaar maak je dit jaar.', clip: null },
    { id: 'product', phrase: 'betere productbeelden', line: 'Je product verdient de hoofdrol.', clip: null },
  ],
};

// Werk: 1 groot en 3 klein, alleen de klantnaam (het REYM-cijfer staat al bij de cijfers).
// TODO XPSR: echte resultaten voor De Zwarte Boer, Boterlap en STËLZ; de "voorbeeld"-cijfers komen hier niet.
export const LX_WORK = {
  head: 'Werk dat gezien is.',
  all: 'Al het werk',
  cases: [
    // type: wat er gemaakt is (overlay "Klant · Type").
    { slug: 'reym', type: 'Wervingsvideo' },
    { slug: 'boterlap', type: 'Foto en video', clip: 'loop-boterlap-tafel' },
    { slug: 'de-zwarte-boer', type: 'Fotografie' },
    { slug: 'stelz', type: 'Productcontent' },
  ],
};

// Afsluiter (rood, full-bleed; components/lx/Cta.jsx). Geen resultaatbeloftes.
export const LX_CTA = {
  head: 'Genoeg gelezen.',
  line: ['30 minuten', '3 verbeterpunten', 'Geen verplichtingen'],
};

// "Laat er licht zijn" (14 december, op verzoek terug): twee stellingen, één tegelijk, dan het slot. Alleen de vette
// regels. Op het slot gaat het licht aan.
export const LX_LICHT = {
  lines: ['Likes betalen geen rekeningen.', 'Stockbeelden zijn leugens met een licentie.'],
  turn: 'Laat er licht zijn.',
};
