import { useLayoutEffect, useRef } from 'react';
import CaseCard, { caseLead } from '../blocks/CaseCard.jsx';
import Btn from '../Btn.jsx';
import Head2 from './Head2.jsx';
import { WORK } from '../../content/home.js';
import { PUBLISHED, bySector } from '../../data/cases.ts';
import { useSector } from '../../lib/sector.jsx';
import { gsap } from '../../lib/motion.js';
import { revealHeads, riseIn } from '../../motion/clean.js';

// Standaardvolgorde op de homepage; cases uit de gekozen sector komen bovenaan.
const ORDER = ['reym', 'de-zwarte-boer', 'boterlap', 'bij-rosa'];
const BASE = ORDER.map((slug) => PUBLISHED.find((c) => c.slug === slug)).filter(Boolean);

export { caseLead };

/*
 * Cases op zwart: afgeronde kaarten met een muted loop of poster. Daaronder resultaat eerst (groot), één zin aanpak,
 * deliverables als labels en onderaan klein: klant · sector · periode.
 */
export default function Work() {
  const root = useRef(null);
  const { sector } = useSector();
  const items = bySector(BASE, sector);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      revealHeads(root.current);
      riseIn('.ch-case', '.ch-cases');
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="werk" className="ch-section" aria-labelledby="wk-title">
      <div className="container">
        <div className="ch-headrow">
          <Head2 id="wk-title" lines={WORK.head} />
          <Btn to="/cases" variant="secondary">
            {WORK.all}
          </Btn>
        </div>
        <ul className={`ch-cases ${items.length === 3 ? 'ch-cases--3' : ''}`}>
          {items.map((c) => (
            <CaseCard key={c.slug} c={c} />
          ))}
        </ul>
      </div>
    </section>
  );
}
