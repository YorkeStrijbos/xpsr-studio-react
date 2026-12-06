import { ApertureLink } from '../Aperture.jsx';
import { LoopVideo, Picture } from '../Media.jsx';
import { filled } from '../../data/cases.ts';

/** Resultaat eerst. Ontbreekt het, dan de aanpak; ontbreken beide, dan de huidige regel. */
export function caseLead(c) {
  if (filled(c.resultaat)) return { big: c.resultaat, small: filled(c.aanpak) ? c.aanpak : null };
  if (filled(c.aanpak)) return { big: c.aanpak, small: null };
  return { big: filled(c.regel) ? c.regel : c.klant, small: null };
}

/** Casekaart: beeld (loop of still), resultaat eerst, deliverables als labels, onderaan klant · sector · periode. */
export default function CaseCard({ c, as: Tag = 'h3' }) {
  const lead = caseLead(c);
  const tags = c.deliverables.filter(filled);
  const meta = [c.klant, c.sectorLabel, c.periode].filter(filled);
  return (
    <li className="ch-case">
      <ApertureLink to={`/cases/${c.slug}`} className="ch-case__media" aria-label={`Bekijk de case ${c.client}`} data-cursor={c.heroMotion ? 'kijk' : undefined}>
        {c.heroMotion ? (
          <LoopVideo name={c.heroMotion} className="ch-case__img" label={c.client} />
        ) : (
          <Picture name={c.cover.name} alt={c.cover.alt} sizes="(min-width: 768px) 48vw, 100vw" imgClassName="ch-case__img" />
        )}
      </ApertureLink>
      <Tag className="ch-case__lead">{lead.big}</Tag>
      {lead.small && <p className="ch-case__line">{lead.small}</p>}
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
