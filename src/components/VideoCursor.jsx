import { useEffect, useRef, useState } from 'react';
import { gsap, useMediaQuery, useReducedMotion } from '../lib/motion.js';

/*
 * Boven video's (elementen met data-cursor="kijk": reel, cases, doelpanelen) volgt een klein groen pilletje
 * "▶ Kijk" de cursor. Boven tekst en elders blijft de normale cursor. Alleen met een muis.
 */
export default function VideoCursor() {
  const fine = useMediaQuery('(hover: hover) and (pointer: fine)');
  const reduced = useReducedMotion();
  const ref = useRef(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    if (!fine) return;
    const el = ref.current;
    const x = gsap.quickTo(el, 'x', { duration: reduced ? 0 : 0.25, ease: 'power3' });
    const y = gsap.quickTo(el, 'y', { duration: reduced ? 0 : 0.25, ease: 'power3' });
    const move = (e) => {
      x(e.clientX + 14);
      y(e.clientY + 14);
      const t = e.target instanceof Element ? e.target : null;
      // Alleen boven het beeld zelf: knoppen en tekst houden de normale cursor.
      const over = !!t?.closest('[data-cursor="kijk"]') && !t.closest('a.btn, button, .gl__body, .rl__chips, .lbl');
      setOn(over);
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, [fine, reduced]);

  if (!fine) return null;
  return (
    <span ref={ref} className={`vcur ${on ? 'is-on' : ''}`} aria-hidden="true">
      ▶ Kijk
    </span>
  );
}
