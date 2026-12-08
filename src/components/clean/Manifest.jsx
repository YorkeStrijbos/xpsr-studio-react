import { useLayoutEffect, useRef } from 'react';
import { MANIFEST as T } from '../../content/home.js';
import { MQ, gsap } from '../../lib/motion.js';

const CUT = 0.35; // seconden tussen de woorden van het slot
const words = (text) =>
  text.split(' ').map((w, k) => (
    <span key={k} className="mf__w">
      {w}{' '}
    </span>
  ));

/*
 * Manifest: drie stellingen, één tegelijk, dan "Licht. Camera. Actie." De achtergrond is een eigen, constant bewegende
 * rood-zwarte gloed (vijf zachte vlekken die elk traag hun eigen baan volgen), los van de scroll. Een zacht verloop
 * van links (waar de tekst staat) houdt het contrast hoog zonder zichtbaar vlak.
 * Het slot speelt op tijd, niet op de scroll: zodra het voor 60% in beeld is komen de drie woorden als harde cuts
 * (350 ms ertussen). Op "Licht." bloeit de achtergrond naar crème #F6E7D2, na "Actie." verschijnt de zwarte REC-stip.
 * Desktop vastgezet (de hele sectie is hooguit vier schermen lang); mobiel een plakkende achtergrond.
 * Reduced motion: geen animatie, het slot staat er meteen (CSS).
 */
export default function Manifest() {
  const root = useRef(null);

  useLayoutEffect(() => {
    const el = root.current;
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      // Het slot als losse tijdlijn: Licht. (met de bloei naar crème), Camera., Actie., dan de REC-stip.
      const cuts = () => {
        const t = el.querySelectorAll('.mf__t');
        gsap.set([...t, '.mf__rec'], { autoAlpha: 0 });
        gsap.set('.mf__bloom', { scale: 0 });
        return gsap
          .timeline({ paused: true })
          .to('.mf__bloom', { scale: 1, duration: 0.4, ease: 'power2.out' }, 0)
          .set(t[0], { autoAlpha: 1 }, 0.01)
          .set(t[1], { autoAlpha: 1 }, CUT)
          .set(t[2], { autoAlpha: 1 }, CUT * 2)
          .set('.mf__rec', { autoAlpha: 1 }, CUT * 3);
      };
      const play = (tl, on) => (on ? tl.play() : tl.pause(0));

      mm.add(MQ.motionDesktop, () => {
        const items = gsap.utils.toArray('.mf__item', el);
        const lines = items.slice(0, -1);
        gsap.set(items, { autoAlpha: 0 });
        gsap.set(items[0], { autoAlpha: 1 });
        gsap.set(el.querySelectorAll('.mf__w'), { opacity: 0.12 });
        const end = cuts();
        // Per stelling één eenheid, het slot een halve: samen 3,5 eenheden over 250% scroll (plus het vaste scherm).
        const tl = gsap.timeline({ defaults: { ease: 'none' } });
        lines.forEach((item, i) => {
          const w = item.querySelectorAll('.mf__w');
          tl.to(w, { opacity: 1, duration: 0.5 / w.length, stagger: 0.5 / w.length }, i);
          tl.to(item, { autoAlpha: 0, duration: 0.08 }, i + 0.78).to(items[i + 1], { autoAlpha: 1, duration: 0.04 }, i + 0.86);
        });
        tl.to({}, { duration: 0.5 }, '>');
        const at = (lines.length - 1 + 0.9) / tl.duration();
        let on = false;
        gsap.timeline({
          scrollTrigger: {
            trigger: '.mf__pin',
            start: 'top top',
            end: '+=250%',
            pin: true,
            scrub: 0.4,
            onUpdate: (st) => {
              if (st.progress >= at !== on) play(end, (on = !on));
            },
          },
        }).add(tl);
      });

      // Mobiel: tekst loopt gewoon over de plakkende, constant bewegende achtergrond.
      mm.add(MQ.motionMobile, () => {
        gsap.utils.toArray('.mf__item:not(.mf__item--turn)', el).forEach((item) => {
          gsap.fromTo(item.querySelectorAll('.mf__w'), { opacity: 0.12 }, { opacity: 1, stagger: 0.06, ease: 'none', scrollTrigger: { trigger: item, start: 'top 80%', end: 'center 50%', scrub: true } });
        });
        // Het slot zodra het scherm ervan voor 60% in beeld is.
        const end = cuts();
        gsap.timeline({ scrollTrigger: { trigger: '.mf__item--turn', start: 'top 40%', onEnter: () => play(end, true), onLeaveBack: () => play(end, false) } });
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
            <li className="mf__item mf__item--turn" data-step={T.lines.length + 1}>
              <span className="mf__a mf__cuts">
                {T.turn.map((w) => (
                  <span key={w} className="mf__t">
                    {w}{' '}
                  </span>
                ))}
                <span className="mf__rec" aria-hidden="true" />
              </span>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
