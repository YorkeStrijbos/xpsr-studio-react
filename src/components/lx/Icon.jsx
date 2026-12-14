import * as L from 'lucide-react';

/*
 * Iconen voor het lichte thema: één set (Lucide), stroke 1.5. size="text" (20px, in tekst en chips) of "tile"
 * (24px, in een tegel van 40px). Iconen vervangen zinnen, dus ze krijgen geen eigen label: de tekst ernaast zegt het.
 */
export default function Icon({ name, size = 'text', className = '' }) {
  const C = L[name];
  if (!C) throw new Error(`Onbekend icoon: ${name}`);
  const px = size === 'tile' ? 24 : 20;
  const svg = <C size={px} strokeWidth={1.5} aria-hidden="true" focusable="false" className={size === 'tile' ? '' : className} />;
  return size === 'tile' ? <span className={`lx-tile ${className}`}>{svg}</span> : svg;
}

/** Chip: icoon met een paar woorden. */
export function Chip({ icon, children, className = '' }) {
  return (
    <span className={`lx-chip ${className}`}>
      {icon && <Icon name={icon} />}
      {children}
    </span>
  );
}
