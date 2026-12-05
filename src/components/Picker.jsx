import { useEffect, useId, useRef, useState } from 'react';
import { useMediaQuery } from '../lib/motion.js';

/*
 * Keuzemenu in een zin ("... voor [Horeca ▾]", "Ik wil [meer klanten ▾]."). Knop met aria-haspopup="listbox";
 * de lijst is role="listbox" met role="option" (spans, want het menu staat midden in een zin of kop). Toetsenbord: pijlen, Home/End, Enter/Spatie kiest, Escape sluit,
 * de focus gaat terug naar de knop. Op mobiel opent de lijst als sheet die van onderen opschuift.
 * Groen = klikbaar: de knop en de actieve optie zijn groen.
 */
export default function Picker({ value, options, onChange, label, className = '', onInteract }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const btn = useRef(null);
  const list = useRef(null);
  const id = useId();
  const mobile = useMediaQuery('(max-width: 767px)');
  const current = options.find((o) => o.key === value) ?? options[0];

  const show = () => {
    onInteract?.();
    setActive(Math.max(0, options.findIndex((o) => o.key === value)));
    setOpen(true);
  };
  const close = (focus = true) => {
    setOpen(false);
    if (focus) btn.current?.focus();
  };
  const choose = (i) => {
    onInteract?.();
    onChange(options[i].key);
    close();
  };

  useEffect(() => {
    if (!open) return;
    list.current?.focus();
    const out = (e) => {
      if (!list.current?.contains(e.target) && !btn.current?.contains(e.target)) close(false);
    };
    document.addEventListener('pointerdown', out);
    return () => document.removeEventListener('pointerdown', out);
  }, [open]);

  const onKey = (e) => {
    const n = options.length;
    const moves = { ArrowDown: active + 1, ArrowUp: active - 1, Home: 0, End: n - 1 };
    if (e.key in moves) {
      e.preventDefault();
      setActive((moves[e.key] + n) % n);
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      choose(active);
    } else if (e.key === 'Escape' || e.key === 'Tab') {
      e.preventDefault();
      close();
    }
  };

  return (
    <span className={`pick ${open ? 'is-open' : ''} ${className}`}>
      <button
        ref={btn}
        type="button"
        className="pick__btn"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-label={`${label}: ${current.label}`}
        onClick={() => (open ? close() : show())}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault();
            show();
          }
        }}
      >
        <span className="pick__value">{current.label}</span>
        <svg className="pick__caret" viewBox="0 0 10 6" aria-hidden="true">
          <path d="M1 1l4 4 4-4" />
        </svg>
      </button>
      {open && mobile && <span className="pick__backdrop" aria-hidden="true" onClick={() => close()} />}
      {open && (
        <span
          ref={list}
          id={`${id}-list`}
          role="listbox"
          tabIndex={-1}
          aria-label={label}
          aria-activedescendant={`${id}-${active}`}
          className={`pick__list ${mobile ? 'pick__list--sheet' : ''}`}
          onKeyDown={onKey}
        >
          {options.map((o, i) => (
            <span
              key={o.key}
              id={`${id}-${i}`}
              role="option"
              aria-selected={o.key === value}
              className={`pick__opt ${i === active ? 'is-active' : ''}`}
              onPointerEnter={() => setActive(i)}
              onClick={() => choose(i)}
            >
              {o.label}
            </span>
          ))}
        </span>
      )}
    </span>
  );
}
