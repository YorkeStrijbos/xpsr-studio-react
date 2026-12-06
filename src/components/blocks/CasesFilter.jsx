import { useState } from 'react';
import CaseCard from './CaseCard.jsx';
import Head2 from '../clean/Head2.jsx';
import { PUBLISHED } from '../../data/cases.ts';
import { SECTORS } from '../../lib/sector.jsx';
import { WORK } from '../../content/home.js';
import '../../styles/blocks.css';

// Chips: Alle plus elke sector die gepubliceerde cases heeft. Chips zonder cases zijn verborgen.
const CHIPS = SECTORS.filter((s) => s.key === 'alle' || PUBLISHED.some((c) => c.sector === s.key));

/** Cases met filterchips (op /branches). Resultaat eerst, zoals overal. */
export default function CasesFilter() {
  const [chip, setChip] = useState('alle');
  const items = chip === 'alle' ? PUBLISHED : PUBLISHED.filter((c) => c.sector === chip);
  return (
    <section className="ch-section" aria-labelledby="cf-title">
      <div className="container">
        <div className="ch-headrow">
          <Head2 id="cf-title" lines={WORK.head} />
          <div className="cf__chips" role="group" aria-label="Filter op branche">
            {CHIPS.map((s) => (
              <button key={s.key} type="button" className={`rl__chip cf__chip ${chip === s.key ? 'is-on' : ''}`} aria-pressed={chip === s.key} onClick={() => setChip(s.key)}>
                {s.key === 'alle' ? 'Alle' : s.label}
              </button>
            ))}
          </div>
        </div>
        <ul className="ch-cases">
          {items.map((c) => (
            <CaseCard key={c.slug} c={c} />
          ))}
        </ul>
      </div>
    </section>
  );
}
