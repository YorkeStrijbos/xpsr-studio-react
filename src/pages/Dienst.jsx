import { useParams } from 'react-router-dom';
import { ApertureLink } from '../components/Aperture.jsx';
import { Picture } from '../components/Media.jsx';
import JsonLd from '../components/JsonLd.jsx';
import NotFound from './NotFound.jsx';
import { DIENSTEN, HARDERWIJK, STEPS, getDienst } from '../content/diensten.js';
import { FAQ } from '../content/home.js';
import { CTA_PRIMARY } from '../config/cta.js';
import { PUBLISHED, filled } from '../data/cases.js';
import { faqPage, service } from '../lib/schema.js';
import { usePageTitle } from '../lib/usePageTitle.js';
import { getStill } from '../lib/media.js';
import '../styles/clean.css';

/*
 * Dienstpagina's (/diensten/:slug) en /marketingbureau-harderwijk: één template.
 * H1, eerste alinea met direct antwoord, Wat je krijgt, Zo gaat het, Wat het kost (alleen met een echte prijs),
 * een passende case, drie vragen en de primaire knop. Service en FAQPage in JSON-LD.
 */
export function DienstPage({ d }) {
  const get = d.get.filter(filled);
  const faq = d.faq.map((i) => FAQ.items[i]).filter((f) => f && filled(f.q) && filled(f.a));
  const c = PUBLISHED.find((x) => x.slug === d.caseSlug);
  const img = getStill(d.image);
  usePageTitle(null, d.description, { fullTitle: d.title, image: img.jpg });

  return (
    <article className="dn">
      {d.slug !== HARDERWIJK.slug && <JsonLd data={service(d)} />}
      {faq.length > 0 && <JsonLd data={faqPage(faq)} />}

      <header className="ch-section ch-page-head">
        <div className="container ch-split">
          <div>
            <p className="lbl ch-eyebrow">{d.name}</p>
            <h1 className="head2">
              <span className="head2__a">{d.h1}</span>
            </h1>
          </div>
          <div className="ch-about__side">
            <p className="ch-body">{d.intro}</p>
            <ApertureLink to={CTA_PRIMARY.href} className="btn btn--primary">
              {CTA_PRIMARY.label}
            </ApertureLink>
          </div>
        </div>
      </header>

      <div className="ch-card dn__hero">
        <Picture name={d.image} alt={`${d.name}: beeld van XPSR`} sizes="100vw" priority imgClassName="dn__img" />
      </div>

      {get.length > 0 && (
        <section className="ch-section" aria-labelledby="dn-get">
          <div className="container ch-split">
            <h2 id="dn-get" className="head2">
              <span className="head2__a">Wat je krijgt</span>
            </h2>
            <ul className="dn__list">
              {get.map((g) => (
                <li key={g}>{g}</li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {d.links && (
        <section className="ch-section" aria-labelledby="dn-links">
          <div className="container ch-split">
            <h2 id="dn-links" className="head2">
              <span className="head2__a">Wat we doen</span>
            </h2>
            <ul className="dn__list">
              {DIENSTEN.map((x) => (
                <li key={x.slug}>
                  <ApertureLink to={`/diensten/${x.slug}`} className="ch-link">
                    {x.name}
                  </ApertureLink>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="ch-section on-cream" aria-labelledby="dn-steps">
        <div className="container">
          <h2 id="dn-steps" className="head2">
            <span className="head2__a">Zo gaat het</span>
          </h2>
          <ol className="ch-cols ch-steps">
            {STEPS.map((s) => (
              <li key={s.no} className="ch-col">
                <span className="lbl">{s.no}</span>
                <h3 className="ch-col__name">{s.title}</h3>
                <p className="ch-col__line">{s.line}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {filled(d.price) && (
        <section className="ch-section" aria-labelledby="dn-price">
          <div className="container ch-split">
            <h2 id="dn-price" className="head2">
              <span className="head2__a">Wat het kost</span>
            </h2>
            <p className="ch-body">Vanaf {d.price}</p>
          </div>
        </section>
      )}

      {c && (
        <section className="ch-section" aria-labelledby="dn-case">
          <div className="container">
            <h2 id="dn-case" className="head2">
              <span className="head2__a">Gemaakt voor {c.client}</span>
              {filled(c.line) && <span className="head2__b">{c.line}</span>}
            </h2>
            <ApertureLink to={`/cases/${c.slug}`} className="ch-link">
              Bekijk de case
            </ApertureLink>
          </div>
        </section>
      )}

      {faq.length > 0 && (
        <section className="ch-section ch-faq on-cream" aria-labelledby="dn-faq">
          <div className="container ch-split">
            <h2 id="dn-faq" className="head2">
              <span className="head2__a">Vragen</span>
            </h2>
            <div className="ch-faq__list">
              {faq.map((f) => (
                <details key={f.q} className="ch-faq__item">
                  <summary>
                    {f.q}
                    <span className="ch-plus" aria-hidden="true" />
                  </summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}

export default function Dienst() {
  const { slug } = useParams();
  const d = getDienst(slug);
  if (!d) return <NotFound />;
  return <DienstPage key={d.slug} d={d} />;
}

export function Harderwijk() {
  return <DienstPage d={HARDERWIJK} />;
}
