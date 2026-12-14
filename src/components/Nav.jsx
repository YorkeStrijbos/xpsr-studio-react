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
import { SECTORS_DATA } from '../data/sectors.ts';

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

// Licht thema: Werk, Diensten, Branches (een dropdown met de twaalf branches), Over ons; Contact is de rode knop.
const LIGHT_LINKS = [
  { to: '/cases', label: 'Werk' },
  { to: '/diensten', label: 'Diensten' },
  { to: '/branches', label: 'Branches', dropdown: true },
  { to: '/over-ons', label: 'Over ons' },
];
const linksFor = () => (isLight() ? LIGHT_LINKS : LINKS);

/** Het XPSR-logo als SVG (licht thema). TODO XPSR: het echte logo (public/logo/xpsr.svg); tot dan het woordmerk. */
function LogoSvg() {
  return (
    <svg className="nav__svg" viewBox="0 0 41 12" aria-hidden="true">
      <text x="0" y="9.75" fontFamily="Geist, Helvetica Neue, Arial, sans-serif" fontSize="12" fontWeight="500" letterSpacing="-0.4" fill="currentColor">
        XPSR
      </text>
    </svg>
  );
}

/** Branches als dropdown: knop met aria-expanded, Escape of klik ernaast sluit. */
function BranchesMenu({ active }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const out = (e) => !ref.current?.contains(e.target) && setOpen(false);
    const key = (e) => e.key === 'Escape' && (setOpen(false), ref.current?.querySelector('button')?.focus());
    document.addEventListener('pointerdown', out);
    document.addEventListener('keydown', key);
    return () => {
      document.removeEventListener('pointerdown', out);
      document.removeEventListener('keydown', key);
    };
  }, [open]);
  return (
    <div ref={ref} className={`nav__drop ${open ? 'is-open' : ''}`}>
      <button type="button" className={`nav__link ${active ? 'is-active' : ''}`} aria-expanded={open} aria-controls="nav-branches" onClick={() => setOpen((v) => !v)}>
        Branches
        <svg className="nav__caret" viewBox="0 0 10 6" aria-hidden="true">
          <path d="M1 1l4 4 4-4" />
        </svg>
      </button>
      <ul id="nav-branches" className="nav__droplist" hidden={!open}>
        {SECTORS_DATA.map((b) => (
          <li key={b.slug}>
            <ApertureLink to={`/branches/${b.slug}`}>{b.shortName}</ApertureLink>
          </li>
        ))}
        <li className="nav__dropall">
          <ApertureLink to="/branches">Alle branches</ApertureLink>
        </li>
      </ul>
    </div>
  );
}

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
  const [atTop, setAtTop] = useState(true);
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
      // Licht thema: transparant over de hero alleen in de eerste 80 px, daarna de witte balk.
      setAtTop(y <= 80);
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
      className={`nav ${solid || menuOpen ? 'is-solid' : ''} ${menuOpen ? 'is-menu' : ''} ${hidden && !menuOpen ? 'is-hidden' : ''} ${hasFullHero && (isLight() ? atTop : !past) ? 'is-over' : ''}`}
      // Toetsenbord: focus in de nav haalt hem altijd terug.
      onFocus={() => setHidden(false)}
    >
      <div className="nav__inner container">
        <ApertureLink to="/" className="nav__logo" aria-label="XPSR Studio, naar home">
          {isLight() ? <LogoSvg /> : <Wordmark />}
        </ApertureLink>

        <nav className="nav__links" aria-label="Hoofdmenu">
          {linksFor().map((l) =>
            l.dropdown ? (
              <BranchesMenu key={l.to} active={isActive(l.to, pathname)} />
            ) : (
            <ApertureLink
              key={l.to}
              to={l.to}
              className={`nav__link ${isActive(l.to, pathname) ? 'is-active' : ''}`}
              aria-current={isActive(l.to, pathname) ? 'page' : undefined}
            >
              {l.label}
            </ApertureLink>
            ),
          )}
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
