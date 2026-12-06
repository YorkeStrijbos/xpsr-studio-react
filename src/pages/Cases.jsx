import { useState } from 'react';
import CasesWall from '../components/CasesWall.jsx';
import CasesFilter from '../components/blocks/CasesFilter.jsx';
import { usePageTitle } from '../lib/usePageTitle.js';
import '../styles/home.css';
import '../styles/clean.css';

const VIEWS = [
  { id: 'wall', label: 'Wall' },
  { id: 'lijst', label: 'Lijst' },
];

/*
 * Werk: de zwevende wall met alle cases (standaard), of als lijst (kaarten, resultaat eerst, met "Toon meer").
 * Het filter op branche staat in de URL (?branche=) en geldt voor beide weergaven.
 */
export default function Cases() {
  usePageTitle('Werk', 'Werk van XPSR: video, foto en social content met echte mensen op echte vloeren. Geen stock.');
  const [view, setView] = useState('wall');

  return (
    <div>
      <header className="page-head container">
        <span className="mono label--red">Werk</span>
        <h1 className="display h1">Werk</h1>
        <div className="view-toggle" role="group" aria-label="Weergave">
          {VIEWS.map((v) => (
            <button key={v.id} type="button" className={`cloud__chip ${view === v.id ? 'is-on' : ''}`} aria-pressed={view === v.id} onClick={() => setView(v.id)}>
              {v.label}
            </button>
          ))}
        </div>
      </header>
      {view === 'wall' ? <CasesWall /> : <CasesFilter />}
    </div>
  );
}
