import { useEffect } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { ApertureLink } from '../components/Aperture.jsx';
import { LoopVideo, Picture } from '../components/Media.jsx';
import Btn from '../components/Btn.jsx';
import FluidGlow from '../components/FluidGlow.jsx';
import JsonLd from '../components/JsonLd.jsx';
import IndexList from '../components/blocks/IndexList.jsx';
import WordReveal from '../components/blocks/WordReveal.jsx';
import CaseCard from '../components/blocks/CaseCard.jsx';
import Closing from '../components/blocks/Closing.jsx';
import NotFound from './NotFound.jsx';
import { SECTORS_DATA, getSector } from '../data/sectors.ts';
import { getService, serviceHref } from '../data/services.ts';
import { PUBLISHED, filled } from '../data/cases.ts';
import { CTA_PRIMARY } from '../config/cta.js';
import { FAQ } from '../content/home.js';
import { useSector } from '../lib/sector.jsx';
import { breadcrumb, faqPage, service as serviceLd } from '../lib/schema.js';
import { usePageTitle } from '../lib/usePageTitle.js';
import { getStill } from '../lib/media.js';
import '../styles/clean.css';
import '../styles/blocks.css';

/*
 * Branchepagina (/branches/:slug), gevoed door src/data/sectors.ts. In volgorde: hero over het volledige scherm,
 * Herkenning (drie stellingen), Wat we voor je doen (diensten uit de matrix), Bewijs (cases van deze branche),
 * Waarom wij hier (alleen ingevuld), vragen, andere branches en het afsluitblok. Een bezoek zet de sector
 * (localStorage, zelfde key als de sector-keuze in de hero); de knoppen dragen ?sector= mee.
 */
export function BranchePage({ s }) {
  const { setSector } = useSector();
  const href = `${CTA_PRIMARY.href}&sector=${s.slug}`;
  const path = `/branches/${s.slug}`;
  const services = s.services.map(getService).filter(Boolean);
  // Bewijs: maximaal vier cases van deze branche, echte eerst (PUBLISHED is al zo gesorteerd).
  const cases = PUBLISHED.filter((c) => c.sector === s.slug).slice(0, 4);
  const why = s.why.filter((w) => filled(w.text) && filled(w.label));
  // Vragen: die van de branche; tot er branchevragen zijn de algemene vragen.
  const faq = (s.faq.length ? s.faq : FAQ.items).filter((f) => filled(f.q) && filled(f.a));
  const others = SECTORS_DATA.filter((x) => x.slug !== s.slug);
  usePageTitle(null, s.seo.description, { fullTitle: s.seo.title, ...(s.media.still ? { image: getStill(s.media.still).jpg } : {}) });

  useEffect(() => {
    setSector(s.slug);
  }, [s.slug, setSector]);

  return (
    <article className="bp">
      <JsonLd data={serviceLd({ name: `Content en marketing voor ${s.name.toLowerCase()}`, description: s.sub, path })} />
      <JsonLd data={breadcrumb([{ name: 'Branches', path: '/branches' }, { name: s.name, path }])} />
      {faq.length > 0 && <JsonLd data={faqPage(faq)} />}

      <header className="bp__hero">
        <div className="bp__media" aria-hidden="true">
          {s.media.motion ? (
            <LoopVideo name={s.media.motion} className="bp__img" eager label={s.media.alt} />
          ) : s.media.still ? (
            <Picture name={s.media.still} alt="" sizes="100vw" priority imgClassName="bp__img" />
          ) : (
            <FluidGlow className="bp__glow" />
          )}
        </div>
        <div className="bp__shade" aria-hidden="true" />
        <div className="container bp__text">
          <p className="lbl">Branche · {s.name}</p>
          <h1 className="bp__h1">{s.h1}</h1>
          <p className="ch-body bp__sub">{s.sub}</p>
          <Btn to={href}>{CTA_PRIMARY.label}</Btn>
        </div>
      </header>

      <section className="ch-section on-cream bp__known" aria-label="Herkenning">
        <ol className="container bp__statements">
          {s.statements.map((t, i) => (
            <li key={t}>
              <span className="lbl">{String(i + 1).padStart(2, '0')}</span>
              <WordReveal text={t} className="bp__statement" />
            </li>
          ))}
        </ol>
      </section>

      <section className="ch-section" aria-labelledby="bp-do">
        <div className="container">
          <h2 id="bp-do" className="head2">
            <span className="head2__a">Wat we voor je doen</span>
          </h2>
          <IndexList
            rows={services.map((x, i) => ({
              key: x.slug,
              no: String(i + 1).padStart(2, '0'),
              name: x.name,
              promise: filled(s.lines[x.slug]) ? s.lines[x.slug] : x.promise,
              price: x.price,
              href: serviceHref(x),
              media: x.media,
            }))}
          />
        </div>
      </section>

      {cases.length > 0 && (
        <section className="ch-section" aria-labelledby="bp-proof">
          <div className="container">
            <h2 id="bp-proof" className="head2">
              <span className="head2__a">Bewijs</span>
            </h2>
            <ul className="ch-cases">
              {cases.map((c) => (
                <CaseCard key={c.slug} c={c} />
              ))}
            </ul>
            <p className="bp__all">
              <ApertureLink to={`/cases?branche=${s.slug}`} className="ch-link">
                Alle projecten in {s.shortName.toLowerCase()}
              </ApertureLink>
            </p>
          </div>
        </section>
      )}

      {why.length > 0 && (
        <section className="ch-section on-cream" aria-labelledby="bp-why">
          <div className="container">
            <h2 id="bp-why" className="head2">
              <span className="head2__a">Waarom wij hier</span>
            </h2>
            <ul className="bp__why">
              {why.map((w) => (
                <li key={w.text}>
                  <span className="lbl">{w.label}</span>
                  <p>{w.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {faq.length > 0 && (
        <section className="ch-section ch-faq on-cream" aria-labelledby="bp-faq">
          <div className="container ch-split">
            <h2 id="bp-faq" className="head2">
              <span className="head2__a">Vragen</span>
            </h2>
            {/* Branchevragen zijn nog niet definitief (check): we maken ze later per branche af. */}
            <div className="ch-faq__list" data-mark="check">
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

      <nav className="container bp__others" aria-label="Andere branches">
        <p className="lbl">Andere branches</p>
        <ul>
          {others.map((o) => (
            <li key={o.slug}>
              <ApertureLink to={`/branches/${o.slug}`} className="bp__other">
                {o.name}
              </ApertureLink>
            </li>
          ))}
        </ul>
      </nav>

      <Closing head={s.closing} href={href} />
    </article>
  );
}

export default function Branche() {
  const { slug } = useParams();
  const s = getSector(slug);
  if (!s) return <NotFound />;
  return <BranchePage key={s.slug} s={s} />;
}

/** Oude adressen (/branche/:slug) sturen door naar /branches/:slug. */
export function BrancheRedirect() {
  const { slug } = useParams();
  return <Navigate to={`/branches/${slug}`} replace />;
}
