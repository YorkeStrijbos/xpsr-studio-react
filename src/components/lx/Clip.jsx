import { useEffect, useRef, useState } from 'react';
import { getMotion } from '../../lib/media.js';
import { useReducedMotion } from '../../lib/motion.js';
import { Picture } from '../Media.jsx';

/*
 * Videoclip voor het lichte thema. Altijd muted, playsinline, preload="metadata" en met poster.
 * play: "view" speelt zodra hij in beeld is (IntersectionObserver), "hover" alleen bij hover op desktop en in beeld op
 * touch. Reduced motion: alleen de poster. Zonder clip (name leeg) een still, of niets.
 * name: clip uit src/assets/media, sources: eigen bronnen [{ src, type }] (mp4 H.264 en webm).
 */
export default function Clip({ name, sources, poster, still, alt = '', play = 'view', className = '', hoverRoot }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const m = name ? getMotion(name) : null;
  const src = sources ?? (m ? [...(m.webm ? [{ src: m.webm, type: 'video/webm' }] : []), { src: m.mp4, type: 'video/mp4' }] : null);
  const [touch] = useState(() => typeof window !== 'undefined' && !window.matchMedia('(hover: hover) and (pointer: fine)').matches);

  useEffect(() => {
    const v = ref.current;
    if (!v || reduced) return;
    const hover = play === 'hover' && !touch;
    let inView = false;
    const sync = (on) => (on ? v.play().catch(() => {}) : v.pause());
    const io = new IntersectionObserver(([e]) => {
      inView = e.isIntersecting;
      if (!hover) sync(inView);
      else if (!inView) v.pause();
    }, { threshold: 0.35 });
    io.observe(v);
    const host = hover ? (hoverRoot?.current ?? v.parentElement) : null;
    const on = () => inView && sync(true);
    const off = () => sync(false);
    host?.addEventListener('pointerenter', on);
    host?.addEventListener('pointerleave', off);
    return () => {
      io.disconnect();
      host?.removeEventListener('pointerenter', on);
      host?.removeEventListener('pointerleave', off);
    };
  }, [reduced, play, touch, hoverRoot]);

  if (!src) return still ? <Picture name={still} alt={alt} sizes="(min-width: 768px) 50vw, 100vw" className={className} imgClassName="lx-media" /> : null;
  return (
    <video ref={ref} className={`lx-media ${className}`} poster={poster ?? m?.poster} muted loop playsInline preload="metadata" aria-label={alt || undefined} aria-hidden={alt ? undefined : true}>
      {!reduced && src.map((s) => <source key={s.src} src={s.src} type={s.type} />)}
    </video>
  );
}
