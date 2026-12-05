import { useLayoutEffect, useRef } from 'react';
import { FAQ } from '../../content/home.js';
import { filled } from '../../data/cases.js';
import { gsap } from '../../lib/motion.js';
import { revealIn, riseIn } from '../../motion/reveal.js';

// Vragen met [IN TE VULLEN] staan nog niet live.
const ITEMS = FAQ.items.filter((f) => filled(f.q) && filled(f.a));

/*
 * Vragen: links de kop (sticky), rechts een lijst met native <details>, dus zonder script bedienbaar.
 */
export default function Faq() {
  const root = useRef(null);

  useLayoutEffect(() => {
    const el = root.current;
    let undo = () => {};
    const ctx = gsap.context(() => {
      undo = revealIn(el);
      riseIn('.faq__item', '.faq__list');
    }, el);
    return () => {
      undo();
      ctx.revert();
    };
  }, []);

  return (
    <section ref={root} className="s-faq faq" aria-labelledby="faq-title">
      <div className="container faq__grid">
        <div className="faq__head">
          <p className="mono faq__label">{FAQ.label}</p>
          <h2 id="faq-title" className="display faq__h" data-reveal>
            {FAQ.heading}
          </h2>
        </div>
        <div className="faq__list">
          {ITEMS.map((f) => (
            <details key={f.q} className="faq__item">
              <summary className="faq__q">
                {f.q}
                <span className="faq__icon" aria-hidden="true" />
              </summary>
              <p className="faq__a">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
