import { Fragment, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ApertureLink } from '../Aperture.jsx';
import { LoopVideo, Picture } from '../Media.jsx';
import { WHAT_WE_DO as T } from '../../content/home.js';
import { SERVICE_LINKS } from '../../config/services.js';
import { gsap, useMediaQuery } from '../../lib/motion.js';
import { riseIn } from '../../motion/clean.js';

// De zin in stukken: tekst en {diensten}.
const PARTS = T.sentence.split(/(\{[^}]+\})/).filter(Boolean);

function Preview({ media }) {
  return (
    <span className="wd__preview-in">
      {media.type === 'motion' ? <LoopVideo name={media.name} className="wd__preview-media" eager toggle={false} label="" /> : <Picture name={media.name} alt="" sizes="280px" imgClassName="wd__preview-media" />}
    </span>
  );
}

/*
 * Wat we doen: één grote zin over de volle breedte. Elke dienst is een link naar zijn dienstpagina, met een dunne
 * onderlijn die bij hover over de volle breedte inloopt. Met een muis volgt een kleine afgeronde preview (16:9,
 * 280px) de cursor met lichte vertraging; op touch geen preview. Geen media voor een dienst: geen preview.
 * Achtergrond: licht #F6E7D2 bovenaan, binnen 40% crème, zodat de bloei van het manifest doorloopt.
 */
export default function Services() {
  const root = useRef(null);
  const box = useRef(null);
  const fine = useMediaQuery('(hover: hover) and (pointer: fine)');
  const [active, setActive] = useState(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => riseIn('.wd__sentence, .wd__method', root.current), root);
    return () => ctx.revert();
  }, []);

  // Preview volgt de cursor met vertraging (quickTo).
  useEffect(() => {
    if (!fine || !box.current) return;
    const x = gsap.quickTo(box.current, 'x', { duration: 0.45, ease: 'power3' });
    const y = gsap.quickTo(box.current, 'y', { duration: 0.45, ease: 'power3' });
    const move = (e) => {
      x(e.clientX + 18);
      y(e.clientY + 18);
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, [fine]);

  const media = active && SERVICE_LINKS[active]?.media;

  return (
    <section ref={root} id="wat-we-doen" className="ch-section wd on-cream" aria-labelledby="wd-title">
      <span className="fx-grain" aria-hidden="true" />
      <div className="container wd__in">
        <h2 id="wd-title" className="lbl ch-eyebrow">
          {T.label}
        </h2>
        <p className="wd__sentence">
          {PARTS.map((part, i) => {
            const m = part.match(/^\{(.+)\}$/);
            if (!m) return <Fragment key={i}>{part}</Fragment>;
            const key = m[1];
            const link = SERVICE_LINKS[key];
            return (
              <ApertureLink
                key={i}
                to={link?.href ?? '/#wat-we-doen'}
                className="wd__link"
                onPointerEnter={() => setActive(key)}
                onPointerLeave={() => setActive(null)}
              >
                {key}
              </ApertureLink>
            );
          })}
        </p>
        <p className="wd__method">
          {T.method}{' '}
          <ApertureLink to="/over-ons" className="ch-link">
            {T.methodLink}
          </ApertureLink>
        </p>
      </div>

      {fine && (
        <span ref={box} className={`wd__preview ${media ? 'is-on' : ''}`} aria-hidden="true">
          {media && <Preview key={active} media={media} />}
        </span>
      )}
    </section>
  );
}
