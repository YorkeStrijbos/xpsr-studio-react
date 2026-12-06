import Btn from '../Btn.jsx';
import FluidGlow from '../FluidGlow.jsx';
import { CTA_PRIMARY } from '../../config/cta.js';
import '../../styles/blocks.css';

/** Afsluiter: een gradiëntblok (nachtrood naar gloed) met een eigen H2 en de groene knop. */
export default function Closing({ head, href = CTA_PRIMARY.href }) {
  return (
    <section className="cl" aria-labelledby="cl-title">
      <div className="cl__card">
        <FluidGlow className="cl__glow" />
        <div className="cl__in">
          <h2 id="cl-title" className="cl__head">
            {head}
          </h2>
          <Btn to={href}>{CTA_PRIMARY.label}</Btn>
        </div>
      </div>
    </section>
  );
}
