import { filled } from '../../data/cases.ts';

// Kleine, vaste hash per slug: elke kaart een iets andere hoek en andere kleurstops.
const hash = (s) => [...s].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) >>> 0, 7);
const STOPS = ['#1A0508', '#5E0B14', '#CA2B39', '#E4572E'];

/**
 * Titelkaart voor een case zonder beeld: een verloop uit het lichtpalet met korrel (per slug net anders), de
 * klantnaam groot in de grotesk (light) en een mono-label "BRANCHE · DIENST". Geen "beeld volgt".
 */
export default function TitleCard({ c }) {
  const h = hash(c.slug);
  const angle = 100 + (h % 140);
  const a = 35 + (h % 25);
  const b = 70 + ((h >> 3) % 25);
  const hot = STOPS[2 + ((h >> 5) % 2)];
  const label = [c.sectorLabel, c.services.filter(filled)[0]].filter(Boolean).join(' · ');
  return (
    <span className="tc" style={{ background: `linear-gradient(${angle}deg, ${STOPS[0]} 0%, ${STOPS[1]} ${a}%, ${hot} ${b}%, ${STOPS[1]} 125%)` }}>
      <span className="fx-grain" aria-hidden="true" />
      {label && <span className="lbl tc__label">{label}</span>}
      <span className="tc__name">{c.client}</span>
    </span>
  );
}
