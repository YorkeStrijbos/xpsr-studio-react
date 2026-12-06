import { useLayoutEffect, useRef } from 'react';
import { ApertureLink } from '../Aperture.jsx';
import { Picture } from '../Media.jsx';
import Head2 from './Head2.jsx';
import Icon from './Icon.jsx';
import { SECTORS as T } from '../../content/home.js';
import { FEATURED_SECTORS as BRANCHES, countWord, countWordCap } from '../../data/sectors.ts';
import { gsap } from '../../lib/motion.js';
import { revealHeads, riseIn } from '../../motion/clean.js';

// De zes uitgelichte branches (featured). Beeld alleen als er voor alle zes een still is; anders lijniconen.
// TODO XPSR: stills voor Zorg en Retail.
const ALL_STILLS = BRANCHES.every((b) => b.media.still);

/*
 * Voor wie we werken: de zes uitgelichte branches in kolommen met haarlijnen (mobiel twee per rij). Per kolom
 * beeld of icoon, een genummerd label, één zin en een link naar de branchepagina. Daaronder de link naar alle
 * branches. Crème.
 */
export default function Sectors({ showHead = true }) {
  const root = useRef(null);
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      revealHeads(root.current);
      riseIn('.ch-sector', '.ch-sectors');
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="branches" className="ch-section ch-sectors-wrap on-cream" aria-labelledby={showHead ? 'se-title' : undefined} aria-label={showHead ? undefined : 'Sectoren'}>
      <div className="container">
        {showHead && <Head2 id="se-title" lines={[T.head[0], T.head[1].replace('[AANTAL]', countWordCap())]} />}
        <ol className="ch-sectors">
          {BRANCHES.map((b, i) => (
            <li key={b.slug} className="ch-sector">
              {ALL_STILLS ? (
                <div className="ch-sector__img">
                  <Picture name={b.media.still} alt={b.media.alt} sizes="(min-width: 900px) 15vw, 45vw" />
                </div>
              ) : (
                <span className="ch-row__icon ch-sector__icon">
                  <Icon name={b.icon} />
                </span>
              )}
              <span className="lbl">
                {i + 1} {b.name}
              </span>
              <p className="ch-sector__line">{b.card}</p>
              <ApertureLink to={`/branches/${b.slug}`} className="ch-sector__go">
                {T.more} {b.name}
                <Icon name="arrow" />
              </ApertureLink>
            </li>
          ))}
        </ol>
        <p className="ch-sectors__all">
          <ApertureLink to="/branches" className="ch-sector__go">
            {T.all.replace('[aantal]', countWord())} ↗
          </ApertureLink>
        </p>
      </div>
    </section>
  );
}
