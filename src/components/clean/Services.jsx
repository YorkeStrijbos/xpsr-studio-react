import { useLayoutEffect, useRef } from 'react';
import { ApertureLink } from '../Aperture.jsx';
import Head2 from './Head2.jsx';
import Icon from './Icon.jsx';
import { SERVICES_LIST as T } from '../../content/home.js';
import { gsap } from '../../lib/motion.js';
import { revealHeads, riseIn } from '../../motion/clean.js';

function Row({ r }) {
  const inner = (
    <>
      <span className="ch-row__icon">
        <Icon name={r.icon} />
      </span>
      <span className="ch-row__name">{r.name}</span>
      <span className="ch-row__line">{r.line}</span>
      {r.href && (
        <span className="ch-row__go" aria-hidden="true">
          <Icon name="arrow" />
        </span>
      )}
    </>
  );
  // Alleen een link (met pijl en hover) als er een pagina of anker is.
  return r.href ? (
    <ApertureLink to={r.href} className="ch-row ch-row--link">
      {inner}
    </ApertureLink>
  ) : (
    <div className="ch-row">{inner}</div>
  );
}

/*
 * Wat we doen: een lijst van rijen onder drie labels. Per rij icoon, naam, één zin grijs en (als er een link is)
 * een pijlknop. Haarlijnen tussen de rijen. Crème.
 */
export default function Services() {
  const root = useRef(null);
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      revealHeads(root.current);
      gsap.utils.toArray('.ch-group', root.current).forEach((g) => riseIn(g.querySelectorAll('.ch-row'), g));
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="aanpak" className="ch-section ch-services on-cream" aria-labelledby="sv-title">
      <div className="container">
        <Head2 id="sv-title" lines={T.head} />
        {T.groups.map((g) => (
          <div key={g.label} className="ch-group">
            <p className="lbl ch-group__label">{g.label}</p>
            <ul className="ch-rows">
              {g.rows.map((r) => (
                <li key={r.name}>
                  <Row r={r} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
