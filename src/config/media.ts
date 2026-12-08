/*
 * Herovideo: één plek voor de bronnen. Een nieuwe video is alleen een bestand vervangen in public/media/.
 * desktop: mp4 (en optioneel webm), mobile: mp4 voor schermen smaller dan MOBILE_MAX px, poster: eerste beeld.
 * Lege webm = overgeslagen. TODO XPSR: nieuwe herovideo; mobiel eigen staande of lichtere versie.
 */
import poster from '../assets/media/loop-reym-juri-poster.webp?url';

const BASE = import.meta.env.BASE_URL;

export const MOBILE_MAX = 767;

export const HERO_VIDEO = {
  desktop: { mp4: `${BASE}media/hero-reel.mp4`, webm: '' },
  mobile: { mp4: `${BASE}media/hero-reel.mp4` },
  poster,
};

/** Bronnen voor deze schermbreedte, in volgorde (webm eerst als die er is). */
export function heroSources(width: number) {
  if (width <= MOBILE_MAX) return [{ src: HERO_VIDEO.mobile.mp4, type: 'video/mp4' }];
  return [
    ...(HERO_VIDEO.desktop.webm ? [{ src: HERO_VIDEO.desktop.webm, type: 'video/webm' }] : []),
    { src: HERO_VIDEO.desktop.mp4, type: 'video/mp4' },
  ];
}
