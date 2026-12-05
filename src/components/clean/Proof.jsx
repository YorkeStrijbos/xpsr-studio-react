import { useLayoutEffect, useRef } from 'react';
import { PROOF } from '../../content/home.js';
import FluidGlow from '../FluidGlow.jsx';
import { gsap, prefersReducedMotion } from '../../lib/motion.js';
import { riseIn } from '../../motion/clean.js';

/*
 * Logo's en cijfers. Er zijn nog geen logo's in public/logos/: tot die tijd de namen klein en grijs, statisch.
 * Daaronder vier cijfers in kolommen met haarlijnen ertussen.
 */
export default function Proof() {
  const root = useRef(null);
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      riseIn('.ch-proof__fact', '.ch-proof__facts');
      // Telt af (bijvoorbeeld van 100 naar 0) zodra het in beeld komt. Reduced motion: meteen de eindwaarde.
      if (prefersReducedMotion()) return;
      gsap.utils.toArray('[data-from]', root.current).forEach((el) => {
        const to = Number(el.dataset.to); // uit een attribuut: bij een tweede run staat er al 100 in de tekst
        const n = { v: Number(el.dataset.from) };
        el.textContent = n.v;
        gsap.to(n, {
          v: to,
          duration: 1.2,
          ease: 'power2.out',
          onUpdate: () => (el.textContent = Math.round(n.v)),
          scrollTrigger: { trigger: el, start: 'top 85%', once: true },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="ch-proof" aria-label={PROOF.label}>
      <FluidGlow className="ch-proof__glow" />
      <div className="container">
        <h2 className="ch-proof__h">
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
              <dt data-from={f.from} data-to={f.from !== undefined ? f.big : undefined}>
                {f.big}
              </dt>
              <dd>{f.small}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
