/*
 * Showreel: de chips boven de speler en de vergelijking "Ruw vs. XPSR".
 * reels: id, label, src (eigen bestand onder public/media, of null), poster, start (seconde in de hoofdreel).
 *   Zolang er geen losse reels zijn, speelt elke chip de hoofdreel vanaf het hoofdstuk van die sector.
 *   Een chip zonder src en zonder start wordt niet getoond. TODO XPSR: starttijden en losse reels.
 * social: verticale reels voor het telefoonframe (src en poster). Leeg = geen Social-chip. TODO XPSR.
 * compare: paren van hetzelfde frame, ruw en eindresultaat (stills uit src/assets/media). Leeg = blok verborgen. TODO XPSR.
 * sector: welke chip actief wordt bij een gekozen sector.
 */
const TBD = '[IN TE VULLEN]';

export const REELS = [
  { id: 'alles', label: 'Alles', src: null, poster: null, start: 0 },
  { id: 'horeca', label: 'Horeca', src: null, poster: null, start: TBD },
  { id: 'industrie', label: 'Industrie', src: null, poster: null, start: TBD },
  { id: 'events', label: 'Events', src: null, poster: null, start: TBD },
  { id: 'werving', label: 'Werving', src: null, poster: null, start: TBD },
];

export const SOCIAL = []; // { src, poster, alt }

export const COMPARE = []; // { raw: 'naam-still', final: 'naam-still', alt }

export const REEL_FOR_SECTOR = { horeca: 'horeca', industrie: 'industrie', events: 'events', bouw: 'alles', zorg: 'werving', retail: 'alles', alle: 'alles' };

/*
 * Alleen in development, met ?demo=1: voorbeelddata uit bestaande clips en stills, zodat de chips, het
 * telefoonframe en de vergelijking te testen zijn. Komt nooit in een build.
 */
export const DEMO = {
  starts: { horeca: 0, industrie: 3.5, events: 6, werving: 3.5 },
  social: [
    { motion: 'reel-boterlap-tafel', alt: 'Voorbeeld: reel bij Boterlap' },
    { motion: 'loop-reym-juri', alt: 'Voorbeeld: reel bij REYM' },
    { motion: 'loop-boterlap-tafel', alt: 'Voorbeeld: reel aan tafel' },
  ],
  compare: [{ raw: 'boterlap-gerechten', final: 'boterlap-gerechten', alt: 'Voorbeeld: gerechten van Boterlap' }],
};
