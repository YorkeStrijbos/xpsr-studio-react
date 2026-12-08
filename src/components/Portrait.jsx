import { TEAM } from '../data/team.ts';

/**
 * Portret van een maker: radius 16px (rond bij size="dot"), lichte korrel, bij hover een zoom van 1.03.
 * size: "large" (4:5), "dot" (klein en rond). Tijdelijke portretten dragen data-mark="check".
 */
export default function Portrait({ who, size = 'large', className = '', eager = false }) {
  const p = typeof who === 'string' ? TEAM.find((t) => t.slug === who) : who;
  return (
    <span className={`pt pt--${size} ${className}`} data-mark={p.check ? 'check' : undefined}>
      <img src={p.src} alt={p.alt} width="1200" height="1500" loading={eager ? 'eager' : 'lazy'} decoding="async" draggable="false" />
      <span className="fx-grain" aria-hidden="true" />
    </span>
  );
}

/** De kleine ronde portretten van het team naast elkaar. */
export function PortraitPair({ className = '' }) {
  return (
    <span className={`pt-pair ${className}`}>
      {TEAM.map((p) => (
        <Portrait key={p.slug} who={p} size="dot" />
      ))}
    </span>
  );
}
