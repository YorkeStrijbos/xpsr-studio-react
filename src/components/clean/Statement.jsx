import { useLayoutEffect, useRef } from 'react';
import { LoopVideo } from '../Media.jsx';
import { useOpenReel } from '../Reel.jsx';
import Head2 from './Head2.jsx';
import JsonLd from '../JsonLd.jsx';
import { REEL as T } from '../../content/home.js';
import { getMotion } from '../../lib/media.js';
import { video } from '../../lib/schema.js';
import { gsap } from '../../lib/motion.js';
import { revealHeads, riseIn } from '../../motion/clean.js';

const CLIP = 'reel-boterlap-tafel';
const m = getMotion(CLIP);

/*
 * Showreel: links het label en de kop in twee tinten, rechts de tekst met de knop. Daaronder de reel als grote
 * afgeronde kaart (16:9) met een pil die de fullscreen speler opent. VideoObject in JSON-LD.
 */
export default function Statement() {
  const root = useRef(null);
  const openReel = useOpenReel();

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      revealHeads(root.current);
      riseIn('.ch-statement__side > *', '.ch-statement__side');
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="reel" className="ch-section ch-statement" aria-labelledby="st-title">
      <JsonLd data={video({ name: 'XPSR showreel', description: T.body, contentUrl: m.mp4, thumbnailUrl: m.poster })} />
      <div className="container ch-split">
        <div>
          <p className="lbl ch-eyebrow">{T.label}</p>
          <Head2 id="st-title" lines={T.head} />
        </div>
        <div className="ch-statement__side">
          <p className="ch-body">{T.body}</p>
          <button type="button" className="btn" onClick={openReel}>
            {T.button}
          </button>
        </div>
      </div>

      <div className="ch-card ch-reel">
        <LoopVideo name={CLIP} className="ch-reel__video" label="reel" />
        <button type="button" className="ch-reel__pill" onClick={openReel}>
          <svg viewBox="0 0 10 12" aria-hidden="true">
            <path d="M0 0l10 6-10 6z" fill="currentColor" />
          </svg>
          {T.button}
        </button>
      </div>
    </section>
  );
}
