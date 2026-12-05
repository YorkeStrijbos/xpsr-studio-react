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
 * Manifest: vier stellingen, één tegelijk, dan "Laat er licht zijn." Het verloop hoort bij de scrollvoortgang:
 * zwart, een karmijn gloed linksonder, de gloed groeit met rood in de kern en een tweede gloed rechtsboven, gloed en
 * amber vullen de onderste helft, warm en vol (met een donker vlak achter de tekst voor contrast), en bij het slot
 * een bloei vanuit het midden naar licht #F6E7D2. De tekst gaat dan mee naar #141414. Lagen: gestapelde
 * radial-gradients waarvan alleen opacity en transform bewegen (geen blur). Korrel erover tegen banding.
 * Desktop vastgezet; mobiel een plakkende achtergrond onder de tekst; reduced motion per stelling een vaste stand.
 */
export default function Manifest() {
  const root = useRef(null);

  useLayoutEffect(() => {
    const el = root.current;
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      // De verloop-tijdlijn: per stelling één eenheid (0 tot 4), slot op 4.
      const bg = (withTurn = true) => {
        const tl = gsap
          .timeline({ defaults: { ease: 'power1.inOut' } })
          .fromTo('.mf__l1', { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.6 }, 0)
          .to('.mf__l1', { scale: 1.4, duration: 0.6 }, 1)
          .fromTo('.mf__l2', { opacity: 0, scale: 0.7 }, { opacity: 0.9, scale: 1, duration: 0.6 }, 1)
          .fromTo('.mf__l3', { opacity: 0 }, { opacity: 0.55, duration: 0.6 }, 1)
          .fromTo('.mf__l4', { opacity: 0, yPercent: 20 }, { opacity: 0.85, yPercent: 0, duration: 0.6 }, 2)
          .fromTo('.mf__shield', { opacity: 0 }, { opacity: 1, duration: 0.6 }, 2)
          .to('.mf__l4', { opacity: 1, scale: 1.15, duration: 0.6 }, 3)
          .to('.mf__l2', { scale: 1.35, duration: 0.6 }, 3)
          .to('.mf__l3', { opacity: 0.85, duration: 0.6 }, 3);
        if (withTurn) turn(tl, 4.25);
        return tl;
      };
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
        tl.add(bg(), 0).to({}, { duration: 0.2 }, '>');
        gsap.timeline({ scrollTrigger: { trigger: '.mf__pin', start: 'top top', end: `+=${items.length * 60}%`, pin: true, scrub: 0.4 } }).add(tl);
      });

      // Mobiel: tekst loopt gewoon, de plakkende achtergrond volgt de voortgang van de hele sectie.
      mm.add(MQ.motionMobile, () => {
        gsap.utils.toArray('.mf__item', el).forEach((item) => {
          gsap.fromTo(item.querySelectorAll('.mf__w'), { opacity: 0.12 }, { opacity: 1, stagger: 0.06, ease: 'none', scrollTrigger: { trigger: item, start: 'top 80%', end: 'center 50%', scrub: true } });
        });
        // Stellingen 1 tot 4 over de lengte van de lijst, het slot apart op het moment dat het in beeld komt.
        gsap.timeline({ scrollTrigger: { trigger: el, start: 'top top', endTrigger: '.mf__item--turn', end: 'top 85%', scrub: 0.4 } }).add(bg(false));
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
          <span className="mf__layer mf__l1" />
          <span className="mf__layer mf__l2" />
          <span className="mf__layer mf__l3" />
          <span className="mf__layer mf__l4" />
          <span className="mf__layer mf__shield" />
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
