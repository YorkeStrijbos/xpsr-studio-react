import { useLayoutEffect, useRef } from 'react';
import { ApertureLink } from '../Aperture.jsx';
import { Picture } from '../Media.jsx';
import Head2 from './Head2.jsx';
import { ABOUT, QUOTES } from '../../content/home.js';
import { filled } from '../../data/cases.js';
import { gsap } from '../../lib/motion.js';
import { revealHeads, riseIn } from '../../motion/clean.js';

// Fotostrip: afgeronde beelden, per foto een label (branche of klant). Elk beeld één keer op de pagina.
const STRIP = [
  { name: 'studio-portret', alt: 'Fles wijn tegen een bakstenen muur', label: 'Product' },
  { name: 'rosel-bts', alt: 'Achter de schermen bij Rosèl', label: 'Rosèl' },
  { name: 'stelz-hard-drinks-launch', alt: 'Lancering van Stëlz Hard Drinks', label: 'Stëlz' },
  { name: 'block-corporate', alt: 'Teamfoto in een witte studio', label: 'Bedrijfsportret' },
];

const QUOTE_ITEMS = QUOTES.items.filter((q) => filled(q.text) && filled(q.name));

/* Over XPSR en (zodra er echte quotes zijn) klantquotes. Crème. */
export default function AboutXpsr() {
  const root = useRef(null);
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      revealHeads(root.current);
      riseIn('.ch-about__side > *', '.ch-about__side');
      riseIn('.ch-strip figure', '.ch-strip');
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
          <p className="ch-trust">{ABOUT.trust}</p>
          <div className="ch-strip">
            {STRIP.map((s) => (
              <figure key={s.name}>
                <Picture name={s.name} alt={s.alt} sizes="(min-width: 900px) 24vw, 48vw" />
                <figcaption className="lbl">{s.label}</figcaption>
              </figure>
            ))}
          </div>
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
