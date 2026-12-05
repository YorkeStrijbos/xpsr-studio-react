import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { LoopVideo, Picture } from '../Media.jsx';
import { useOpenReel } from '../Reel.jsx';
import Btn from '../Btn.jsx';
import Head2 from './Head2.jsx';
import JsonLd from '../JsonLd.jsx';
import { REEL as T } from '../../content/home.js';
import { COMPARE, DEMO, REELS, REEL_FOR_SECTOR, SOCIAL } from '../../config/reels.js';
import { useSector } from '../../lib/sector.jsx';
import { filled } from '../../data/cases.ts';
import { getMotion } from '../../lib/media.js';
import { video } from '../../lib/schema.js';
import { gsap, prefersReducedMotion } from '../../lib/motion.js';
import { revealHeads, riseIn } from '../../motion/clean.js';

const CLIP = 'reel-boterlap-tafel';
const m = getMotion(CLIP);

// Demo-data alleen in development met ?demo=1 (zie config/reels.js).
const demo = import.meta.env.DEV && typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('demo');
const startOf = (r) => (demo && r.id in DEMO.starts ? DEMO.starts[r.id] : r.start);
const playable = (r) => !!r.src || typeof startOf(r) === 'number' || (typeof startOf(r) === 'string' && filled(startOf(r)));
const CHIPS = [...REELS.filter(playable), ...((demo ? DEMO.social : SOCIAL).length ? [{ id: 'social', label: 'Social' }] : [])];
const FEED = demo ? DEMO.social : SOCIAL;
const PAIRS = demo ? DEMO.compare : COMPARE;

/** Telefoonframe met een verticale feed (scroll-snap). Video's spelen muted zodra ze in beeld zijn. */
function Phone() {
  const ref = useRef(null);
  useEffect(() => {
    const vids = ref.current.querySelectorAll('video');
    const io = new IntersectionObserver((es) => es.forEach((e) => (e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause())), { root: ref.current, threshold: 0.6 });
    vids.forEach((v) => io.observe(v));
    return () => io.disconnect();
  }, []);
  return (
    <div className="rl__phone">
      <div ref={ref} className="rl__feed" tabIndex={0} aria-label="Social reels">
        {FEED.map((f, i) => {
          const fm = f.motion ? getMotion(f.motion) : { mp4: f.src, poster: f.poster };
          return (
            <div key={i} className="rl__slide">
              <video src={fm.mp4} poster={fm.poster} muted loop playsInline preload="metadata" aria-label={f.alt} />
            </div>
          );
        })}
      </div>
    </div>
  );
}

/** Ruw vs. XPSR: sleepbare vergelijking, met muis, touch en pijltjestoetsen. */
function Compare({ pair }) {
  const [pos, setPos] = useState(50);
  const box = useRef(null);
  const drag = (e) => {
    const r = box.current.getBoundingClientRect();
    setPos(Math.max(0, Math.min(100, ((e.clientX - r.left) / r.width) * 100)));
  };
  return (
    <div
      ref={box}
      className="cmp"
      style={{ '--pos': `${pos}%` }}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        drag(e);
      }}
      onPointerMove={(e) => e.buttons && drag(e)}
    >
      <Picture name={pair.final} alt={`${pair.alt}, eindresultaat`} sizes="100vw" imgClassName="cmp__img" />
      <div className="cmp__raw">
        <Picture name={pair.raw} alt={`${pair.alt}, ruw camerabeeld`} sizes="100vw" imgClassName={`cmp__img ${demo ? 'cmp__img--demo' : ''}`} />
      </div>
      <span className="lbl cmp__tag cmp__tag--l">Ruw</span>
      <span className="lbl cmp__tag cmp__tag--r">XPSR</span>
      <span
        className="cmp__handle"
        role="slider"
        tabIndex={0}
        aria-label="Vergelijk ruw en XPSR"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(pos)}
        onKeyDown={(e) => {
          const step = e.shiftKey ? 10 : 2;
          if (e.key === 'ArrowLeft') setPos((p) => Math.max(0, p - step));
          if (e.key === 'ArrowRight') setPos((p) => Math.min(100, p + step));
        }}
      />
    </div>
  );
}

/*
 * Showreel: kop en tekst, daarna de reelkaart die tijdens het scrollen van de insetkaart naar schermvullend groeit
 * (clip-path, gekoppeld aan de scroll). Daarna verschijnen de chips. Een chip springt naar het hoofdstuk van die
 * sector; Social toont een telefoonframe. Onder de speler "Ruw vs. XPSR". Chips zonder bron of starttijd en
 * blokken zonder data zijn verborgen. De gekozen sector zet de bijpassende chip actief.
 */
export default function Statement({ chip: forced }) {
  const root = useRef(null);
  const vid = useRef(null);
  const openReel = useOpenReel();
  const { sector } = useSector();
  const [chip, setChip] = useState('alles');

  // Sector kiest de chip (als die zichtbaar is).
  useEffect(() => {
    const want = forced ?? REEL_FOR_SECTOR[sector] ?? 'alles';
    if (CHIPS.some((c) => c.id === want)) setChip(want);
  }, [sector, forced]);

  // Chip: naar de starttijd in de hoofdreel.
  useEffect(() => {
    const r = REELS.find((x) => x.id === chip);
    const t = r && startOf(r);
    if (vid.current && typeof t === 'number') vid.current.currentTime = t;
  }, [chip]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      revealHeads(root.current);
      riseIn('.ch-statement__side > *', '.ch-statement__side');
      if (prefersReducedMotion()) return;
      // Van insetkaart (8px van de rand, radius 20, 16:9) naar schermvullend.
      const stage = root.current.querySelector('.rl__stage');
      const start = () => {
        const w = window.innerWidth - 16;
        const h = Math.min(window.innerHeight, (w * 9) / 16);
        const y = Math.max(0, (window.innerHeight - h) / 2);
        return `inset(${y}px 8px ${y}px 8px round 20px)`;
      };
      gsap
        .timeline({ scrollTrigger: { trigger: stage, start: 'top top', end: '+=90%', pin: true, scrub: 0.4, invalidateOnRefresh: true } })
        .fromTo(stage, { clipPath: start }, { clipPath: 'inset(0px 0px 0px 0px round 0px)', ease: 'none', duration: 1 })
        .fromTo('.rl__chips, .ch-reel__pill', { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.25 }, 0.8);
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="reel" className="ch-section ch-statement" aria-labelledby="st-title">
      <JsonLd data={video({ name: 'XPSR showreel', description: T.body, contentUrl: m.mp4, thumbnailUrl: m.poster })} />
      <div className="container ch-split">
        <div>
          <p className="lbl ch-eyebrow">{T.label}</p>
          <Head2 id="st-title" lines={T.head} />
        </div>
        <div className="ch-statement__side">
          <p className="ch-body">{T.body}</p>
          <Btn variant="secondary" onClick={openReel}>
            {T.button}
          </Btn>
        </div>
      </div>

      <div className="rl__stage" data-cursor="kijk">
        {chip === 'social' ? (
          <Phone />
        ) : (
          <LoopVideo ref={vid} name={CLIP} className="ch-reel__video" label="reel" />
        )}
        {CHIPS.length > 1 && (
          <div className="rl__chips" role="group" aria-label="Kies een reel">
            {CHIPS.map((c) => (
              <button key={c.id} type="button" className={`rl__chip ${chip === c.id ? 'is-on' : ''}`} aria-pressed={chip === c.id} onClick={() => setChip(c.id)}>
                {c.label}
              </button>
            ))}
          </div>
        )}
        <button type="button" className="ch-reel__pill" onClick={openReel}>
          <svg viewBox="0 0 10 12" aria-hidden="true">
            <path d="M0 0l10 6-10 6z" fill="currentColor" />
          </svg>
          {T.button}
        </button>
      </div>

      {PAIRS.length > 0 && (
        <div className="container rl__compare">
          {PAIRS.map((p, i) => (
            <Compare key={i} pair={p} />
          ))}
        </div>
      )}
    </section>
  );
}
