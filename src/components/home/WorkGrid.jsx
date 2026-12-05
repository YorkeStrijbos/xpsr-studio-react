import { useLayoutEffect, useRef } from 'react';
import { ApertureLink } from '../Aperture.jsx';
import { LoopVideo, Picture } from '../Media.jsx';
import { WORK } from '../../content/home.js';
import { PUBLISHED, filled } from '../../data/cases.js';
import { STAGGER, gsap } from '../../lib/motion.js';
import { revealIn, riseIn } from '../../motion/reveal.js';

// Alleen gepubliceerde cases (met beeld). De eerste groot, de rest twee aan twee. Maximaal vijf.
// Volgorde op de homepage: breed beginnen (horeca), industrie is één van de cases, niet de opener.
const ORDER = ['boterlap', 'de-zwarte-boer', 'reym', 'bij-rosa'];
const rank = (c) => (ORDER.includes(c.slug) ? ORDER.indexOf(c.slug) : ORDER.length);
const WORK_ITEMS = [...PUBLISHED].sort((a, b) => rank(a) - rank(b)).slice(0, 5);

function Cover({ c, lead }) {
  if (lead && c.heroMotion) return <LoopVideo name={c.heroMotion} className="wk__img" label={c.cover?.alt ?? c.client} />;
  const still = c.cover ?? c.gallery[0];
  return <Picture name={still.name} alt={still.alt} sizes={lead ? '(min-width: 768px) 92vw, 100vw' : '(min-width: 768px) 46vw, 100vw'} imgClassName="wk__img" />;
}

/*
 * Werk als projectgrid: kop met "Al het werk", één grote case over de volle breedte en daaronder twee kolommen.
 * Per case beeld, tags als pills (wat en branche) en de naam. Geen pin: gewoon scrollen.
 */
export default function WorkGrid() {
  const root = useRef(null);

  useLayoutEffect(() => {
    const el = root.current;
    let undo = () => {};
    const ctx = gsap.context(() => {
      undo = revealIn(el);
      gsap.utils.toArray('.wk__item', el).forEach((item) => riseIn(item, item, { stagger: STAGGER.items }));
    }, el);
    return () => {
      undo();
      ctx.revert();
    };
  }, []);

  return (
    <section ref={root} id="werk" className="s-cases wk" aria-labelledby="wk-title">
      <div className="container">
        <div className="wk__head">
          <h2 id="wk-title" className="display wk__h" data-reveal>
            {WORK.heading}
          </h2>
          <ApertureLink to="/cases" className="btn wk__all">
            {WORK.all}
          </ApertureLink>
        </div>

        <div className="wk__grid">
          {WORK_ITEMS.map((c, i) => (
            <article key={c.slug} className={`wk__item ${i === 0 ? 'wk__item--lead' : ''}`}>
              <ApertureLink to={`/cases/${c.slug}`} className="wk__media" data-cursor="bekijk" aria-label={`${WORK.open}: ${c.client}`}>
                <Cover c={c} lead={i === 0} />
              </ApertureLink>
              <div className="wk__meta">
                <ul className="wk__tags" aria-label="Tags">
                  {[c.made, c.branch].filter(filled).map((t) => (
                    <li key={t} className="wk__tag">
                      {t}
                    </li>
                  ))}
                </ul>
                <h3 className="wk__name">{c.client}</h3>
                {filled(c.line) && <p className="wk__line">{c.line}</p>}
                {filled(c.result) && <p className="mono wk__result">{c.result}</p>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
