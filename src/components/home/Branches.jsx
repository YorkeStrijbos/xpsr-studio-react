import { useLayoutEffect, useRef } from 'react';
import { ApertureLink } from '../Aperture.jsx';
import { Picture } from '../Media.jsx';
import { BRANCHES } from '../../content/branches.js';
import { BRANCHES_SECTION } from '../../content/home.js';
import { gsap } from '../../lib/motion.js';
import { revealIn, riseIn } from '../../motion/reveal.js';

// Alleen branches met beeld: een lege kaart is erger dan geen kaart. TODO XPSR: beeld voor Zorg en Retail.
const CARDS = BRANCHES.filter((b) => b.image);

/*
 * Branches: per sector een grote beeldkaart met één zin, door naar /branche/:slug.
 */
export default function Branches() {
  const root = useRef(null);

  useLayoutEffect(() => {
    const el = root.current;
    let undo = () => {};
    const ctx = gsap.context(() => {
      undo = revealIn(el);
      riseIn('.br__card', '.br__grid');
    }, el);
    return () => {
      undo();
      ctx.revert();
    };
  }, []);

  return (
    <section ref={root} id="branches" className="s-branches br section--l" aria-labelledby="br-title">
      <div className="container">
        <p className="mono br__label">{BRANCHES_SECTION.label}</p>
        <h2 id="br-title" className="display br__h" data-reveal>
          <span className="line">{BRANCHES_SECTION.heading[0]}</span> <span className="line">{BRANCHES_SECTION.heading[1]}</span>
        </h2>
        <ul className="br__grid">
          {CARDS.map((b) => (
            <li key={b.slug}>
              <ApertureLink to={`/branche/${b.slug}`} className="br__card">
                <Picture name={b.image} alt="" sizes="(min-width: 768px) 33vw, 90vw" imgClassName="br__img" />
                <span className="br__body">
                  <span className="display br__name">{b.name}</span>
                  <span className="br__line">{b.card}</span>
                </span>
                <span className="br__go" aria-hidden="true">
                  <svg viewBox="0 0 12 12">
                    <path d="M2 10L10 2M4 2h6v6" />
                  </svg>
                </span>
              </ApertureLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
