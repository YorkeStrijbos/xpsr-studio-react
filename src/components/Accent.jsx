/**
 * Kop met het laatste woord apart opgemaakt. Sinds 5 december is dat woord niet meer rood: rood is alleen voor
 * REC/live, de primaire CTA, de doorhaling en de garantieband. Het component blijft voor de structuur.
 */
export default function Accent({ text, className }) {
  const words = text.split(' ');
  const last = words.pop();
  return (
    <span className={className}>
      {words.length > 0 && `${words.join(' ')} `}
      <span className="accent">{last}</span>
    </span>
  );
}
