/*
 * Copy van de lichte homepage (/licht/, 14 december): hooguit 300 woorden in main. Iconen (Lucide-namen) vervangen
 * zinnen. Geen em dashes. Cijfers alleen als ze echt zijn: verzonnen voorbeelden ("voorbeeld") komen hier niet.
 * Clips: elke clip hooguit één keer op de pagina; wat nog ontbreekt staat in public/video/README.md.
 */

export const LX_HERO = {
  labelBefore: 'Content- en marketingbureau voor',
  sub: 'We maken het zelf en zorgen dat de juiste mensen het zien.',
  chips: [
    { icon: 'Clock', text: '30 minuten' },
    { icon: 'ListChecks', text: '3 verbeterpunten' },
    { icon: 'BadgeCheck', text: 'Geen verplichtingen' },
  ],
};

export const LX_REEL = { label: 'Showreel', head: 'Elk shot heeft een doel.', play: 'Bekijk met geluid' };

// TODO XPSR: monochrome klantlogo's als SVG in public/logos/; tot dan geen logobalk ("Ze gingen je voor" is weg).
export const LX_PROOF = {
  stats: [
    { value: 15, suffix: '+', label: 'opdrachten van één klant' },
    { value: 25, suffix: '+', label: 'merken in 2026' },
    { value: 14, suffix: ' dagen', label: 'van draaidag tot oplevering' },
    { value: 100, suffix: '%', label: 'eigen beeld, nooit stock' },
  ],
  usps: [
    { icon: 'ShieldCheck', text: 'VCA Vol' },
    { icon: 'Plane', text: 'Drone A1/A2/A3' },
    { icon: 'UserRound', text: 'Vast aanspreekpunt' },
    { icon: 'MapPin', text: 'Heel Nederland' },
  ],
};

// Elke stelling over een eigen clip. TODO XPSR: clips manifest-*.mp4 (zie public/video/README.md); tot dan een still.
export const LX_MANIFEST = {
  label: 'Wat we vinden',
  turn: 'Licht. Camera. Actie.',
  lines: [
    { text: 'Likes betalen geen rekeningen.', still: 'social-content-behind-the-scenes' },
    { text: 'Stockbeelden zijn leugens met een licentie.', still: 'reym-locatie' },
    { text: 'Saai is het duurste wat je kunt posten.', still: 'rodeo-film-bandshoot' },
  ],
};

export const LX_SERVICES = {
  label: 'Wat we doen',
  head: 'Vastleggen. Verspreiden. Vullen.',
  tiles: [
    { icon: 'Video', name: 'Video', to: '/diensten/bedrijfsfilm' },
    { icon: 'Camera', name: 'Foto', to: '/diensten/fotografie' },
    { icon: 'Plane', name: 'Drone', to: '/diensten/drone' },
    { icon: 'Share2', name: 'Social', to: '/diensten/social-media-uitbesteden' },
    { icon: 'Megaphone', name: 'Advertenties', to: '/diensten/advertenties' },
    { icon: 'Users', name: 'Vacatures', to: '/diensten/wervingsvideo' },
  ],
  how: { text: 'Zo werken we', to: '/over-ons#zo-maken-we-het' },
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

// Doelen als tabs (id's uit src/config/goals.js). claim: korte versie; inside: chips met icoon.
export const LX_GOALS = {
  head: 'Kies je doel.',
  fitsLabel: 'Past bij',
  items: [
    { id: 'klanten', tab: 'Klanten', icon: 'Target', claim: 'Je klanten scrollen. Wij zorgen dat ze stoppen.', inside: [['Clapperboard', 'Content'], ['Share2', 'Social beheer'], ['Megaphone', 'Ads'], ['BarChart3', 'Maandrapport']], fits: 'Merk of Partner' },
    { id: 'merk', tab: 'Merk', icon: 'Sparkles', claim: 'Mensen onthouden geen slogans, wel beelden.', inside: [['Video', 'Bedrijfsfilm'], ['Camera', 'Fotografie'], ['Plane', 'Drone'], ['Calendar', 'Contentplan']], fits: 'Bedrijfsvideo of Merk' },
    { id: 'sollicitaties', tab: 'Sollicitaties', icon: 'Users', claim: 'Je volgende collega zit te scrollen.', inside: [['Video', 'Wervingsvideo'], ['UserRound', 'Testimonials'], ['Megaphone', 'Vacature-ads'], ['BarChart3', 'Maandrapport']], fits: 'Werving' },
    { id: 'lancering', tab: 'Lancering', icon: 'Rocket', claim: 'Een opening zonder publiek is een generale repetitie.', inside: [['Clapperboard', 'Teaser'], ['Video', 'Reel op de dag'], ['FileVideo', 'Aftermovie'], ['Megaphone', 'Ads']], fits: 'Launch Pack' },
    { id: 'event', tab: 'Event', icon: 'Ticket', claim: 'De reclame voor volgend jaar maak je dit jaar.', inside: [['Camera', 'Foto en video'], ['Video', 'Live reels'], ['FileVideo', 'Aftermovie'], ['Clapperboard', 'Teaser']], fits: 'Event Pack' },
    { id: 'product', tab: 'Product', icon: 'Package', claim: 'Online kan niemand je product vastpakken.', inside: [['Camera', 'Productfoto'], ['Video', 'Productvideo'], ['Sparkles', 'AI-beelden'], ['Megaphone', 'Ads']], fits: 'Ads Pack of Merk' },
  ],
};

// Werk: 1 groot en 3 klein. Titels hooguit 8 woorden. Eén cijfer per case, alleen als het echt is.
// TODO XPSR: echte resultaten voor De Zwarte Boer, Boterlap en STËLZ (nu alleen "voorbeeld", dus niet getoond).
export const LX_WORK = {
  head: 'Werk dat gezien is.',
  all: 'Al het werk',
  cases: [
    { slug: 'reym', title: 'Een dag uit het leven van Juri.' },
    // De reel gebruikt al reel-boterlap-tafel; deze case krijgt de andere Boterlap-clip.
    { slug: 'boterlap', title: 'Van keuken naar tafel, in foto en video.', clip: 'loop-boterlap-tafel' },
    { slug: 'de-zwarte-boer', title: 'Gerechten die je wilt bestellen.' },
    { slug: 'stelz', title: 'Productbeelden voor een hard drinks merk.' },
  ],
};

export const LX_TOGETHER = {
  label: 'Samenwerken',
  head: ['Jouw bedrijf, jouw manier.', 'Wij sluiten naadloos aan.'],
  seam: 'naadloos',
  forms: [
    { icon: 'Users', name: 'Werving', line: 'Een vacaturecampagne die blijft lopen, met maandrapport.' },
    { icon: 'Sparkles', name: 'Merk', line: 'Elke maand nieuwe content, in jouw stijl.' },
    { icon: 'Handshake', name: 'Partner', line: 'Strategie, content, social en ads, elke maand bijgestuurd.' },
  ],
  packsLabel: 'Liever één klus?',
  packs: [
    { icon: 'Video', text: 'Bedrijfsvideo' },
    { icon: 'Megaphone', text: 'Ads Pack' },
    { icon: 'Users', text: 'Werving Pack' },
    { icon: 'Rocket', text: 'Launch Pack' },
    { icon: 'Ticket', text: 'Event Pack' },
    { icon: 'Camera', text: 'Fotografie' },
  ],
  guarantee: { icon: 'TrendingUp', head: ['Geen groei?', 'Dan is de volgende maand op ons.'], line: 'Voor maandpartners, gemeten in Meta Insights.' },
};

export const LX_CLOSING = { head: ['Genoeg gelezen.', 'Tijd om gezien te worden.'] };
