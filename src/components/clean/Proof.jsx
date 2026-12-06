import { useEffect, useRef } from 'react';
import { ApertureLink } from '../Aperture.jsx';
import FluidGlow from '../FluidGlow.jsx';
import Icon from './Icon.jsx';
import { countWord } from '../../data/sectors.ts';
import { PROOF } from '../../content/home.js';
import { filled } from '../../data/cases.ts';
import { prefersReducedMotion } from '../../lib/motion.js';

// Alleen cijfers met een echte waarde (het vijfde staat op [IN TE VULLEN] tot het is ingevuld).
const FACTS = PROOF.facts.filter((f) => typeof f.value === 'number' || filled(f.value));
const DURATION = 1800;
const STAGGER = 150;
const easeOutExpo = (t) => (t >= 1 ? 1 : 1 - 2 ** (-10 * t));
const format = (v, decimals = 0) => new Intl.NumberFormat('nl-NL', { minimumFractionDigits: decimals, maximumFractionDigits: decimals }).format(v);

/*
 * Logo's en cijfers. De klanten als raster met haarlijnen; daaronder de cijfers, elk een link naar zijn bewijs,
 * en de USP's in een raster met haarlijnen (geen links, dus niet groen).
 * De cijfers lopen op van 0 naar hun waarde (1,8 s, easeOutExpo, 150 ms per kolom) zodra de rij voor 40% in beeld
 * is, één keer per bezoek. Tegelijk tekent een haarlijn onder elk getal. "+" en "%" ploppen aan het eind in beeld.
 * De eindwaarde staat altijd in de HTML (visueel verborgen); alleen een aparte span met aria-hidden telt op.
 * Reduced motion: meteen de eindwaarden.
 */
export default function Proof() {
  const row = useRef(null);

  useEffect(() => {
    const el = row.current;
    if (!el || prefersReducedMotion()) return;
    const counts = [...el.querySelectorAll('.pf__count')];
    // Beginstand: 0, lijnen leeg, poppende achtervoegsels verborgen.
    counts.forEach((c) => (c.textContent = format(0, Number(c.dataset.decimals))));
    el.classList.add('is-armed');
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        el.classList.add('is-running');
        const t0 = performance.now();
        const tick = (now) => {
          let done = true;
          counts.forEach((c, i) => {
            const t = Math.max(0, Math.min(1, (now - t0 - i * STAGGER) / DURATION));
            if (t < 1) done = false;
            c.textContent = format(Number(c.dataset.to) * easeOutExpo(t), Number(c.dataset.decimals));
            if (t >= 1) c.closest('.pf').classList.add('is-done');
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

  return (
    <section className="ch-proof" aria-label={PROOF.label}>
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
        <ul ref={row} className={`pf__row ${FACTS.length === 5 ? 'pf__row--5' : ''}`}>
          {FACTS.map((f, i) => {
            const final = `${format(f.value, f.decimals)}${f.suffix}`;
            return (
              <li key={f.label}>
                <ApertureLink to={f.href} className="pf" style={{ '--delay': `${i * STAGGER}ms` }}>
                  <span className="pf__num">
                    <span className="sr-only">{final}</span>
                    {/* Vaste breedte: de eindwaarde onzichtbaar eronder, de teller erboven (tabular-nums). */}
                    <span className="pf__digits" aria-hidden="true">
                      <span className="pf__ghost">{format(f.value, f.decimals)}</span>
                      <span className="pf__count" data-to={f.value} data-decimals={f.decimals ?? 0}>
                        {format(f.value, f.decimals)}
                      </span>
                    </span>
                    <span className={`pf__suffix ${f.pop ? 'pf__suffix--pop' : ''}`} aria-hidden="true">
                      {f.suffix}
                    </span>
                  </span>
                  <span className="pf__line" aria-hidden="true" />
                  <span className="pf__label">
                    {f.label}
                    <svg className="pf__arrow" viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M3 9L9 3M4.5 3H9v4.5" />
                    </svg>
                  </span>
                </ApertureLink>
              </li>
            );
          })}
        </ul>
        <ul className="usp">
          {PROOF.usps.map((u) => (
            <li key={u.text} className="usp__item">
              <span className="usp__icon" aria-hidden="true">
                <Icon name={u.icon} />
              </span>
              {u.text.replace('[AANTAL]', countWord())}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
