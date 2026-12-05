import { useLayoutEffect, useRef } from 'react';
import { MANIFEST as T } from '../../content/home.js';
import { MQ, gsap } from '../../lib/motion.js';

const INK = '#141414';
const words = (text) =>
  text.split(' ').map((w, k) => (
    <span key={k} className="mf__w">
      {w}{' '}
    </span>
  ));

/*
 * Manifest: vier stellingen, één tegelijk, dan "Laat er licht zijn." De achtergrond is een eigen, constant bewegende
 * rood-zwarte gloed (vijf zachte vlekken die elk traag hun eigen baan volgen), los van de scroll. Een zacht verloop
 * van links (waar de tekst staat) houdt het contrast hoog zonder zichtbaar vlak.
 * Alleen het slot hangt aan de scroll: een bloei vanuit het midden naar licht #F6E7D2, de tekst gaat mee naar
 * #141414, zodat de pagina doorloopt in "Wat we doen". Desktop vastgezet; mobiel een plakkende achtergrond.
 */
export default function Manifest() {
  const root = useRef(null);

  useLayoutEffect(() => {
    const el = root.current;
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      // Slot: bloei naar licht, de tekst gaat mee naar #141414.
      const turn = (tl, at) =>
        tl
          .fromTo('.mf__bloom', { scale: 0 }, { scale: 1, duration: 0.7, ease: 'power2.in' }, at)
          .fromTo('.mf__item--turn .mf__w', { color: '#EDE8DF' }, { color: INK, duration: 0.3, immediateRender: false }, at + 0.3);

      mm.add(MQ.motionDesktop, () => {
        const items = gsap.utils.toArray('.mf__item', el);
        gsap.set(items, { autoAlpha: 0 });
        gsap.set(items[0], { autoAlpha: 1 });
        gsap.set(el.querySelectorAll('.mf__w'), { opacity: 0.12 });
        const tl = gsap.timeline({ defaults: { ease: 'none' } });
        items.forEach((item, i) => {
          const w = item.querySelectorAll('.mf__w');
          tl.to(w, { opacity: 1, duration: 0.5 / w.length, stagger: 0.5 / w.length }, i);
          if (i < items.length - 1) tl.to(item, { autoAlpha: 0, duration: 0.08 }, i + 0.78).to(items[i + 1], { autoAlpha: 1, duration: 0.08 }, i + 0.86);
        });
        turn(tl, items.length - 1 + 0.25);
        tl.to({}, { duration: 0.2 }, '>');
        gsap.timeline({ scrollTrigger: { trigger: '.mf__pin', start: 'top top', end: `+=${items.length * 60}%`, pin: true, scrub: 0.4 } }).add(tl);
      });

      // Mobiel: tekst loopt gewoon over de plakkende, constant bewegende achtergrond.
      mm.add(MQ.motionMobile, () => {
        gsap.utils.toArray('.mf__item', el).forEach((item) => {
          gsap.fromTo(item.querySelectorAll('.mf__w'), { opacity: 0.12 }, { opacity: 1, stagger: 0.06, ease: 'none', scrollTrigger: { trigger: item, start: 'top 80%', end: 'center 50%', scrub: true } });
        });
        // Het slot op het moment dat het in beeld komt.
        turn(gsap.timeline({ scrollTrigger: { trigger: '.mf__item--turn', start: 'top 75%', end: 'center 50%', scrub: 0.4 } }), 0);
      });
    }, el);
    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section ref={root} id="manifest" className="mf" aria-labelledby="mf-title">
      <div className="mf__pin">
        <div className="mf__bg" aria-hidden="true">
          <span className="mf__field" aria-hidden="true">
            <span className="mf__blob mf__blob--wine" />
            <span className="mf__blob mf__blob--crimson" />
            <span className="mf__blob mf__blob--ember" />
            <span className="mf__blob mf__blob--night" />
            <span className="mf__blob mf__blob--amber" />
          </span>
          <span className="mf__read" />
          <span className="mf__bloom" />
          <span className="fx-grain" />
        </div>
        <div className="mf__content container">
          <h2 id="mf-title" className="lbl mf__label">
            {T.label}
          </h2>
          <ol className="mf__list">
            {T.lines.map(([a, b], i) => (
              <li key={a} className="mf__item" data-step={i + 1}>
                <span className="mf__a">{words(a)}</span>
                <span className="mf__b">{words(b)}</span>
              </li>
            ))}
            <li className="mf__item mf__item--turn" data-step="5">
              <span className="mf__a">{words(T.turn)}</span>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
