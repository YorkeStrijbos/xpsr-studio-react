import { useEffect, useRef, useState } from 'react';
import { getMotion } from '../../lib/media.js';
import { HERO_VIDEO } from '../../config/media.ts';
import { GENERAL } from '../../config/branche-clips.js';

/*
 * Videopreview die de cursor volgt (Diensten en Branches op de lichte homepage). Eén video voor de hele pagina;
 * een rij of woord roept showPreview(clipnaam) aan bij hover en hidePreview() bij verlaten. Zonder clip: niets.
 * Alleen op desktop met een muis en zonder reduced motion; op touch rendert hij niets.
 * Volgt soepel: positie via requestAnimationFrame met lichte vertraging (lerp), alleen transform en opacity.
 */
const EVT = 'lx-preview';
export const showPreview = (name) => window.dispatchEvent(new CustomEvent(EVT, { detail: name ?? null }));
export const hidePreview = () => showPreview(null);

const sourcesOf = (name) => {
  if (name === GENERAL) return { mp4: HERO_VIDEO.desktop.mp4, poster: HERO_VIDEO.poster };
  const m = getMotion(name);
  return { mp4: m.mp4, webm: m.webm, poster: m.poster };
};

export default function CursorPreview() {
  const box = useRef(null);
  const video = useRef(null);
  const [enabled] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const [name, setName] = useState(null);
  // De laatst getoonde clip blijft staan tijdens het uitfaden.
  const [clip, setClip] = useState(null);
  useEffect(() => {
    if (name) setClip(name);
  }, [name]);

  useEffect(() => {
    if (!enabled) return;
    const onPreview = (e) => setName(e.detail);
    window.addEventListener(EVT, onPreview);
    return () => window.removeEventListener(EVT, onPreview);
  }, [enabled]);

  // Volgen: doel = cursor, positie loopt er met 18% per frame achteraan.
  useEffect(() => {
    if (!enabled) return;
    const to = { x: innerWidth / 2, y: innerHeight / 2 };
    const at = { ...to };
    let raf = 0;
    let first = true;
    const move = (e) => {
      to.x = e.clientX;
      to.y = e.clientY;
      if (first) {
        at.x = to.x;
        at.y = to.y;
        first = false;
      }
    };
    const tick = () => {
      at.x += (to.x - at.x) * 0.18;
      at.y += (to.y - at.y) * 0.18;
      if (box.current) box.current.style.transform = `translate3d(${at.x + 24}px, ${at.y - 101}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener('pointermove', move, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('pointermove', move);
      cancelAnimationFrame(raf);
    };
  }, [enabled]);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (name) v.play().catch(() => {});
    else v.pause();
  }, [name]);

  if (!enabled) return null;
  const s = clip ? sourcesOf(clip) : null;
  return (
    <div ref={box} className={`lx-preview ${name ? 'is-on' : ''}`} aria-hidden="true">
      {s && (
        <video key={clip} ref={video} className="lx-media" poster={s.poster} muted loop playsInline autoPlay preload="auto">
          {s.webm && <source src={s.webm} type="video/webm" />}
          <source src={s.mp4} type="video/mp4" />
        </video>
      )}
    </div>
  );
}
