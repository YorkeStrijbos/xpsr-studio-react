import { useLayoutEffect, useRef } from 'react';
import CaseCard, { caseLead } from '../blocks/CaseCard.jsx';
import Btn from '../Btn.jsx';
import Head2 from './Head2.jsx';
import { WORK } from '../../content/home.js';
import { PUBLISHED } from '../../data/cases.ts';
import { CTA_PRIMARY } from '../../config/cta.js';
import { gsap } from '../../lib/motion.js';
import { revealHeads, riseIn } from '../../motion/clean.js';

// Standaardvolgorde op de homepage; cases uit de gekozen sector komen bovenaan.
const ORDER = ['reym', 'de-zwarte-boer', 'boterlap', 'stelz'];
const BASE = ORDER.map((slug) => PUBLISHED.find((c) => c.slug === slug)).filter(Boolean);

export { caseLead };

/*
 * Cases op zwart: afgeronde kaarten met een muted loop of poster. Daaronder resultaat eerst (groot), één zin aanpak,
 * deliverables als labels en onderaan klein: klant · sector · periode. Onder de cases de regel "Dit ook voor jullie?"
 * met de primaire knop.
 */
export default function Work() {
  const root = useRef(null);
  const items = BASE;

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
        <div className="wk__cta">
          <p className="wk__cta-t">{WORK.cta}</p>
          <Btn to={CTA_PRIMARY.href}>{CTA_PRIMARY.label}</Btn>
        </div>
      </div>
    </section>
  );
}
