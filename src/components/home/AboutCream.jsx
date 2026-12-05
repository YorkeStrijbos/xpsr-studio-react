import { useLayoutEffect, useRef } from 'react';
import { ApertureLink } from '../Aperture.jsx';
import { Picture } from '../Media.jsx';
import { ABOUT, CLIENTS } from '../../content/home.js';
import { filled } from '../../data/cases.js';
import { EASE, gsap, prefersReducedMotion } from '../../lib/motion.js';
import { revealIn, riseIn } from '../../motion/reveal.js';
import { lightSurface } from '../../motion/surface.js';

// Elk beeld één keer per pagina: deze stills staan nergens anders op de homepage. Label: branche of klant.
const STRIP = [
  { name: 'studio-portret', alt: 'Fles wijn tegen een bakstenen muur', label: 'Product', w: 'wide' },
  { name: 'rosel-bts', alt: 'Achter de schermen bij Rosèl', label: 'Rosèl', w: 'narrow' },
  { name: 'stelz-hard-drinks-launch', alt: 'Lancering van Stëlz Hard Drinks', label: 'Stëlz', w: 'wide' },
  { name: 'showreel-2026', alt: 'Still uit de showreel 2026', label: 'Muziek', w: 'mid' },
  { name: 'block-corporate', alt: 'Teamfoto in een witte studio', label: 'Bedrijfsportret', w: 'mid' },
];

// Alleen echte, volledige quotes. Zolang die er niet zijn, is de sectie verborgen (de klantenband is de klantenlijst).
const QUOTES = CLIENTS.quotes.filter((q) => filled(q.text) && filled(q.name));

/*
 * Over XPSR op een crème paneel: kop en verhaal links, cijfers rechts, de trust-regel eronder,
 * een fotostrip met labels die op scroll meedrijft, en (zodra aangeleverd) klantquotes.
 */
export default function AboutCream() {
  const root = useRef(null);

  useLayoutEffect(() => {
    const el = root.current;
    let undo = () => {};
    const ctx = gsap.context(() => {
      undo = revealIn(el);
      lightSurface(el);
      riseIn('.cream__copy > p, .cream__copy > a', '.cream__copy');
      riseIn('.cream__fact', '.cream__facts');
      if (QUOTES.length) riseIn('.cream__quote', '.cream__quotes');
      if (prefersReducedMotion()) return;
      gsap.fromTo(
        '.cream__strip-track',
        { xPercent: 0 },
        { xPercent: -18, ease: EASE.linear, scrollTrigger: { trigger: '.cream__strip', start: 'top bottom', end: 'bottom top', scrub: true } },
      );
    }, el);
    return () => {
      undo();
      ctx.revert();
    };
  }, []);

  return (
    <section ref={root} className="s-about cream" aria-labelledby="cream-title">
      <div className="container cream__grid">
        <div className="cream__copy">
          <p className="mono cream__eyebrow">{ABOUT.label}</p>
          <h2 id="cream-title" className="display cream__h" data-reveal>
            {ABOUT.heading}
          </h2>
          <p className="lead cream__lead">{ABOUT.lead}</p>
          <ApertureLink to="/over-ons" className="link-arrow">
            {ABOUT.link}
          </ApertureLink>
        </div>
        <dl className="cream__facts">
          {ABOUT.facts.map((f) => (
            <div key={f.big} className="cream__fact">
              <dt className="display cream__big">{f.big}</dt>
              <dd className="mono cream__small">{f.small}</dd>
            </div>
          ))}
        </dl>
        <p className="mono cream__trust">{ABOUT.trust}</p>
      </div>

      <div className="cream__strip">
        <div className="cream__strip-track">
          {STRIP.map((s) => (
            <figure key={s.name} className={`cream__shot cream__shot--${s.w}`}>
              <Picture name={s.name} alt={s.alt} sizes="30vw" imgClassName="cream__img" />
              <figcaption className="mono cream__tag">{s.label}</figcaption>
            </figure>
          ))}
        </div>
      </div>

      {QUOTES.length > 0 && (
        <div className="container cream__quotes-wrap">
          <h2 className="display cream__h cream__h--sm">{CLIENTS.heading}</h2>
          <ul className="cream__quotes">
            {QUOTES.map((q) => (
              <li key={q.name} className="cream__quote">
                <blockquote className="lead">{q.text}</blockquote>
                <p className="mono">
                  {q.name}
                  {filled(q.role) && `, ${q.role}`}
                  {filled(q.company) && `, ${q.company}`}
                </p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
