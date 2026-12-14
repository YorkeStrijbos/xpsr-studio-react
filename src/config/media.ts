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

/*
 * Showreel op Vimeo (lichte homepage, 14 december): de hero speelt hem muted als achtergrond (background=1, zonder
 * bediening); een klik opent hem met geluid (Reel.jsx). dnt=1: geen tracking-cookies van Vimeo.
 * poster: het Vimeo-thumbnail in 1920x1080, voor de eerste indruk (LCP) en bij reduced motion.
 */
export const SHOWREEL_VIMEO = {
  id: '1127917436',
  title: 'XPSR Studio Showreel',
  // Achtergrond in de hero: de eerste en laatste 5 s overslaan (loop van 5 s tot het einde min 5 s).
  trim: 5,
  poster: 'https://i.vimeocdn.com/video/2070777331-55fef6dcd44d12937452410aa53031e4d0c9fd9318057a091e4507efbbcccbd9-d_1920x1080',
  background: (id: string) => `https://player.vimeo.com/video/${id}?background=1&dnt=1#t=5s`,
  withSound: (id: string) => `https://player.vimeo.com/video/${id}?autoplay=1&dnt=1&title=0&byline=0&portrait=0`,
};
