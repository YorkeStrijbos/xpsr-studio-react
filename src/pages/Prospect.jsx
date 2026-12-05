import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { ApertureLink } from '../components/Aperture.jsx';
import { LoopVideo, Picture } from '../components/Media.jsx';
import Btn from '../components/Btn.jsx';
import Head2 from '../components/clean/Head2.jsx';
import Statement from '../components/clean/Statement.jsx';
import { caseLead } from '../components/clean/Work.jsx';
import NotFound from './NotFound.jsx';
import { getProspect } from '../data/prospects.ts';
import { getCase } from '../data/cases.ts';
import { CTA_PRIMARY } from '../config/cta.js';
import { CLOSING } from '../content/home.js';
import { useSector } from '../lib/sector.jsx';
import { usePageTitle } from '../lib/usePageTitle.js';
import '../styles/clean.css';

/*
 * Persoonlijke pagina voor een prospect (/voor/:slug, data in src/data/prospects.ts). Hero "Hoi [voornaam].",
 * drie genummerde ideeën, de passende case, de reel met de juiste chip, en de knoppen. De sector van de prospect
 * wordt de actieve sector. Altijd noindex, nofollow; niet in de sitemap.
 */
export default function Prospect() {
  const { slug } = useParams();
  const p = getProspect(slug, import.meta.env.DEV);
  const { setSector } = useSector();
  usePageTitle(p ? `Voor ${p.bedrijf}` : 'Niet gevonden', 'Een persoonlijke pagina van XPSR.');

  useEffect(() => {
    if (p) setSector(p.sector);
  }, [p, setSector]);

  // Nooit indexeren.
  useEffect(() => {
    const m = document.createElement('meta');
    m.name = 'robots';
    m.content = 'noindex, nofollow';
    document.head.appendChild(m);
    return () => m.remove();
  }, []);

  if (!p) return <NotFound />;
  const c = getCase(p.caseSlug);

  return (
    <article>
      <header className="ch-section ch-page-head">
        <div className="container">
          <Head2 as="h1" lines={[`Hoi ${p.voornaam}.`, `We hebben alvast nagedacht over ${p.bedrijf}.`]} />
          {p.video && (
            <div className="ch-card pr__video">
              <video src={p.video} controls playsInline preload="metadata" aria-label={`Persoonlijke video voor ${p.bedrijf}`} />
            </div>
          )}
        </div>
      </header>

      <section className="ch-section on-cream" aria-labelledby="pr-ideas">
        <div className="container">
          <h2 id="pr-ideas" className="head2">
            <span className="head2__a">Drie ideeën.</span>
          </h2>
          <ol className="ch-cols">
            {p.ideeen.map((idee, i) => (
              <li key={idee.titel} className="ch-col">
                <span className="lbl">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="ch-col__name">{idee.titel}</h3>
                <p className="ch-col__line">{idee.uitleg}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {c && (
        <section className="ch-section" aria-labelledby="pr-case">
          <div className="container ch-split">
            <div>
              <h2 id="pr-case" className="head2">
                <span className="head2__a">{caseLead(c).big}</span>
                <span className="head2__b">{c.klant}</span>
              </h2>
              <ApertureLink to={`/cases/${c.slug}`} className="ch-link">
                Bekijk de case
              </ApertureLink>
            </div>
            <ApertureLink to={`/cases/${c.slug}`} className="ch-case__media" aria-label={`Bekijk de case ${c.klant}`}>
              {c.heroMotion ? <LoopVideo name={c.heroMotion} className="ch-case__img" label={c.klant} /> : <Picture name={c.cover.name} alt={c.cover.alt} sizes="50vw" imgClassName="ch-case__img" />}
            </ApertureLink>
          </div>
        </section>
      )}

      <Statement chip={p.reelChip} />

      <section className="ch-section" aria-label="Volgende stap">
        <div className="container ch-actions">
          <Btn to={CTA_PRIMARY.href}>Plan een gesprek</Btn>
          <Btn href={CLOSING.call.href} variant="secondary">
            {CLOSING.call.label}
          </Btn>
        </div>
      </section>
    </article>
  );
}
