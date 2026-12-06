import { useEffect, useRef, useState } from 'react';
import { gsap, useMediaQuery, useReducedMotion } from '../lib/motion.js';

/*
 * Boven video's (data-cursor="kijk": reel, cases, doelpanelen) volgt een klein groen pilletje "▶ Kijk" de cursor;
 * boven de branche-index (data-cursor="bekijk") zegt het "Bekijk ↗". Boven tekst en elders blijft de normale cursor. Alleen met een muis.
 */
export default function VideoCursor() {
  const fine = useMediaQuery('(hover: hover) and (pointer: fine)');
  const reduced = useReducedMotion();
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  const [label, setLabel] = useState('▶ Kijk');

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
      const host = t?.closest('[data-cursor="kijk"], [data-cursor="bekijk"]');
      const over = !!host && !t.closest('a.btn, button, .gl__body, .rl__chips');
      setOn(over);
      if (host) setLabel(host.dataset.cursor === 'bekijk' ? 'Bekijk ↗' : '▶ Kijk');
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, [fine, reduced]);

  if (!fine) return null;
  return (
    <span ref={ref} className={`vcur ${on ? 'is-on' : ''}`} aria-hidden="true">
      {label}
    </span>
  );
}
