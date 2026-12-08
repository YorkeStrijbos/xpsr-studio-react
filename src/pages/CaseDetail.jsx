import { useParams } from 'react-router-dom';
import { ApertureLink } from '../components/Aperture.jsx';
import { LoopVideo, Picture } from '../components/Media.jsx';
import Flag, { Voorbeeld } from '../components/Flag.jsx';
import { CountUpNumber, useCountUp } from '../components/CountUp.jsx';
import Closing from '../components/blocks/Closing.jsx';
import NotFound from './NotFound.jsx';
import { caseLead } from '../components/blocks/CaseCard.jsx';
import TitleCard from '../components/blocks/TitleCard.jsx';
import { filled, getCase, hasMedia, nextCase } from '../data/cases.ts';
import { flagOf, txt } from '../data/flags.ts';
import { usePageTitle } from '../lib/usePageTitle.js';
import '../styles/pages.css';
import '../styles/case.css';

const has = (v) => filled(txt(v));

/*
 * Casepagina (8 december). Opbouw: 1 hero (klant als label, H1 = de uitkomst, metarij, hoofdbeeld over de volle
 * breedte), 2 De vraag (crème), 3 Wat we deden (stappen), 4 Wat we maakten (lijst en galerij; zonder beeld de
 * titelkaart), 5 Wat het opleverde (drie cijfers die oplopen), 6 quote, 7 Achter de schermen (alleen met stills),
 * 8 "Dit ook voor jullie?" en de volgende case. Lege blokken vallen weg. Tijdelijke inhoud: src/data/flags.ts.
 */
export default function CaseDetail() {
  const { slug } = useParams();
  const c = getCase(slug);
  const results = useCountUp();
  const title = c && has(c.outcome) ? txt(c.outcome) : c ? caseLead(c).big : null;
  // Met tijdelijk beeld of tekst (placeholder) staat de pagina op noindex.
  usePageTitle(c ? c.client : 'Niet gevonden', c ? `${c.client}: ${title} Gemaakt door XPSR.` : undefined, { noindex: !!c?.placeholder });
  if (!c) return <NotFound />;

  const next = nextCase(c.slug);
  const meta = [
    ['Klant', c.client],
    ['Branche', c.branch],
    ['Diensten', c.services.filter(filled).join(', ')],
    ['Jaar', c.year],
  ].filter(([, v]) => filled(v));
  // Galerij: elk beeld van deze klant één keer, het hoofdbeeld niet nog eens.
  const shots = [...(c.heroMotion && c.cover ? [c.cover] : []), ...c.gallery.filter((g) => g.name !== c.cover?.name || c.heroMotion)].slice(0, 6);
  const steps = (c.steps ?? []).filter((s) => has(s.text));
  const made = c.delivered && Array.isArray(c.delivered.text) ? c.delivered : null;
  const stats = (c.results ?? []).filter((r) => typeof r.value === 'number');
  const quote = c.quote && has(c.quote) ? c.quote : null;

  return (
    <article className="cs">
      <header className="container cs__hero">
        <p className="lbl cs__eyebrow">{c.client}</p>
        <Flag as="h1" v={has(c.outcome) ? c.outcome : title} className="cs__h1" />
        {has(c.intro) && <Flag as="p" v={c.intro} className="cs__intro" />}
        {meta.length > 0 && (
          <dl className="cs__meta">
            {meta.map(([k, v]) => (
              <div key={k}>
                <dt className="lbl">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        )}
      </header>

      <div className="cs__media" data-cursor={c.heroMotion ? 'kijk' : undefined}>
        {c.heroMotion ? (
          <LoopVideo name={c.heroMotion} className="cs__media-el" eager label={`video ${c.client}`} />
        ) : c.cover ? (
          <Picture name={c.cover.name} alt={c.cover.alt} priority sizes="100vw" imgClassName="cs__media-el" />
        ) : (
          <TitleCard c={c} />
        )}
      </div>

      {has(c.question) && (
        <section className="ch-section on-cream cs__question" aria-labelledby="cs-q">
          <div className="container cs__split">
            <h2 id="cs-q" className="lbl">
              De vraag
            </h2>
            <Flag as="p" v={c.question} className="cs__big" />
          </div>
        </section>
      )}

      {steps.length > 0 && (
        <section className="ch-section" aria-labelledby="cs-did">
          <div className="container cs__split">
            <h2 id="cs-did" className="lbl">
              Wat we deden
            </h2>
            <ol className="cs__steps">
              {steps.map((s, i) => (
                <li key={s.title}>
                  <span className="lbl">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="cs__step-t">{s.title}</h3>
                  <Flag as="p" v={s.text} className="cs__step-p" />
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {(made || shots.length > 0) && (
        <section className="ch-section cs__made" aria-labelledby="cs-made">
          <div className="container cs__split">
            <h2 id="cs-made" className="lbl">
              Wat we maakten
            </h2>
            {made && (
              <ul className="cs__list" data-mark={flagOf(made) ?? undefined}>
                {made.text.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            )}
          </div>
          {/* Galerij met de overige beelden van deze klant. Zonder extra beeld staat de titelkaart al in de hero. */}
          {shots.length > 0 && (
            <div className="container">
              <div className={`cs__gallery cs__gallery--${Math.min(shots.length, 3)}`}>
                {shots.map((g) => (
                  <figure key={g.name} className="cs__shot">
                    <Picture name={g.name} alt={g.alt} sizes="(min-width: 768px) 50vw, 100vw" />
                  </figure>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {stats.length > 0 && (
        <section className="ch-section cs__results" aria-labelledby="cs-res">
          <div className="container">
            <h2 id="cs-res" className="lbl">
              Wat het opleverde
            </h2>
            <ul ref={results} className="cs__stats">
              {stats.map((r) => (
                <li key={r.label} data-mark={r.dummy ? 'dummy' : r.check ? 'check' : undefined}>
                  <CountUpNumber r={r} className="cs__num" />
                  <p className="cs__num-l">
                    {r.label}
                    {r.dummy && <Voorbeeld />}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {quote && (
        <section className="ch-section on-cream" aria-label="Quote">
          <figure className="container cs__quote" data-mark={flagOf(quote) ?? undefined}>
            <blockquote className="cs__quote-t">{txt(quote)}</blockquote>
            <figcaption className="cs__quote-by">
              {quote.by}
              {quote.dummy && (
                <>
                  <br />
                  <Voorbeeld />
                </>
              )}
            </figcaption>
          </figure>
        </section>
      )}

      {c.bts.length > 0 && (
        <section className="ch-section" aria-labelledby="cs-bts">
          <div className="container">
            <h2 id="cs-bts" className="lbl">
              Achter de schermen
            </h2>
            <div className={`cs__gallery cs__gallery--${Math.min(c.bts.length, 3)}`}>
              {c.bts.slice(0, 3).map((g) => (
                <figure key={g.name} className="cs__shot">
                  <Picture name={g.name} alt={g.alt} sizes="(min-width: 768px) 33vw, 100vw" />
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      <Closing head="Dit ook voor jullie?" />

      {next && next.slug !== c.slug && (
        <ApertureLink to={`/cases/${next.slug}`} className="next-case" data-cursor="volgende">
          <div className="container next-case__inner">
            <div>
              <span className="mono">Volgende case</span>
              <span className="display h2 next-case__title">{next.client}</span>
            </div>
            <div className="next-case__media">
              {hasMedia(next) ? <Picture name={(next.cover ?? next.gallery[0]).name} alt="" sizes="40vw" imgClassName="next-case__img" /> : <TitleCard c={next} />}
            </div>
          </div>
        </ApertureLink>
      )}
    </article>
  );
}
