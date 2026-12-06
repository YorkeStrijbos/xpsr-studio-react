import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { LoopVideo, Picture } from '../Media.jsx';
import Btn from '../Btn.jsx';
import Picker from '../Picker.jsx';
import { GOALS as T } from '../../content/home.js';
import { goalsFor } from '../../config/goals.js';
import { CTA_PRIMARY } from '../../config/cta.js';
import { useSector } from '../../lib/sector.jsx';
import { gsap, prefersReducedMotion } from '../../lib/motion.js';
import { riseIn } from '../../motion/clean.js';

const LAST = 'xpsr-doel'; // laatste keuze, voor het formulier
const GoalTitle = ({ as: Tag, ...rest }) => <Tag {...rest} />;

/*
 * Kies je doel. De kop is een zin met een keuzemenu: "Ik wil [meer sollicitaties ▾]." (listbox, toetsenbord,
 * op mobiel een sheet). Tot de eerste interactie wisselt het doel elke 2,5 s, niet bij reduced motion.
 * Het paneel: clip of alleen het verloop, stelling, alinea, "Dit zit erin", "Past bij", de primaire knop met
 * ?doel=..., en knoppen voor vorige en volgende. De volgorde van de doelen hangt af van de gekozen sector.
 */
export default function Goals({ intro }) {
  const root = useRef(null);
  const { sector } = useSector();
  const goals = goalsFor(sector);
  const [id, setId] = useState(goals[0].id);
  const [touched, setTouched] = useState(false);
  const i = Math.max(0, goals.findIndex((g) => g.id === id));
  const g = goals[i];

  // Andere sector: begin bij het eerste doel van die sector.
  useEffect(() => {
    if (!touched) setId(goalsFor(sector)[0].id);
  }, [sector, touched]);

  // Automatisch wisselen tot de eerste interactie, alleen als de sectie in beeld is.
  useEffect(() => {
    if (touched || prefersReducedMotion()) return;
    let visible = false;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(root.current);
    const t = setInterval(() => visible && setId((cur) => goals[(goals.findIndex((x) => x.id === cur) + 1) % goals.length].id), 2500);
    return () => {
      clearInterval(t);
      io.disconnect();
    };
  }, [touched, goals]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => riseIn('.gl__head > *', '.gl__head'), root);
    return () => ctx.revert();
  }, []);

  const pick = (next) => {
    setTouched(true);
    setId(next);
    try {
      localStorage.setItem(LAST, next);
    } catch {
      /* geen opslag */
    }
  };
  const step = (d) => pick(goals[(i + d + goals.length) % goals.length].id);

  return (
    <section ref={root} id="doel" className="ch-section gl" aria-labelledby={intro ? 'gl-intro' : 'gl-title'} onPointerDown={() => setTouched(true)} onFocusCapture={() => setTouched(true)}>
      <div className="container gl__head">
        {/* Met intro (bijvoorbeeld op /diensten) is dat de kop en wordt de zin eronder een H3. */}
        {intro && (
          <h2 id="gl-intro" className="head2 gl__intro">
            <span className="head2__a">{intro}</span>
          </h2>
        )}
        <GoalTitle as={intro ? 'h3' : 'h2'} id="gl-title" className="head2 gl__title">
          <span className="head2__a">
            {T.before}{' '}
            <Picker value={g.id} options={goals.map((x) => ({ key: x.id, label: x.phrase }))} onChange={pick} onInteract={() => setTouched(true)} label="Kies je doel" />
            .
          </span>
          <span className="head2__b">{T.sub}</span>
        </GoalTitle>
      </div>

      <div className="ch-card gl__stage" data-cursor={g.media?.type === 'motion' ? 'kijk' : undefined}>
        {goals.map((x) => (
          <div key={x.id} className={`gl__panel gl__panel--${x.tone} ${x.id === g.id ? 'is-on' : ''}`} aria-hidden={x.id !== g.id || undefined}>
            {x.media && (
              <div className="gl__media" aria-hidden="true">
                {x.media.type === 'motion' ? (
                  <LoopVideo name={x.media.name} className="gl__img" active={x.id === g.id} toggle={false} label={x.media.alt} />
                ) : (
                  <Picture name={x.media.name} alt="" sizes="100vw" imgClassName="gl__img" />
                )}
              </div>
            )}
            <span className={`gl__tone ${x.media ? '' : 'gl__tone--solo'}`} aria-hidden="true" />
            {x.tone === 'lancering' && <span className="gl__flash" aria-hidden="true" />}
            <span className="fx-grain" aria-hidden="true" />
          </div>
        ))}

        <div className="gl__body" aria-live="polite">
          <h3 key={g.id} className="gl__claim">
            {g.claim}
          </h3>
          <p className="gl__text">{g.text}</p>
          <dl className="gl__meta">
            <div>
              <dt className="lbl">{T.inside}</dt>
              <dd>{g.inside.join(' · ')}</dd>
            </div>
            <div>
              <dt className="lbl">{T.fits}</dt>
              <dd>{g.fits}</dd>
            </div>
          </dl>
          <div className="gl__actions">
            <Btn to={`${CTA_PRIMARY.href}&doel=${g.id}`} onClick={() => pick(g.id)}>
              {CTA_PRIMARY.label}
            </Btn>
            <span className="gl__nav">
              <button type="button" className="gl__step" aria-label={T.prev} onClick={() => step(-1)}>
                ←
              </button>
              <button type="button" className="gl__step" aria-label={T.next} onClick={() => step(1)}>
                →
              </button>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
