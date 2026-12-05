import { useLocation } from 'react-router-dom';
import { ApertureLink } from './Aperture.jsx';
import { CONTACT } from '../data/site.js';
import { CLOSING, FOOTER } from '../content/home.js';
import { CTA_PRIMARY } from '../config/cta.js';
import { BRANCHES } from '../content/branches.js';
import { filled } from '../data/cases.js';
import FluidGlow from './FluidGlow.jsx';
import '../styles/footer.css';

const SOCIAL_ICONS = {
  Instagram: 'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM17.5 6.5h.01',
  LinkedIn: 'M4 9h4v11H4zM6 4.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM11 9h3.8v1.6c.6-1 1.8-1.9 3.6-1.9 3 0 3.6 2 3.6 4.6V20h-4v-5.8c0-1.4 0-3-1.9-3s-2.1 1.4-2.1 2.9V20h-4z',
  TikTok: 'M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3c.5 2.6 2.3 4.3 5 4.5',
};

/*
 * Slot-CTA en footer op zwart dat naar onderen overgaat in een vloeiende, bewegende rood-zwarte gloed (FluidGlow)
 * met lichte korrel. Links op zwart het label en de kop, rechts microcopy en knoppen. Daaronder, zonder kaders en in
 * witte tekst op de gloed: links de sitemap, rechts het woordmerk en de juridische regel.
 */
export default function Footer() {
  // Op /contact staat het formulier al: daar geen slot-CTA.
  const { pathname } = useLocation();
  const showClosing = pathname !== '/contact';
  const legal = FOOTER.legal.filter((l) => filled(l.to));

  return (
    <footer className="ft">
      <FluidGlow className="ft__glow" />

      {showClosing && (
        <div className="container ft__closing">
          <div>
            <p className="lbl">{CLOSING.label}</p>
            <h2 className="ft__head">
              {CLOSING.head[0]}
              <span className="ft__head-b">{CLOSING.head[1]}</span>
            </h2>
          </div>
          <div className="ft__ask">
            <p>{CTA_PRIMARY.microcopy}</p>
            <div className="ft__buttons">
              <ApertureLink to={CTA_PRIMARY.href} className="btn btn--primary">
                {CTA_PRIMARY.label}
              </ApertureLink>
              <a href={CLOSING.call.href} className="btn">
                {CLOSING.call.label}
              </a>
            </div>
          </div>
        </div>
      )}

      <div className="ft__panels">
        <div className="ft__panel ft__panel--map">
          <div className="ft__cols">
            <div>
              <p className="lbl">Diensten</p>
              <ul>
                {FOOTER.services.map((s) => (
                  <li key={s.label}>
                    <ApertureLink to={s.to}>{s.label}</ApertureLink>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="lbl">Branches</p>
              <ul>
                {BRANCHES.map((b) => (
                  <li key={b.slug}>
                    <ApertureLink to={`/branche/${b.slug}`}>{b.name}</ApertureLink>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="lbl">Studio</p>
              <ul>
                {FOOTER.studio.map((l) => (
                  <li key={l.to}>
                    <ApertureLink to={l.to}>{l.label}</ApertureLink>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="lbl">Contact</p>
              <ul>
                <li>
                  <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
                </li>
                <li>
                  <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>
                </li>
                <li>
                  <address>
                    {CONTACT.street}, {CONTACT.city}
                  </address>
                </li>
              </ul>
            </div>
          </div>
          <div className="ft__follow">
            <p className="lbl">Volg ons</p>
            <ul>
              {CONTACT.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="ft__side">
          <div className="ft__panel ft__panel--mark">
            <p className="ft__mark" aria-label="XPSR Studio">
              XPSR
            </p>
          </div>
          <div className="ft__panel ft__panel--legal">
            <p className="ft__legal">
              {legal.map((l) => (
                <ApertureLink key={l.label} to={l.to}>
                  {l.label}
                </ApertureLink>
              ))}
              <span>{FOOTER.kvk}</span>
            </p>
            <div className="ft__base">
              <span>{FOOTER.copyright}</span>
              <span className="ft__icons">
                {CONTACT.socials.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} className="ft__icon">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d={SOCIAL_ICONS[s.label] ?? ''} />
                    </svg>
                  </a>
                ))}
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
