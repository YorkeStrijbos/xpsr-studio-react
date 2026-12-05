import { DUR, EASE, ScrollTrigger, gsap, prefersReducedMotion } from '../lib/motion.js';

/*
 * Rustige beweging voor de clean-secties.
 * revealHeads: koppen komen per regel binnen, van grijs naar hun eigen kleur (de tweede regel blijft grijs).
 * riseIn: blokken komen zacht omhoog. Beide één keer, bij binnenkomst. Reduced motion: niets.
 */
export function revealHeads(scope) {
  if (prefersReducedMotion()) return;
  gsap.utils.toArray('.head2, .ch-hero__head', scope).forEach((head) => {
    const lines = head.querySelectorAll('.head2__a, .head2__b');
    const grey = getComputedStyle(head.querySelector('.head2__b') ?? head).color;
    lines.forEach((line, i) => {
      const to = getComputedStyle(line).color;
      gsap.fromTo(
        line,
        { y: 24, opacity: 0, color: grey },
        {
          y: 0,
          opacity: 1,
          color: to,
          duration: DUR.slow,
          delay: i * 0.12,
          ease: EASE.reveal,
          clearProps: 'color',
          scrollTrigger: { trigger: head, start: 'top 85%', once: true },
        },
      );
    });
  });
}

export function riseIn(targets, trigger, vars = {}) {
  if (prefersReducedMotion()) return;
  gsap.from(targets, {
    y: 24,
    opacity: 0,
    duration: DUR.slow,
    ease: EASE.reveal,
    stagger: 0.06,
    scrollTrigger: { trigger, start: 'top 85%', once: true },
    ...vars,
  });
}

export { ScrollTrigger };
