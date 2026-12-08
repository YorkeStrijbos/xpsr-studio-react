import { flagOf, txt } from '../data/flags.ts';

/** Klein mono-label bij verzonnen inhoud. */
export function Voorbeeld() {
  return <span className="fl-voorbeeld">voorbeeld</span>;
}

/**
 * Toont een tekstveld en markeert tijdelijke inhoud: data-mark="check" of "dummy" (stippellijn met ?markeer=1),
 * en bij dummy het label "voorbeeld". flag: forceer een soort (voor items zonder { text }-object).
 */
export default function Flag({ v, flag, as: Tag = 'span', className, children, label = true, ...rest }) {
  const f = flag ?? flagOf(v);
  return (
    <Tag className={className} data-mark={f ?? undefined} {...rest}>
      {children ?? txt(v)}
      {f === 'dummy' && label && (
        <>
          {' '}
          <Voorbeeld />
        </>
      )}
    </Tag>
  );
}
