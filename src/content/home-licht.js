/*
 * Copy van de lichte homepage (/licht/, 14 december): zo kort mogelijk (rond 150 woorden in main, tweede ronde). Iconen (Lucide-namen) vervangen
 * zinnen. Geen em dashes. Cijfers alleen als ze echt zijn: verzonnen voorbeelden ("voorbeeld") komen hier niet.
 * Clips: elke clip hooguit één keer op de pagina; wat nog ontbreekt staat in public/video/README.md.
 */

export const LX_HERO = {
  labelBefore: 'Content- en marketingbureau voor',
  sound: 'Speel de showreel af met geluid',
  chips: [
    { icon: 'Clock', text: '30 minuten' },
    { icon: 'ListChecks', text: '3 verbeterpunten' },
    { icon: 'BadgeCheck', text: 'Geen verplichtingen' },
  ],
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
  head: 'Vastleggen. Verspreiden. Vullen.',
  tiles: [
    { icon: 'Video', name: 'Video', to: '/diensten/bedrijfsfilm' },
    { icon: 'Camera', name: 'Foto', to: '/diensten/fotografie' },
    { icon: 'Plane', name: 'Drone', to: '/diensten/drone' },
    { icon: 'Share2', name: 'Social', to: '/diensten/social-media-uitbesteden' },
    { icon: 'Megaphone', name: 'Advertenties', to: '/diensten/advertenties' },
    { icon: 'Users', name: 'Vacatures', to: '/diensten/wervingsvideo' },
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
    { id: 'klanten', tab: 'Klanten', icon: 'Target', claim: 'Je klanten scrollen. Wij zorgen dat ze stoppen.' },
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
    { slug: 'reym' },
    // De reel gebruikt al reel-boterlap-tafel; deze case krijgt de andere Boterlap-clip.
    { slug: 'boterlap', clip: 'loop-boterlap-tafel' },
    { slug: 'de-zwarte-boer' },
    { slug: 'stelz' },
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
  guarantee: { icon: 'TrendingUp', head: ['Geen groei?', 'Dan is de volgende maand op ons.'] },
};

export const LX_CLOSING = { head: ['Genoeg gelezen.', 'Tijd om gezien te worden.'] };

// "Laat er licht zijn" (14 december, op verzoek terug): twee stellingen, één tegelijk, dan het slot. Alleen de vette
// regels. Op het slot gaat het licht aan.
export const LX_LICHT = {
  lines: ['Likes betalen geen rekeningen.', 'Stockbeelden zijn leugens met een licentie.'],
  turn: 'Laat er licht zijn.',
};
