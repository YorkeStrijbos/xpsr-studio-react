import { useEffect, useLayoutEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import Btn from '../components/Btn.jsx';
import JsonLd from '../components/JsonLd.jsx';
import Head2 from '../components/clean/Head2.jsx';
import Goals from '../components/clean/Goals.jsx';
import Together from '../components/clean/Together.jsx';
import Faq from '../components/clean/Faq.jsx';
import IndexList from '../components/blocks/IndexList.jsx';
import Unpacked from '../components/blocks/Unpacked.jsx';
import WordReveal from '../components/blocks/WordReveal.jsx';
import BrancheIndex from '../components/blocks/BrancheIndex.jsx';
import CasesWall from '../components/CasesWall.jsx';
import { CHAPTERS, MONTHLY_ROWS, SERVICES, SERVICES_FAQ, serviceHref } from '../data/services.ts';
import { SECTORS_PAGE, countWordCap } from '../data/sectors.ts';
import { SECTORS as SECTOR_COPY, CLOSING, WORK } from '../content/home.js';
import '../styles/home.css';
import { CTA_PRIMARY } from '../config/cta.js';
import { filled } from '../data/cases.ts';
import { breadcrumb, faqPage } from '../lib/schema.js';
import { usePageTitle } from '../lib/usePageTitle.js';
import { scrollToElement } from '../lib/scroll.js';
import { gsap } from '../lib/motion.js';
import { revealHeads } from '../motion/clean.js';
import '../styles/clean.css';
import '../styles/blocks.css';

function useHeads(ref) {
  useLayoutEffect(() => {
    const ctx = gsap.context(() => revealHeads(ref.current), ref);
    return () => ctx.revert();
  }, [ref]);
}

// Ankers binnen de pagina (bijvoorbeeld /diensten#samenwerken vanuit 03 Vullen).
function useHashScroll() {
  const { hash } = useLocation();
  useEffect(() => {
    if (!hash) return;
    const id = setTimeout(() => scrollToElement(document.querySelector(hash)), 150);
    return () => clearTimeout(id);
  }, [hash]);
}

/** Eén hoofdstuk van de methode: links sticky het hoofdstuk, rechts de diensten als indexrijen. */
function Chapter({ ch }) {
  const list = ch.id === 'vullen' ? MONTHLY_ROWS : SERVICES.filter((s) => s.chapter === ch.id);
  const rows = list.map((s, i) => ({ key: s.slug, no: `${ch.no}.${i + 1}`, name: s.name, promise: s.promise, price: s.price, href: s.href ?? serviceHref(s), media: s.media }));
  return (
    <section className="ch-section on-cream chp" aria-labelledby={`chp-${ch.id}`}>
      <div className="container chp__grid">
        <div className="chp__side">
          <p className="lbl">{ch.no}</p>
          <h2 id={`chp-${ch.id}`} className="chp__name">
            {ch.name}
          </h2>
          <p className="chp__line">{ch.line}</p>
        </div>
        <IndexList rows={rows} className="ix--cream" />
      </div>
    </section>
  );
}

/*
 * /diensten: hero, de drie hoofdstukken van de methode (Vastleggen, Verspreiden, Vullen) met tussen 01 en 02
 * "Eén draaidag, uitgepakt", daarna de doelkiezer, samenwerken (met de packs) en de vragen.
 */
export function DienstenPage() {
  const root = useRef(null);
  usePageTitle(null, 'Diensten van XPSR: video, fotografie, drone, AI-productbeelden, social media, advertenties en vacaturecampagnes. Bedacht, gemaakt en verspreid door dezelfde mensen.', {
    fullTitle: 'Diensten: video, fotografie, social media en advertenties | XPSR',
  });
  useHeads(root);
  useHashScroll();
  const faq = SERVICES_FAQ.filter((f) => filled(f.q) && filled(f.a));

  return (
    <div ref={root}>
      <JsonLd data={breadcrumb([{ name: 'Diensten', path: '/diensten' }])} />
      <JsonLd data={faqPage(faq)} />
      <header className="ch-section ch-page-head">
        <div className="container ch-split">
          <div>
            <p className="lbl ch-eyebrow">Diensten</p>
            <Head2 as="h1" lines={['Mooi maken is de helft.', 'De andere helft doen we ook.']} />
          </div>
          <div className="ch-about__side">
            <p className="ch-body">
              Video, fotografie, drone en AI-productbeelden. Daarna social media, advertenties en vacaturecampagnes. Bedacht, gemaakt en verspreid door dezelfde mensen.
            </p>
            <Btn to={CTA_PRIMARY.href}>{CTA_PRIMARY.label}</Btn>
          </div>
        </div>
      </header>

      <Chapter ch={CHAPTERS[0]} />
      <Unpacked />
      <Chapter ch={CHAPTERS[1]} />
      <Chapter ch={CHAPTERS[2]} />

      <Goals intro="Weet je niet wat je nodig hebt?" />
      <Together />

      <section className="ch-section ch-faq on-cream" aria-labelledby="dv-faq">
        <div className="container ch-split">
          <h2 id="dv-faq" className="head2">
            <span className="head2__a">Vragen over onze diensten.</span>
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
    </div>
  );
}

/*
 * /branches: hero, de branche-index, een statement dat woord voor woord oplicht, de zwevende wall met alle cases,
 * "Staat jouw branche er niet tussen?" en de vragen.
 */
export function BranchesPage() {
  const root = useRef(null);
  usePageTitle(null, 'Van industrie en logistiek tot horeca, recreatie en zakelijke dienstverlening: XPSR maakt video, foto en content per sector. Vanuit Harderwijk, door heel Nederland.', {
    fullTitle: 'Branches: video en content per sector | XPSR',
  });
  useHeads(root);
  const missing = SECTORS_PAGE.missing.lines.filter(filled);

  return (
    <div ref={root}>
      <JsonLd data={breadcrumb([{ name: 'Branches', path: '/branches' }])} />
      <header className="ch-section ch-page-head">
        <div className="container">
          <p className="lbl ch-eyebrow">Branches</p>
          <Head2 as="h1" lines={[SECTOR_COPY.head[0], SECTOR_COPY.head[1].replace('[AANTAL]', countWordCap())]} />
        </div>
      </header>

      <BrancheIndex />

      <section className="ch-section on-cream" aria-label="Statement">
        <div className="container">
          <WordReveal text={SECTORS_PAGE.statement} className="bs__statement" />
        </div>
      </section>

      {/* Werk: de zwevende wall met alle cases (zelfde als /cases). */}
      <section className="ch-section bs__work" aria-labelledby="bs-work">
        <div className="container">
          <Head2 id="bs-work" lines={WORK.head} />
        </div>
        <CasesWall />
      </section>

      <section className="ch-section" aria-labelledby="bs-missing">
        <div className="container ch-split">
          <h2 id="bs-missing" className="head2">
            <span className="head2__a">{SECTORS_PAGE.missing.head}</span>
          </h2>
          <div className="ch-about__side">
            <p className="ch-body">{missing.join(' ')}</p>
            <Btn href={CLOSING.call.href} variant="secondary">
              {CLOSING.call.label}
            </Btn>
          </div>
        </div>
      </section>

      <Faq />
    </div>
  );
}
