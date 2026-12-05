import { useLayoutEffect, useRef, useState } from 'react';
import { ApertureLink } from '../Aperture.jsx';
import { LoopVideo, Picture } from '../Media.jsx';
import Head2 from './Head2.jsx';
import { GOALS as T } from '../../content/home.js';
import { CTA_PRIMARY } from '../../config/cta.js';
import { gsap } from '../../lib/motion.js';
import { revealHeads } from '../../motion/clean.js';

/*
 * Kies je doel: vier tabs (role="tablist", pijltjes, Home en End). Per tab een stelling, een alinea, "Dit zit erin",
 * "Past bij", een clip of still als achtergrond met een eigen verloop, en de primaire knop met het doel in de link.
 * Wisselen met een crossfade van 600 ms; bij "lancering" een korte lichtflits. De eerste tab staat open bij laden.
 */
export default function Goals() {
  const root = useRef(null);
  const tabs = useRef([]);
  const [current, setCurrent] = useState(0);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => revealHeads(root.current), root);
    return () => ctx.revert();
  }, []);

  const select = (i, focus = false) => {
    const n = (i + T.tabs.length) % T.tabs.length;
    setCurrent(n);
    if (focus) tabs.current[n]?.focus();
  };

  const onKey = (e) => {
    const keys = { ArrowRight: current + 1, ArrowDown: current + 1, ArrowLeft: current - 1, ArrowUp: current - 1, Home: 0, End: T.tabs.length - 1 };
    if (e.key in keys) {
      e.preventDefault();
      select(keys[e.key], true);
    }
  };

  return (
    <section ref={root} id="doel" className="ch-section gl" aria-labelledby="gl-title">
      <div className="container">
        <Head2 id="gl-title" lines={T.head} />
        <div className="gl__tabs" role="tablist" aria-label="Kies je doel" onKeyDown={onKey}>
          {T.tabs.map((t, i) => (
            <button
              key={t.id}
              ref={(n) => (tabs.current[i] = n)}
              type="button"
              role="tab"
              id={`gl-tab-${t.id}`}
              aria-selected={i === current}
              aria-controls={`gl-panel-${t.id}`}
              tabIndex={i === current ? 0 : -1}
              className={`gl__tab ${i === current ? 'is-on' : ''}`}
              onClick={() => select(i)}
            >
              {t.tab}
            </button>
          ))}
        </div>
      </div>

      <div className="ch-card gl__stage">
        {T.tabs.map((t, i) => (
          <div
            key={t.id}
            id={`gl-panel-${t.id}`}
            role="tabpanel"
            aria-labelledby={`gl-tab-${t.id}`}
            aria-hidden={i !== current || undefined}
            className={`gl__panel gl__panel--${t.tone} ${i === current ? 'is-on' : ''}`}
          >
            <div className="gl__media" aria-hidden="true">
              {t.media.type === 'motion' ? (
                <LoopVideo name={t.media.name} className="gl__img" active={i === current} toggle={false} label={t.media.alt} />
              ) : (
                <Picture name={t.media.name} alt="" sizes="100vw" imgClassName="gl__img" />
              )}
            </div>
            <span className="gl__tone" aria-hidden="true" />
            {t.tone === 'lancering' && <span className="gl__flash" aria-hidden="true" />}
            <span className="fx-grain" aria-hidden="true" />
            <div className="gl__body">
              <h3 className="gl__claim">{t.claim}</h3>
              <p className="gl__text">{t.text}</p>
              <dl className="gl__meta">
                <div>
                  <dt className="lbl">{T.inside}</dt>
                  <dd>{t.inside.join(' · ')}</dd>
                </div>
                <div>
                  <dt className="lbl">{T.fits}</dt>
                  <dd>{t.fits}</dd>
                </div>
              </dl>
              <ApertureLink to={`${CTA_PRIMARY.href}&doel=${t.id}`} className="btn btn--primary">
                {CTA_PRIMARY.label}
              </ApertureLink>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
