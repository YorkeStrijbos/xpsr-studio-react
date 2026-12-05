import { useEffect, useLayoutEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { scrollToElement } from '../lib/scroll.js';
import Head2 from '../components/clean/Head2.jsx';
import { ABOUT as ABOUT_HOME, PROOF } from '../content/home.js';
import { ABOUT as ABOUT_PAGE } from '../data/site.js';
import { usePageTitle } from '../lib/usePageTitle.js';
import { gsap } from '../lib/motion.js';
import { revealHeads, riseIn } from '../motion/clean.js';
import '../styles/clean.css';

// De vijf productiestappen (plan, script, storyboard, draaidag, oplevering) uit data/site.js.
const STEPS = ABOUT_PAGE.find((a) => a.steps)?.steps ?? [];

/*
 * Over ons, in dezelfde rustige opbouw als de homepage: kop in twee tinten met het verhaal, "Zo maken we het."
 * met de vijf stappen, de trust-regel en de klanten. Portretten volgen zodra er foto's zijn (geen lege kaders).
 */
export default function About() {
  usePageTitle('Over ons', 'Over XPSR: Yorke en Liam maken het beeld zelf, van strategie tot film. Een content- en marketingbureau uit Harderwijk, voor heel Nederland.');
  const root = useRef(null);
  // Anker vanuit de cijfers op de homepage (/over-ons#zo-maken-we-het).
  const { hash } = useLocation();
  useEffect(() => {
    if (!hash) return;
    const id = setTimeout(() => scrollToElement(document.querySelector(hash)), 150);
    return () => clearTimeout(id);
  }, [hash]);
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      revealHeads(root.current);
      riseIn('.ch-col', '.ch-steps');
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root}>
      <section className="ch-section ch-page-head" aria-labelledby="about-title">
        <div className="container ch-split">
          <div>
            <p className="lbl ch-eyebrow">Over ons</p>
            <Head2 as="h1" id="about-title" lines={ABOUT_HOME.head} />
          </div>
          <div className="ch-about__side">
            <p className="ch-body">{ABOUT_HOME.body}</p>
          </div>
        </div>
      </section>

      <section id="zo-maken-we-het" className="ch-section on-cream" aria-labelledby="steps-title">
        <div className="container">
          <h2 id="steps-title" className="head2">
            <span className="head2__a">Zo maken we het.</span>
          </h2>
          <ol className="ch-cols ch-steps">
            {STEPS.map((s) => (
              <li key={s.no} className="ch-col">
                <span className="lbl">{s.no}</span>
                <h3 className="ch-col__name">{s.title}</h3>
                <p className="ch-col__line">{s.line}</p>
              </li>
            ))}
          </ol>
          <p className="ch-trust">{ABOUT_HOME.trust}</p>
        </div>
      </section>

      <section className="ch-section ch-proof" aria-label={PROOF.label}>
        <div className="container">
          <h2 className="ch-proof__h">
            <span className="lbl">{PROOF.label}</span>
          </h2>
          <ul className="ch-proof__names">
            {PROOF.clients.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
