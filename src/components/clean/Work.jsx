import { useLayoutEffect, useRef } from 'react';
import { ApertureLink } from '../Aperture.jsx';
import { LoopVideo, Picture } from '../Media.jsx';
import Btn from '../Btn.jsx';
import Head2 from './Head2.jsx';
import { WORK } from '../../content/home.js';
import { PUBLISHED, bySector, filled } from '../../data/cases.ts';
import { useSector } from '../../lib/sector.jsx';
import { gsap } from '../../lib/motion.js';
import { revealHeads, riseIn } from '../../motion/clean.js';

// Standaardvolgorde op de homepage; cases uit de gekozen sector komen bovenaan.
const ORDER = ['reym', 'de-zwarte-boer', 'boterlap', 'bij-rosa'];
const BASE = ORDER.map((slug) => PUBLISHED.find((c) => c.slug === slug)).filter(Boolean);

function Cover({ c }) {
  if (c.heroMotion) return <LoopVideo name={c.heroMotion} className="ch-case__img" label={c.client} />;
  return <Picture name={c.cover.name} alt={c.cover.alt} sizes="(min-width: 768px) 48vw, 100vw" imgClassName="ch-case__img" />;
}

/** Resultaat eerst. Ontbreekt het, dan de aanpak; ontbreken beide, dan de huidige regel. */
export function caseLead(c) {
  if (filled(c.resultaat)) return { big: c.resultaat, small: filled(c.aanpak) ? c.aanpak : null };
  if (filled(c.aanpak)) return { big: c.aanpak, small: null };
  return { big: filled(c.regel) ? c.regel : c.klant, small: null };
}

/*
 * Cases op zwart: afgeronde kaarten met een muted loop of poster. Daaronder resultaat eerst (groot), één zin aanpak,
 * deliverables als labels en onderaan klein: klant · sector · periode.
 */
export default function Work() {
  const root = useRef(null);
  const { sector } = useSector();
  const items = bySector(BASE, sector);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      revealHeads(root.current);
      riseIn('.ch-case', '.ch-cases');
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="werk" className="ch-section" aria-labelledby="wk-title">
      <div className="container">
        <div className="ch-headrow">
          <Head2 id="wk-title" lines={WORK.head} />
          <Btn to="/cases" variant="secondary">
            {WORK.all}
          </Btn>
        </div>
        <ul className={`ch-cases ${items.length === 3 ? 'ch-cases--3' : ''}`}>
          {items.map((c) => {
            const lead = caseLead(c);
            const tags = c.deliverables.filter(filled);
            const meta = [c.klant, c.sectorLabel, c.periode].filter(filled);
            return (
              <li key={c.slug} className="ch-case">
                <ApertureLink to={`/cases/${c.slug}`} className="ch-case__media" aria-label={`Bekijk de case ${c.client}`} data-cursor={c.heroMotion ? 'kijk' : undefined}>
                  <Cover c={c} />
                </ApertureLink>
                <h3 className="ch-case__lead">{lead.big}</h3>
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
          })}
        </ul>
      </div>
    </section>
  );
}
