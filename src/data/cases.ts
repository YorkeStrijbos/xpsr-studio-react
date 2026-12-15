/*
 * Alle cases op één plek (6 december). Echte klanten en echte opdrachten; niets verzonnen.
 * Velden:
 *   slug, client, sector (sleutel uit data/sectors.ts, of [IN TE VULLEN]), title (wat we deden, één zin),
 *   services (lijst), media ({ cover, motion, gallery } of null), result (optioneel, alleen echt),
 *   placeholder (true = beeld en/of tekst nog tijdelijk: noindex, niet in de sitemap, achteraan gesorteerd)
 *   optioneel: aanpak, periode, uitdaging, quote ({ text, name, role })
 * Beeld alleen als het echt bij die klant hoort. Zonder beeld toont de site een titelkaart (verloop en naam).
 * Alles met [IN TE VULLEN] of [PLACEHOLDER] wordt nooit getoond (zie filled).
 * Voor de rest van de site zijn er aliassen (klant, regel, resultaat, deliverables, sectorLabel, cover, ...).
 */
import { SECTORS_DATA } from './sectors.ts';
import { STORIES } from './case-stories.ts';

const TBD = '[IN TE VULLEN]';

const RAW = [
  {
    slug: 'reym',
    client: 'REYM',
    sector: 'industrie',
    title: 'Een dag uit het leven van Juri, van helm op tot klus geklaard.',
    services: ['Wervingsvideo'],
    media: {
      cover: { name: 'reym-een-dag-uit-het-leven-van-juri', alt: 'Juri van REYM zet zijn helm en masker op' },
      motion: 'loop-reym-juri',
      gallery: [{ name: 'reym-locatie', alt: 'Luchtfoto van een REYM-locatie' }],
    },
    result: TBD,
    placeholder: false,
  },
  {
    slug: 'de-zwarte-boer',
    client: 'De Zwarte Boer',
    sector: 'horeca',
    title: 'Gerechten die je wilt bestellen, op de kaart, de site en social.',
    services: ['Fotografie'],
    media: { cover: { name: 'zwarte-boer-foodstyling', alt: 'Gestyled gerecht van De Zwarte Boer' }, motion: null, gallery: [] },
    result: TBD,
    placeholder: false,
  },
  {
    slug: 'boterlap',
    client: 'Boterlap',
    sector: 'horeca',
    title: 'Van keuken naar tafel, in foto en video.',
    services: ['Fotografie', 'Video'],
    media: {
      cover: { name: 'boterlap-in-de-keuken', alt: 'Chef van Boterlap snijdt een gerecht aan' },
      motion: 'reel-boterlap-tafel',
      gallery: [
        { name: 'boterlap-gerechten', alt: 'Gerechten van Boterlap van bovenaf' },
        { name: 'boterlap', alt: 'Cocktail op een marmeren bar bij Boterlap' },
        { name: 'boterlap-in-de-keuken', alt: 'Chef van Boterlap aan het werk in de keuken' },
      ],
    },
    result: TBD,
    placeholder: false,
  },
  {
    slug: 'stelz',
    client: 'STËLZ',
    sector: 'retail',
    title: 'Productbeelden voor een hard drinks merk.',
    services: ['Fotografie', 'Advertenties'],
    media: { cover: { name: 'stelz-hard-drinks-launch', alt: 'Koelkast met blikjes van Stëlz Hard Drinks' }, motion: null, gallery: [] },
    result: TBD,
    placeholder: false,
  },
  {
    // Maandklant. TODO XPSR: sinds wanneer, wat we maken en resultaat.
    slug: 'bij-rosa',
    client: 'Bij RoSa',
    sector: 'events',
    title: `Elke maand nieuwe content, sinds ${TBD}.`,
    services: [TBD],
    media: { cover: { name: 'bij-rosa', alt: 'Publiek op een event van Bij RoSa' }, motion: null, gallery: [] },
    result: TBD,
    placeholder: true,
  },
  {
    slug: 'wiko',
    client: 'WIKO',
    sector: 'industrie',
    title: 'Een bedrijfsfilm van meerdere draaidagen, van zonsopkomst bij het pand tot de Botlek, met een beeldbank erbij.',
    services: ['Bedrijfsfilm', 'Fotografie'],
    media: null,
    result: TBD,
    placeholder: true,
  },
  {
    slug: 'hbm-machines',
    client: 'HBM Machines',
    sector: 'industrie',
    title: 'Doorlopende content, elke maand.',
    services: ['Social content', 'Fotografie'],
    media: null,
    result: TBD,
    placeholder: true,
  },
  {
    slug: 'e-tronic',
    client: 'E-tronic',
    sector: 'techniek',
    title: 'Elke maand content voor een elektrotechnisch installatiebedrijf.',
    services: ['Social content', 'Fotografie'],
    media: null,
    result: TBD,
    placeholder: true,
  },
  {
    slug: 'lichtbedrijf',
    client: 'Lichtbedrijf',
    sector: 'techniek',
    title: 'Led even anders, zichtbaar gemaakt.',
    services: ['Social content'],
    media: null,
    result: TBD,
    placeholder: true,
  },
  {
    slug: 'air-cargo',
    client: 'Air Cargo',
    sector: 'logistiek',
    title: 'Aankondigingsvideo’s en vaste templates voor elke update op social.',
    services: ['Video', 'Social content'],
    media: null,
    result: TBD,
    placeholder: true,
  },
  {
    slug: 'young-group',
    client: 'YOUNG Group',
    sector: 'horeca',
    title: 'Doorlopende content voor een horecaholding met meerdere merken.',
    services: ['Social content', 'Fotografie', 'Video'],
    media: null,
    result: TBD,
    placeholder: true,
  },
  {
    slug: 'buitenplaats-het-loo',
    client: 'Buitenplaats Het Loo',
    sector: 'horeca',
    title: TBD,
    services: [TBD],
    media: null,
    result: TBD,
    placeholder: true,
  },
  {
    slug: 'vondelopen',
    client: 'VondelOpen',
    sector: 'events',
    title: 'De aftermovie van VondelOpen.',
    services: ['Eventvideo en aftermovie'],
    media: null,
    result: TBD,
    placeholder: true,
  },
  {
    slug: 'veluwe-fair',
    client: 'Veluwe Fair',
    sector: 'events',
    title: 'Foto en video van de editie 2026.',
    services: ['Eventvideo', 'Fotografie'],
    media: null,
    result: TBD,
    placeholder: true,
  },
  {
    slug: 'the-genotype-network',
    client: 'The Genotype Network',
    sector: 'events',
    title: 'Registratie van hun event.',
    services: ['Eventvideo'],
    media: null,
    result: TBD,
    placeholder: true,
  },
  {
    slug: 'in-de-luwte-en-de-bagijnhof',
    client: 'In de Luwte en De Bagijnhof',
    sector: 'zorg',
    title: 'Vier video’s voor twee zorgvilla’s: om collega’s te werven en om te laten zien hoe bewoners er wonen.',
    services: ['Wervingsvideo', 'Bedrijfsfilm'],
    media: null,
    result: TBD,
    placeholder: true,
  },
  {
    slug: 'rvb-groep',
    client: 'RvB Groep',
    sector: 'recreatie',
    title: 'Een referentievideo van een vakantiepark, verdeeld over drie schermen in hun experience room.',
    services: ['Bedrijfsfilm'],
    media: null,
    result: TBD,
    placeholder: true,
  },
  {
    slug: 'wibra',
    client: 'Wibra',
    sector: 'retail',
    title: 'Een shoot van twee dagen voor Wibra.',
    services: ['Fotografie', 'Video'],
    media: null,
    result: TBD,
    placeholder: true,
  },
  {
    slug: 'house-of-brands',
    client: 'House of Brands',
    sector: 'retail',
    title: 'Productfoto’s voor een nieuw horlogemerk.',
    services: ['Fotografie'],
    media: null,
    result: TBD,
    placeholder: true,
  },
  {
    slug: 'goudzand',
    client: 'Goudzand',
    sector: 'retail',
    title: 'AI-productbeelden voor een webshop in kaarsenzand en kaarsdovers.',
    services: ['AI-productbeelden'],
    media: null,
    result: TBD,
    placeholder: true,
  },
  {
    // Beeld hoort echt bij ROSÈL; tekst nog in te vullen.
    slug: 'rosel',
    client: 'ROSÈL',
    sector: 'retail',
    title: TBD,
    services: [TBD],
    media: {
      cover: { name: 'rosel-de-lekkerste-broodjeszaak-van-amsterdam', alt: 'Gast van Rosèl met een broodje' },
      motion: null,
      gallery: [],
    },
    bts: [{ name: 'rosel-bts', alt: 'Achter de schermen bij Rosèl' }],
    result: TBD,
    placeholder: true,
  },
  {
    slug: 'tracopen',
    client: 'Tracopen',
    sector: TBD,
    title: 'Een jonge, energieke bedrijfsvideo waarin producten het beeld in vallen.',
    services: ['Bedrijfsfilm'],
    media: null,
    result: TBD,
    placeholder: true,
  },
  {
    slug: 'staff-house',
    client: 'Staff House',
    sector: 'zakelijke-dienstverlening',
    title: TBD,
    services: [TBD],
    media: null,
    result: TBD,
    placeholder: true,
  },
  {
    slug: 'verlan',
    client: 'Verlan',
    sector: TBD,
    title: TBD,
    services: [TBD],
    media: null,
    result: TBD,
    placeholder: true,
  },
];

/** Een tekstveld telt pas als het echt is ingevuld (geen "[...]"). */
export const filled = (t) => typeof t === 'string' && t.trim() !== '' && !t.includes('[');

const sectorName = (key) => SECTORS_DATA.find((s) => s.slug === key)?.shortName ?? null;

// Aliassen voor de rest van de site.
export const CASES = RAW.map((c) => ({
  ...c,
  // Verhaal voor de casepagina (src/data/case-stories.ts): outcome, intro, year, question, steps, made, results, quote.
  ...STORIES[c.slug],
  klant: c.client,
  regel: c.title,
  resultaat: c.result,
  aanpak: c.aanpak ?? TBD,
  deliverables: c.services,
  periode: c.periode ?? TBD,
  uitdaging: c.uitdaging ?? TBD,
  sectorLabel: sectorName(c.sector),
  branch: sectorName(c.sector),
  gemaakt: c.services.filter(filled).join(', '),
  made: c.services.filter(filled).join(', '),
  line: c.title,
  cover: c.media?.cover ?? null,
  heroMotion: c.media?.motion ?? null,
  gallery: c.media?.gallery ?? [],
  // Achter de schermen: stills van de set, alleen als die er zijn.
  bts: c.bts ?? [],
  industry: c.sector === 'industrie',
  quote: STORIES[c.slug]?.quote ?? c.quote ?? null,
  results: STORIES[c.slug]?.results ?? [],
  // "Wat we maakten" (de alias made hierboven is de dienstenregel voor kaarten).
  delivered: STORIES[c.slug]?.made ?? null,
}));

/** Heeft echt beeld van deze klant. */
export const hasMedia = (c) => !!(c.cover || c.heroMotion);
// Alle cases, echte (placeholder: false) eerst. Elke case heeft een pagina; zonder beeld een titelkaart.
export const PUBLISHED = [...CASES.filter((c) => !c.placeholder), ...CASES.filter((c) => c.placeholder)];
export const REAL = CASES.filter((c) => !c.placeholder);

export function getCase(slug) {
  return CASES.find((c) => c.slug === slug);
}

/** Volgende case (rondgaand). */
export function nextCase(slug) {
  const i = PUBLISHED.findIndex((c) => c.slug === slug);
  return PUBLISHED[(i + 1) % PUBLISHED.length];
}

/** Cases van een sector eerst, daarna de rest in de standaardvolgorde. */
export const bySector = (list, sector) => (sector && sector !== 'alle' ? [...list.filter((c) => c.sector === sector), ...list.filter((c) => c.sector !== sector)] : list);

/*
 * Casetegels op de lichte homepage (15 december). Per case: slug, klant, branche (label en sector-slug voor de
 * volgorde), categorie, resultaat (optioneel; alleen echte, vrijgegeven cijfers, nooit "voorbeeld"), video (clip uit
 * src/assets/media) en poster (still). Zonder video of poster wordt de tegel niet getoond.
 * TODO XPSR: resultaten, en beeld voor WIKO, RvB Groep, In de Luwte en Veluwe Fair.
 */
export const CASE_TILES = [
  { slug: 'reym', client: 'REYM', branche: 'Industrie', sector: 'industrie', category: 'Wervingsvideo', result: null, video: 'loop-reym-juri', poster: 'reym-een-dag-uit-het-leven-van-juri' },
  { slug: 'wiko', client: 'WIKO', branche: 'Bouw', sector: 'bouw', category: 'Bedrijfsfilm', result: null, video: null, poster: null },
  { slug: 'boterlap', client: 'Boterlap', branche: 'Horeca', sector: 'horeca', category: 'Foto en video', result: null, video: 'loop-boterlap-tafel', poster: 'boterlap-in-de-keuken' },
  { slug: 'de-zwarte-boer', client: 'De Zwarte Boer', branche: 'Horeca', sector: 'horeca', category: 'Fotografie', result: null, video: null, poster: 'zwarte-boer-foodstyling' },
  { slug: 'stelz', client: 'STËLZ', branche: 'Retail', sector: 'retail', category: 'Productcontent', result: null, video: null, poster: 'stelz-hard-drinks-launch' },
  { slug: 'rvb-groep', client: 'RvB Groep', branche: 'Recreatie', sector: 'recreatie', category: 'Bedrijfsvideo', result: null, video: null, poster: null },
  { slug: 'in-de-luwte-en-de-bagijnhof', client: 'In de Luwte', branche: 'Zorg', sector: 'zorg', category: 'Wervingsvideo', result: null, video: null, poster: null },
  { slug: 'veluwe-fair', client: 'Veluwe Fair', branche: 'Events', sector: 'events', category: 'Eventvideo', result: null, video: null, poster: null },
];
