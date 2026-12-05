/*
 * Diensten in de grote zin van "Wat we doen": per {sleutel} de link en de media voor de preview die de cursor volgt.
 * Diensten zonder eigen pagina wijzen naar de best passende dienstpagina. Geen media = geen preview.
 */
export const SERVICE_LINKS = {
  video: { href: '/diensten/bedrijfsfilm', media: { type: 'motion', name: 'reel-boterlap-tafel' } },
  fotografie: { href: '/diensten/fotografie', media: { type: 'still', name: 'block-corporate' } },
  drone: { href: '/diensten/drone', media: { type: 'still', name: 'reym-locatie' } },
  'social content': { href: '/diensten/social-media-uitbesteden', media: { type: 'still', name: 'social-content-behind-the-scenes' } },
  'AI-productbeelden': { href: '/diensten/fotografie', media: null },
  strategie: { href: '/diensten/social-media-uitbesteden', media: null },
  'social media beheer': { href: '/diensten/social-media-uitbesteden', media: { type: 'still', name: 'rosel-bts' } },
  advertenties: { href: '/diensten/advertenties', media: null },
  vacaturecampagnes: { href: '/diensten/wervingsvideo', media: { type: 'motion', name: 'loop-reym-juri' } },
};
