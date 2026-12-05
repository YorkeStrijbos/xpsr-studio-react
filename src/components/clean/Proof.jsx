import { useLayoutEffect, useRef } from 'react';
import { PROOF } from '../../content/home.js';
import { gsap } from '../../lib/motion.js';
import { riseIn } from '../../motion/clean.js';

/*
 * Logo's en cijfers. Er zijn nog geen logo's in public/logos/: tot die tijd de namen klein en grijs, statisch.
 * Daaronder vier cijfers in kolommen met haarlijnen ertussen.
 */
export default function Proof() {
  const root = useRef(null);
  useLayoutEffect(() => {
    const ctx = gsap.context(() => riseIn('.ch-proof__fact', '.ch-proof__facts'), root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="ch-proof" aria-label={PROOF.label}>
      <div className="container">
        <h2 className="ch-center ch-proof__h">
          <span className="lbl">{PROOF.label}</span>
        </h2>
        <ul className="ch-proof__names">
          {PROOF.clients.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
        <dl className="ch-proof__facts">
          {PROOF.facts.map((f) => (
            <div key={f.big} className="ch-proof__fact">
              <dt>{f.big}</dt>
              <dd>{f.small}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
