import { useParams } from 'react-router-dom';
import { ApertureLink } from '../components/Aperture.jsx';
import { LoopVideo, Picture } from '../components/Media.jsx';
import NotFound from './NotFound.jsx';
import { caseLead } from '../components/blocks/CaseCard.jsx';
import TitleCard from '../components/blocks/TitleCard.jsx';
import { filled, getCase, hasMedia, nextCase } from '../data/cases.ts';
import { usePageTitle } from '../lib/usePageTitle.js';
import '../styles/pages.css';

/** Alleen ingevulde velden: een placeholder is nooit zichtbaar. */
function CaseMeta({ c, className = '' }) {
  const rows = [
    ['Klant', c.client],
    ['Branche', c.branch],
    ['Gemaakt', c.made],
    ['Jaar', c.year],
    ['Resultaat', c.result],
  ].filter(([, v]) => filled(v));
  return (
    <dl className={`case-meta ${className}`}>
      {rows.map(([k, v]) => (
        <div key={k}>
          <dt className="mono">{k}</dt>
          <dd className={k === 'Resultaat' ? 'case-meta__result' : undefined}>{v}</dd>
        </div>
      ))}
    </dl>
  );
}

/*
 * Casepagina: werk laten zien en daarna de stap naar een aanvraag.
 * Opbouw: kop (resultaat eerst als dat bekend is), hero-beeld, meta, Uitdaging · Wat we deden · Resultaat (alleen
 * ingevulde blokken), quote van de klant (als die er is), Beeld, credits en de volgende case. Daarna de slot-CTA.
 * Cases zonder beeld zijn niet gepubliceerd en geven de 404.
 */
export default function CaseDetail() {
  const { slug } = useParams();
  const c = getCase(slug);
  // Elke case heeft een pagina; met tijdelijk beeld of tekst (placeholder) staat hij op noindex.
  usePageTitle(c ? c.client : 'Niet gevonden', c && filled(c.line) ? `${c.client}: ${c.line} Gemaakt door XPSR.` : c ? `${c.client}: een project van XPSR.` : undefined, { noindex: !!c?.placeholder });
  if (!c) return <NotFound />;

  const next = nextCase(c.slug);
  // Elk beeld maximaal één keer: zonder hero-video is de cover de hero en valt hij uit de galerij.
  const gallery = c.heroMotion || !c.cover ? c.gallery : c.gallery.filter((g) => g.name !== c.cover.name);
  // Zelfde opbouw als de kaart op de homepage: Uitdaging · Wat we deden · Resultaat · Beeld.
  const done = [c.aanpak, c.deliverables?.filter(filled).join(' · ')].filter(filled).join(' ');
  const story = [
    ['Uitdaging', c.uitdaging],
    ['Wat we deden', done],
    ['Resultaat', c.resultaat],
  ].filter(([, t]) => filled(t));
  const quote = c.quote && filled(c.quote.text) ? c.quote : null;
  const credits = (c.credits ?? []).filter(filled);

  return (
    <article className="case-detail">
      <header className="page-head container">
        <span className="mono label--red">Case</span>
        <h1 className="display h1">{c.client}</h1>
        <p className="lead">{caseLead(c).big}</p>
      </header>

      <div className="case-detail__hero container">
        <div className="case-detail__hero-media">
          {c.heroMotion ? (
            <LoopVideo name={c.heroMotion} className="case-detail__hero-el" eager label={`video ${c.client}`} />
          ) : c.cover ? (
            <Picture name={c.cover.name} alt={c.cover.alt} priority sizes="100vw" imgClassName="case-detail__hero-el" />
          ) : (
            <TitleCard c={c} />
          )}
        </div>
        <CaseMeta c={c} className="case-detail__meta" />
      </div>

      {story.length > 0 && (
        <section className="section container case-detail__story" aria-label="Over deze case">
          {story.map(([title, text]) => (
            <div key={title} className="case-detail__block">
              <h2 className="mono label--red">{title}</h2>
              <p className="lead">{text}</p>
            </div>
          ))}
        </section>
      )}

      {quote && (
        <figure className="container case-quote">
          <blockquote className="display case-quote__text">{quote.text}</blockquote>
          <figcaption className="case-quote__by">
            {quote.name}
            {filled(quote.role) && <span>, {quote.role}</span>}
          </figcaption>
        </figure>
      )}

      {gallery.length > 0 && (
        <section className="container case-detail__gallery" aria-labelledby="case-beeld">
          <h2 id="case-beeld" className="mono label--red case-detail__gallery-h">
            Beeld
          </h2>
          {gallery.map((g) => (
            <figure key={g.name} className="case-detail__shot">
              <Picture name={g.name} alt={g.alt} sizes="(min-width: 768px) 50vw, 100vw" />
            </figure>
          ))}
        </section>
      )}

      {credits.length > 0 && (
        <section className="container case-credits" aria-label="Credits">
          <h2 className="mono label--red">Credits</h2>
          <ul>
            {credits.map((cr) => (
              <li key={cr}>{cr}</li>
            ))}
          </ul>
        </section>
      )}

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
