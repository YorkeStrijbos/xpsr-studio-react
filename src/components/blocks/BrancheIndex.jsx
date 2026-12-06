import { useRef } from 'react';
import { ApertureLink } from '../Aperture.jsx';
import { Picture } from '../Media.jsx';
import { SECTORS_DATA } from '../../data/sectors.ts';
import { getService } from '../../data/services.ts';
import { getMotion } from '../../lib/media.js';
import { useMediaQuery } from '../../lib/motion.js';
import '../../styles/blocks.css';

/** Video die pas bij de eerste hover of focus laadt (preload none, src pas dan). De poster staat er direct. */
function LazyVideo({ name }) {
  const m = getMotion(name);
  return <video className="bi__img" poster={m.poster} data-src={m.mp4} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} />;
}

/*
 * Branche-index op /branches: alle branches als rijen over de volle breedte. Mono-nummer, korte naam groot, rechts
 * de drie belangrijkste diensten in grijs en een pijl. Hover/focus: het beeld opent als een sluiter achter de rij
 * (clip-path, 500 ms, op 40% met een donker verloop), de naam rolt omhoog en maakt plaats voor de hero-zin, de pijl
 * wordt groen, en de cursor-pill zegt "Bekijk ↗". Zonder beeld: een verloop uit het lichtpalet met korrel, op
 * dezelfde plek, zodat de sluiter op elke rij werkt. Video's laden pas bij de eerste hover of focus.
 * Mobiel: kaarten met een still (16:9) of het verloop, de naam en de hero-zin.
 */
export default function BrancheIndex() {
  const fine = useMediaQuery('(hover: hover) and (pointer: fine)');
  const list = useRef(null);

  const play = (e) => {
    const v = e.currentTarget.querySelector('video[data-src]');
    if (!v) return;
    if (!v.getAttribute('src')) v.setAttribute('src', v.dataset.src);
    v.play().catch(() => {});
  };
  const pause = (e) => e.currentTarget.querySelector('video')?.pause();

  return (
    <section className="ch-section bi" aria-label="Branches">
      <ol ref={list} className="container bi__list">
        {SECTORS_DATA.map((s, i) => {
          const top = s.services.slice(0, 3).map((k) => getService(k)?.name).filter(Boolean);
          return (
            <li key={s.slug}>
              <ApertureLink
                to={`/branches/${s.slug}`}
                className="bi__row"
                data-cursor="bekijk"
                onPointerEnter={play}
                onFocus={play}
                onPointerLeave={pause}
                onBlur={pause}
              >
                <span className="bi__media" aria-hidden="true">
                  {fine && s.media.motion ? (
                    <LazyVideo name={s.media.motion} />
                  ) : s.media.still ? (
                    <Picture name={s.media.still} alt="" sizes="(min-width: 768px) 100vw, 90vw" imgClassName="bi__img" />
                  ) : (
                    <span className={`bi__fallback bi__fallback--${i % 3}`}>
                      <span className="fx-grain" />
                    </span>
                  )}
                </span>
                <span className="lbl bi__no">{String(i + 1).padStart(2, '0')}</span>
                <span className="bi__roll">
                  <span className="bi__name">{s.shortName}</span>
                  <span className="bi__line">{s.h1}</span>
                </span>
                <span className="bi__services">{top.join(' · ')}</span>
                <svg className="ix__arrow bi__arrow" viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M3 9L9 3M4.5 3H9v4.5" />
                </svg>
              </ApertureLink>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
