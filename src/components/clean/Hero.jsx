import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ApertureLink, useAperture } from '../Aperture.jsx';
import { LoopVideo } from '../Media.jsx';
import { HERO } from '../../content/home.js';
import { HERO_REEL } from '../../config/hero-clips.js';
import { CTA_PRIMARY } from '../../config/cta.js';
import { filled } from '../../data/cases.js';
import { DUR, EASE, gsap, prefersReducedMotion } from '../../lib/motion.js';

const clipAt = (t) => HERO_REEL.clips.find((c) => t >= c.from && t < c.to) ?? HERO_REEL.clips[0];

/*
 * Hero als één beeld in een afgeronde kaart: de montage (object-fit: cover), een zacht donker verloop links en
 * onder, linksboven label en kop, linksonder tekst en de primaire knop. In het beeld twee of drie kleine labels
 * die per fragment laten zien wat er gemaakt is (src/config/hero-clips.js); ze wisselen mee en faden rustig in.
 */
export default function Hero() {
  const root = useRef(null);
  const video = useRef(null);
  const { ready } = useAperture();
  const [clip, setClip] = useState(HERO_REEL.clips[0]);

  // Labels volgen de afspeeltijd van de montage.
  useEffect(() => {
    let raf = 0;
    let last = null;
    const tick = () => {
      const v = video.current;
      if (v && !Number.isNaN(v.currentTime)) {
        const c = clipAt(v.currentTime);
        if (c !== last) {
          last = c;
          setClip(c);
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  // Intro na de preloader: label, kop per regel, tekst en knop.
  useLayoutEffect(() => {
    if (!ready || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from('.ch-hero__in > *, .ch-hero__head span', { y: 20, opacity: 0, duration: DUR.slow, ease: EASE.reveal, stagger: 0.08 });
    }, root);
    return () => ctx.revert();
  }, [ready]);

  const labels = clip.labels.filter((l) => filled(l.text)).slice(0, 3);

  return (
    <section ref={root} className="ch-hero" aria-labelledby="hero-title">
      <div className="ch-hero__card">
        <LoopVideo ref={video} slot="heroReel" className="ch-hero__video" eager label="hero-montage" />
        <div className="ch-hero__shade" aria-hidden="true" />

        {/* key: bij elk fragment faden de labels opnieuw in */}
        <div key={clip.from} className="ch-hero__tags" aria-hidden="true">
          {labels.map((l) => (
            <span key={l.text} className="lbl ch-hero__tag" style={{ left: `${l.x}%`, top: `${l.y}%` }}>
              {l.text}
            </span>
          ))}
        </div>

        <div className="ch-hero__top ch-hero__in">
          <p className="lbl">{HERO.label}</p>
          <h1 id="hero-title" className="ch-hero__head">
            <span>{HERO.head[0]}</span>
            <span>{HERO.head[1]}</span>
          </h1>
        </div>

        <div className="ch-hero__bottom ch-hero__in">
          <p className="ch-hero__sub">{HERO.sub}</p>
          <ApertureLink to={CTA_PRIMARY.href} className="btn btn--primary">
            {CTA_PRIMARY.label}
          </ApertureLink>
        </div>
      </div>
    </section>
  );
}
