import { useLayoutEffect, useRef, useState } from 'react';
import { useAperture } from '../Aperture.jsx';
import { LoopVideo } from '../Media.jsx';
import Btn from '../Btn.jsx';
import Picker from '../Picker.jsx';
import { HERO } from '../../content/home.js';
import { SECTORS, useSector } from '../../lib/sector.jsx';
import { getSector } from '../../data/sectors.ts';
import { CTA_PRIMARY } from '../../config/cta.js';
import { HERO_VIDEO, heroSources } from '../../config/media.ts';
import { DUR, EASE, gsap, prefersReducedMotion } from '../../lib/motion.js';
import { scrollToElement } from '../../lib/scroll.js';

/*
 * Hero als één beeld in een afgeronde kaart. Linksonder het label met de sector-keuze ("Content- en marketingbureau
 * voor [Alle sectoren ▾]"), de H1 voor die sector, de tekst, de primaire knop (het enige groene element in de hero)
 * met de mono-regel eronder, en de tekstlink naar #werk.
 * Over de video een rode lichtlaag (verloop, twee trage gloeden met screen, korrel); onder de kaart lekt de gloed
 * uit in de zwarte pagina, richting de cijfers. Video uit config/media.ts; mobiel kiest een eigen bron.
 */
export default function Hero() {
  const root = useRef(null);
  const { ready } = useAperture();
  const { sector, setSector } = useSector();
  const [sources] = useState(() => heroSources(typeof window === 'undefined' ? 1440 : window.innerWidth));

  // Intro na de preloader: label, kop, tekst en knop.
  useLayoutEffect(() => {
    if (!ready || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from('.ch-hero__text > *', { y: 20, opacity: 0, duration: DUR.slow, ease: EASE.reveal, stagger: 0.08 });
    }, root);
    return () => ctx.revert();
  }, [ready]);

  return (
    <section ref={root} className="ch-hero" aria-labelledby="hero-title">
      <link rel="preload" as="image" href={HERO_VIDEO.poster} fetchPriority="high" />
      <div className="ch-hero__card">
        <LoopVideo sources={sources} poster={HERO_VIDEO.poster} className="ch-hero__video" eager label="hero-video" />
        <div className="ch-hero__shade" aria-hidden="true" />
        <div className="ch-hero__glow" aria-hidden="true">
          <span className="ch-hero__glow-a" />
          <span className="ch-hero__glow-b" />
        </div>
        <span className="fx-grain ch-hero__grain" aria-hidden="true" />

        <div className="ch-hero__text">
          {/* Keuze in de hero blijft voorlopig staan (Yorke, 8 december); hier gaan we later wat mee doen. */}
          <p className="lbl ch-hero__label">
            {HERO.labelBefore}{' '}
            <Picker value={sector} options={SECTORS} onChange={setSector} label="Kies je sector" />
          </p>
          <h1 id="hero-title" className="ch-hero__head">
            <span key={sector} className="ch-hero__swap">
              {getSector(sector)?.h1 ?? HERO.head}
            </span>
          </h1>
          <p className="ch-hero__sub">{HERO.sub}</p>
          <div className="ch-hero__cta">
            <div className="ch-hero__main">
              <Btn to={CTA_PRIMARY.href} className="btn--lg">
                {CTA_PRIMARY.label}
              </Btn>
              <p className="mono ch-hero__under">{CTA_PRIMARY.under}</p>
            </div>
            <a
              href="#werk"
              className="ch-hero__work"
              onClick={(e) => {
                e.preventDefault();
                scrollToElement(document.getElementById('werk'));
              }}
            >
              {HERO.work}
            </a>
          </div>
        </div>
      </div>
      <div className="ch-hero__leak" aria-hidden="true" />
    </section>
  );
}
