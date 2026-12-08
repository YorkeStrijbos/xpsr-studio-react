import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../lib/motion.js';

const DURATION = 1800;
const STAGGER = 150;
const easeOutExpo = (t) => (t >= 1 ? 1 : 1 - 2 ** (-10 * t));
export const formatNl = (v, decimals = 0) => new Intl.NumberFormat('nl-NL', { minimumFractionDigits: decimals, maximumFractionDigits: decimals }).format(v);

/** Een cijfer als tekst: "+64%", "41.000", "3,1x". */
export const statText = (r) => `${r.pre ?? ''}${formatNl(r.value, r.decimals)}${r.suffix ?? ''}`;

/**
 * Cijfers die oplopen (zelfde gedrag als de cijferrij op de homepage): 1,8 s, easeOutExpo, 150 ms per cijfer,
 * zodra de rij voor 40% in beeld is. De eindwaarde staat altijd in de HTML; alleen een aria-hidden span telt op.
 * Gebruik: <CountUpRow className> met daarin <CountUpNumber r={...} />.
 */
export function useCountUp() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const counts = [...el.querySelectorAll('[data-count]')];
    counts.forEach((c) => (c.textContent = formatNl(0, Number(c.dataset.decimals))));
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const tick = (now) => {
          let done = true;
          counts.forEach((c, i) => {
            const t = Math.max(0, Math.min(1, (now - t0 - i * STAGGER) / DURATION));
            if (t < 1) done = false;
            c.textContent = formatNl(Number(c.dataset.count) * easeOutExpo(t), Number(c.dataset.decimals));
          });
          if (!done) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);
  return ref;
}

export function CountUpNumber({ r, className = '' }) {
  return (
    <span className={className}>
      <span className="sr-only">{statText(r)}</span>
      <span aria-hidden="true" className="cu">
        {r.pre}
        <span className="cu__digits">
          <span className="cu__ghost">{formatNl(r.value, r.decimals)}</span>
          <span className="cu__count" data-count={r.value} data-decimals={r.decimals ?? 0}>
            {formatNl(r.value, r.decimals)}
          </span>
        </span>
        {r.suffix}
      </span>
    </span>
  );
}
