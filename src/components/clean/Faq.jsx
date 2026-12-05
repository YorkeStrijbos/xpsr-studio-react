import { useLayoutEffect, useRef } from 'react';
import { FAQ } from '../../content/home.js';
import { filled } from '../../data/cases.js';
import { gsap } from '../../lib/motion.js';
import { revealHeads, riseIn } from '../../motion/clean.js';
import JsonLd from '../JsonLd.jsx';
import { faqPage } from '../../lib/schema.js';

// Vragen met [IN TE VULLEN] staan nog niet live.
const ITEMS = FAQ.items.filter((f) => filled(f.q) && filled(f.a));

/* Vragen: accordeon met haarlijnen en een plus rechts (native <details>). Crème. FAQPage in JSON-LD. */
export default function Faq() {
  const root = useRef(null);
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      revealHeads(root.current);
      riseIn('.ch-faq__item', '.ch-faq__list');
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="vragen" className="ch-section ch-faq on-cream" aria-labelledby="faq-title">
      <JsonLd data={faqPage(ITEMS)} />
      <div className="container ch-split">
        <h2 id="faq-title" className="head2">
          <span className="head2__a">{FAQ.head}</span>
        </h2>
        <div className="ch-faq__list">
          {ITEMS.map((f) => (
            <details key={f.q} className="ch-faq__item">
              <summary>
                {f.q}
                <span className="ch-plus" aria-hidden="true" />
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
