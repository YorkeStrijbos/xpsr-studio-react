import { useLayoutEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../../lib/motion.js';
import '../../styles/blocks.css';

/**
 * Tekst die tijdens het scrollen woord voor woord van grijs naar de tekstkleur gaat (crème: naar zwart).
 * Reduced motion: meteen in de eindkleur.
 */
export default function WordReveal({ text, as: Tag = 'p', className = '' }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current.querySelectorAll('.wr__w'),
        { opacity: 0.18 },
        { opacity: 1, stagger: 0.08, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top 80%', end: 'bottom 45%', scrub: true } },
      );
    }, ref);
    return () => ctx.revert();
  }, [text]);
  return (
    <Tag ref={ref} className={`wr ${className}`}>
      {text.split(' ').map((w, i) => (
        <span key={i} className="wr__w">
          {w}{' '}
        </span>
      ))}
    </Tag>
  );
}
