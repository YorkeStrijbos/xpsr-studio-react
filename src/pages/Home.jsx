import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Hero from '../components/clean/Hero.jsx';
import Proof from '../components/clean/Proof.jsx';
import Statement from '../components/clean/Statement.jsx';
import Lights from '../components/clean/Lights.jsx';
import Services from '../components/clean/Services.jsx';
import Sectors from '../components/clean/Sectors.jsx';
import Work from '../components/clean/Work.jsx';
import Together from '../components/clean/Together.jsx';
import AboutXpsr from '../components/clean/AboutXpsr.jsx';
import Faq from '../components/clean/Faq.jsx';
import { usePageTitle } from '../lib/usePageTitle.js';
import { scrollToElement } from '../lib/scroll.js';
import '../styles/clean.css';

/* Homepage, rustig en clean (opbouw naar identia). Volgorde en achtergronden: docs/redesign-plan.md. */
export default function Home() {
  usePageTitle(null);
  const { hash } = useLocation();

  // Ankers uit het menu (/#aanpak, /#branches): naar de sectie scrollen zodra de pins hun ruimte hebben.
  useEffect(() => {
    if (!hash) return;
    const id = setTimeout(() => scrollToElement(document.querySelector(hash)), 120);
    return () => clearTimeout(id);
  }, [hash]);

  return (
    <>
      <Hero />
      <Proof />
      <Statement />
      <Lights />
      <Services />
      <Sectors />
      <Work />
      <Together />
      <AboutXpsr />
      <Faq />
    </>
  );
}
