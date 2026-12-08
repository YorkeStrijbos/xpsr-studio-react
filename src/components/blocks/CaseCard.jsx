import { ApertureLink } from '../Aperture.jsx';
import { LoopVideo, Picture } from '../Media.jsx';
import TitleCard from './TitleCard.jsx';
import { filled, hasMedia } from '../../data/cases.ts';
import { Voorbeeld } from '../Flag.jsx';
import { statText } from '../CountUp.jsx';

/** Resultaat eerst. Ontbreekt het, dan de aanpak; dan wat we deden (title); anders de klantnaam. */
export function caseLead(c) {
  if (filled(c.resultaat)) return { big: c.resultaat, small: filled(c.regel) ? c.regel : null };
  if (filled(c.aanpak)) return { big: c.aanpak, small: null };
  return { big: filled(c.regel) ? c.regel : c.klant, small: null };
}

/**
 * Casekaart: beeld (loop of still) of een titelkaart, resultaat eerst, diensten als labels, onderaan
 * klant · branche. size: 'big' (16:10 groot, video speelt met pauzeknop) of 'small' (16:10, kleiner).
 */
export default function CaseCard({ c, as: Tag = 'h3', size = 'big', style }) {
  const lead = caseLead(c);
  const tags = c.services.filter(filled);
  const meta = [c.klant, c.sectorLabel, c.periode].filter(filled);
  return (
    <li className={`ch-case ch-case--${size}`} style={style}>
      <ApertureLink to={`/cases/${c.slug}`} className="ch-case__media" aria-label={`Bekijk de case ${c.client}`} data-cursor={c.heroMotion && size === 'big' ? 'kijk' : 'bekijk'}>
        {!hasMedia(c) ? (
          <TitleCard c={c} />
        ) : c.heroMotion && size === 'big' ? (
          <LoopVideo name={c.heroMotion} className="ch-case__img" label={c.client} />
        ) : (
          <Picture name={(c.cover ?? c.gallery[0]).name} alt={(c.cover ?? c.gallery[0]).alt} sizes={size === 'big' ? '(min-width: 768px) 48vw, 100vw' : '(min-width: 768px) 32vw, 100vw'} imgClassName="ch-case__img" />
        )}
      </ApertureLink>
      <Tag className="ch-case__lead">{lead.big}</Tag>
      {lead.small && <p className="ch-case__line">{lead.small}</p>}
      {/* Het sterkste cijfer van de case (het eerste), met "voorbeeld" als het verzonnen is. */}
      {c.results?.[0] && (
        <p className="ch-case__stat" data-mark={c.results[0].dummy ? 'dummy' : c.results[0].check ? 'check' : undefined}>
          <strong>{statText(c.results[0])}</strong> {c.results[0].label}
          {c.results[0].dummy && <Voorbeeld />}
        </p>
      )}
      {tags.length > 0 && (
        <p className="ch-case__tags">
          {tags.map((t) => (
            <span key={t} className="lbl">
              {t}
            </span>
          ))}
        </p>
      )}
      <p className="lbl ch-case__meta">{meta.join(' · ')}</p>
    </li>
  );
}
