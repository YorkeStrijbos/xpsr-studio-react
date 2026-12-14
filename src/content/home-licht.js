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

export const LX_REEL = { head: 'Elk shot heeft een doel.', play: 'Bekijk met geluid' };

// TODO XPSR: monochrome klantlogo's als SVG in public/logos/; tot dan geen logobalk ("Ze gingen je voor" is weg).
export const LX_PROOF = {
  stats: [
    { value: 15, suffix: '+', label: 'opdrachten REYM' },
    { value: 25, suffix: '+', label: 'merken' },
    { value: 14, suffix: '\u00a0dagen', label: 'tot oplevering' },
    { value: 100, suffix: '%', label: 'eigen beeld' },
  ],
};

// Elke stelling over een eigen clip. TODO XPSR: clips manifest-*.mp4 (zie public/video/README.md); tot dan een still.
export const LX_MANIFEST = {
  turn: 'Licht. Camera. Actie.',
  lines: [
    { text: 'Likes betalen geen rekeningen.', still: 'social-content-behind-the-scenes' },
    { text: 'Stockbeelden zijn leugens met een licentie.', still: 'reym-locatie' },
    { text: 'Saai is het duurste wat je kunt posten.', still: 'rodeo-film-bandshoot' },
  ],
};

export const LX_SERVICES = {
  head: 'Bedenken. Maken. Verspreiden.',
  tiles: [
    { icon: 'Video', name: 'Video', to: '/diensten/bedrijfsfilm' },
    { icon: 'Camera', name: 'Fotografie', to: '/diensten/fotografie' },
    { icon: 'Plane', name: 'Drone', to: '/diensten/drone' },
    { icon: 'Share2', name: 'Social media', to: '/diensten/social-media-uitbesteden' },
    { icon: 'Megaphone', name: 'Advertenties', to: '/diensten/advertenties' },
    { icon: 'Users', name: 'Vacaturecampagnes', to: '/diensten/wervingsvideo' },
  ],
};

// Icoon per branche (slug uit src/data/sectors.ts).
export const LX_SECTOR_ICONS = {
  industrie: 'Factory',
  bouw: 'HardHat',
  logistiek: 'Truck',
  techniek: 'Wrench',
  horeca: 'UtensilsCrossed',
  events: 'PartyPopper',
  'sport-en-wellness': 'Dumbbell',
  recreatie: 'TentTree',
  zorg: 'HeartPulse',
  retail: 'ShoppingBag',
  vastgoed: 'Building2',
  'zakelijke-dienstverlening': 'Briefcase',
};

export const LX_SECTORS = { head: 'Van bouwplaats tot borrel.', all: 'Alle branches' };

// Doelen als tabs (id's uit src/config/goals.js). claim: korte versie.
export const LX_GOALS = {
  head: 'Kies je doel.',
  items: [
    { id: 'klanten', tab: 'Klanten', icon: 'Target', claim: 'Je klanten scrollen. Geef ze iets om voor te stoppen.' },
    { id: 'merk', tab: 'Merk', icon: 'Sparkles', claim: 'Mensen onthouden geen slogans, wel beelden.' },
    { id: 'sollicitaties', tab: 'Sollicitaties', icon: 'Users', claim: 'Je volgende collega zit te scrollen.' },
    { id: 'lancering', tab: 'Lancering', icon: 'Rocket', claim: 'Een opening zonder publiek is een generale repetitie.' },
    { id: 'event', tab: 'Event', icon: 'Ticket', claim: 'De reclame voor volgend jaar maak je dit jaar.' },
    { id: 'product', tab: 'Product', icon: 'Package', claim: 'Online kan niemand je product vastpakken.' },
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

export const LX_TOGETHER = {
  head: ['Jouw bedrijf, jouw manier.', 'Wij sluiten naadloos aan.'],
  seam: 'naadloos',
  forms: [
    { icon: 'Users', name: 'Werving' },
    { icon: 'Sparkles', name: 'Merk' },
    { icon: 'Handshake', name: 'Partner' },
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
