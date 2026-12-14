/*
 * Herovideo per branche (lichte homepage). Alleen vrijgegeven beelden uit die branche; nooit een clip uit een andere
 * branche. Zonder eigen clip: de algemene showreel-loop (GENERAL, een mix van eigen werk).
 * clip: naam uit src/assets/media (of GENERAL), todo: wat XPSR nog moet aanleveren (zie public/video/README.md).
 * TODO XPSR: per branche ook een staande versie (1080x1920) voor mobiel: mobile.
 */
export const GENERAL = 'hero-reel';

export const BRANCHE_CLIPS = {
  industrie: { clip: 'loop-reym-juri', todo: 'hero-industrie: REYM of WIKO' },
  bouw: { clip: null, todo: 'hero-bouw' },
  logistiek: { clip: null, todo: 'hero-logistiek' },
  techniek: { clip: null, todo: 'hero-techniek' },
  horeca: { clip: 'loop-boterlap-tafel', todo: 'hero-horeca: Boterlap of De Zwarte Boer' },
  events: { clip: null, todo: 'hero-events: Veluwe Fair' },
  'sport-en-wellness': { clip: null, todo: 'hero-sport-en-wellness' },
  recreatie: { clip: null, todo: 'hero-recreatie: RvB Groep vakantiepark' },
  zorg: { clip: null, todo: 'hero-zorg: In de Luwte of De Bagijnhof' },
  retail: { clip: null, todo: 'hero-retail: STËLZ' },
  vastgoed: { clip: null, todo: 'hero-vastgoed' },
  'zakelijke-dienstverlening': { clip: null, todo: 'hero-zakelijke-dienstverlening' },
};

export const heroClipFor = (sector) => BRANCHE_CLIPS[sector]?.clip ?? GENERAL;
