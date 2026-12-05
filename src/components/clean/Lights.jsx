import { useLayoutEffect, useRef } from 'react';
import { LIGHTS } from '../../content/home.js';
import { MQ, gsap } from '../../lib/motion.js';

const INK = '#141414';
const words = (text) =>
  text.split(' ').map((w, k) => (
    <span key={k} className="ch-lights__w">
      {w}{' '}
    </span>
  ));

/*
 * Lichten aan. Desktop: vastgezet tijdens het scrollen, drie regels in twee tinten, één tegelijk; de woorden komen
 * binnen van grijs naar hun kleur. Dan het slot, groot en off-white. Daarna gaat de achtergrond in één vloeiende
 * overgang van zwart naar crème en de tekst naar #141414: de pagina wordt licht richting "Wat we doen".
 * Mobiel: geen pin, regels onder elkaar; het crème komt op bij het slot. Reduced motion: alles in eindstand.
 */
export default function Lights() {
  const root = useRef(null);

  useLayoutEffect(() => {
    const el = root.current;
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add(MQ.motionDesktop, () => {
        const items = gsap.utils.toArray('.ch-lights__item', el);
        gsap.set(items, { autoAlpha: 0 });
        gsap.set(items[0], { autoAlpha: 1 });
        gsap.set(el.querySelectorAll('.ch-lights__w'), { opacity: 0.12 });
        const tl = gsap.timeline({ defaults: { ease: 'none' } });
        items.forEach((item, i) => {
          const w = item.querySelectorAll('.ch-lights__w');
          tl.to(w, { opacity: 1, duration: 0.5 / w.length, stagger: 0.5 / w.length }, i);
          if (i < items.length - 1) tl.to(item, { autoAlpha: 0, duration: 0.08 }, i + 0.78).to(items[i + 1], { autoAlpha: 1, duration: 0.08 }, i + 0.86);
        });
        // Licht aan: zwart naar crème, tekst naar #141414.
        const end = items.length - 1 + 0.6;
        tl.to('.ch-lights__bg', { opacity: 1, duration: 0.4, ease: 'power1.inOut' }, end)
          .to('.ch-lights__item--turn .ch-lights__w', { color: INK, duration: 0.4, ease: 'power1.inOut' }, end)
          .to({}, { duration: 0.2 });
        gsap.timeline({ scrollTrigger: { trigger: '.ch-lights__pin', start: 'top top', end: `+=${items.length * 55}%`, pin: true, scrub: 0.4 } }).add(tl);
      });

      mm.add(MQ.motionMobile, () => {
        gsap.utils.toArray('.ch-lights__item', el).forEach((item) => {
          gsap.fromTo(item.querySelectorAll('.ch-lights__w'), { opacity: 0.12 }, { opacity: 1, stagger: 0.08, ease: 'none', scrollTrigger: { trigger: item, start: 'top 80%', end: 'center 50%', scrub: true } });
        });
        const turn = { trigger: '.ch-lights__item--turn', start: 'top 60%', end: 'bottom 40%', scrub: true };
        gsap.to('.ch-lights__bg', { opacity: 1, ease: 'none', scrollTrigger: turn });
        gsap.to('.ch-lights__item--turn .ch-lights__w', { color: INK, ease: 'none', scrollTrigger: turn });
      });
    }, el);
    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section ref={root} className="ch-lights" aria-labelledby="lights-title">
      <h2 id="lights-title" className="sr-only">
        {LIGHTS.turn}
      </h2>
      <div className="ch-lights__pin">
        <div className="ch-lights__bg" aria-hidden="true" />
        <ol className="ch-lights__list container">
          {LIGHTS.lines.map(([a, b]) => (
            <li key={a} className="ch-lights__item">
              <span className="head2__a">{words(a)}</span>
              <span className="head2__b">{words(b)}</span>
            </li>
          ))}
          <li className="ch-lights__item ch-lights__item--turn">
            <span className="head2__a">{words(LIGHTS.turn)}</span>
          </li>
        </ol>
      </div>
    </section>
  );
}
