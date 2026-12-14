import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Hero from '../components/clean/Hero.jsx';
import Proof from '../components/clean/Proof.jsx';
import Statement from '../components/clean/Statement.jsx';
import Manifest from '../components/clean/Manifest.jsx';
import Services from '../components/clean/Services.jsx';
import Sectors from '../components/clean/Sectors.jsx';
import Goals from '../components/clean/Goals.jsx';
import JsonLd from '../components/JsonLd.jsx';
import { organization } from '../lib/schema.js';
import Work from '../components/clean/Work.jsx';
import Together from '../components/clean/Together.jsx';
import { usePageTitle } from '../lib/usePageTitle.js';
import { isLight } from '../lib/theme.js';
import HomeLight from './HomeLight.jsx';
import { scrollToElement } from '../lib/scroll.js';
import '../styles/clean.css';

/* Homepage, rustig en clean (opbouw naar identia). Volgorde en achtergronden: docs/redesign-plan.md.
   Het lichte thema heeft een eigen, kortere opbouw (pages/HomeLight.jsx); xpsr_Dark blijft deze. */
export default function Home() {
  return isLight() ? <HomeLight /> : <HomeDark />;
}

function HomeDark() {
  usePageTitle(null);
  const { hash } = useLocation();

  // Ankers uit het menu (/#wat-we-doen, /#branches): naar de sectie scrollen zodra de pins hun ruimte hebben.
  useEffect(() => {
    if (!hash) return;
    const id = setTimeout(() => scrollToElement(document.querySelector(hash)), 120);
    return () => clearTimeout(id);
  }, [hash]);

  return (
    <>
      <JsonLd data={organization()} />
      <Hero />
      <Proof />
      <Statement />
      <Manifest />
      <Services />
      <Sectors />
      <Goals />
      <Work />
      <Together />
    </>
  );
}
