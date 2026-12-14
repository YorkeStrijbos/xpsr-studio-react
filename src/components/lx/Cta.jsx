import Btn from '../Btn.jsx';
import { LX_CTA } from '../../content/home-licht.js';
import { CTA_PRIMARY } from '../../config/cta.js';

/** Afsluiter van het lichte thema: rood, full-bleed, kop, witte knop en één kleine regel. */
export default function Cta() {
  return (
    <section className="lx-cta" aria-labelledby="cta-title">
      <h2 id="cta-title" className="lx-h2">
        {LX_CTA.head}
      </h2>
      <Btn to={CTA_PRIMARY.href} className="btn--white">
        {CTA_PRIMARY.label}
      </Btn>
      <p className="lx-small lx-cta__line">
        {LX_CTA.line.map((t, i) => (
          <span key={t} className={i ? 'lx-sep' : undefined}>
            {t}
          </span>
        ))}
      </p>
    </section>
  );
}
