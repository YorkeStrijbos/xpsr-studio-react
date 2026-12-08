import { useLayoutEffect, useRef } from 'react';
import Btn from '../Btn.jsx';
import FluidGlow from '../FluidGlow.jsx';
import { TOGETHER as T } from '../../content/home.js';
import { CTA_PRIMARY } from '../../config/cta.js';
import { filled } from '../../data/cases.ts';
import { gsap, prefersReducedMotion } from '../../lib/motion.js';
import { revealHeads, riseIn } from '../../motion/clean.js';

/** "naadloos" in twee lagen (boven- en onderhelft, clip-path), 10px uit elkaar; ze schuiven samen tot de naad weg is. */
function Seam({ word }) {
  return (
    <span className="seam">
      <span className="seam__base">{word}</span>
      <span className="seam__half seam__half--top" aria-hidden="true">
        {word}
      </span>
      <span className="seam__half seam__half--bot" aria-hidden="true">
        {word}
      </span>
    </span>
  );
}

/*
 * Samenwerken op zwart: eyebrow, kop ("Wij sluiten naadloos aan." met het naad-effect) en tekst, de drie vormen als
 * kolommen met haarlijnen (prijzen pas als XPSR ze invult), de primaire knop, één grijze regel met losse packs en de
 * garantiekaart met de rode gloed. Reduced motion: de helften staan meteen recht.
 */
export default function Together() {
  const root = useRef(null);
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      revealHeads(root.current);
      riseIn('.ch-col', '.ch-cols');
      riseIn('.ch-guarantee', '.ch-guarantee');
      if (prefersReducedMotion()) return;
      // Zodra de kop in beeld komt (en de grijze regel er staat) schuiven de helften in 900 ms naar elkaar toe.
      const seam = { duration: 0.9, delay: 0.5, ease: 'power3.inOut', scrollTrigger: { trigger: '#tg-title', start: 'top 75%', once: true } };
      gsap.fromTo('.seam__half--top', { x: -5 }, { x: 0, ...seam });
      gsap.fromTo('.seam__half--bot', { x: 5 }, { x: 0, ...seam });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="samenwerken" className="ch-section" aria-labelledby="tg-title">
      <div className="container">
        <div className="ch-split tg__head">
          <div>
            <p className="lbl ch-eyebrow">{T.label}</p>
            <h2 id="tg-title" className="head2">
              <span className="head2__a">{T.head[0]}</span>
              <span className="head2__b">
                {T.head[1].split(T.seam)[0]}
                <Seam word={T.seam} />
                {T.head[1].split(T.seam)[1]}
              </span>
            </h2>
          </div>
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
