import { useEffect, useRef, useState } from 'react';
import { ApertureLink } from '../Aperture.jsx';
import { LoopVideo, Picture } from '../Media.jsx';
import { filled } from '../../data/cases.ts';
import { gsap, useMediaQuery } from '../../lib/motion.js';
import '../../styles/blocks.css';

const price = (p) => (typeof p === 'number' ? `vanaf € ${new Intl.NumberFormat('nl-NL').format(p)}` : filled(p) ? `vanaf € ${p}` : null);

/*
 * Indexrijen (diensten op /diensten en /branches/:slug). Per rij: haarlijn, mono-nummer, naam groot, belofte in
 * grijs, rechts de vanaf-prijs (alleen als die is ingevuld) en een pijl. Hover en focus: de rij schuift 12px op,
 * de pijl wordt groen en met een muis volgt een kleine videopreview de cursor (240 x 150, radius 12). Op mobiel
 * geen preview, wel een still in 16:9 boven de naam.
 * rows: { key, no, name, promise, price, href, media: { motion, still, alt } }
 */
export default function IndexList({ rows, className = '' }) {
  const fine = useMediaQuery('(hover: hover) and (pointer: fine)');
  const box = useRef(null);
  const [active, setActive] = useState(null);

  useEffect(() => {
    if (!fine || !box.current) return;
    const x = gsap.quickTo(box.current, 'x', { duration: 0.45, ease: 'power3' });
    const y = gsap.quickTo(box.current, 'y', { duration: 0.45, ease: 'power3' });
    const move = (e) => {
      x(e.clientX + 20);
      y(e.clientY - 75);
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, [fine]);

  const m = active && rows.find((r) => r.key === active)?.media;
  const hasPreview = m && (m.motion || m.still);

  return (
    <>
      <ol className={`ix ${className}`}>
        {rows.map((r) => {
          const p = price(r.price);
          return (
            <li key={r.key}>
              <ApertureLink to={r.href} className="ix__row" onPointerEnter={() => setActive(r.key)} onPointerLeave={() => setActive(null)}>
                {!fine && r.media?.still && (
                  <span className="ix__still">
                    <Picture name={r.media.still} alt={r.media.alt ?? ''} sizes="90vw" />
                  </span>
                )}
                <span className="lbl ix__no">{r.no}</span>
                <span className="ix__main">
                  <span className="ix__name">{r.name}</span>
                  {filled(r.promise) && <span className="ix__promise">{r.promise}</span>}
                </span>
                {p && <span className="ix__price">{p}</span>}
                <svg className="ix__arrow" viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M3 9L9 3M4.5 3H9v4.5" />
                </svg>
              </ApertureLink>
            </li>
          );
        })}
      </ol>
      {fine && (
        <span ref={box} className={`ix__preview ${hasPreview ? 'is-on' : ''}`} aria-hidden="true">
          {hasPreview &&
            (m.motion ? (
              <LoopVideo key={active} name={m.motion} className="ix__preview-media" eager toggle={false} label="" />
            ) : (
              <Picture key={active} name={m.still} alt="" sizes="240px" imgClassName="ix__preview-media" />
            ))}
        </span>
      )}
    </>
  );
}
