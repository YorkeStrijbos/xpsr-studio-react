import { useEffect, useRef, useState } from 'react';
import { UNPACKED as T } from '../../data/services.ts';
import { filled } from '../../data/cases.ts';
import { prefersReducedMotion } from '../../lib/motion.js';
import '../../styles/blocks.css';

const OUT = T.outputs.filter(filled);

/*
 * "Eén draaidag, uitgepakt": een bolletje "1 draaidag" links; zodra het in beeld komt tekenen lijnen naar rechts
 * (stroke-dashoffset, 1,2 s) naar wat eruit komt. Alleen ingevulde regels. Reduced motion: lijnen staan er meteen.
 */
export default function Unpacked() {
  const ref = useRef(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setOn(true);
      return;
    }
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setOn(true), io.disconnect()), { threshold: 0.4 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  const h = 100;
  const ys = OUT.map((_, i) => ((i + 0.5) / OUT.length) * h);

  return (
    <section ref={ref} className={`up ${on ? 'is-on' : ''}`} aria-labelledby="up-title">
      <div className="container">
        <h2 id="up-title" className="head2">
          <span className="head2__a">{T.head[0]}</span>
          <span className="head2__b">{T.head[1]}</span>
        </h2>
        <div className="up__diagram">
          <span className="up__start">
            <span className="up__dot" aria-hidden="true" />
            {T.start}
          </span>
          <svg className="up__lines" viewBox={`0 0 100 ${h}`} preserveAspectRatio="none" aria-hidden="true">
            {ys.map((y, i) => (
              <path key={i} d={`M0 ${h / 2} C 45 ${h / 2}, 55 ${y}, 100 ${y}`} pathLength="1" style={{ transitionDelay: `${i * 0.12}s` }} />
            ))}
          </svg>
          <ul className="up__out">
            {OUT.map((o, i) => (
              <li key={o} style={{ transitionDelay: `${0.9 + i * 0.12}s` }}>
                {o}
              </li>
            ))}
          </ul>
        </div>
        <p className="up__after">{T.after}</p>
      </div>
    </section>
  );
}
