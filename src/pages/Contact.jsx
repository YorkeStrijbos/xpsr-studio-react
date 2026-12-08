import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import Btn from '../components/Btn.jsx';
import { PortraitPair } from '../components/Portrait.jsx';
import { CONTACT } from '../data/site.js';
import { CONTACT_FLOW as T } from '../content/contact.js';
import { SECTORS_DATA } from '../data/sectors.ts';
import { SERVICES } from '../data/services.ts';
import { filled } from '../data/cases.ts';
import { CONTACT_ENDPOINT, MIN_FILL_MS } from '../config/contact.ts';
import { useSector } from '../lib/sector.jsx';
import { usePageTitle } from '../lib/usePageTitle.js';
import '../styles/contact.css';

const KEY = 'xpsr-contact';
const STEPS = 3;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const BRANCHES = [...SECTORS_DATA.map((s) => ({ id: s.slug, label: s.shortName })), { id: 'anders', label: 'Anders' }];
const NEEDS = [...SERVICES.map((s) => ({ id: s.slug, label: s.name })), ...T.packs];

const EMPTY = { name: '', company: '', email: '', phone: '', branche: '', goals: [], needs: [], when: '', budget: '', via: '', message: '', scan: false };

function load() {
  try {
    const s = JSON.parse(sessionStorage.getItem(KEY) ?? 'null');
    if (s && typeof s === 'object') return s;
  } catch {
    /* geen opslag */
  }
  return null;
}

/** Keuzes als pills: outline, gekozen = gevuld groen met zwarte tekst. multi: meerdere keuzes. */
function Pills({ name, options, value, onChange, multi = false, label }) {
  const on = (id) => (multi ? value.includes(id) : value === id);
  const toggle = (id) => onChange(multi ? (value.includes(id) ? value.filter((x) => x !== id) : [...value, id]) : value === id ? '' : id);
  return (
    <fieldset className="cx__field">
      <legend className="lbl cx__label">{label}</legend>
      <div className="cx__pills" role="group" aria-label={label}>
        {options.map((o) => {
          const id = typeof o === 'string' ? o : o.id;
          return (
            <button key={id} type="button" name={name} className={`cx__pill ${on(id) ? 'is-on' : ''}`} aria-pressed={on(id)} onClick={() => toggle(id)}>
              {typeof o === 'string' ? o : o.label}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

/** Tekstveld zonder kader: mono-label, onderlijn (dikker bij focus), fout in amber eronder. */
function Field({ id, label, error, multiline = false, ...rest }) {
  const Tag = multiline ? 'textarea' : 'input';
  return (
    <div className="cx__field">
      <label htmlFor={`cx-${id}`} className="lbl cx__label">
        {label}
      </label>
      <Tag id={`cx-${id}`} className="cx__input" aria-invalid={error ? true : undefined} aria-describedby={error ? `cx-${id}-err` : undefined} rows={multiline ? 3 : undefined} {...rest} />
      {error && (
        <p id={`cx-${id}-err`} className="cx__error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

/*
 * /contact: full-screen aanvraag in drie stappen, zonder menu en footer (zie App.jsx). Eén vraag per scherm,
 * voortgangslijn, Terug en Volgende (Enter = volgende), achtergrond zwart met korrel en een gloed die per stap warmer
 * wordt. Voortgang in sessionStorage. Vooraf ingevuld via ?sector= (of de opgeslagen sector), ?doel=, ?dienst=,
 * ?pack= en ?onderwerp=contentscan. Versturen: POST als JSON naar CONTACT_ENDPOINT (config/contact.ts), met
 * honeypot en een minimumtijd van 3 s. Mislukt het, of is er nog geen endpoint: foutscherm met mail, telefoon en
 * "Kopieer je bericht". Nooit een mailprogramma.
 */
export default function Contact() {
  usePageTitle('Contact', 'Plan een gratis contentscan met XPSR, content- en marketingbureau uit Harderwijk. Drie korte stappen, je krijgt ons zelf aan de lijn.');
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const { sector } = useSector();
  const saved = useRef(load());
  const [step, setStep] = useState(saved.current?.step ?? 0); // 0..2, 'done' of 'error'
  const [data, setData] = useState(() => ({ ...EMPTY, ...(saved.current?.data ?? {}) }));
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [copied, setCopied] = useState(false);
  const opened = useRef(Date.now());
  const body = useRef(null);
  const honey = useRef(null);

  // Vooraf invullen vanuit de URL en de opgeslagen sector (alleen lege velden, behalve expliciete parameters).
  const prefill = useRef(null);
  useEffect(() => {
    const p = {};
    const sec = params.get('sector') ?? (sector !== 'alle' ? sector : null);
    if (BRANCHES.some((b) => b.id === sec)) p.branche = sec;
    const doel = params.get('doel');
    if (doel) p.goals = [T.goals.some((g) => g.id === doel) ? doel : 'anders'];
    const needs = [params.get('dienst'), params.get('pack')].filter((x) => NEEDS.some((n) => n.id === x));
    if (needs.length) p.needs = needs;
    if (params.get('onderwerp') === 'contentscan') p.scan = true;
    prefill.current = p;
    setData((d) => ({ ...d, ...p, branche: params.get('sector') || !d.branche ? (p.branche ?? d.branche) : d.branche }));
  }, [params, sector]);

  // Voortgang bewaren (refresh gooit niets weg).
  useEffect(() => {
    if (step === 'done') return;
    try {
      sessionStorage.setItem(KEY, JSON.stringify({ step: typeof step === 'number' ? step : 2, data }));
    } catch {
      /* geen opslag */
    }
  }, [step, data]);

  // Autofocus op het eerste veld van elke stap.
  useEffect(() => {
    const el = body.current?.querySelector('input, textarea, button.cx__pill, a, button');
    el?.focus({ preventScroll: true });
  }, [step]);

  // Mobiel: de knoppenbalk blijft boven het toetsenbord.
  useEffect(() => {
    const vv = window.visualViewport;
    if (!vv) return;
    const set = () => document.documentElement.style.setProperty('--kb', `${Math.max(0, window.innerHeight - vv.height - vv.offsetTop)}px`);
    vv.addEventListener('resize', set);
    vv.addEventListener('scroll', set);
    return () => {
      vv.removeEventListener('resize', set);
      vv.removeEventListener('scroll', set);
      document.documentElement.style.removeProperty('--kb');
    };
  }, []);

  const set = (k) => (v) => {
    setData((d) => ({ ...d, [k]: v?.target ? v.target.value : v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: null }));
  };

  const validate = () => {
    if (step !== 0) return true;
    const e = {};
    if (!data.name.trim()) e.name = T.errors.name;
    if (!data.company.trim()) e.company = T.errors.company;
    if (!EMAIL.test(data.email.trim())) e.email = T.errors.email;
    setErrors(e);
    const first = Object.keys(e)[0];
    if (first) document.getElementById(`cx-${first}`)?.focus();
    return !first;
  };

  const close = () => {
    if (window.history.state?.idx > 0) navigate(-1);
    else navigate('/');
  };

  const label = (list, id) => list.find((x) => x.id === id)?.label ?? id;
  const message = () =>
    [
      `${data.name}, ${data.company}`,
      data.email,
      data.phone,
      '',
      `Branche: ${data.branche ? label(BRANCHES, data.branche) : '-'}`,
      `Doel: ${data.goals.map((g) => label(T.goals, g)).join(', ') || '-'}`,
      `Nodig: ${data.needs.map((n) => label(NEEDS, n)).join(', ') || '-'}`,
      `Wanneer: ${data.when || '-'}`,
      `Budget: ${data.budget || '-'}`,
      `Contact via: ${data.via || '-'}`,
      `Contentscan: ${data.scan ? 'ja' : 'nee'}`,
      '',
      data.message,
    ]
      .filter((l) => l !== undefined)
      .join('\n');

  const submit = async () => {
    // Spam: honeypot ingevuld of sneller dan 3 s na openen. Niets versturen.
    if (honey.current?.value || Date.now() - opened.current < MIN_FILL_MS) return setStep('done');
    if (!filled(CONTACT_ENDPOINT)) return setStep('error');
    setSending(true);
    const qs = new URLSearchParams(window.location.search);
    const utm = Object.fromEntries([...qs].filter(([k]) => k.startsWith('utm_')));
    let from = document.referrer;
    try {
      from = sessionStorage.getItem('xpsr-from') ?? from;
    } catch {
      /* geen opslag */
    }
    try {
      const res = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          ...data,
          branche: data.branche ? label(BRANCHES, data.branche) : '',
          goals: data.goals.map((g) => label(T.goals, g)),
          needs: data.needs.map((n) => label(NEEDS, n)),
          from,
          utm,
          prefill: prefill.current,
          sentAt: new Date().toISOString(),
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      try {
        sessionStorage.removeItem(KEY);
      } catch {
        /* geen opslag */
      }
      setStep('done');
    } catch {
      setStep('error');
    } finally {
      setSending(false);
    }
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (typeof step !== 'number' || sending) return;
    if (!validate()) return;
    if (step < STEPS - 1) setStep(step + 1);
    else submit();
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message());
      setCopied(true);
    } catch {
      /* geen klembord */
    }
  };

  const isStep = typeof step === 'number';
  const tone = isStep ? step : 3;
  const progress = isStep ? (step + 1) / STEPS : 1;
  const done = T.done;
  const privacy = filled(T.privacyLink.to);

  return (
    <div className="cx" data-tone={tone}>
      <div className="cx__bg" aria-hidden="true">
        {[0, 1, 2, 3].map((t) => (
          <span key={t} className={`cx__glow cx__glow--${t} ${t === tone ? 'is-on' : ''}`} />
        ))}
        <span className="fx-grain" />
      </div>

      <header className="cx__top">
        <Link to="/" className="cx__brand">
          XPSR
        </Link>
        <div className="cx__top-r">
          {isStep && (
            <span className="cx__count" aria-label={`Stap ${step + 1} van ${STEPS}`}>
              {step + 1} / {STEPS}
            </span>
          )}
          <button type="button" className="cx__close" onClick={close} aria-label={T.close}>
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M3 3l10 10M13 3L3 13" />
            </svg>
          </button>
        </div>
      </header>
      <div className="cx__progress" aria-hidden="true">
        <span style={{ transform: `scaleX(${progress})` }} />
      </div>

      <div className="cx__layout">
        <div ref={body} key={String(step)} className="cx__body">
          {isStep && (
            <form id="cx-form" className="cx__form" onSubmit={onSubmit} noValidate>
              <h1 className="cx__head">{T.steps[step].head}</h1>
              {/* Honeypot: onzichtbaar voor mensen. */}
              <input ref={honey} type="text" name="website" tabIndex={-1} autoComplete="off" className="cx__hp" aria-hidden="true" />

              {step === 0 && (
                <div className="cx__fields">
                  <Field id="name" label={T.fields.name} autoComplete="name" value={data.name} onChange={set('name')} error={errors.name} required />
                  <Field id="company" label={T.fields.company} autoComplete="organization" value={data.company} onChange={set('company')} error={errors.company} required />
                  <Field id="email" label={T.fields.email} type="email" inputMode="email" autoComplete="email" value={data.email} onChange={set('email')} error={errors.email} required />
                  <Field id="phone" label={T.fields.phone} type="tel" inputMode="tel" autoComplete="tel" value={data.phone} onChange={set('phone')} />
                </div>
              )}

              {step === 1 && (
                <div className="cx__fields">
                  <Pills name="branche" label={T.fields.branche} options={BRANCHES} value={data.branche} onChange={set('branche')} />
                  <Pills name="goals" label={T.fields.goals} options={T.goals} value={data.goals} onChange={set('goals')} multi />
                  <details className="cx__more" open={data.needs.length > 0 || undefined}>
                    <summary className="cx__more-sum">
                      {T.fields.need}
                      <span className="ch-plus" aria-hidden="true" />
                    </summary>
                    <Pills name="needs" label={T.fields.need} options={NEEDS} value={data.needs} onChange={set('needs')} multi />
                  </details>
                </div>
              )}

              {step === 2 && (
                <div className="cx__fields">
                  <Pills name="when" label={T.fields.when} options={T.when} value={data.when} onChange={set('when')} />
                  <Pills name="budget" label={T.fields.budget} options={T.budget} value={data.budget} onChange={set('budget')} />
                  <Pills name="via" label={T.fields.via} options={T.via} value={data.via} onChange={set('via')} />
                  <Field id="message" label={T.fields.message} multiline value={data.message} onChange={set('message')} />
                  <button type="button" role="switch" aria-checked={data.scan} className={`cx__switch ${data.scan ? 'is-on' : ''}`} onClick={() => set('scan')(!data.scan)}>
                    <span className="cx__switch-track" aria-hidden="true">
                      <span />
                    </span>
                    {T.fields.scan}
                  </button>
                  <p className="cx__privacy">
                    {T.privacy}
                    {privacy && (
                      <>
                        {' '}
                        <Link to={T.privacyLink.to} className="ch-link">
                          {T.privacyLink.label}
                        </Link>
                      </>
                    )}
                  </p>
                </div>
              )}
            </form>
          )}

          {step === 'done' && (
            <div className="cx__done" role="status">
              <h1 className="cx__head">{filled(done.head) ? done.head : done.headFallback}</h1>
              <p className="lbl cx__label">{done.label}</p>
              <ol className="cx__next">
                {done.steps.map((s, i) => (
                  <li key={s}>
                    <span className="lbl">{String(i + 1).padStart(2, '0')}</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ol>
              <div className="cx__done-team">
                <PortraitPair className="cx__pair" />
                <Btn href={CONTACT.phoneHref}>{done.call}</Btn>
              </div>
              <Link to="/" className="ch-link cx__home">
                {done.home}
              </Link>
            </div>
          )}

          {step === 'error' && (
            <div className="cx__done" role="alert">
              <h1 className="cx__head">{T.error.head}</h1>
              <ul className="cx__direct">
                <li>
                  <a href={`mailto:${CONTACT.email}`} className="ch-link">
                    {CONTACT.email}
                  </a>
                </li>
                <li>
                  <a href={CONTACT.phoneHref} className="ch-link">
                    {CONTACT.phone}
                  </a>
                </li>
              </ul>
              <div className="cx__done-team">
                <Btn onClick={copy} variant="secondary">
                  {copied ? T.error.copied : T.error.copy}
                </Btn>
                <button type="button" className="cx__text-btn" onClick={() => setStep(2)}>
                  {T.back}
                </button>
              </div>
            </div>
          )}
        </div>

        <aside className="cx__side" aria-label="Direct contact">
          <PortraitPair className="cx__pair" />
          <p>{T.side}</p>
          <Btn href={CONTACT.phoneHref} variant="secondary">
            Bel Yorke
          </Btn>
          <a href={`mailto:${CONTACT.email}`} className="ch-link">
            {CONTACT.email}
          </a>
        </aside>
      </div>

      {isStep && (
        <div className="cx__bar">
          {step > 0 ? (
            <button type="button" className="cx__text-btn" onClick={() => setStep(step - 1)}>
              {T.back}
            </button>
          ) : (
            <span />
          )}
          <Btn type="submit" form="cx-form" disabled={sending}>
            {step < STEPS - 1 ? T.next : T.submit}
          </Btn>
        </div>
      )}
    </div>
  );
}
