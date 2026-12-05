import { CLIENTS } from '../../content/home.js';

/*
 * Klantnamen als doorlopende band tussen de statements en het werk. Twee kopieën achter elkaar, zodat de
 * animatie naadloos rondgaat; de tweede is voor screenreaders verborgen. Reduced motion: stilstaand.
 */
export default function ClientTicker() {
  return (
    <section className="s-ticker tk" aria-label={CLIENTS.heading}>
      <div className="tk__track">
        {[0, 1].map((n) => (
          <ul key={n} className="tk__set" aria-hidden={n === 1 || undefined}>
            {CLIENTS.names.map((c) => (
              <li key={c} className="display tk__name">
                {c}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}
