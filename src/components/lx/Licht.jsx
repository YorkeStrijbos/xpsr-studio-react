import { useLayoutEffect, useRef } from 'react';
import { LX_LICHT as T } from '../../content/home-licht.js';
import { gsap, prefersReducedMotion } from '../../lib/motion.js';

const words = (text) =>
  text.split(' ').map((w, k) => (
    <span key={k} className="lx-licht__w">
      {w}{' '}
    </span>
  ));

/*
 * "Laat er licht zijn" voor het lichte thema: vastgezet, twee stellingen op zwart (woord voor woord opgelicht, één
 * tegelijk), dan het slot: het licht gaat aan (een witte cirkel vanuit het midden vult het scherm) en de tekst wordt
 * zwart, zodat de pagina doorloopt in de witte diensten. Alleen zwart en wit; geen gloed of korrel.
 * Reduced motion: alles onder elkaar, het slot op wit.
 */
export default function Licht() {
  const root = useRef(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const el = root.current;
    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray('.lx-licht__item', el);
      gsap.set(items, { autoAlpha: 0 });
      gsap.set(items[0], { autoAlpha: 1 });
      gsap.set(el.querySelectorAll('.lx-licht__w'), { opacity: 0.15 });
      const tl = gsap.timeline({ defaults: { ease: 'none' } });
      items.slice(0, -1).forEach((item, i) => {
        const w = item.querySelectorAll('.lx-licht__w');
        tl.to(w, { opacity: 1, duration: 0.5 / w.length, stagger: 0.5 / w.length }, i);
        tl.to(item, { autoAlpha: 0, duration: 0.08 }, i + 0.78).to(items[i + 1], { autoAlpha: 1, duration: 0.06 }, i + 0.86);
      });
      const at = items.length - 1;
      tl.fromTo('.lx-licht__bloom', { scale: 0 }, { scale: 1, duration: 0.6, ease: 'power2.in' }, at)
        .fromTo('.lx-licht__item--turn .lx-licht__w', { color: '#FFFFFF' }, { color: '#0B0B0B', opacity: 1, duration: 0.25, stagger: 0.03 }, at + 0.3)
        .to({}, { duration: 0.2 }, '>');
      gsap.timeline({ scrollTrigger: { trigger: '.lx-licht__pin', start: 'top top', end: `+=${items.length * 60}%`, pin: true, scrub: 0.4 } }).add(tl);
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="lx-licht" aria-label="Wat we vinden">
      <div className="lx-licht__pin">
        <span className="lx-licht__bloom" aria-hidden="true" />
        <ol className="lx-licht__list">
          {T.lines.map((l) => (
            <li key={l} className="lx-licht__item lx-h2">
              {words(l)}
            </li>
          ))}
          <li className="lx-licht__item lx-licht__item--turn lx-display">{words(T.turn)}</li>
        </ol>
      </div>
    </section>
  );
}
