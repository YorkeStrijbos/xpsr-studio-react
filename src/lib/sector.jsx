import { createContext, useCallback, useContext, useEffect, useState } from 'react';

/*
 * Sector: de site past zich aan aan wie er kijkt. Bepaalt het label en de H1 in de hero, de actieve reel-chip,
 * de volgorde van de doelen en van de cases. Bron, in volgorde: ?sector= in de URL, een bezoek aan /branche/:slug
 * (via setSector), localStorage, anders "alle". De HTML zonder JavaScript (prerender) is altijd "alle".
 */
export const SECTORS = [
  { key: 'alle', label: 'Alle sectoren' },
  { key: 'horeca', label: 'Horeca' },
  { key: 'industrie', label: 'Industrie' },
  { key: 'bouw', label: 'Bouw' },
  { key: 'events', label: 'Events' },
  { key: 'zorg', label: 'Zorg' },
  { key: 'retail', label: 'Retail' },
];
const KEY = 'xpsr-sector';
const valid = (k) => SECTORS.some((s) => s.key === k);

const SectorContext = createContext({ sector: 'alle', setSector: () => {} });

export function SectorProvider({ children }) {
  const [sector, set] = useState('alle');

  useEffect(() => {
    let k = null;
    try {
      k = new URLSearchParams(window.location.search).get('sector');
      if (!valid(k)) k = localStorage.getItem(KEY);
    } catch {
      /* geen opslag: standaard */
    }
    if (valid(k)) {
      set(k);
      try {
        localStorage.setItem(KEY, k);
      } catch {
        /* geen opslag */
      }
    }
  }, []);

  const setSector = useCallback((k) => {
    if (!valid(k)) return;
    set(k);
    try {
      localStorage.setItem(KEY, k);
    } catch {
      /* geen opslag */
    }
  }, []);

  return <SectorContext.Provider value={{ sector, setSector }}>{children}</SectorContext.Provider>;
}

export const useSector = () => useContext(SectorContext);
export const sectorLabel = (k) => SECTORS.find((s) => s.key === k)?.label ?? 'Alle sectoren';
