import { useLayoutEffect, useRef } from 'react';
import { useAperture } from '../Aperture.jsx';
import { LoopVideo } from '../Media.jsx';
import Btn from '../Btn.jsx';
import Picker from '../Picker.jsx';
import { HERO } from '../../content/home.js';
import { CTA_PRIMARY } from '../../config/cta.js';
import { SECTORS, useSector } from '../../lib/sector.jsx';
import { getSector } from '../../data/sectors.ts';
import { DUR, EASE, gsap, prefersReducedMotion } from '../../lib/motion.js';
import { getMotion } from '../../lib/media.js';
import { SLOTS } from '../../data/media.js';

// Poster van de hero-video: als eerste beeld geladen (fetchpriority high).
const POSTER = getMotion(SLOTS.heroReel.fallback).poster;

/*
 * Hero als één beeld in een afgeronde kaart. Linksonder het label met een keuzemenu voor de sector
 * ("Content- en marketingbureau voor [Alle sectoren ▾]"), de H1 voor die sector, de tekst en de primaire knop.
 * Een andere sector wisselt de H1 met een korte overgang (400 ms) en, als er een passende clip is, ook de video.
 */
export default function Hero() {
  const root = useRef(null);
  const { ready } = useAperture();
  const { sector, setSector } = useSector();
  const clip = HERO.clips[sector];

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
      <link rel="preload" as="image" href={POSTER} fetchPriority="high" />
      <div className="ch-hero__card">
        {clip ? (
          <LoopVideo key={clip} name={clip} className="ch-hero__video" eager label="hero-video" />
        ) : (
          <LoopVideo key="reel" slot="heroReel" className="ch-hero__video" eager label="hero-video" />
        )}
        <div className="ch-hero__shade" aria-hidden="true" />

        <div className="ch-hero__text">
          <p className="lbl ch-hero__label">
            {HERO.labelBefore}{' '}
            <Picker value={sector} options={SECTORS} onChange={setSector} label="Kies je sector" />
          </p>
          <h1 id="hero-title" className="ch-hero__head">
            <span key={sector} className="ch-hero__swap">
              {getSector(sector)?.h1 ?? HERO.heads.alle}
            </span>
          </h1>
          <p className="ch-hero__sub">{HERO.sub}</p>
          <Btn to={CTA_PRIMARY.href}>{CTA_PRIMARY.label}</Btn>
        </div>
      </div>
    </section>
  );
}
