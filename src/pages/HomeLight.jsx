import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ApertureLink } from '../components/Aperture.jsx';
import { useOpenReel } from '../components/Reel.jsx';
import Btn from '../components/Btn.jsx';
import Picker from '../components/Picker.jsx';
import JsonLd from '../components/JsonLd.jsx';
import Clip from '../components/lx/Clip.jsx';
import Icon from '../components/lx/Icon.jsx';
import Cta from '../components/lx/Cta.jsx';
import Licht from '../components/lx/Licht.jsx';
import { LX_CLIENTS, LX_HERO, LX_SERVICES, LX_WORK } from '../content/home-licht.js';
import { HERO } from '../content/home.js';
import { CTA_PRIMARY } from '../config/cta.js';
import { SHOWREEL_VIMEO } from '../config/media.ts';
import { useReducedMotion } from '../lib/motion.js';
import { SECTORS, useSector } from '../lib/sector.jsx';
import { getSector } from '../data/sectors.ts';
import { getCase } from '../data/cases.ts';
import { organization } from '../lib/schema.js';
import { usePageTitle } from '../lib/usePageTitle.js';
import { scrollToElement } from '../lib/scroll.js';
import '../styles/lx.css';

/*
 * Homepage van het lichte thema (14 december, derde ronde): video vertelt het verhaal, tekst is alleen navigatie.
 * Precies: hero (schermvullend, de showreel van Vimeo), werk (zwart), "Laat er licht zijn" (zwart naar wit),
 * diensten (wit), klanten (wit), CTA (rood); de
 * footer staat in Footer.jsx. Geen glows, blobs, grain of verlopen behalve de zwarte gradient onder in de hero.
 * De hero is de showreel: muted op de achtergrond, een klik (overal op het beeld of op "Reel") speelt hem af met
 * geluid. Elke clip hooguit één keer op de pagina. xpsr_Dark gebruikt deze pagina niet.
 */

const WORK = LX_WORK.cases.map((w) => ({ ...w, c: getCase(w.slug) })).filter((w) => w.c);
const BASE = import.meta.env.BASE_URL;

/** Clips voor de werktegels, elk hooguit één keer (de hero is de Vimeo-showreel). */
function useClips() {
  const used = new Set();
  const take = (name) => (name && !used.has(name) ? (used.add(name), name) : null);
  return { cases: Object.fromEntries(WORK.map((w) => [w.slug, take(w.clip) ?? take(w.c.heroMotion)])) };
}

/*
 * De showreel als achtergrond: eerst het posterframe (de LCP), de Vimeo-speler pas als de pagina geladen is, en
 * zichtbaar zodra hij speelt. Schaalt als object-fit: cover (16:9). Reduced motion: alleen het posterframe.
 */
function VimeoBackground() {
  const reduced = useReducedMotion();
  const [mount, setMount] = useState(false);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    if (reduced) return;
    const go = () => setMount(true);
    if (document.readyState === 'complete') {
      const t = setTimeout(go, 200);
      return () => clearTimeout(t);
    }
    window.addEventListener('load', go, { once: true });
    return () => window.removeEventListener('load', go);
  }, [reduced]);
  return (
    <div className="lx-vimeo" aria-hidden="true">
      <img src={SHOWREEL_VIMEO.poster} alt="" className="lx-media" fetchPriority="high" />
      {mount && (
        <iframe
          className={`lx-vimeo__frame ${shown ? 'is-on' : ''}`}
          src={SHOWREEL_VIMEO.background(SHOWREEL_VIMEO.id)}
          title={SHOWREEL_VIMEO.title}
          allow="autoplay; fullscreen; picture-in-picture"
          tabIndex={-1}
          onLoad={() => setTimeout(() => setShown(true), 600)}
        />
      )}
    </div>
  );
}

function Hero() {
  const { sector, setSector } = useSector();
  const openReel = useOpenReel();
  return (
    <section className="lx-hero" aria-labelledby="hero-title" data-cursor="kijk">
      <VimeoBackground />
      {/* Het hele beeld is klikbaar: speelt de showreel af met geluid. */}
      <button type="button" className="lx-hero__hit" onClick={openReel} aria-label={LX_HERO.sound} />
      <div className="lx-hero__text">
        <p className="lx-small lx-hero__for">
          {LX_HERO.before} <Picker value={sector} options={SECTORS} onChange={setSector} label="Kies je branche" />
        </p>
        <h1 id="hero-title" className="lx-display">
          {getSector(sector)?.h1 ?? HERO.head}
        </h1>
        <div className="lx-hero__cta">
          <Btn to={CTA_PRIMARY.href}>{CTA_PRIMARY.label}</Btn>
          <button type="button" className="lx-play" onClick={openReel}>
            <span className="lx-play__dot" aria-hidden="true">
              <Icon name="Play" />
            </span>
            {LX_HERO.reel}
          </button>
        </div>
      </div>
    </section>
  );
}

function WorkTile({ w, clip, big }) {
  const ref = useRef(null);
  return (
    <li className={big ? 'lx-tile lx-tile--big' : 'lx-tile'}>
      <ApertureLink ref={ref} to={`/cases/${w.slug}`} className="lx-tile__link" data-cursor="bekijk">
        {/* TODO XPSR: clip voor elke case (public/video/README.md); tot dan een still. */}
        <Clip name={clip ?? undefined} still={clip ? undefined : w.c.cover?.name} alt={w.c.cover?.alt ?? ''} />
        <p className="lx-small lx-tile__meta">
          <span>{w.c.client}</span>
          <span className="lx-sep">{w.c.branch}</span>
        </p>
      </ApertureLink>
    </li>
  );
}

function Work({ clips }) {
  return (
    <section id="werk" className="lx-dark lx-work" aria-label={LX_WORK.label}>
      <div className="lx-bar">
        <p className="lx-small">{LX_WORK.label}</p>
        <ApertureLink to="/cases" className="lx-link">
          {LX_WORK.all}
          <Icon name="ArrowRight" />
        </ApertureLink>
      </div>
      <ul className="lx-tiles">
        {WORK.map((w, i) => (
          <WorkTile key={w.slug} w={w} clip={clips[w.slug]} big={i === 0} />
        ))}
      </ul>
    </section>
  );
}

function Services() {
  return (
    <section id="wat-we-doen" className="lx-sec" aria-labelledby="wd-title">
      <h2 id="wd-title" className="lx-h2">
        {LX_SERVICES.head}
      </h2>
      <ul className="lx-services">
        {LX_SERVICES.items.map((t) => (
          <li key={t.name}>
            <ApertureLink to={t.to} className="lx-service">
              <Icon name={t.icon} size="tile" />
              {t.name}
            </ApertureLink>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Clients() {
  return (
    <section className="lx-clients" aria-label="Klanten">
      <ul>
        {LX_CLIENTS.map((c) => (
          <li key={c.file}>
            <img src={`${BASE}logos/${c.file}`} alt={c.name} height="32" loading="lazy" data-mark="check" />
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function HomeLight() {
  usePageTitle(null);
  const clips = useClips();
  const { hash } = useLocation();
  useEffect(() => {
    if (!hash) return;
    const id = setTimeout(() => scrollToElement(document.querySelector(hash)), 120);
    return () => clearTimeout(id);
  }, [hash]);

  return (
    <>
      <JsonLd data={organization()} />
      <Hero />
      <Work clips={clips.cases} />
      <Licht />
      <Services />
      <Clients />
      <Cta />
    </>
  );
}
