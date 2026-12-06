import { useLayoutEffect, useRef } from 'react';
import { PROCESS } from '../../data/services.ts';
import { gsap, prefersReducedMotion } from '../../lib/motion.js';
import '../../styles/blocks.css';

/*
 * Zo gaat het: een horizontale tijdlijn waarvan de lijn zich vult terwijl je scrollt (op mobiel verticaal).
 * Reduced motion: de lijn staat vol.
 */
export default function Process() {
  const ref = useRef(null);
  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo('.pr__fill', { '--p': 0 }, { '--p': 1, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top 75%', end: 'bottom 50%', scrub: true } });
    }, ref);
    return () => ctx.revert();
  }, []);
  return (
    <section ref={ref} className="ch-section on-cream pr" aria-labelledby="pr-title">
      <div className="container">
        <h2 id="pr-title" className="head2">
          <span className="head2__a">Zo gaat het.</span>
        </h2>
        <div className="pr__track">
          <span className="pr__fill" aria-hidden="true" />
          <ol className="pr__steps">
            {PROCESS.map((s, i) => (
              <li key={s}>
                <span className="pr__dot" aria-hidden="true" />
                <span className="lbl">{String(i + 1).padStart(2, '0')}</span>
                <span className="pr__name">{s}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
