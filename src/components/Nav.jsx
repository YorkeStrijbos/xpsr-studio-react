import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ApertureLink } from './Aperture.jsx';
import { useOpenReel } from './Reel.jsx';
import { lockScroll } from '../lib/scroll.js';
import { DUR, EASE, STAGGER, gsap, prefersReducedMotion } from '../lib/motion.js';
import { hexClipPath } from '../motion/iris.js';
import { CTA_PRIMARY, CTA_SECONDARY } from '../config/cta.js';
import '../styles/nav.css';
import Btn from './Btn.jsx';
import { isLight } from '../lib/theme.js';

// Elke link in het menu is een eigen pagina.
const LINKS = [
  { to: '/diensten', label: 'Diensten' },
  { to: '/cases', label: 'Werk' },
  { to: '/branches', label: 'Branches' },
  { to: '/over-ons', label: 'Over ons' },
  { to: '/contact', label: 'Contact' },
];
// De eerste sectie van de pagina: eerste element in <main> dat geen script is; een omhullende div wordt doorlopen.
const SKIP = ['SCRIPT', 'LINK', 'STYLE', 'META'];
const firstChild = (el) => [...el.children].find((c) => !SKIP.includes(c.tagName));
function firstSection() {
  let el = document.getElementById('main') && firstChild(document.getElementById('main'));
  while (el && !['SECTION', 'HEADER'].includes(el.tagName) && firstChild(el)) el = firstChild(el);
  return el;
}

// Licht thema: 4 links (de branches staan in de footer).
const linksFor = () => (isLight() ? LINKS.filter((l) => l.to !== '/branches') : LINKS);

// Actief op de pagina zelf en op de onderliggende pagina's (/diensten/..., /branches/...).
const isActive = (to, pathname) => pathname.startsWith(to);

export function Wordmark() {
  return (
    <span className="wordmark">
      XPSR <span className="wordmark__sub">Studio</span>
    </span>
  );
}

export default function Nav() {
  const openReel = useOpenReel();
  const { pathname } = useLocation();
  const [solid, setSolid] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef(null);
  const menuRef = useRef(null);

  // Bovenaan staat het menu op de paginagrond; na scrollen wordt het een afgeronde donkere balk.
  // Verbergen bij omlaag scrollen, terug bij omhoog. Lenis scrolt het venster zelf, dus het scroll-event volstaat.
  // Drempel van 6 px tegen trillen; de eerste 120 px blijft hij altijd staan.
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setSolid(y > 24);
      const d = y - last;
      if (Math.abs(d) < 6) return;
      setHidden(d > 0 && y > 120);
      last = y;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Reel en de primaire knop rechtsboven pas na de eerste sectie van de pagina (de hero): zolang die onder de nav
  // doorloopt zijn ze onzichtbaar. De menuknop op mobiel blijft altijd staan.
  const [past, setPast] = useState(false);
  // Licht thema: transparant met witte tekst alleen zolang een schermvullende hero (homepage, branchepagina) onder
  // de nav ligt; daarna een witte balk. Zo valt hij nooit transparant over content.
  const [hasFullHero, setHasFullHero] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setHasFullHero(isLight() && !!document.querySelector('.lx-hero, .bp__hero')), 50);
    return () => clearTimeout(t);
  }, [pathname]);
  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      const first = firstSection();
      const nav = document.querySelector('.nav__inner');
      if (!first || !nav) return setPast(true);
      // Onderkant van de nav in rust (offset, dus los van het verbergen bij omlaag scrollen).
      setPast(first.getBoundingClientRect().bottom <= nav.offsetTop + nav.offsetHeight);
    };
    const onScroll = () => raf || (raf = requestAnimationFrame(check));
    check();
    // Na een paginawissel staat de nieuwe pagina er pas na de overgang.
    const late = setTimeout(check, 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      clearTimeout(late);
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [pathname]);

  // Menu sluit bij navigatie.
  useEffect(() => setMenuOpen(false), [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    lockScroll(true);
    // Menu opent als een diafragma: zeshoekig gat dat groeit tot volledig scherm.
    if (!prefersReducedMotion()) {
      const st = { r: 0 };
      gsap.to(st, {
        r: 95,
        duration: DUR.slow,
        ease: EASE.reveal,
        onUpdate: () => menuRef.current && (menuRef.current.style.clipPath = hexClipPath(st.r, (1 - st.r / 95) * 60)),
        onComplete: () => menuRef.current && (menuRef.current.style.clipPath = 'none'),
      });
      gsap.from(menuRef.current.querySelectorAll('.menu__link'), { yPercent: 100, autoAlpha: 0, stagger: STAGGER.items, duration: DUR.base, ease: EASE.reveal, delay: 0.15 });
    }
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      lockScroll(false);
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  return (
    <header
      className={`nav ${solid || menuOpen ? 'is-solid' : ''} ${menuOpen ? 'is-menu' : ''} ${hidden && !menuOpen ? 'is-hidden' : ''} ${hasFullHero && !past ? 'is-over' : ''}`}
      // Toetsenbord: focus in de nav haalt hem altijd terug.
      onFocus={() => setHidden(false)}
    >
      <div className="nav__inner container">
        <ApertureLink to="/" className="nav__logo" aria-label="XPSR Studio, naar home">
          <Wordmark />
        </ApertureLink>

        <nav className="nav__links" aria-label="Hoofdmenu">
          {linksFor().map((l) => (
            <ApertureLink
              key={l.to}
              to={l.to}
              className={`nav__link ${isActive(l.to, pathname) ? 'is-active' : ''}`}
              aria-current={isActive(l.to, pathname) ? 'page' : undefined}
            >
              {l.label}
            </ApertureLink>
          ))}
        </nav>

        <div className={`nav__actions ${past || menuOpen ? 'is-past' : ''}`}>
          <button type="button" className="btn btn--secondary nav__reel nav__late" onClick={openReel} tabIndex={past ? undefined : -1}>
            Reel
          </button>
          <Btn to={CTA_PRIMARY.href} className="nav__cta nav__late" tabIndex={past ? undefined : -1}>
            {CTA_PRIMARY.labelKort}
          </Btn>
          <button
            ref={toggleRef}
            type="button"
            className={`nav__toggle ${menuOpen ? 'is-open' : ''}`}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Sluit menu' : 'Open menu'}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      <div ref={menuRef} id="mobile-menu" className={`menu ${menuOpen ? 'is-open' : ''}`} hidden={!menuOpen}>
        <nav className="menu__links container" aria-label="Mobiel menu">
          <ApertureLink to="/" className="menu__link display">Home</ApertureLink>
          {LINKS.map((l) => (
            <ApertureLink key={l.to} to={l.to} className="menu__link display">
              {l.label}
            </ApertureLink>
          ))}
          <div className="menu__actions">
            <button
              type="button"
              className="btn"
              onClick={() => {
                setMenuOpen(false);
                openReel();
              }}
            >
              {CTA_SECONDARY.label}
            </button>
            <Btn to={CTA_PRIMARY.href}>{CTA_PRIMARY.label}</Btn>
          </div>
        </nav>
      </div>
    </header>
  );
}
