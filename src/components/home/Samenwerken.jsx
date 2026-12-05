import { useLayoutEffect, useRef } from 'react';
import { ApertureLink } from '../Aperture.jsx';
import { SAMENWERKEN as T } from '../../content/home.js';
import { CTA_PRIMARY } from '../../config/cta.js';
import { filled } from '../../data/cases.js';
import { gsap } from '../../lib/motion.js';
import { revealIn, riseIn } from '../../motion/reveal.js';
import { lightSurface } from '../../motion/surface.js';

/*
 * Samenwerken: maandelijks is de hoofdroute (drie kaarten), per project een rustige rij eronder,
 * en de garantieband (rood). Wit vlak (is-paper). Prijzen pas zodra XPSR ze invult.
 */
export default function Samenwerken() {
  const root = useRef(null);

  useLayoutEffect(() => {
    const el = root.current;
    let undo = () => {};
    const ctx = gsap.context(() => {
      undo = revealIn(el);
      lightSurface(el.querySelector('.container'));
      riseIn('.sw__card', '.sw__cards');
      riseIn('.sw__band > *', '.sw__band');
    }, el);
    return () => {
      undo();
      ctx.revert();
    };
  }, []);

  return (
    <section ref={root} id="samenwerken" className="s-samen sw is-paper" aria-labelledby="sw-title">
      <div className="container">
        <p className="mono sw__label">{T.label}</p>
        <h2 id="sw-title" className="display sw__h" data-reveal>
          {T.heading}
        </h2>

        <div className="sw__monthly">
          <h3 className="mono sw__sub">{T.monthly.title}</h3>
          <ul className="sw__cards">
            {T.monthly.cards.map((c) => (
              <li key={c.name} className="sw__card">
                <span className="display sw__name">{c.name}</span>
                <p className="sw__line">{c.line}</p>
                {filled(c.price) && <p className="sw__price">{c.price}</p>}
              </li>
            ))}
          </ul>
          <div className="sw__cta">
            <ApertureLink to={CTA_PRIMARY.href} className="btn btn--primary">
              {CTA_PRIMARY.label}
            </ApertureLink>
            <p className="sw__micro">{CTA_PRIMARY.microcopy}</p>
          </div>
        </div>

        <div className="sw__project">
          <h3 className="mono sw__sub">{T.project.title}</h3>
          <ul className="sw__row">
            {T.project.items.map((it) => (
              <li key={it}>{it}</li>
            ))}
          </ul>
          <p className="sw__projline">{T.project.line}</p>
        </div>
      </div>

      <div className="sw__band">
        <div className="container sw__band-in">
          <h3 className="display sw__band-h">{T.guarantee.heading}</h3>
          <p className="lead sw__band-t">{T.guarantee.text}</p>
        </div>
      </div>
    </section>
  );
}
