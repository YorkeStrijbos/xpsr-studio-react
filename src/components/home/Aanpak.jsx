import { useLayoutEffect, useRef } from 'react';
import { LoopVideo, Picture } from '../Media.jsx';
import { AANPAK } from '../../content/home.js';
import { gsap } from '../../lib/motion.js';
import { revealIn, riseIn } from '../../motion/reveal.js';
import { lightSurface } from '../../motion/surface.js';

function Media({ m }) {
  if (!m) return null;
  return (
    <div className="ap__media">
      {m.type === 'motion' ? (
        <LoopVideo name={m.name} className="ap__img" label={m.alt} />
      ) : (
        <Picture name={m.name} alt={m.alt} sizes="(min-width: 900px) 30vw, 90vw" imgClassName="ap__img" />
      )}
    </div>
  );
}

/*
 * Onze aanpak: vastleggen, verspreiden, vullen. Drie kolommen op desktop, gestapeld op mobiel.
 * Per kolom nummer, woord, één zin, een lijst en beeld als dat er is. Vervangt de diensten en de vijf stappen.
 */
export default function Aanpak() {
  const root = useRef(null);

  useLayoutEffect(() => {
    const el = root.current;
    let undo = () => {};
    const ctx = gsap.context(() => {
      undo = revealIn(el);
      lightSurface(el);
      riseIn('.ap__col', '.ap__cols');
    }, el);
    return () => {
      undo();
      ctx.revert();
    };
  }, []);

  return (
    <section ref={root} id="aanpak" className="s-services ap is-paper" aria-labelledby="ap-title">
      <div className="container">
        <div className="ap__head">
          <p className="mono ap__label">{AANPAK.label}</p>
          <h2 id="ap-title" className="display ap__h" data-reveal>
            {AANPAK.heading}
          </h2>
          <p className="lead ap__intro">{AANPAK.intro}</p>
        </div>

        <ol className="ap__cols">
          {AANPAK.columns.map((c) => (
            <li key={c.no} className="ap__col">
              <Media m={c.media} />
              <span className="mono ap__no">{c.no}</span>
              <h3 className="display ap__word">{c.word}</h3>
              <p className="ap__line">{c.line}</p>
              <ul className="ap__items">
                {c.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
              {c.note && <p className="mono ap__note">{c.note}</p>}
            </li>
          ))}
        </ol>

      </div>
    </section>
  );
}
