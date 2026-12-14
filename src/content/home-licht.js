/*
 * Lichte homepage (/licht/, 14 december, derde ronde): video vertelt het verhaal, tekst is alleen navigatie.
 * Hooguit 60 woorden in main. Geen em dashes. Scheidingstekens (·) tekent de CSS, zodat ze geen woorden zijn.
 * Clips per branche en wat nog ontbreekt: src/config/branche-clips.js en public/video/README.md.
 */

export const LX_HERO = { before: 'Voor', reel: 'Reel', sound: 'Speel de showreel af met geluid' };

// Werk: 1 groot en 4 klein. Overlay alleen klant en branche. clip: een vaste clip voor deze case (anders heroMotion).
export const LX_WORK = {
  label: 'Werk',
  all: 'Al het werk',
  cases: [{ slug: 'reym' }, { slug: 'boterlap', clip: 'loop-boterlap-tafel' }, { slug: 'de-zwarte-boer' }, { slug: 'stelz' }, { slug: 'bij-rosa' }],
};

export const LX_SERVICES = {
  head: 'Vastleggen. Verspreiden. Vullen.',
  items: [
    { icon: 'Video', name: 'Video', to: '/diensten/bedrijfsfilm' },
    { icon: 'Camera', name: 'Foto', to: '/diensten/fotografie' },
    { icon: 'Plane', name: 'Drone', to: '/diensten/drone' },
    { icon: 'Share2', name: 'Social', to: '/diensten/social-media-uitbesteden' },
    { icon: 'Megaphone', name: 'Ads', to: '/diensten/advertenties' },
    { icon: 'Users', name: 'Vacatures', to: '/diensten/wervingsvideo' },
  ],
};

// TODO XPSR: echte monochrome logo's (SVG) in public/logos/; de huidige bestanden zijn tijdelijke woordmerken.
export const LX_CLIENTS = [
  { name: 'REYM', file: 'reym.svg' },
  { name: 'WIKO', file: 'wiko.svg' },
  { name: 'E-tronic', file: 'e-tronic.svg' },
  { name: 'Lichtbedrijf', file: 'lichtbedrijf.svg' },
  { name: 'Bij RoSa', file: 'bij-rosa.svg' },
  { name: 'YOUNG Group', file: 'young-group.svg' },
];

export const LX_CTA = {
  head: 'Genoeg gelezen.',
  line: ['Gratis', '30 minuten', 'Geen groei? Dan is de volgende maand op ons.'],
};

// "Laat er licht zijn" (14 december, op verzoek terug): twee stellingen, één tegelijk, dan het slot. Alleen de vette
// regels. Op het slot gaat het licht aan: zwart wordt wit.
export const LX_LICHT = {
  lines: ['Likes betalen geen rekeningen.', 'Stockbeelden zijn leugens met een licentie.'],
  turn: 'Laat er licht zijn.',
};
