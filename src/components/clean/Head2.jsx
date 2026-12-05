/** Kop in twee tinten: eerste zin in de hoofdkleur, tweede grijs. `strike` zet een rode doorhaling op een woord. */
export default function Head2({ lines, as: Tag = 'h2', id, className = '' }) {
  const [a, b] = lines;
  return (
    <Tag id={id} className={`head2 ${className}`}>
      <span className="head2__a">{a}</span>
      {b && <span className="head2__b">{b}</span>}
    </Tag>
  );
}
