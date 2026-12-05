/*
 * Montage in de hero: één bestand (public/media/hero-reel.mp4, gemaakt met ffmpeg uit bestaande clips en stills),
 * per fragment de tijd, wat er gemaakt is en waar de labels in beeld staan (x en y in procenten van de kaart).
 * Labels komen uit de bestandsnaam of de casegegevens; wat niet zeker is staat op [IN TE VULLEN] en wordt niet getoond.
 * Volgorde: horeca, events, industrie en product in de eerste 6 seconden.
 */
export const HERO_REEL = {
  src: 'media/hero-reel.mp4', // relatief aan BASE_URL
  fallback: 'loop-boterlap-tafel',
  clips: [
    { from: 0, to: 1.5, source: 'loop-boterlap-tafel', labels: [{ text: 'Video · Horeca', x: 68, y: 34 }, { text: '[IN TE VULLEN]', x: 74, y: 58 }] },
    { from: 1.5, to: 3, source: 'bij-rosa', labels: [{ text: 'Events', x: 70, y: 30 }] },
    { from: 3, to: 4.5, source: 'loop-reym-juri', labels: [{ text: 'Wervingsvideo · Industrie', x: 62, y: 36 }] },
    { from: 4.5, to: 6, source: 'stelz-hard-drinks-launch', labels: [{ text: 'Lancering · Product', x: 66, y: 32 }] },
    { from: 6, to: 7.5, source: 'zwarte-boer-foodstyling', labels: [{ text: 'Foodstyling · Horeca', x: 64, y: 40 }] },
    { from: 7.5, to: 9, source: 'rosel-de-lekkerste-broodjeszaak-van-amsterdam', labels: [{ text: 'Horeca', x: 70, y: 34 }] },
    { from: 9, to: 10.6, source: 'reel-boterlap-tafel', labels: [{ text: 'Video · Horeca', x: 68, y: 34 }] },
  ],
};
