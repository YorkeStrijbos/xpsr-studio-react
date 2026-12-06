import { useLayoutEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import CaseCard from './CaseCard.jsx';
import Head2 from '../clean/Head2.jsx';
import Btn from '../Btn.jsx';
import { PUBLISHED } from '../../data/cases.ts';
import { SECTORS_DATA } from '../../data/sectors.ts';
import { WORK } from '../../content/home.js';
import { prefersReducedMotion } from '../../lib/motion.js';
import '../../styles/blocks.css';

const FIRST = 10; // na zoveel kaarten "Toon meer"
const MORE = 6;
const BIG = 4; // de eerste vier groot

// Chips: Alle plus elke branche met minstens één case, met aantal. Branches zonder cases krijgen geen chip.
const CHIPS = [
  { key: 'alle', label: 'Alle', count: PUBLISHED.length },
  ...SECTORS_DATA.map((s) => ({ key: s.slug, label: s.shortName, count: PUBLISHED.filter((c) => c.sector === s.slug).length })).filter((c) => c.count > 0),
];

/*
 * Werk (op /branches en /cases): filterchips met aantal (in de URL als ?branche=), de eerste vier kaarten groot
 * (2 kolommen, video speelt met pauzeknop), daarna kleinere kaarten in 3 kolommen (16:10). Echte cases eerst.
 * Na tien kaarten "Toon meer" (telkens zes erbij). Filterwissel: kaarten faden in met 8px verschuiving (250 ms),
 * zonder layoutsprong; bij reduced motion direct. as: 'h1' maakt de kop de H1 van de pagina (op /cases).
 */
export default function CasesFilter({ as = 'h2', head = WORK.head }) {
  const [params, setParams] = useSearchParams();
  const chip = CHIPS.some((c) => c.key === params.get('branche')) ? params.get('branche') : 'alle';
  const [shown, setShown] = useState(FIRST);
  const grid = useRef(null);
  const items = chip === 'alle' ? PUBLISHED : PUBLISHED.filter((c) => c.sector === chip);
  const visible = items.slice(0, shown);

  const pick = (key) => {
    const next = new URLSearchParams(params);
    if (key === 'alle') next.delete('branche');
    else next.set('branche', key);
    setParams(next, { replace: true, preventScrollReset: true });
    setShown(FIRST);
  };

  // Bij elke wissel: kaarten kort laten infaden (de hoogte van het raster blijft staan tijdens de wissel).
  useLayoutEffect(() => {
    if (prefersReducedMotion() || !grid.current) return;
    grid.current.classList.remove('is-swapping');
    void grid.current.offsetWidth;
    grid.current.classList.add('is-swapping');
  }, [chip]);

  const big = visible.slice(0, BIG);
  const small = visible.slice(BIG);

  return (
    <section className="ch-section cf" aria-labelledby="cf-title">
      <div className="container">
        <div className="ch-headrow">
          <Head2 as={as} id="cf-title" lines={head} />
        </div>
        <div className="cf__chips" role="group" aria-label="Filter op branche">
          {CHIPS.map((c) => (
            <button key={c.key} type="button" className={`rl__chip cf__chip ${chip === c.key ? 'is-on' : ''}`} aria-pressed={chip === c.key} onClick={() => pick(c.key)}>
              {c.label} <span className="cf__count">{c.count}</span>
            </button>
          ))}
        </div>
        <div ref={grid} key={chip} className="cf__grid">
          <ul className="ch-cases">
            {big.map((c, i) => (
              <CaseCard key={c.slug} c={c} size="big" style={{ '--i': i }} />
            ))}
          </ul>
          {small.length > 0 && (
            <ul className="cf__small">
              {small.map((c, i) => (
                <CaseCard key={c.slug} c={c} size="small" style={{ '--i': i + BIG }} />
              ))}
            </ul>
          )}
        </div>
        {items.length > shown && (
          <div className="cf__more">
            <Btn variant="secondary" onClick={() => setShown((n) => n + MORE)}>
              Toon meer
            </Btn>
          </div>
        )}
      </div>
    </section>
  );
}
