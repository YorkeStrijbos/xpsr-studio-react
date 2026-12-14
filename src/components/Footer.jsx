import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Btn from './Btn.jsx';
import { ApertureLink } from './Aperture.jsx';
import { CONTACT } from '../data/site.js';
import { CLOSING, FOOTER } from '../content/home.js';
import { CTA_PRIMARY } from '../config/cta.js';
import { SECTORS_DATA } from '../data/sectors.ts';
import { PAGES } from '../data/services.ts';
import { filled } from '../data/cases.ts';
import FluidGlow from './FluidGlow.jsx';
import { PortraitPair } from './Portrait.jsx';
import { isLight } from '../lib/theme.js';
import Icon from './lx/Icon.jsx';
import { LX_CLOSING } from '../content/home-licht.js';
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
// Live klok in Harderwijk (Europe/Amsterdam). TODO XPSR: openingstijden voor een status; tot dan alleen de klok.
function Clock() {
  const fmt = () => new Intl.DateTimeFormat('nl-NL', { timeZone: 'Europe/Amsterdam', hour: '2-digit', minute: '2-digit' }).format(new Date());
  const [time, setTime] = useState(null);
  useEffect(() => {
    setTime(fmt());
    const t = setInterval(() => setTime(fmt()), 15000);
    return () => clearInterval(t);
  }, []);
  return <span className="ft__clock">Harderwijk{time && ` · ${time}`}</span>;
}

const SOCIAL_LUCIDE = { Instagram: 'Instagram', LinkedIn: 'Linkedin', TikTok: 'Music2' };

/*
 * Footer van het lichte thema (14 december, naar identia): de slot-CTA als kop en knop, daaronder een donker blok met
 * het logo, de sitemap, contact met iconen en de socials alleen als iconen.
 * TODO XPSR: het echte XPSR-logo als SVG (public/logo/xpsr.svg); tot dan het woordmerk in Geist.
 */
function FooterLight({ showClosing, legal }) {
  return (
    <footer className="lf">
      {showClosing && (
        <div className="lf__closing">
          <h2 className="lf__head">
            {LX_CLOSING.head[0]} <span className="lf__muted">{LX_CLOSING.head[1]}</span>
          </h2>
          <Btn to={CTA_PRIMARY.href}>{CTA_PRIMARY.label}</Btn>
        </div>
      )}
      <div className="lf__card">
        <svg className="lf__logo" viewBox="0 0 41 12" role="img" aria-label="XPSR Studio">
          <text x="0" y="9.75" fontFamily="Geist, Helvetica Neue, Arial, sans-serif" fontSize="12" fontWeight="500" letterSpacing="-0.4" fill="currentColor">
            XPSR
          </text>
        </svg>
        <nav className="lf__cols" aria-label="Footer">
          <div>
            <p className="lf__lbl">Diensten</p>
            <ul>
              {PAGES.map((s) => (
                <li key={s.slug}>
                  <ApertureLink to={`/diensten/${s.slug}`}>{s.name}</ApertureLink>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="lf__lbl">Studio</p>
            <ul>
              <li>
                <ApertureLink to="/branches">Branches</ApertureLink>
              </li>
              {FOOTER.studio.map((l) => (
                <li key={l.to}>
                  <ApertureLink to={l.to}>{l.label}</ApertureLink>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="lf__lbl">Contact</p>
            <ul className="lf__contact">
              <li>
                <Icon name="Mail" />
                <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
              </li>
              <li>
                <Icon name="Phone" />
                <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>
              </li>
              <li>
                <Icon name="MapPin" />
                <address>
                  {CONTACT.street}, {CONTACT.city}
                </address>
              </li>
            </ul>
          </div>
        </nav>
        <div className="lf__base">
          <ul className="lf__socials">
            {CONTACT.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer" aria-label={s.label}>
                  <Icon name={SOCIAL_LUCIDE[s.label] ?? 'Share2'} />
                </a>
              </li>
            ))}
          </ul>
          <p className="lf__legal">
            {legal.map((l) => (
              <ApertureLink key={l.label} to={l.to}>
                {l.label}
              </ApertureLink>
            ))}
            <span>{FOOTER.kvk}</span>
            <span>
              {FOOTER.copyright} · <Clock />
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function Footer() {
  // Op /contact staat het formulier al, en een casepagina heeft zijn eigen afsluiter: daar geen slot-CTA.
  const { pathname } = useLocation();
  const showClosing = pathname !== '/contact' && !pathname.startsWith('/cases/');
  const legal = FOOTER.legal.filter((l) => filled(l.to));
  if (isLight()) return <FooterLight showClosing={showClosing} legal={legal} />;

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
              <Btn to={CTA_PRIMARY.href}>{CTA_PRIMARY.label}</Btn>
              <Btn href={CLOSING.call.href} variant="secondary">
                {CLOSING.call.label}
              </Btn>
              {filled(CLOSING.whatsapp.href) && (
                <Btn href={CLOSING.whatsapp.href} variant="secondary" target="_blank" rel="noreferrer">
                  {CLOSING.whatsapp.label}
                </Btn>
              )}
            </div>
            <p className="ft__team">
              <PortraitPair />
              {CLOSING.team}
            </p>
          </div>
        </div>
      )}

      <div className="ft__panels">
        <div className="ft__panel ft__panel--map">
          <div className="ft__cols">
            <div>
              <p className="lbl">Diensten</p>
              <ul>
                {PAGES.map((s) => (
                  <li key={s.slug}>
                    <ApertureLink to={`/diensten/${s.slug}`}>{s.name}</ApertureLink>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="lbl">Branches</p>
              <ul>
                {SECTORS_DATA.map((b) => (
                  <li key={b.slug}>
                    <ApertureLink to={`/branches/${b.slug}`}>{b.name}</ApertureLink>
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
              <span>
                {FOOTER.copyright} · <Clock />
              </span>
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
