/*
 * Persoonlijke pagina's voor prospects: /voor/:slug. Alleen de bedrijfsnaam, geen logo's en geen gevoelige
 * informatie. Elke pagina heeft noindex, nofollow en staat niet in de sitemap.
 * Velden: slug, bedrijf, voornaam (contactpersoon), sector (sleutel uit lib/sector.jsx), ideeen (drie keer titel en
 * uitleg), caseSlug, reelChip (id uit config/reels.js), video (optionele URL van een persoonlijke video), dev (alleen
 * in development bereikbaar).
 */
export const PROSPECTS = [
  {
    // Voorbeeld met duidelijk verzonnen inhoud. Alleen in development.
    slug: 'voorbeeld',
    dev: true,
    bedrijf: 'Voorbeeldbedrijf (verzonnen)',
    voornaam: 'Voornaam',
    sector: 'horeca',
    ideeen: [
      { titel: 'Voorbeeldidee één', uitleg: 'Verzonnen voorbeeldtekst: zo ziet een idee op deze pagina eruit.' },
      { titel: 'Voorbeeldidee twee', uitleg: 'Verzonnen voorbeeldtekst om de opmaak te testen.' },
      { titel: 'Voorbeeldidee drie', uitleg: 'Verzonnen voorbeeldtekst. Vervang dit door echte ideeën per prospect.' },
    ],
    caseSlug: 'boterlap',
    reelChip: 'horeca',
    video: null,
  },
];

/** Prospect op slug; voorbeelden (dev) alleen in development. */
export const getProspect = (slug, dev) => PROSPECTS.find((p) => p.slug === slug && (!p.dev || dev));
