import { useLocation } from 'react-router-dom';
import { ApertureLink } from './Aperture.jsx';
import { CONTACT } from '../data/site.js';
import { CTA as FINAL, FOOTER } from '../content/home.js';
import { CTA_PRIMARY } from '../config/cta.js';
import { BRANCHES } from '../content/branches.js';
import '../styles/footer.css';

/*
 * Finale: de eind-CTA (kop, primaire knop, microcopy en een bel-regel), de doorlopende band naar het formulier,
 * en de footer met sitemap en de grote woordmerk.
 */
export default function Footer() {
  // Op /contact staat het formulier al: daar geen tweede eind-CTA.
  const { pathname } = useLocation();
  const showAsk = pathname !== '/contact';

  return (
    <>
      <footer className="fa">
        {showAsk && (
          <div className="fa__stage">
            <h2 className="display fa__ask">{FINAL.ask}</h2>
            <ApertureLink to={CTA_PRIMARY.href} className="btn btn--primary fa__cta">
              {CTA_PRIMARY.label}
            </ApertureLink>
            <p className="fa__micro">{CTA_PRIMARY.microcopy}</p>
            <p className="fa__call">
              {FINAL.call.before}
              <a href={FINAL.call.href}>{FINAL.call.number}</a>
            </p>
          </div>
        )}

        {/* Doorlopende band naar het formulier. Tweede kopie voor de naadloze lus, niet voorgelezen. */}
        {showAsk && (
          <ApertureLink to={CTA_PRIMARY.href} className="fa__marquee" aria-label={CTA_PRIMARY.label}>
            <span className="fa__marquee-track" aria-hidden="true">
              {[0, 1].map((n) => (
                <span key={n} className="fa__marquee-set">
                  {Array.from({ length: 4 }, (_, i) => (
                    <span key={i} className="display fa__marquee-item">
                      {CTA_PRIMARY.label}
                      <svg viewBox="0 0 12 12">
                        <path d="M2 10L10 2M4 2h6v6" />
                      </svg>
                    </span>
                  ))}
                </span>
              ))}
            </span>
          </ApertureLink>
        )}

        <div className="fa__info">
          <div className="container fa__grid">
            <div className="fa__col fa__col--intro">
              <p className="muted fa__tagline">{FOOTER.tagline}</p>
              <address>
                {CONTACT.street}
                <br />
                {CONTACT.city}
              </address>
              <ul>
                <li>
                  <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
                </li>
                <li>
                  <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>
                </li>
              </ul>
            </div>
            <div className="fa__col">
              <h2 className="mono">Diensten</h2>
              <ul>
                {FOOTER.services.map((s) => (
                  <li key={s}>
                    <ApertureLink to="/#aanpak">{s}</ApertureLink>
                  </li>
                ))}
              </ul>
            </div>
            <div className="fa__col">
              <h2 className="mono">Branches</h2>
              <ul>
                {BRANCHES.map((b) => (
                  <li key={b.slug}>
                    <ApertureLink to={`/branche/${b.slug}`}>{b.name}</ApertureLink>
                  </li>
                ))}
              </ul>
            </div>
            <div className="fa__col">
              <h2 className="mono">Studio</h2>
              <ul>
                <li>
                  <ApertureLink to="/cases">Werk</ApertureLink>
                </li>
                <li>
                  <ApertureLink to="/over-ons">Over ons</ApertureLink>
                </li>
                <li>
                  <ApertureLink to="/contact">Contact</ApertureLink>
                </li>
              </ul>
            </div>
            <div className="fa__col">
              <h2 className="mono">Volg ons</h2>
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
          <p className="fa__mark display" aria-hidden="true">
            XPSR
          </p>
          <div className="container fa__base">
            <span className="mono">{FOOTER.base}</span>
            <nav aria-label="Footer">
              <ApertureLink to="/cases" className="mono">Werk</ApertureLink>
              <ApertureLink to="/over-ons" className="mono">Over ons</ApertureLink>
              <ApertureLink to="/contact" className="mono">Contact</ApertureLink>
            </nav>
          </div>
        </div>
      </footer>

    </>
  );
}
