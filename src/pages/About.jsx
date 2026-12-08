import { useEffect, useLayoutEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { scrollToElement } from '../lib/scroll.js';
import Head2 from '../components/clean/Head2.jsx';
import Flag from '../components/Flag.jsx';
import Portrait from '../components/Portrait.jsx';
import Btn from '../components/Btn.jsx';
import { PROOF } from '../content/home.js';
import { ABOUT_PAGE as T } from '../content/about.js';
import { TEAM } from '../data/team.ts';
import { usePageTitle } from '../lib/usePageTitle.js';
import { gsap } from '../lib/motion.js';
import { revealHeads, riseIn } from '../motion/clean.js';
import '../styles/clean.css';
import '../styles/about.css';

/*
 * Over ons (8 december): hero met kop en subtekst, ons verhaal (crème), wie je spreekt (portret, naam, rol en tekst
 * per persoon uit src/data/team.ts), zo werken we (twee rijen van vier stappen: Maken en Laten zien) en de klanten.
 * TODO: het blok "Ons klantportaal" en verder; de brief brak daar af.
 */
export default function About() {
  usePageTitle('Over ons', 'Over XPSR: een content- en marketingbureau uit Harderwijk dat zich aanpast aan hoe jij je bedrijf runt. Van strategie tot film, voor heel Nederland.');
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
      riseIn('.ao__step', '.ao__rows');
      riseIn('.ao__who > li', '.ao__who');
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root}>
      <section className="ch-section ch-page-head ao__hero" aria-labelledby="about-title">
        <div className="container">
          <p className="lbl ch-eyebrow">Over ons</p>
          <Head2 as="h1" id="about-title" lines={T.head} />
          <p className="ch-body ao__sub">{T.sub}</p>
        </div>
      </section>

      <section className="ch-section on-cream" aria-labelledby="ao-story">
        <div className="container ao__split">
          <h2 id="ao-story" className="lbl">
            {T.storyLabel}
          </h2>
          <p className="ao__story">{T.story}</p>
        </div>
      </section>

      {/* Wie je spreekt: één kaart per persoon uit src/data/team.ts. Iemand erbij = een regel in TEAM. */}
      <section className="ch-section" aria-labelledby="ao-who">
        <div className="container">
          <h2 id="ao-who" className="head2">
            <span className="head2__a">{T.whoLabel}</span>
          </h2>
          <ul className="ao__who">
            {TEAM.map((p) => (
              <li key={p.slug}>
                <Portrait who={p} />
                <h3 className="ao__who-name">{p.name}</h3>
                <p className="ao__who-role">{p.role}</p>
                <p>{p.about}</p>
                {p.call && (
                  <Btn href={p.call.href} variant="secondary">
                    {p.call.label}
                  </Btn>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="zo-maken-we-het" className="ch-section on-cream" aria-labelledby="ao-how">
        <div className="container">
          <h2 id="ao-how" className="head2">
            <span className="head2__a">{T.howLabel}</span>
          </h2>
          <div className="ao__rows">
            {T.rows.map((row) => (
              <div key={row.name} className="ao__row">
                <p className="lbl ao__row-name">{row.name}</p>
                <ol className="ao__steps">
                  {row.steps.map((s, i) => (
                    <li key={s.title} className="ao__step">
                      <span className="lbl">{String(i + 1).padStart(2, '0')}</span>
                      <h3 className="ao__step-t">{s.title}</h3>
                      <Flag as="p" v={s.line} className="ao__step-p" />
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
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
