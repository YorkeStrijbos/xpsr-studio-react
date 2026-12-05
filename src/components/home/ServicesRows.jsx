import { useLayoutEffect, useRef } from 'react';
import Accent from '../Accent.jsx';
import { ApertureLink } from '../Aperture.jsx';
import { LoopVideo, Picture } from '../Media.jsx';
import { CTA, SERVICES, SERVICES_HEADING } from '../../content/home.js';
import { gsap } from '../../lib/motion.js';
import { revealIn, riseIn } from '../../motion/reveal.js';

const fmt = (ar) => (ar > 2 ? '2.39:1' : ar < 1 ? '9:16' : ar === 1.5 ? '3:2' : '16:9');

function Media({ s }) {
  if (s.media?.type === 'motion') return <LoopVideo name={s.media.name} className="sv__img" label={s.media.alt} />;
  if (s.media) return <Picture name={s.media.name} alt={s.media.alt} sizes="(min-width: 768px) 30vw, 90vw" imgClassName="sv__img" />;
  return <FormatCard s={s} />;
}

/** Zonder beeld: het beeldformaat als kader met label (de specs staan al in de rij). Bewust ontworpen, geen placeholderbeeld. */
function FormatCard({ s }) {
  return (
    <div className="sv__format" aria-hidden="true">
      <span className="sv__frame" style={{ '--ar': s.ar }}>
        <span className="mono sv__fmt">{fmt(s.ar)}</span>
      </span>
    </div>
  );
}

/** Klein rood zeskant: het diafragma als bullet, per dienst een eigen stand. */
function Mark({ i }) {
  return (
    <svg className="sv__mark" viewBox="-10 -10 20 20" aria-hidden="true" style={{ rotate: `${i * 20}deg` }}>
      <polygon points="0,-9 7.8,-4.5 7.8,4.5 0,9 -7.8,4.5 -7.8,-4.5" />
    </svg>
  );
}

/*
 * Eén draaidag. Zes opbrengsten. Per dienst een rij tussen dunne lijnen: links de naam met een pijlknop naar
 * een aanvraag, in het midden de zin en de camera-instellingen, rechts beeld of het formaat als kader.
 */
export default function ServicesRows() {
  const root = useRef(null);

  useLayoutEffect(() => {
    const el = root.current;
    let undo = () => {};
    const ctx = gsap.context(() => {
      undo = revealIn(el);
      gsap.utils.toArray('.sv__row', el).forEach((row) => riseIn(row.children, row));
    }, el);
    return () => {
      undo();
      ctx.revert();
    };
  }, []);

  return (
    <section ref={root} id="diensten" className="s-services sv" aria-labelledby="sv-title">
      <div className="container">
        <h2 id="sv-title" className="display sv__h" data-reveal>
          <span className="line">{SERVICES_HEADING[0]}</span> <Accent className="line" text={SERVICES_HEADING[1]} />
        </h2>

        <ul className="sv__list">
          {SERVICES.map((s, i) => (
            <li key={s.code} className="sv__row">
              <div className="sv__lead">
                <h3 className="display sv__title">
                  <Mark i={i} />
                  {s.title}
                </h3>
                <ApertureLink to="/contact" className="sv__go" aria-label={`${CTA.button}: ${s.title}`}>
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2 10L10 2M4 2h6v6" />
                  </svg>
                </ApertureLink>
              </div>
              <div className="sv__body">
                <p className="sv__line">{s.line}</p>
                <p className="mono sv__cam">
                  {s.cam.join(' / ')} / {fmt(s.ar)}
                </p>
              </div>
              <div className="sv__media">
                <Media s={s} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
