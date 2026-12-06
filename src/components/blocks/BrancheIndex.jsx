import { ApertureLink } from '../Aperture.jsx';
import { LoopVideo, Picture } from '../Media.jsx';
import { SECTORS_DATA } from '../../data/sectors.ts';
import { getService } from '../../data/services.ts';
import { useMediaQuery } from '../../lib/motion.js';
import '../../styles/blocks.css';

/*
 * Branche-index op /branches: zes rijen over de volle breedte. Mono-nummer, naam groot, rechts de drie belangrijkste
 * diensten in grijs en een pijl. Hover/focus: het beeld van de branche opent als een sluiter achter de rij
 * (clip-path, 500 ms, op 40% met een donker verloop), de naam rolt omhoog en maakt plaats voor de hero-zin, de pijl
 * wordt groen, en de cursor-pill zegt "Bekijk ↗". Mobiel: kaarten met een still (16:9), de naam en de hero-zin.
 */
export default function BrancheIndex() {
  const fine = useMediaQuery('(hover: hover) and (pointer: fine)');
  return (
    <section className="ch-section bi" aria-label="Branches">
      <ol className="container bi__list">
        {SECTORS_DATA.map((s, i) => {
          const top = s.services.slice(0, 3).map((k) => getService(k)?.name).filter(Boolean);
          return (
            <li key={s.slug}>
              <ApertureLink to={`/branches/${s.slug}`} className="bi__row" data-cursor="bekijk">
                {(s.media.motion || s.media.still) && (
                  <span className="bi__media" aria-hidden="true">
                    {fine && s.media.motion ? (
                      <LoopVideo name={s.media.motion} className="bi__img" toggle={false} label="" />
                    ) : s.media.still ? (
                      <Picture name={s.media.still} alt="" sizes="(min-width: 768px) 100vw, 90vw" imgClassName="bi__img" />
                    ) : null}
                  </span>
                )}
                <span className="lbl bi__no">{String(i + 1).padStart(2, '0')}</span>
                <span className="bi__roll">
                  <span className="bi__name">{s.name}</span>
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
