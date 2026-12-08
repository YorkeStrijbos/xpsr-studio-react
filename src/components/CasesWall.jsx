import { useLayoutEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ApertureLink } from './Aperture.jsx';
import { Picture } from './Media.jsx';
import { Voorbeeld } from './Flag.jsx';
import { statText } from './CountUp.jsx';
import { PUBLISHED, hasMedia } from '../data/cases.ts';
import { SECTORS_DATA } from '../data/sectors.ts';
import { DUR, EASE, gsap, prefersReducedMotion } from '../lib/motion.js';

// Alleen cases met echt beeld; titelkaarten staan alleen in de lijstweergave (8 december).
const WALL = PUBLISHED.filter(hasMedia);
// Vaste hash per slug: elke tegel een eigen, maar altijd dezelfde plek.
const hash = (s) => [...s].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) >>> 0, 11);
/*
 * Geen overlap: drie banen die elkaar niet raken, elk met één diepte. Tegels in dezelfde baan hebben dezelfde
 * maat en diepte, bewegen dus precies gelijk op, en staan ruim onder elkaar. Tussen de banen zit genoeg ruimte voor
 * de muisbeweging (max. 30px).
 */
const LANES = [
  { x: [2, 32], depth: 1, w: 26 },
  { x: [37, 63], depth: 0.2, w: 18 },
  { x: [68, 98], depth: 0.5, w: 22 },
];
const ROWS = Math.ceil(WALL.length / LANES.length);

const TILES = WALL.map((c, i) => {
  const h = hash(c.slug);
  const row = Math.floor(i / LANES.length);
  const lane = LANES[(i + row) % LANES.length]; // per rij een andere volgorde
  const room = lane.x[1] - lane.x[0] - lane.w;
  // Verticaal: per baan een vaste afstand (één rij), met een kleine verschuiving per baan.
  const offset = [0, 0.32, 0.14][(i + row) % LANES.length];
  return { c, depth: lane.depth, x: lane.x[0] + (h % (room + 1)), y: ((row + offset) / ROWS) * 78, w: lane.w };
});

// Chips: Alle plus elke branche met minstens één case, met aantal.
const CHIPS = SECTORS_DATA.map((s) => ({ key: s.slug, label: s.shortName, count: WALL.filter((c) => c.sector === s.slug).length })).filter((s) => s.count > 0);

/*
 * Wall: alle cases als zwevende tegels op drie dieptes. Dieptes bewegen met verschillende snelheid op scroll en
 * de muis beweegt de wolk licht mee. Alleen cases met echt beeld; onder elke tegel de klant en het sterkste cijfer.
 * Filteren op branche (ook in de URL als ?branche=): de tegels van die branche lichten op met een label, de rest
 * zakt weg. Elke tegel linkt naar de case. De hoogte groeit mee met het aantal cases.
 */
export default function CasesWall() {
  const root = useRef(null);
  const [params, setParams] = useSearchParams();
  const branch = CHIPS.some((c) => c.key === params.get('branche')) ? params.get('branche') : null;

  const pick = (key) => {
    const next = new URLSearchParams(params);
    if (!key || key === branch) next.delete('branche');
    else next.set('branche', key);
    setParams(next, { replace: true, preventScrollReset: true });
  };

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const el = root.current;
    const ctx = gsap.context(() => {
      // Dieptes bewegen met verschillende snelheid op scroll.
      gsap.utils.toArray('.cloud__item', el).forEach((item) => {
        const d = Number(item.dataset.depth);
        gsap.to(item, { yPercent: -120 * d, ease: EASE.linear, scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
      });
      // Muis beweegt de wolk licht mee, per diepte.
      const layers = gsap.utils.toArray('.cloud__par', el).map((p) => ({
        d: Number(p.dataset.depth),
        x: gsap.quickTo(p, 'x', { duration: DUR.base, ease: EASE.reveal }),
        y: gsap.quickTo(p, 'y', { duration: DUR.base, ease: EASE.reveal }),
      }));
      const onMove = (e) => {
        const nx = e.clientX / window.innerWidth - 0.5;
        const ny = e.clientY / window.innerHeight - 0.5;
        layers.forEach((l) => {
          l.x(-nx * 60 * l.d);
          l.y(-ny * 40 * l.d);
        });
      };
      el.addEventListener('pointermove', onMove);
      return () => el.removeEventListener('pointermove', onMove);
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className={`cloud ${branch ? 'is-filtered' : ''}`} style={{ '--rows': ROWS }}>
      {/* Branche kiezen: de projecten van die branche lichten op, de rest zakt weg. */}
      <div className="cloud__filter" role="group" aria-label="Filter op branche">
        <span className="mono cloud__filter-label">Branche</span>
        <button type="button" className={`cloud__chip ${branch == null ? 'is-on' : ''}`} aria-pressed={branch == null} onClick={() => pick(null)}>
          Alle
          <span className="cloud__count">{WALL.length}</span>
        </button>
        {CHIPS.map((b) => (
          <button key={b.key} type="button" className={`cloud__chip ${branch === b.key ? 'is-on' : ''}`} aria-pressed={branch === b.key} onClick={() => pick(b.key)}>
            {b.label}
            <span className="cloud__count">{b.count}</span>
          </button>
        ))}
      </div>
      {TILES.map(({ c, depth, x, y, w }) => (
        <div
          key={c.slug}
          className={`cloud__item cloud__item--d${String(depth).replace('.', '')} ${branch && c.sector === branch ? 'is-match' : ''}`}
          data-depth={depth}
          style={{ left: `${x}%`, top: `${y}%`, '--w': w }}
        >
          <div className="cloud__par" data-depth={depth}>
            <ApertureLink to={`/cases/${c.slug}`} className="cloud__frame" data-cursor="bekijk" aria-label={`${c.client}${c.sectorLabel ? `, ${c.sectorLabel}` : ''}`}>
              {c.sectorLabel && <span className="cloud__tag mono">{c.sectorLabel}</span>}
              <Picture name={(c.cover ?? c.gallery[0]).name} alt={(c.cover ?? c.gallery[0]).alt} sizes={`${w}vw`} imgClassName="cloud__img" />
            </ApertureLink>
            {/* Klant en het sterkste cijfer van de case. */}
            <p className="cloud__cap">
              <span className="cloud__client">{c.client}</span>
              {c.results?.[0] && (
                <span className="cloud__stat" data-mark={c.results[0].dummy ? 'dummy' : c.results[0].check ? 'check' : undefined}>
                  <strong>{statText(c.results[0])}</strong> {c.results[0].label}
                  {c.results[0].dummy && <Voorbeeld />}
                </span>
              )}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
