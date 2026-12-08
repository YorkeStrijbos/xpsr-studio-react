import { useParams } from 'react-router-dom';
import { ApertureLink } from '../components/Aperture.jsx';
import { LoopVideo, Picture } from '../components/Media.jsx';
import { useOpenReel } from '../components/Reel.jsx';
import Btn from '../components/Btn.jsx';
import JsonLd from '../components/JsonLd.jsx';
import IndexList from '../components/blocks/IndexList.jsx';
import Process from '../components/blocks/Process.jsx';
import Closing from '../components/blocks/Closing.jsx';
import CaseCard from '../components/blocks/CaseCard.jsx';
import NotFound from './NotFound.jsx';
import { HARDERWIJK, PAGES, getService, serviceHref } from '../data/services.ts';
import { SECTORS_DATA } from '../data/sectors.ts';
import { FAQ } from '../content/home.js';
import { CTA_PRIMARY } from '../config/cta.js';
import { PUBLISHED, filled } from '../data/cases.ts';
import { breadcrumb, faqPage, service as serviceLd } from '../lib/schema.js';
import { usePageTitle } from '../lib/usePageTitle.js';
import { getStill } from '../lib/media.js';
import '../styles/clean.css';
import '../styles/blocks.css';

const SHORT = [
  ['doorlooptijd', 'Doorlooptijd'],
  ['vanaf', 'Vanaf'],
  ['formaten', 'Formaten'],
  ['draaidagen', 'Draaidagen'],
];
const toRow = (s, i, promise) => ({ key: s.slug, no: String(i + 1).padStart(2, '0'), name: s.name, promise: promise ?? s.promise, price: s.price, href: serviceHref(s), media: s.media });

/*
 * Dienstpagina (/diensten/:slug) en /marketingbureau-harderwijk: één template, gevoed door src/data/services.ts.
 * Hero met "In het kort", een muted loop (▶ Kijk opent de volledige reel), Wat je krijgt, Zo gaat het (tijdlijn),
 * Voor wie (branches uit de matrix), Wat het kost (alleen met een echte prijs), een case, Combineer met, vragen en
 * het afsluitblok. Service-, BreadcrumbList- en FAQPage-JSON-LD. [IN TE VULLEN] wordt nooit getoond.
 */
export function DienstPage({ d }) {
  const openReel = useOpenReel();
  const path = d.local ? `/${d.slug}` : `/diensten/${d.slug}`;
  const intro = d.intro.filter(filled);
  const get = d.get.filter(filled);
  const faq = d.faq.map((i) => FAQ.items[i]).filter((f) => f && filled(f.q) && filled(f.a));
  const c = PUBLISHED.find((x) => x.slug === d.caseSlug);
  const sectors = SECTORS_DATA.filter((s) => s.services.includes(d.slug));
  const combine = d.combine.map(getService).filter(Boolean);
  const price = filled(String(d.price)) ? `€ ${d.price}` : null;
  const short = SHORT.map(([k, label]) => [label, k === 'vanaf' ? price : d.short?.[k]]).filter(([, v]) => filled(v));
  const og = d.media.still ? getStill(d.media.still).jpg : undefined;
  usePageTitle(null, d.seo.description, { fullTitle: d.seo.title, ...(og ? { image: og } : {}) });

  return (
    <article className="dn">
      {!d.local && <JsonLd data={serviceLd({ name: d.name, description: intro.join(' '), path })} />}
      <JsonLd data={breadcrumb(d.local ? [{ name: d.name, path }] : [{ name: 'Diensten', path: '/diensten' }, { name: d.name, path }])} />
      {faq.length > 0 && <JsonLd data={faqPage(faq)} />}

      <header className="ch-section ch-page-head">
        <div className="container ch-split">
          <div>
            <p className="lbl ch-eyebrow">{d.local ? 'Harderwijk' : d.name}</p>
            <h1 className="head2">
              <span className="head2__a">{d.seo.h1}</span>
            </h1>
            <p className="ch-body dn__intro">{intro.join(' ')}</p>
            <Btn to={d.local ? CTA_PRIMARY.href : `${CTA_PRIMARY.href}&dienst=${d.slug}`}>{CTA_PRIMARY.label}</Btn>
          </div>
          {short.length > 0 && (
            <dl className="dn__short" aria-label="In het kort">
              <p className="lbl dn__short-h">In het kort</p>
              {short.map(([label, v]) => (
                <div key={label}>
                  <dt className="lbl">{label}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </header>

      {(d.media.motion || d.media.still) && (
        <div className="ch-card dn__hero" data-cursor={d.media.motion ? 'kijk' : undefined} onClick={d.media.motion ? openReel : undefined}>
          {d.media.motion ? (
            <LoopVideo name={d.media.motion} className="dn__img" label={d.media.alt} />
          ) : (
            <Picture name={d.media.still} alt={d.media.alt} sizes="100vw" priority imgClassName="dn__img" />
          )}
        </div>
      )}

      {get.length > 0 && (
        <section id={d.anchor} className="ch-section" aria-labelledby="dn-get">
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

      {d.local && (
        <section className="ch-section" aria-labelledby="dn-links">
          <div className="container">
            <h2 id="dn-links" className="head2">
              <span className="head2__a">Wat we doen</span>
            </h2>
            <IndexList rows={PAGES.map((s, i) => toRow(s, i))} />
          </div>
        </section>
      )}

      {!d.local && <Process />}

      {sectors.length > 0 && (
        <section className="ch-section" aria-labelledby="dn-who">
          <div className="container">
            <h2 id="dn-who" className="head2">
              <span className="head2__a">Voor wie</span>
            </h2>
            <IndexList
              rows={sectors.map((s, i) => ({
                key: s.slug,
                no: String(i + 1).padStart(2, '0'),
                name: s.name,
                promise: filled(s.lines[d.slug]) ? s.lines[d.slug] : s.card,
                href: `/branches/${s.slug}`,
                media: s.media,
              }))}
            />
          </div>
        </section>
      )}

      {price && (
        <section className="ch-section on-cream" aria-labelledby="dn-price">
          <div className="container ch-split">
            <h2 id="dn-price" className="head2">
              <span className="head2__a">Wat het kost</span>
            </h2>
            <div>
              <p className="dn__price">Vanaf {price}</p>
              {d.priceFactors?.length > 0 && <p className="ch-body">De prijs hangt af van: {d.priceFactors.join(', ')}.</p>}
            </div>
          </div>
        </section>
      )}

      {c && (
        <section className="ch-section" aria-labelledby="dn-case">
          <div className="container">
            <h2 id="dn-case" className="head2">
              <span className="head2__a">Gemaakt voor {c.klant}</span>
            </h2>
            <ul className="ch-cases dn__case">
              <CaseCard c={c} as="p" />
            </ul>
          </div>
        </section>
      )}

      {combine.length > 0 && (
        <section className="ch-section" aria-labelledby="dn-combine">
          <div className="container">
            <h2 id="dn-combine" className="head2">
              <span className="head2__a">Combineer met</span>
            </h2>
            <IndexList rows={combine.map((s, i) => toRow(s, i))} />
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

      <Closing head={d.closing} />

      <nav className="container dn__crumbs" aria-label="Kruimelpad">
        <ApertureLink to="/">Home</ApertureLink>
        {!d.local && (
          <>
            {' / '}
            <ApertureLink to="/diensten">Diensten</ApertureLink>
          </>
        )}
        {' / '}
        <span aria-current="page">{d.name}</span>
      </nav>
    </article>
  );
}

export default function Dienst() {
  const { slug } = useParams();
  const d = getService(slug);
  if (!d || !d.page) return <NotFound />;
  return <DienstPage key={d.slug} d={d} />;
}

export function Harderwijk() {
  return <DienstPage d={HARDERWIJK} />;
}
