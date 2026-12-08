/*
 * Tijdelijke inhoud (8 december). Drie soorten tekst:
 *   echt:        een gewone string. Staat zo in de brief of in de bestaande data.
 *   controleren: C('...') → { text, check: true }. Waarschijnlijk juist; Yorke bevestigt.
 *   dummy:       D('...') → { text, dummy: true }. Verzonnen (resultaatcijfers, quotes). Op de site met het
 *                label "voorbeeld"; een productiebuild (VITE_SITE=production) faalt zolang er dummy's zijn.
 * Met ?markeer=1 krijgen controleren- en dummy-items een stippellijn. Overzicht: npm run check:content.
 */
export const C = (text) => ({ text, check: true });
export const D = (text) => ({ text, dummy: true });

/** De tekst van een veld, of het nu een string of een { text }-object is. */
export const txt = (v) => (typeof v === 'string' ? v : (v?.text ?? ''));
export const flagOf = (v) => (v && typeof v === 'object' ? (v.dummy ? 'dummy' : v.check ? 'check' : null) : null);
