import { useLayoutEffect, useRef } from 'react';
import { ApertureLink } from '../Aperture.jsx';
import { LoopVideo, Picture } from '../Media.jsx';
import Head2 from './Head2.jsx';
import { WORK } from '../../content/home.js';
import { PUBLISHED, filled } from '../../data/cases.js';
import { gsap } from '../../lib/motion.js';
import { revealHeads, riseIn } from '../../motion/clean.js';

// Vier cases in een raster van 2 x 2 (de maandklant alleen als er beeld is: dat regelt PUBLISHED).
const ORDER = ['reym', 'de-zwarte-boer', 'boterlap', 'bij-rosa'];
const ITEMS = ORDER.map((slug) => PUBLISHED.find((c) => c.slug === slug)).filter(Boolean);

function Cover({ c }) {
  if (c.heroMotion) return <LoopVideo name={c.heroMotion} className="ch-case__img" label={c.client} />;
  return <Picture name={c.cover.name} alt={c.cover.alt} sizes="(min-width: 768px) 48vw, 100vw" imgClassName="ch-case__img" />;
}

/*
 * Cases op zwart: kop in twee tinten met rechts "Al het werk", daaronder afgeronde kaarten met een muted loop of
 * poster, titel, één zin grijs, tags als labels en een resultaatregel (alleen als die bekend is).
 */
export default function Work() {
  const root = useRef(null);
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
          <ApertureLink to="/cases" className="btn">
            {WORK.all}
          </ApertureLink>
        </div>
        <ul className={`ch-cases ${ITEMS.length === 3 ? 'ch-cases--3' : ''}`}>
          {ITEMS.map((c) => (
            <li key={c.slug} className="ch-case">
              <ApertureLink to={`/cases/${c.slug}`} className="ch-case__media" aria-label={`Bekijk de case ${c.client}`}>
                <Cover c={c} />
              </ApertureLink>
              <h3 className="ch-case__title">{c.client}</h3>
              {filled(c.line) && <p className="ch-case__line">{c.line}</p>}
              <p className="ch-case__tags">
                {[c.made, c.branch].filter(filled).map((t) => (
                  <span key={t} className="lbl">
                    {t}
                  </span>
                ))}
              </p>
              {filled(c.result) && <p className="ch-case__result">{c.result}</p>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
