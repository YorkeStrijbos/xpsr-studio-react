import { useLayoutEffect, useRef } from 'react';
import { ApertureLink, useAperture } from '../Aperture.jsx';
import { LoopVideo } from '../Media.jsx';
import { HERO } from '../../content/home.js';
import { CTA_PRIMARY } from '../../config/cta.js';
import { DUR, EASE, gsap, prefersReducedMotion } from '../../lib/motion.js';

/*
 * Hero als één beeld in een afgeronde kaart: alleen de video (public/media/hero-reel.mp4, uit eigen videoclips),
 * met een zacht donker verloop links en onder. Linksonder de kop, groot, met direct daaronder de tekst en de
 * primaire knop. Verder niets in beeld.
 */
export default function Hero() {
  const root = useRef(null);
  const { ready } = useAperture();

  // Intro na de preloader: kop per regel, dan tekst en knop.
  useLayoutEffect(() => {
    if (!ready || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from('.ch-hero__head span, .ch-hero__sub, .ch-hero__text .btn', { y: 20, opacity: 0, duration: DUR.slow, ease: EASE.reveal, stagger: 0.08 });
    }, root);
    return () => ctx.revert();
  }, [ready]);

  return (
    <section ref={root} className="ch-hero" aria-labelledby="hero-title">
      <div className="ch-hero__card">
        <LoopVideo slot="heroReel" className="ch-hero__video" eager label="hero-video" />
        <div className="ch-hero__shade" aria-hidden="true" />

        <div className="ch-hero__text">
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
