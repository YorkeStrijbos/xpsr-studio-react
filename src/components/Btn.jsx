import { useEffect, useRef } from 'react';
import { ApertureLink } from './Aperture.jsx';
import { gsap, prefersReducedMotion } from '../lib/motion.js';

/*
 * Knop. Groen = klikbaar.
 * primary: pil, groen met zwarte tekst en een zwarte REC-stip die zacht pulseert. Hover: de stip groeit tot een
 *   rondje met een pijl, het label rolt omhoog (dezelfde tekst schuift van onder in), een zachte groene gloed, en op
 *   desktop beweegt de knop maximaal 6px mee naar de cursor. Ingedrukt: scale 0.98. Op crème omgekeerd (zie CSS).
 * secondary: transparant met een groene rand (op crème: rand en tekst #141414).
 * to: interne link (ApertureLink), href: externe link, anders een <button>.
 */
export default function Btn({ to, href, onClick, variant = 'primary', className = '', children, ...rest }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || variant !== 'primary' || prefersReducedMotion() || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const x = gsap.quickTo(el, 'x', { duration: 0.4, ease: 'power3' });
    const y = gsap.quickTo(el, 'y', { duration: 0.4, ease: 'power3' });
    const move = (e) => {
      const r = el.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
      const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
      x(Math.max(-1, Math.min(1, dx)) * 6);
      y(Math.max(-1, Math.min(1, dy)) * 6);
    };
    const leave = () => {
      x(0);
      y(0);
    };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => {
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
    };
  }, [variant]);

  const text = typeof children === 'string' ? children : undefined;
  const inner =
    variant === 'primary' ? (
      <>
        <span className="btn__dot" aria-hidden="true">
          <svg viewBox="0 0 12 12">
            <path d="M3 9L9 3M4.5 3H9v4.5" />
          </svg>
        </span>
        <span className="btn__label">
          <span className="btn__roll" data-text={text}>
            {children}
          </span>
        </span>
      </>
    ) : (
      children
    );
  const cls = `btn ${variant === 'primary' ? 'btn--primary' : 'btn--secondary'} ${className}`;

  if (to)
    return (
      <ApertureLink ref={ref} to={to} className={cls} {...rest}>
        {inner}
      </ApertureLink>
    );
  if (href)
    return (
      <a ref={ref} href={href} className={cls} {...rest}>
        {inner}
      </a>
    );
  return (
    <button ref={ref} type="button" className={cls} onClick={onClick} {...rest}>
      {inner}
    </button>
  );
}
