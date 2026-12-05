import { useLayoutEffect, useRef } from 'react';
import { ApertureLink, useAperture } from '../Aperture.jsx';
import { LoopVideo } from '../Media.jsx';
import { HERO } from '../../content/home.js';
import { CTA_PRIMARY } from '../../config/cta.js';
import { DUR, EASE, gsap, prefersReducedMotion } from '../../lib/motion.js';
import { getMotion } from '../../lib/media.js';
import { SLOTS } from '../../data/media.js';

// Poster van de hero-video: als eerste beeld geladen (fetchpriority high).
const POSTER = getMotion(SLOTS.heroReel.fallback).poster;

/*
 * Hero als één beeld in een afgeronde kaart: alleen de video (public/media/hero-reel.mp4, uit eigen videoclips),
 * met een zacht donker verloop links en onder. Linksonder het label, de kop (groot), direct daaronder de tekst en de
 * primaire knop. Verder niets in beeld.
 */
export default function Hero() {
  const root = useRef(null);
  const { ready } = useAperture();

  // Intro na de preloader: kop per regel, dan tekst en knop.
  useLayoutEffect(() => {
    if (!ready || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from('.ch-hero__text .lbl, .ch-hero__head span, .ch-hero__sub, .ch-hero__text .btn', { y: 20, opacity: 0, duration: DUR.slow, ease: EASE.reveal, stagger: 0.08 });
    }, root);
    return () => ctx.revert();
  }, [ready]);

  return (
    <section ref={root} className="ch-hero" aria-labelledby="hero-title">
      <link rel="preload" as="image" href={POSTER} fetchPriority="high" />
      <div className="ch-hero__card">
        <LoopVideo slot="heroReel" className="ch-hero__video" eager label="hero-video" />
        <div className="ch-hero__shade" aria-hidden="true" />

        <div className="ch-hero__text">
          <p className="lbl">{HERO.label}</p>
          <h1 id="hero-title" className="ch-hero__head">
            <span>{HERO.head[0]}</span>
            <span>{HERO.head[1]}</span>
          </h1>
          <p className="ch-hero__sub">{HERO.sub}</p>
          <ApertureLink to={CTA_PRIMARY.href} className="btn btn--primary">
            {CTA_PRIMARY.label}
          </ApertureLink>
        </div>
      </div>
    </section>
  );
}
