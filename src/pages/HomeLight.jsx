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
import { LX_CLIENTS, LX_HERO, LX_REEL, LX_SERVICES, LX_WORK } from '../content/home-licht.js';
import { HERO } from '../content/home.js';
import { CTA_PRIMARY } from '../config/cta.js';
import { BRANCHE_CLIPS, GENERAL, heroClipFor } from '../config/branche-clips.js';
import { SECTORS, useSector } from '../lib/sector.jsx';
import { getSector } from '../data/sectors.ts';
import { getCase } from '../data/cases.ts';
import { organization } from '../lib/schema.js';
import { usePageTitle } from '../lib/usePageTitle.js';
import { scrollToElement } from '../lib/scroll.js';
import '../styles/lx.css';

/*
 * Homepage van het lichte thema (14 december, derde ronde): video vertelt het verhaal, tekst is alleen navigatie.
 * Precies: hero (schermvullend), showreel (zwart), werk (zwart), diensten (wit), klanten (wit), CTA (rood); de footer
 * staat in Footer.jsx. Geen glows, blobs, grain of verlopen behalve de zwarte gradient onder in de hero.
 * Elke clip hooguit één keer: de hero kiest eerst (clip van de branche, anders de algemene showreel-loop), dan de
 * showreel, dan de cases; wie niets meer over heeft toont een still. xpsr_Dark gebruikt deze pagina niet.
 */

const WORK = LX_WORK.cases.map((w) => ({ ...w, c: getCase(w.slug) })).filter((w) => w.c);
const BASE = import.meta.env.BASE_URL;

/** Clips verdelen zodat er geen twee keer dezelfde op de pagina staat. */
function useClips(sector) {
  const hero = heroClipFor(sector);
  const used = new Set([hero]);
  const take = (name) => (name && !used.has(name) ? (used.add(name), name) : null);
  const reel = take(GENERAL) ?? take('reel-boterlap-tafel');
  const cases = Object.fromEntries(WORK.map((w) => [w.slug, take(w.clip) ?? take(w.c.heroMotion)]));
  return { hero, reel, cases };
}

function Hero({ clip }) {
  const { sector, setSector } = useSector();
  const openReel = useOpenReel();
  // Mobiel: de staande versie van de clip als die er is (BRANCHE_CLIPS[...].mobile), gekozen via matchMedia.
  const [mobile] = useState(() => typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches);
  const portrait = mobile ? BRANCHE_CLIPS[sector]?.mobile : null;
  return (
    <section className="lx-hero" aria-labelledby="hero-title">
      <Clip key={clip} name={portrait ? undefined : clip} sources={portrait ? [{ src: portrait, type: 'video/mp4' }] : undefined} preload="auto" alt="" className="lx-hero__video" />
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

function Showreel({ clip }) {
  const openReel = useOpenReel();
  return (
    <section id="reel" className="lx-dark lx-reel" aria-label={LX_REEL.label}>
      <button type="button" className="lx-reel__stage" onClick={openReel} aria-label={LX_REEL.sound} data-cursor="kijk">
        <Clip name={clip ?? undefined} still={clip ? undefined : 'showreel-2026'} alt="" />
      </button>
      <div className="lx-reel__bar">
        <p className="lx-small">{LX_REEL.label}</p>
        <button type="button" className="lx-icon-btn" onClick={openReel} aria-label={LX_REEL.sound}>
          <Icon name="VolumeX" />
        </button>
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
  const { sector } = useSector();
  const clips = useClips(sector);
  const { hash } = useLocation();
  useEffect(() => {
    if (!hash) return;
    const id = setTimeout(() => scrollToElement(document.querySelector(hash)), 120);
    return () => clearTimeout(id);
  }, [hash]);

  return (
    <>
      <JsonLd data={organization()} />
      <Hero clip={clips.hero} />
      <Showreel clip={clips.reel} />
      <Work clips={clips.cases} />
      <Services />
      <Clients />
      <Cta />
    </>
  );
}
