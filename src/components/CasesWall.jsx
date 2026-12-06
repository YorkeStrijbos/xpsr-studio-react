import { useLayoutEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ApertureLink } from './Aperture.jsx';
import { Picture } from './Media.jsx';
import TitleCard from './blocks/TitleCard.jsx';
import { PUBLISHED, hasMedia } from '../data/cases.ts';
import { SECTORS_DATA } from '../data/sectors.ts';
import { DUR, EASE, gsap, prefersReducedMotion } from '../lib/motion.js';

// Vaste hash per slug: elke tegel een eigen, maar altijd dezelfde plek.
const hash = (s) => [...s].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) >>> 0, 11);
const PER_ROW = 3;
const ROWS = Math.ceil(PUBLISHED.length / PER_ROW);
const DEPTHS = [1, 0.5, 0.2];
const WIDTH = { 1: [19, 23], 0.5: [13, 16], 0.2: [9, 11] };
// Drie banen over de breedte; binnen een baan schuift elke tegel iets op.
const LANES = [
  [2, 12],
  [36, 46],
  [66, 76],
];

/** Plek, diepte en breedte per tegel: een verspreide wolk die meegroeit met het aantal cases. */
const TILES = PUBLISHED.map((c, i) => {
  const h = hash(c.slug);
  const row = Math.floor(i / PER_ROW);
  const slot = (i + row) % PER_ROW; // per rij een andere volgorde, zodat er geen kolommen ontstaan
  const depth = DEPTHS[(row + i) % 3];
  const [x0, x1] = LANES[slot];
  const [w0, w1] = WIDTH[depth];
  return {
    c,
    depth,
    x: x0 + (h % (x1 - x0 + 1)),
    y: ((row + ((h >> 4) % 40) / 100) / ROWS) * 92,
    w: w0 + ((h >> 8) % (w1 - w0 + 1)),
  };
});

// Chips: Alle plus elke branche met minstens één case, met aantal.
const CHIPS = SECTORS_DATA.map((s) => ({ key: s.slug, label: s.shortName, count: PUBLISHED.filter((c) => c.sector === s.slug).length })).filter((s) => s.count > 0);

/*
 * Wall: alle cases als zwevende tegels op drie dieptes. Dieptes bewegen met verschillende snelheid op scroll en
 * de muis beweegt de wolk licht mee. Een tegel is beeld van die klant, of een titelkaart als er geen beeld is.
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
          <span className="cloud__count">{PUBLISHED.length}</span>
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
              {hasMedia(c) ? <Picture name={(c.cover ?? c.gallery[0]).name} alt={(c.cover ?? c.gallery[0]).alt} sizes={`${w}vw`} imgClassName="cloud__img" /> : <TitleCard c={c} />}
            </ApertureLink>
          </div>
        </div>
      ))}
    </div>
  );
}
