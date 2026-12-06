import { useLayoutEffect, useRef } from 'react';
import { ApertureLink } from '../components/Aperture.jsx';
import { Picture } from '../components/Media.jsx';
import Btn from '../components/Btn.jsx';
import Head2 from '../components/clean/Head2.jsx';
import Services from '../components/clean/Services.jsx';
import Sectors from '../components/clean/Sectors.jsx';
import Goals from '../components/clean/Goals.jsx';
import Together from '../components/clean/Together.jsx';
import Work from '../components/clean/Work.jsx';
import Faq from '../components/clean/Faq.jsx';
import Icon from '../components/clean/Icon.jsx';
import { DIENSTEN } from '../content/diensten.js';
import { SECTORS } from '../content/home.js';
import { BRANCHES } from '../content/branches.js';
import { CTA_PRIMARY } from '../config/cta.js';
import { usePageTitle } from '../lib/usePageTitle.js';
import { gsap } from '../lib/motion.js';
import { revealHeads, riseIn } from '../motion/clean.js';
import '../styles/clean.css';

function useReveal(ref) {
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      revealHeads(ref.current);
      riseIn('.ov__card', '.ov__grid');
    }, ref);
    return () => ctx.revert();
  }, [ref]);
}

/*
 * /diensten: alles wat XPSR doet op één pagina. Kop, de grote zin met links (zoals op de homepage), de
 * dienstpagina's als kaarten, "Ik wil ...", samenwerken. Bestaande copy, niets nieuws verzonnen.
 */
export function DienstenPage() {
  const root = useRef(null);
  usePageTitle('Diensten', 'Video, fotografie, drone, social content, social media beheer, advertenties en vacaturecampagnes. Zelf gemaakt en gemeten door XPSR.');
  useReveal(root);

  return (
    <div ref={root}>
      <header className="ch-section ch-page-head">
        <div className="container ch-split">
          <div>
            <p className="lbl ch-eyebrow">Diensten</p>
            <Head2 as="h1" lines={['Wat we doen.', 'Vastleggen. Verspreiden. Vullen.']} />
          </div>
          <div className="ch-about__side">
            <p className="ch-body">{CTA_PRIMARY.microcopy}</p>
            <Btn to={CTA_PRIMARY.href}>{CTA_PRIMARY.label}</Btn>
          </div>
        </div>
      </header>

      <section className="ch-section" aria-label="Diensten">
        <ul className="container ov__grid">
          {DIENSTEN.map((d) => (
            <li key={d.slug}>
              <ApertureLink to={`/diensten/${d.slug}`} className="ov__card">
                <span className="ov__media">
                  <Picture name={d.image} alt="" sizes="(min-width: 900px) 30vw, 90vw" />
                </span>
                <span className="lbl ov__label">{d.name}</span>
                <span className="ov__title">{d.h1}</span>
                <span className="ov__go">
                  Bekijk {d.name.toLowerCase()}
                  <Icon name="arrow" />
                </span>
              </ApertureLink>
            </li>
          ))}
        </ul>
      </section>

      <Services />
      <Goals />
      <Together />
    </div>
  );
}

/*
 * /branches: de zes sectoren op één pagina. Kop, de sectorkolommen (met link naar elke branchepagina), het werk
 * (cases uit de gekozen sector bovenaan) en de vragen.
 */
export function BranchesPage() {
  const root = useRef(null);
  usePageTitle('Branches', 'Industrie, bouw, horeca, events, zorg en retail: XPSR maakt content en marketing voor elke sector. Vanuit Harderwijk, door heel Nederland.');
  useReveal(root);

  return (
    <div ref={root}>
      <header className="ch-section ch-page-head">
        <div className="container ch-split">
          <div>
            <p className="lbl ch-eyebrow">Branches</p>
            <Head2 as="h1" lines={SECTORS.head} />
          </div>
          <div className="ch-about__side">
            <ul className="ov__list">
              {BRANCHES.map((b) => (
                <li key={b.slug}>
                  <ApertureLink to={`/branche/${b.slug}`} className="ch-link">
                    {b.name}
                  </ApertureLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </header>
      <Sectors showHead={false} />
      <Work />
      <Faq />
    </div>
  );
}
