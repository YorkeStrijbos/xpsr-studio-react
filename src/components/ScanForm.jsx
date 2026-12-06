import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Btn from './Btn.jsx';
import { CONTACT } from '../data/site.js';
import { GOALS } from '../config/goals.js';
import { SECTORS, useSector } from '../lib/sector.jsx';
import { filled } from '../data/cases.ts';

const STEPS = ['Wie ben je?', 'Wat wil je?', 'Waar kunnen we kijken?'];
// TODO XPSR: reactietermijn. Tot dan staat deze zin niet live.
const THANKS_AFTER = 'Yorke of Liam neemt binnen [IN TE VULLEN] contact met je op.';

/*
 * Contentscan-aanvraag in drie stappen met een groene voortgangsbalk. Doel en sector zijn vooraf ingevuld
 * (?doel=, de laatste keuze bij "Kies je doel", ?sector= of de gekozen sector). Versturen gaat via de bestaande methode:
 * het mailprogramma opent met een kant-en-klare mail (mailto). Geen externe dienst, geen opslag.
 */
export default function ScanForm() {
  const [params] = useSearchParams();
  const { sector } = useSector();
  const [step, setStep] = useState(0);
  const [sent, setSent] = useState(null);
  const form = useRef(null);
  const title = useRef(null);

  let lastGoal = null;
  try {
    lastGoal = localStorage.getItem('xpsr-doel');
  } catch {
    /* geen opslag */
  }
  const goalParam = params.get('doel');
  const initialGoal = GOALS.some((g) => g.id === goalParam) ? goalParam : GOALS.some((g) => g.id === lastGoal) ? lastGoal : '';

  // Focus naar de kop van de nieuwe stap (toetsenbord en screenreader).
  useEffect(() => {
    if (step > 0) title.current?.focus();
  }, [step]);

  const next = () => {
    // Alleen de velden van deze stap controleren.
    const fields = form.current.querySelectorAll(`[data-step="${step}"] input, [data-step="${step}"] select, [data-step="${step}"] textarea`);
    for (const f of fields) {
      if (!f.checkValidity()) {
        f.reportValidity();
        return;
      }
    }
    setStep((s) => Math.min(STEPS.length - 1, s + 1));
  };

  const submit = (e) => {
    e.preventDefault();
    if (step < STEPS.length - 1) return next();
    const f = new FormData(form.current);
    const goal = GOALS.find((g) => g.id === f.get('goal'));
    const sec = SECTORS.find((s) => s.key === f.get('sector'));
    const body = [
      'Onderwerp: Gratis contentscan',
      `Doel: ${goal ? goal.phrase : '-'}`,
      `Sector: ${sec ? sec.label : '-'}`,
      '',
      f.get('message') || '',
      '',
      'Waar kunnen we kijken?',
      `Website: ${f.get('website') || '-'}`,
      `Instagram: ${f.get('instagram') || '-'}`,
      `LinkedIn: ${f.get('linkedin') || '-'}`,
      `TikTok: ${f.get('tiktok') || '-'}`,
      '',
      `${f.get('name')}${f.get('company') ? `, ${f.get('company')}` : ''}`,
      f.get('email'),
      f.get('phone') || '',
    ].join('\n');
    const subject = `Gratis contentscan: ${f.get('company') || f.get('name')}`;
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(String(f.get('name')).trim().split(' ')[0]);
  };

  if (sent !== null)
    return (
      <div className="scan__done" role="status">
        <p className="scan__thanks">Dank je, {sent}.</p>
        {filled(THANKS_AFTER) && <p>{THANKS_AFTER}</p>}
        <p className="ch-muted">Je aanvraag staat klaar in je mailprogramma. Verstuur hem daar.</p>
      </div>
    );

  return (
    <form ref={form} className="scan" onSubmit={submit} noValidate={false}>
      <div className="scan__progress" role="progressbar" aria-label="Voortgang" aria-valuemin={1} aria-valuemax={3} aria-valuenow={step + 1}>
        <span style={{ width: `${((step + 1) / STEPS.length) * 100}%` }} />
      </div>
      <p className="lbl scan__count">
        Stap {step + 1} van {STEPS.length}
      </p>
      <h2 ref={title} tabIndex={-1} className="scan__title">
        {STEPS[step]}
      </h2>

      <div data-step="0" hidden={step !== 0} className="scan__fields">
        <label className="contact__field">
          <span className="label">Naam</span>
          <input name="name" autoComplete="name" required />
        </label>
        <label className="contact__field">
          <span className="label">Bedrijf</span>
          <input name="company" autoComplete="organization" required />
        </label>
        <label className="contact__field">
          <span className="label">E-mail</span>
          <input name="email" type="email" autoComplete="email" required />
        </label>
        <label className="contact__field">
          <span className="label">Telefoon (optioneel)</span>
          <input name="phone" type="tel" autoComplete="tel" />
        </label>
      </div>

      <div data-step="1" hidden={step !== 1} className="scan__fields">
        <label className="contact__field">
          <span className="label">Doel</span>
          <select name="goal" defaultValue={initialGoal}>
            <option value="">Kies je doel</option>
            {GOALS.map((g) => (
              <option key={g.id} value={g.id}>
                {g.phrase.charAt(0).toUpperCase() + g.phrase.slice(1)}
              </option>
            ))}
          </select>
        </label>
        <label className="contact__field">
          <span className="label">Sector</span>
          <select name="sector" defaultValue={SECTORS.some((s) => s.key === params.get('sector')) ? params.get('sector') : sector}>
            {SECTORS.map((s) => (
              <option key={s.key} value={s.key}>
                {s.label}
              </option>
            ))}
          </select>
        </label>
        <label className="contact__field scan__wide">
          <span className="label">Vertel kort wat je wilt bereiken</span>
          <textarea name="message" rows={4} />
        </label>
      </div>

      <div data-step="2" hidden={step !== 2} className="scan__fields">
        <label className="contact__field">
          <span className="label">Website (optioneel)</span>
          <input name="website" type="url" inputMode="url" placeholder="https://" />
        </label>
        <label className="contact__field">
          <span className="label">Instagram (optioneel)</span>
          <input name="instagram" placeholder="@" />
        </label>
        <label className="contact__field">
          <span className="label">LinkedIn (optioneel)</span>
          <input name="linkedin" />
        </label>
        <label className="contact__field">
          <span className="label">TikTok (optioneel)</span>
          <input name="tiktok" placeholder="@" />
        </label>
      </div>

      <div className="scan__nav">
        {step > 0 && (
          <Btn variant="secondary" onClick={() => setStep((s) => s - 1)}>
            Vorige
          </Btn>
        )}
        {/* Aparte keys: anders wordt dezelfde knop onder de klik door een verstuurknop. */}
        {step < STEPS.length - 1 ? (
          <Btn key="next" onClick={next}>
            Volgende
          </Btn>
        ) : (
          <Btn key="send" type="submit">
            Verstuur aanvraag
          </Btn>
        )}
      </div>
    </form>
  );
}
