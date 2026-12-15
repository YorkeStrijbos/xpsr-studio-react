import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ApertureLink } from '../components/Aperture.jsx';
import { useOpenReel } from '../components/Reel.jsx';
import Btn from '../components/Btn.jsx';
import Picker from '../components/Picker.jsx';
import JsonLd from '../components/JsonLd.jsx';
import Clip from '../components/lx/Clip.jsx';
import Icon from '../components/lx/Icon.jsx';
import { LX_CASES, LX_GOALS, LX_HERO, LX_PROOF, LX_SECTORS, LX_SERVICES } from '../content/home-licht.js';
import { CTA_PRIMARY } from '../config/cta.js';
import { SHOWREEL_VIMEO } from '../config/media.ts';
import { SECTORS, useSector } from '../lib/sector.jsx';
import { SECTORS_DATA } from '../data/sectors.ts';
import { CASE_TILES } from '../data/cases.ts';
import { organization } from '../lib/schema.js';
import { usePageTitle } from '../lib/usePageTitle.js';
import { scrollToElement } from '../lib/scroll.js';
import { prefersReducedMotion, useReducedMotion } from '../lib/motion.js';
import CursorPreview, { hidePreview, showPreview } from '../components/lx/CursorPreview.jsx';
import '../styles/lx.css';

/*
 * Homepage van het lichte thema (15 december): hero (de showreel van Vimeo, klikbaar voor geluid), cases (vierkante
 * tegels), cijfers en diensten (typografische index) in één smalle kolom, branches (één zin), "Ik wil [doel]." met
 * clip; de rode afsluiter en de footerkaart
 * staan in Footer.jsx. Diensten en branches tonen bij hover een clip die de cursor volgt (lx/CursorPreview.jsx).
 * Maten, radii en marges komen uit de tokens in src/styles/theme-light.css. Elke clip staat hooguit één keer op de
 * pagina; wie geen clip meer over heeft toont een still.
 * xpsr_Dark gebruikt deze pagina niet (zie pages/Home.jsx).
 */

const fmt = (v) => new Intl.NumberFormat('nl-NL').format(v);

/*
 * De showreel als achtergrond: eerst het posterframe (de LCP), de Vimeo-speler pas als de pagina geladen is. Hij
 * loopt van 5 s tot het einde min 5 s (SHOWREEL_VIMEO.trim), via de postMessage-API van Vimeo: bij elke voortgang
 * (playProgress) voorbij het eind terug naar het begin. Zichtbaar zodra hij voorbij het begin speelt. Schaalt als object-fit: cover.
 * Reduced motion: alleen het posterframe.
 */
function VimeoBackground() {
  const reduced = useReducedMotion();
  const frame = useRef(null);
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

  useEffect(() => {
    if (!mount) return;
    const { trim } = SHOWREEL_VIMEO;
    let subscribed = false;
    const send = (method, value) => frame.current?.contentWindow?.postMessage(JSON.stringify(value === undefined ? { method } : { method, value }), 'https://player.vimeo.com');
    // Het "ready"-bericht kan al voorbij zijn: aanmelden tot de eerste voortgang binnenkomt.
    const subscribe = () => {
      send('addEventListener', 'playProgress');
      send('setCurrentTime', trim);
    };
    const retry = setInterval(() => (subscribed ? clearInterval(retry) : subscribe()), 500);
    const onMessage = (e) => {
      if (e.origin !== 'https://player.vimeo.com' || e.source !== frame.current?.contentWindow) return;
      let msg;
      try {
        msg = typeof e.data === 'string' ? JSON.parse(e.data) : e.data;
      } catch {
        return;
      }
      if (msg.event === 'ready') subscribe();
      // Vimeo meldt de voortgang als "playProgress" (de nieuwere naam is "timeupdate").
      if (msg.event === 'playProgress' || msg.event === 'timeupdate') {
        subscribed = true;
        const { seconds, duration } = msg.data ?? {};
        if (seconds < trim - 0.5 || (duration && seconds >= duration - trim)) send('setCurrentTime', trim);
        else setShown(true);
      }
    };
    window.addEventListener('message', onMessage);
    return () => {
      clearInterval(retry);
      window.removeEventListener('message', onMessage);
    };
  }, [mount]);

  return (
    <div className="lx-vimeo" aria-hidden="true">
      <img src={SHOWREEL_VIMEO.poster} alt="" className="lx-media" fetchPriority="high" />
      {mount && (
        <iframe
          ref={frame}
          className={`lx-vimeo__frame ${shown ? 'is-on' : ''}`}
          src={SHOWREEL_VIMEO.background(SHOWREEL_VIMEO.id)}
          title={SHOWREEL_VIMEO.title}
          allow="autoplay; fullscreen; picture-in-picture"
          tabIndex={-1}
        />
      )}
    </div>
  );
}

function Hero() {
  const { sector, setSector } = useSector();
  const openReel = useOpenReel();
  return (
    <section className="lx-hero" aria-labelledby="hero-title">
      <div className="lx-hero__card">
        <VimeoBackground />
        <div className="lx-hero__shade" aria-hidden="true" />
        {/* Het hele beeld is klikbaar: speelt de showreel af met geluid. */}
        <button type="button" className="lx-hero__hit" onClick={openReel} aria-label={LX_HERO.sound} />
        <div className="lx-hero__text">
          <p className="lx-label lx-hero__label">
            {LX_HERO.labelBefore} <Picker value={sector} options={SECTORS} onChange={setSector} label="Kies je sector" />
          </p>
          <h1 id="hero-title" className="lx-display">
            {LX_HERO.heads[sector] ?? LX_HERO.head}
          </h1>
          <div className="lx-hero__cta">
            <Btn to={CTA_PRIMARY.href}>{CTA_PRIMARY.label}</Btn>
            <Btn variant="secondary" onClick={openReel} className="lx-hero__reel">
              {LX_HERO.full}
            </Btn>
          </div>
        </div>
      </div>
    </section>
  );
}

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

/** Diensten als typografische index: nummer, naam groot, hairlines. Hover (desktop): naam schuift op en de clip volgt de cursor. */
function Services() {
  return (
    <section id="wat-we-doen" className="lx-sec" aria-labelledby="wd-title">
      <div className="lx-c">
        <h2 id="wd-title" className="lx-h2 lx-head">
          {LX_SERVICES.head}
        </h2>
        <ol className="lx-index">
          {LX_SERVICES.rows.map((r, i) => (
            <li key={r.name}>
              <ApertureLink to={r.to} className="lx-index__row" onPointerEnter={() => showPreview(r.clip)} onPointerLeave={hidePreview}>
                <span className="lx-index__nr">{String(i + 1).padStart(2, '0')}</span>
                <span className="lx-index__name">{r.name}</span>
                <span className="lx-index__subs">{r.subs}</span>
              </ApertureLink>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Branches als één zin; elk branchewoord is een link. Hover: volle kleur, rode onderstreping en (als er een clip is) de preview. */
function Sectors() {
  const n = LX_SECTORS.words.length;
  return (
    <section id="branches" className="lx-sec" aria-label="Branches">
      <div className="lx-c">
      <p className="lx-sentence">
        {LX_SECTORS.before}{' '}
        {LX_SECTORS.words.map(([word, slug], i) => (
          <span key={slug}>
            <ApertureLink
              to={`/branches/${slug}`}
              className="lx-sentence__link"
              onPointerEnter={() => showPreview(SECTORS_DATA.find((b) => b.slug === slug)?.media?.motion ?? null)}
              onPointerLeave={hidePreview}
            >
              {word}
            </ApertureLink>
            {i < n - 2 ? ', ' : i === n - 2 ? ' en ' : '.'}
          </span>
        ))}
      </p>
      </div>
    </section>
  );
}

/** "Ik wil [doel]." met een dropdown; daaronder de clip van dat doel met één regel en de knop. Alleen doelen met een clip. */
const GOAL_ITEMS = LX_GOALS.items.filter((g) => g.clip);
function Goals() {
  const [id, setId] = useState(GOAL_ITEMS[0].id);
  const g = GOAL_ITEMS.find((x) => x.id === id);
  return (
    <section id="doel" className="lx-sec" aria-labelledby="gl-title">
      <div className="lx-c">
        <h2 id="gl-title" className="lx-h2 lx-goal__head">
          {LX_GOALS.before} <Picker value={id} options={GOAL_ITEMS.map((x) => ({ key: x.id, label: x.phrase }))} onChange={setId} label="Kies je doel" />.
        </h2>
        <div className="lx-goal__stage">
          <Clip key={g.id} name={g.clip} alt="" />
          <div className="lx-goal__over">
            <p className="lx-body-l">{g.line}</p>
            <Btn to={`${CTA_PRIMARY.href}&doel=${g.id}`}>{CTA_PRIMARY.label}</Btn>
          </div>
        </div>
      </div>
    </section>
  );
}

/*
 * Cases direct onder de hero: vierkante tegels (4, 6 of 8; kolommen per schermbreedte, nooit een losse tegel; vanaf
 * 1600px onder elkaar en groot, 16:9). Alleen cases
 * met vrijgegeven beeld (CASE_TILES in src/data/cases.ts); de branche van de hero staat vooraan. Op de tegel alleen
 * het resultaat (als dat er echt is) en branche · categorie; de klant staat in de aria-label.
 * Mobiel: een horizontale rij met scroll-snap.
 */
const TILES = CASE_TILES.filter((t) => t.video || t.poster);
const fitCount = (n) => (n >= 8 ? 8 : n >= 6 ? 6 : n >= 4 ? 4 : n);

function CaseTile({ t }) {
  const ref = useRef(null);
  return (
    <li className="lx-ct">
      <ApertureLink ref={ref} to={`/cases/${t.slug}`} className="lx-ct__link" data-cursor="bekijk" aria-label={`${t.client}: ${t.category}`}>
        <Clip name={t.video ?? undefined} still={t.video ? undefined : t.poster} alt="" play="hover" hoverRoot={ref} />
        <span className="lx-ct__text" aria-hidden="true">
          {t.result && <span className="lx-ct__result">{t.result}</span>}
          <span className="lx-ct__meta">
            {t.branche}
            <span className="lx-sep">{t.category}</span>
          </span>
        </span>
      </ApertureLink>
    </li>
  );
}

function Cases() {
  const { sector } = useSector();
  const sorted = [...TILES.filter((t) => t.sector === sector), ...TILES.filter((t) => t.sector !== sector)];
  const tiles = sorted.slice(0, fitCount(sorted.length));
  // Na herschikken (andere branche) houdt scroll-snap de oude tegel vast: de rij terug naar het begin.
  const row = useRef(null);
  const order = tiles.map((t) => t.slug).join();
  useLayoutEffect(() => {
    if (row.current) row.current.scrollLeft = 0;
  }, [order]);
  return (
    <section id="werk" className="lx-cases-sec" aria-label={LX_CASES.label}>
      <div className="lx-c lx-cases-bar">
        <p className="lx-mono">{LX_CASES.label}</p>
        <ApertureLink to="/cases" className="lx-link">
          {LX_CASES.all}
          <Icon name="ArrowRight" />
        </ApertureLink>
      </div>
      {/* Kolommen per aantal en schermbreedte in lx.css (data-n), altijd zonder losse tegel. */}
      <ul ref={row} className="lx-c lx-cts" data-n={tiles.length}>
        {tiles.map((t) => (
          <CaseTile key={t.slug} t={t} />
        ))}
      </ul>
    </section>
  );
}

export default function HomeLight() {
  usePageTitle(null);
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
      <Cases />
      {/* Cijfers en diensten in één smalle kolom (max 1040px). */}
      <div className="lx-narrow">
        <Proof />
        <Services />
      </div>
      <Sectors />
      <Goals />
      <CursorPreview />
    </>
  );
}

