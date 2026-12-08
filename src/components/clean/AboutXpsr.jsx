import { useLayoutEffect, useRef } from 'react';
import { ApertureLink } from '../Aperture.jsx';
import Portrait from '../Portrait.jsx';
import Btn from '../Btn.jsx';
import Head2 from './Head2.jsx';
import { ABOUT, QUOTES } from '../../content/home.js';
import { TEAM } from '../../data/team.ts';
import { filled } from '../../data/cases.ts';
import { gsap } from '../../lib/motion.js';
import { revealHeads, riseIn } from '../../motion/clean.js';

const QUOTE_ITEMS = QUOTES.items.filter((q) => filled(q.text) && filled(q.name));

/*
 * Over XPSR (crème): twee makers. Kop en tekst, daarna Yorke en Liam naast elkaar (op mobiel onder elkaar): portret
 * (4:5, radius 16px, src/data/team.ts), naam, rol en bij Yorke "Bel Yorke". Daarna de trust-regel en (zodra er echte
 * quotes zijn) klantquotes.
 */
export default function AboutXpsr() {
  const root = useRef(null);
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      revealHeads(root.current);
      riseIn('.ch-about__side > *, .ab__maker', '.ch-about');
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <>
      <section ref={root} className="ch-section ch-about on-cream" aria-labelledby="ab-title">
        <div className="container ch-split">
          <Head2 id="ab-title" lines={ABOUT.head} />
          <div className="ch-about__side">
            <p className="ch-body">{ABOUT.body}</p>
            <ApertureLink to="/over-ons" className="ch-link">
              {ABOUT.link}
            </ApertureLink>
          </div>
        </div>
        <div className="container">
          <ul className="ab__makers">
            {TEAM.map((p) => (
              <li key={p.slug} className="ab__maker">
                <Portrait who={p} />
                <h3 className="ab__name">{p.name}</h3>
                <p className="ch-muted">{p.role}</p>
                {p.call && (
                  <Btn href={p.call.href} variant="secondary">
                    {p.call.label}
                  </Btn>
                )}
              </li>
            ))}
          </ul>
          <p className="ch-trust">{ABOUT.trust}</p>
        </div>
      </section>

      {QUOTE_ITEMS.length > 0 && (
        <section className="ch-section ch-quotes on-cream" aria-labelledby="qt-title">
          <div className="container">
            <h2 id="qt-title" className="head2">
              {QUOTES.head}
            </h2>
            <ul className="ch-cols">
              {QUOTE_ITEMS.map((q) => (
                <li key={q.name} className="ch-col">
                  <blockquote className="ch-body">{q.text}</blockquote>
                  <p className="ch-muted">{[q.name, q.role, q.company].filter(filled).join(', ')}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
