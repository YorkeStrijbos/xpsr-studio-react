// Vanaf deze lengte wordt de grijze tweede zin kleiner gezet, zodat de kop compact blijft.
const LONG = 45;

/** Kop in twee tinten: eerste zin in de hoofdkleur, tweede grijs. Een lange tweede zin wordt kleiner gezet. */
export default function Head2({ lines, as: Tag = 'h2', id, className = '' }) {
  const [a, b] = lines;
  return (
    <Tag id={id} className={`head2 ${b && b.length > LONG ? 'head2--long' : ''} ${className}`}>
      <span className="head2__a">{a}</span>
      {b && <span className="head2__b">{b}</span>}
    </Tag>
  );
}
