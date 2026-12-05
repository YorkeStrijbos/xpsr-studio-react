import { useLayoutEffect, useRef } from 'react';
import { LoopVideo } from '../Media.jsx';
import { useOpenReel } from '../Reel.jsx';
import { STATEMENT as T } from '../../content/home.js';
import { gsap } from '../../lib/motion.js';
import { revealHeads, riseIn } from '../../motion/clean.js';

/*
 * Statement en reel: links de kop in twee tinten (grijs met een rode doorhaling, dan off-white), rechts de tekst
 * met een secundaire knop. Daaronder de reel als grote afgeronde kaart (16:9) met een pil die de speler opent.
 */
export default function Statement() {
  const root = useRef(null);
  const openReel = useOpenReel();

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      revealHeads(root.current);
      riseIn('.ch-statement__side > *', '.ch-statement__side');
      gsap.fromTo('.ch-strike', { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: 'power3.inOut', scrollTrigger: { trigger: '.ch-statement .head2', start: 'top 75%', once: true } });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="ch-section ch-statement" aria-labelledby="st-title">
      <div className="container ch-split">
        <div>
          <p className="lbl ch-eyebrow">{T.label}</p>
          <h2 id="st-title" className="head2">
            <span className="head2__b">
              {T.head.before}
              <span className="ch-struck">
                {T.head.struck}
                <span className="ch-strike" aria-hidden="true" />
              </span>
              {T.head.after}
            </span>
            <span className="head2__a">{T.head.second}</span>
          </h2>
        </div>
        <div className="ch-statement__side">
          <p className="ch-body">{T.body}</p>
          <button type="button" className="btn" onClick={openReel}>
            {T.fullReel}
          </button>
        </div>
      </div>

      <div className="ch-card ch-reel">
        <LoopVideo name="reel-boterlap-tafel" className="ch-reel__video" label="reel" />
        <button type="button" className="ch-reel__pill" onClick={openReel}>
          <svg viewBox="0 0 10 12" aria-hidden="true">
            <path d="M0 0l10 6-10 6z" fill="currentColor" />
          </svg>
          {T.reelPill}
        </button>
      </div>
    </section>
  );
}
