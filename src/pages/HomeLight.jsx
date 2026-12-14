import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ApertureLink } from '../components/Aperture.jsx';
import { useOpenReel } from '../components/Reel.jsx';
import { Picture } from '../components/Media.jsx';
import Btn from '../components/Btn.jsx';
import Picker from '../components/Picker.jsx';
import JsonLd from '../components/JsonLd.jsx';
import Clip from '../components/lx/Clip.jsx';
import Icon, { Chip } from '../components/lx/Icon.jsx';
import { LX_GOALS, LX_HERO, LX_MANIFEST, LX_PROOF, LX_REEL, LX_SECTOR_ICONS, LX_SECTORS, LX_SERVICES, LX_TOGETHER, LX_WORK } from '../content/home-licht.js';
import { HERO } from '../content/home.js';
import { CTA_PRIMARY } from '../config/cta.js';
import { HERO_VIDEO, heroSources } from '../config/media.ts';
import { GOALS } from '../config/goals.js';
import { SECTORS, useSector } from '../lib/sector.jsx';
import { SECTORS_DATA, getSector } from '../data/sectors.ts';
import { getCase } from '../data/cases.ts';
import { getMotion } from '../lib/media.js';
import { organization } from '../lib/schema.js';
import { usePageTitle } from '../lib/usePageTitle.js';
import { scrollToElement } from '../lib/scroll.js';
import { prefersReducedMotion } from '../lib/motion.js';
import '../styles/lx.css';

/*
 * Homepage van het lichte thema (14 december): rustig, strak en video-first. Volgorde: hero, showreel, cijfers,
 * stellingen, wat we doen, branches, doelen, werk, samenwerken; de slot-CTA staat in de footer.
 * Maten, radii en marges komen uit de tokens in src/styles/theme-light.css. Elke clip staat hooguit één keer op de
 * pagina: de hero eerst, dan de reel, dan de cases; wie geen clip meer over heeft toont een still.
 * xpsr_Dark gebruikt deze pagina niet (zie pages/Home.jsx).
 */

const REEL_CLIP = 'reel-boterlap-tafel';
const WORK = LX_WORK.cases.map((w) => ({ ...w, c: getCase(w.slug) })).filter((w) => w.c);
const fmt = (v) => new Intl.NumberFormat('nl-NL').format(v);

/** Clips verdelen: de hero kiest eerst (clip van de branche, anders de algemene herovideo), dan de reel, dan de cases. */
function useClips(sector) {
  const s = getSector(sector);
  const hero = s?.media?.motion ?? null;
  const used = new Set(hero ? [hero] : []);
  const take = (name) => (name && !used.has(name) ? (used.add(name), name) : null);
  const reel = take(REEL_CLIP);
  const cases = Object.fromEntries(WORK.map((w) => [w.slug, take(w.clip ?? w.c.heroMotion)]));
  const sectors = Object.fromEntries(SECTORS_DATA.map((b) => [b.slug, take(b.media?.motion)]));
  return { hero, reel, cases, sectors };
}

function Hero({ clip }) {
  const { sector, setSector } = useSector();
  const [sources] = useState(() => heroSources(typeof window === 'undefined' ? 1440 : window.innerWidth));
  return (
    <section className="lx-hero" aria-labelledby="hero-title">
      <div className="lx-hero__card">
        {/* TODO XPSR: herovideo per branche (public/video/hero-<branche>.mp4); tot dan de clip van de branche of de algemene. */}
        <Clip key={clip ?? 'algemeen'} name={clip ?? undefined} sources={clip ? undefined : sources} poster={clip ? undefined : HERO_VIDEO.poster} alt="" className="lx-hero__video" />
        <div className="lx-hero__shade" aria-hidden="true" />
        <div className="lx-hero__text">
          <p className="lx-label lx-hero__label">
            {LX_HERO.labelBefore} <Picker value={sector} options={SECTORS} onChange={setSector} label="Kies je sector" />
          </p>
          <h1 id="hero-title" className="lx-display">
            {getSector(sector)?.h1 ?? HERO.head}
          </h1>
          <div className="lx-hero__cta">
            <Btn to={CTA_PRIMARY.href}>{CTA_PRIMARY.label}</Btn>
            <ul className="lx-chips" aria-label="Wat je krijgt">
              {LX_HERO.chips.map((c) => (
                <li key={c.text}>
                  <Chip icon={c.icon}>{c.text}</Chip>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Reel({ clip }) {
  const openReel = useOpenReel();
  return (
    <section id="reel" className="lx-sec lx-reel" aria-labelledby="reel-title">
      <div className="lx-c lx-head">
        <h2 id="reel-title" className="lx-h2">
          {LX_REEL.head}
        </h2>
      </div>
      <button type="button" className="lx-reel__stage" onClick={openReel} aria-label={LX_REEL.play} data-cursor="kijk">
        <Clip name={clip ?? undefined} still={clip ? undefined : 'showreel-2026'} alt="" />
        <span className="lx-reel__play" aria-hidden="true">
          <Icon name="Play" />
        </span>
      </button>
    </section>
  );
}

/** Teller: het achtervoegsel staat er altijd, de teller eindigt exact op de waarde, de echte waarde zit in aria-label. */
function Stat({ s }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    el.textContent = '0';
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (now) => {
        const t = Math.min(1, (now - t0) / 1600);
        el.textContent = t < 1 ? fmt(Math.floor(s.value * (1 - 2 ** (-10 * t)))) : fmt(s.value);
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [s.value]);
  return (
    <li className="lx-stat">
      <span className="lx-stat__n" role="text" aria-label={`${fmt(s.value)}${s.suffix} ${s.label}`}>
        <span ref={ref} aria-hidden="true">
          {fmt(s.value)}
        </span>
        <span aria-hidden="true">{s.suffix}</span>
      </span>
      <span className="lx-small lx-muted" aria-hidden="true">
        {s.label}
      </span>
    </li>
  );
}

function Proof() {
  return (
    <section className="lx-sec lx-proof" aria-label="In cijfers">
      <div className="lx-c">
        <ul className="lx-stats">
          {LX_PROOF.stats.map((s) => (
            <Stat key={s.label} s={s} />
          ))}
        </ul>
      </div>
    </section>
  );
}

function Manifest() {
  return (
    <section className="lx-sec lx-mf" aria-labelledby="mf-title">
      <div className="lx-c lx-head">
        <h2 id="mf-title" className="lx-h2">
          {LX_MANIFEST.turn}
        </h2>
      </div>
      <ol className="lx-c lx-mf__list">
        {LX_MANIFEST.lines.map((l) => (
          <li key={l.text} className="lx-mf__item">
            {/* TODO XPSR: eigen clip per stelling (public/video/manifest-*.mp4); tot dan een still. */}
            <Clip still={l.still} alt="" />
            <p className="lx-h3 lx-mf__text">{l.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Services() {
  return (
    <section id="wat-we-doen" className="lx-sec" aria-labelledby="wd-title">
      <div className="lx-c">
        <div className="lx-head">
          <h2 id="wd-title" className="lx-h2">
            {LX_SERVICES.head}
          </h2>
        </div>
        <ul className="lx-tiles">
          {LX_SERVICES.tiles.map((t) => (
            <li key={t.name}>
              <ApertureLink to={t.to} className="lx-tilelink">
                <Icon name={t.icon} size="tile" />
                <span className="lx-body">{t.name}</span>
                <Icon name="ArrowUpRight" className="lx-arrow" />
              </ApertureLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function SectorTile({ b, clip }) {
  const ref = useRef(null);
  return (
    <li>
      <ApertureLink ref={ref} to={`/branches/${b.slug}`} className="lx-tilelink lx-sector">
        {/* TODO XPSR: loop van 3 tot 5 s per branche (public/video/branche-<slug>.mp4); speelt bij hover. */}
        {clip && <Clip name={clip} play="hover" hoverRoot={ref} className="lx-sector__clip" />}
        <Icon name={LX_SECTOR_ICONS[b.slug] ?? 'Building'} size="tile" />
        <span className="lx-body">{b.shortName}</span>
        <Icon name="ArrowUpRight" className="lx-arrow" />
      </ApertureLink>
    </li>
  );
}

function Sectors({ clips }) {
  return (
    <section id="branches" className="lx-sec" aria-labelledby="br-title">
      <div className="lx-c">
        <div className="lx-head lx-head--row">
          <h2 id="br-title" className="lx-h2">
            {LX_SECTORS.head}
          </h2>
          <ApertureLink to="/branches" className="lx-link">
            {LX_SECTORS.all}
            <Icon name="ArrowRight" />
          </ApertureLink>
        </div>
        <ul className="lx-tiles lx-tiles--4">
          {SECTORS_DATA.map((b) => (
            <SectorTile key={b.slug} b={b} clip={clips[b.slug]} />
          ))}
        </ul>
      </div>
    </section>
  );
}

function Goals() {
  const [id, setId] = useState(LX_GOALS.items[0].id);
  const g = LX_GOALS.items.find((x) => x.id === id);
  const media = GOALS.find((x) => x.id === id)?.media;
  const poster = media?.type === 'motion' ? getMotion(media.name).poster : null;
  return (
    <section id="doel" className="lx-sec" aria-labelledby="gl-title">
      <div className="lx-c">
        <h2 id="gl-title" className="lx-h2 lx-head">
          {LX_GOALS.head}
        </h2>
        <div className="lx-tabs" role="tablist" aria-label="Doelen">
          {LX_GOALS.items.map((x) => (
            <button key={x.id} type="button" role="tab" id={`tab-${x.id}`} aria-selected={x.id === id} aria-controls="gl-panel" className="lx-tab" onClick={() => setId(x.id)}>
              <Icon name={x.icon} />
              {x.tab}
            </button>
          ))}
        </div>
        <div id="gl-panel" role="tabpanel" aria-labelledby={`tab-${id}`} className="lx-goal">
          <div className="lx-goal__media">
            {poster ? <img src={poster} alt="" className="lx-media" /> : media?.type === 'still' ? <Picture name={media.name} alt="" sizes="50vw" imgClassName="lx-media" /> : null}
          </div>
          <div className="lx-goal__text">
            <p className="lx-h2">{g.claim}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function WorkCard({ w, clip, big }) {
  const ref = useRef(null);
  return (
    <li className={big ? 'lx-case lx-case--big' : 'lx-case'}>
      <ApertureLink ref={ref} to={`/cases/${w.slug}`} className="lx-case__link" data-cursor="bekijk">
        <div className="lx-case__media">
          <Clip name={clip ?? undefined} still={clip ? undefined : w.c.cover?.name} alt={w.c.cover?.alt ?? ''} play="hover" hoverRoot={ref} />
        </div>
        <h3 className={big ? 'lx-h3' : 'lx-body-l'}>{w.c.client}</h3>
      </ApertureLink>
    </li>
  );
}

function Work({ clips }) {
  return (
    <section id="werk" className="lx-sec" aria-labelledby="wk-title">
      <div className="lx-c">
        <div className="lx-head lx-head--row">
          <h2 id="wk-title" className="lx-h2">
            {LX_WORK.head}
          </h2>
          <ApertureLink to="/cases" className="lx-link">
            {LX_WORK.all}
            <Icon name="ArrowRight" />
          </ApertureLink>
        </div>
        <ul className="lx-cases">
          {WORK.map((w, i) => (
            <WorkCard key={w.slug} w={w} clip={clips[w.slug]} big={i === 0} />
          ))}
        </ul>
      </div>
    </section>
  );
}

function Together() {
  const T = LX_TOGETHER;
  const [before, after] = T.head[1].split(T.seam);
  return (
    <section id="samenwerken" className="lx-sec" aria-labelledby="tg-title">
      <div className="lx-c">
        <div className="lx-head">
          <h2 id="tg-title" className="lx-h2">
            {T.head[0]}
            <span className="lx-muted lx-block">
              {before}
              {/* De twee helften tekenen het woord via CSS (data-text), dus het staat maar één keer in de tekst. */}
              <span className="lx-seam" data-text={T.seam}>
                {T.seam}
              </span>
              {after}
            </span>
          </h2>
        </div>
        <ul className="lx-forms">
          {T.forms.map((f) => (
            <li key={f.name}>
              <Icon name={f.icon} size="tile" />
              <h3 className="lx-h3">{f.name}</h3>
            </li>
          ))}
        </ul>
        <div id="garantie" className="lx-guarantee">
          <Icon name={T.guarantee.icon} size="tile" />
          <h3 className="lx-h2">
            {T.guarantee.head[0]} <span className="lx-muted">{T.guarantee.head[1]}</span>
          </h3>
        </div>
      </div>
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
      <Reel clip={clips.reel} />
      <Proof />
      <Manifest />
      <Services />
      <Sectors clips={clips.sectors} />
      <Goals />
      <Work clips={clips.cases} />
      <Together />
    </>
  );
}

