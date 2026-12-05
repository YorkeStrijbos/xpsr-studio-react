import { useLayoutEffect, useRef } from 'react';
import Btn from '../Btn.jsx';
import Head2 from './Head2.jsx';
import FluidGlow from '../FluidGlow.jsx';
import { TOGETHER as T } from '../../content/home.js';
import { CTA_PRIMARY } from '../../config/cta.js';
import { filled } from '../../data/cases.ts';
import { gsap } from '../../lib/motion.js';
import { revealHeads, riseIn } from '../../motion/clean.js';

/*
 * Samenwerken op zwart: kop en tekst, maandelijks als drie kolommen met haarlijnen (prijzen pas als XPSR ze
 * invult), de primaire knop, één grijze projectregel en de garantiekaart met de rode gloed.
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
        <div className="ch-split tg__head">
          <Head2 id="tg-title" lines={T.head} />
          <p className="ch-body">{T.body}</p>
        </div>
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
          <Btn to={CTA_PRIMARY.href}>{CTA_PRIMARY.label}</Btn>
        </div>
        <p className="ch-muted ch-project">{T.project}</p>

        <div id="garantie" className="ch-guarantee">
          <FluidGlow className="ch-guarantee__glow" />
          <h3 className="ch-guarantee__head">
            {T.guarantee.head[0]}
            <span className="ch-guarantee__b">{T.guarantee.head[1]}</span>
          </h3>
          <p className="ch-guarantee__text">{T.guarantee.text}</p>
        </div>
      </div>
    </section>
  );
}
