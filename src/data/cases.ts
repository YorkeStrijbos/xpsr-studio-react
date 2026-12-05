/*
 * Alle cases op één plek (5 december). Velden per case:
 *   klant, sector (sleutel uit content/branches.js), sectorLabel (zoals getoond), resultaat (één regel),
 *   aanpak (één zin met aantallen), deliverables (lijst), periode, kanalen (lijst), media, quote (optioneel),
 *   regel (de huidige korte zin; terugval als resultaat en aanpak ontbreken), uitdaging (voor de casepagina).
 * Niets verzinnen: alles met [IN TE VULLEN] of [PLACEHOLDER] wordt nooit getoond (zie filled).
 * Media verwijzen naar namen uit src/assets/media. Volgorde = standaardvolgorde op de site.
 * Voor de rest van de site zijn er Engelse aliassen (client, branch, cover, heroMotion, gallery, line, made).
 */

const TBD = '[IN TE VULLEN]';
const P = '[PLACEHOLDER]';

const RAW = [
  {
    slug: 'reym',
    klant: 'REYM',
    sector: 'industrie',
    sectorLabel: 'Industriële reiniging',
    gemaakt: 'Recruitmentfilm',
    regel: 'Een dag uit het leven van Juri, van helm op tot klus geklaard.',
    resultaat: TBD,
    aanpak: TBD,
    deliverables: [TBD],
    periode: TBD,
    kanalen: [],
    uitdaging: P,
    media: {
      cover: { name: 'reym-een-dag-uit-het-leven-van-juri', alt: 'Juri van REYM zet zijn helm en masker op' },
      motion: 'loop-reym-juri',
      gallery: [{ name: 'reym-locatie', alt: 'Luchtfoto van een REYM-locatie' }],
    },
    quote: null,
  },
  {
    slug: 'wiko',
    klant: 'WIKO',
    sector: 'industrie',
    sectorLabel: 'Industrie',
    gemaakt: P,
    regel: P,
    resultaat: TBD,
    aanpak: TBD,
    deliverables: [],
    periode: TBD,
    kanalen: [],
    uitdaging: P,
    media: { cover: null, motion: null, gallery: [] },
    quote: null,
  },
  {
    slug: 'e-tronic',
    klant: 'E-tronic',
    sector: 'industrie',
    sectorLabel: 'Installatietechniek',
    gemaakt: 'Social content', // TODO XPSR: bevestigen.
    regel: P,
    resultaat: TBD,
    aanpak: TBD,
    deliverables: [],
    periode: TBD,
    kanalen: [],
    uitdaging: P,
    media: { cover: null, motion: null, gallery: [] },
    quote: null,
  },
  {
    slug: 'hbm-machines',
    klant: 'HBM Machines',
    sector: 'industrie',
    sectorLabel: 'Machinebouw',
    gemaakt: P,
    regel: P,
    resultaat: TBD,
    aanpak: TBD,
    deliverables: [],
    periode: TBD,
    kanalen: [],
    uitdaging: P,
    media: { cover: null, motion: null, gallery: [] },
    quote: null,
  },
  {
    slug: 'lichtbedrijf',
    klant: 'Lichtbedrijf',
    sector: 'industrie',
    sectorLabel: 'Techniek',
    gemaakt: P,
    regel: P,
    resultaat: TBD,
    aanpak: TBD,
    deliverables: [],
    periode: TBD,
    kanalen: [],
    uitdaging: P,
    media: { cover: null, motion: null, gallery: [] },
    quote: null,
  },
  {
    slug: 'de-zwarte-boer',
    klant: 'De Zwarte Boer',
    sector: 'horeca',
    sectorLabel: 'Horeca',
    gemaakt: 'Foodstyling en fotografie',
    regel: 'Gerechten die je wilt bestellen, op de kaart, de site en social.',
    resultaat: TBD,
    aanpak: TBD,
    deliverables: [TBD],
    periode: TBD,
    kanalen: [],
    uitdaging: P,
    media: { cover: { name: 'zwarte-boer-foodstyling', alt: 'Gestyled gerecht van De Zwarte Boer' }, motion: null, gallery: [] },
    quote: null,
  },
  {
    slug: 'boterlap',
    klant: 'Boterlap',
    sector: 'horeca',
    sectorLabel: 'Horeca',
    gemaakt: 'Foto en video',
    regel: 'Van keuken naar tafel, in foto en video.',
    resultaat: TBD,
    aanpak: TBD,
    deliverables: [TBD],
    periode: TBD,
    kanalen: [],
    uitdaging: P,
    media: {
      cover: { name: 'boterlap-in-de-keuken', alt: 'Chef van Boterlap snijdt een gerecht aan' },
      motion: 'reel-boterlap-tafel',
      gallery: [
        { name: 'boterlap-gerechten', alt: 'Gerechten van Boterlap van bovenaf' },
        { name: 'boterlap', alt: 'Cocktail op een marmeren bar bij Boterlap' },
        { name: 'boterlap-in-de-keuken', alt: 'Chef van Boterlap aan het werk in de keuken' },
      ],
    },
    quote: null,
  },
  {
    // Maandklant. TODO XPSR: startdatum, wat we maken en resultaat; sector bevestigen (beeld staat bij Events).
    slug: 'bij-rosa',
    klant: 'Bij RoSa',
    sector: 'events',
    sectorLabel: 'Events',
    gemaakt: TBD,
    regel: 'Elke maand nieuwe content, sinds [IN TE VULLEN].',
    resultaat: TBD,
    aanpak: TBD,
    deliverables: [TBD],
    periode: TBD,
    kanalen: [],
    uitdaging: P,
    media: { cover: { name: 'bij-rosa', alt: 'Publiek op een event van Bij RoSa' }, motion: null, gallery: [] },
    quote: null,
  },
];

// Aliassen voor bestaande onderdelen van de site.
export const CASES = RAW.map((c) => ({
  ...c,
  client: c.klant,
  branch: c.sectorLabel,
  made: c.gemaakt,
  line: c.regel,
  result: c.resultaat,
  cover: c.media.cover,
  heroMotion: c.media.motion,
  gallery: c.media.gallery,
  industry: c.sector === 'industrie',
  question: c.uitdaging,
  approach: c.aanpak,
  outcome: c.resultaat,
}));

/** Een tekstveld telt pas als het echt is ingevuld (geen "[...]"). */
export const filled = (t) => typeof t === 'string' && t.trim() !== '' && !t.includes('[');

/** Gepubliceerd = er is beeld. Alleen deze cases worden getoond en gelinkt: een lege case is erger dan geen case. */
export const hasMedia = (c) => !!(c.cover || c.heroMotion);
export const PUBLISHED = CASES.filter(hasMedia);

export function getCase(slug) {
  return CASES.find((c) => c.slug === slug);
}

/** Volgende gepubliceerde case (rondgaand). */
export function nextCase(slug) {
  const i = PUBLISHED.findIndex((c) => c.slug === slug);
  return PUBLISHED[(i + 1) % PUBLISHED.length];
}

/** Cases van een sector eerst, daarna de rest in de standaardvolgorde. */
export const bySector = (list, sector) => (sector && sector !== 'alle' ? [...list.filter((c) => c.sector === sector), ...list.filter((c) => c.sector !== sector)] : list);
