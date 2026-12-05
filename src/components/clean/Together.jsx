import { useLayoutEffect, useRef } from 'react';
import { ApertureLink } from '../Aperture.jsx';
import Head2 from './Head2.jsx';
import FluidGlow from '../FluidGlow.jsx';
import { TOGETHER as T } from '../../content/home.js';
import { CTA_PRIMARY } from '../../config/cta.js';
import { filled } from '../../data/cases.js';
import { gsap } from '../../lib/motion.js';
import { revealHeads, riseIn } from '../../motion/clean.js';

/*
 * Samenwerken en garantie op zwart. Maandelijks als drie kolommen met haarlijnen (geen kaarten), prijzen pas als
 * XPSR ze invult. Per project één grijze regel. De garantie als afgeronde kaart met de REC-stip.
 */
export default function Together() {
  const root = useRef(null);
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      revealHeads(root.current);
      riseIn('.ch-col', '.ch-cols');
      riseIn('.ch-guarantee', '.ch-guarantee');
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="samenwerken" className="ch-section" aria-labelledby="tg-title">
      <div className="container">
        <Head2 id="tg-title" lines={T.head} />
        <p className="lbl ch-group__label">{T.monthlyLabel}</p>
        <ul className="ch-cols">
          {T.monthly.map((m) => (
            <li key={m.name} className="ch-col">
              <h3 className="ch-col__name">{m.name}</h3>
              <p className="ch-col__line">{m.line}</p>
              {filled(m.price) && <p className="ch-col__price">{m.price}</p>}
            </li>
          ))}
        </ul>
        <div className="ch-actions">
          <ApertureLink to={CTA_PRIMARY.href} className="btn btn--primary">
            {CTA_PRIMARY.label}
          </ApertureLink>
        </div>
        <p className="ch-muted ch-project">{T.project}</p>

        <div id="garantie" className="ch-guarantee">
          <FluidGlow className="ch-guarantee__glow" />
          <span className="ch-rec" aria-hidden="true" />
          <h3 className="ch-guarantee__head">{T.guarantee.head}</h3>
          <p className="ch-guarantee__text">{T.guarantee.text}</p>
        </div>
      </div>
    </section>
  );
}
