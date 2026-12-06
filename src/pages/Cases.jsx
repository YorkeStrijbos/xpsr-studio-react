import CasesFilter from '../components/blocks/CasesFilter.jsx';
import { usePageTitle } from '../lib/usePageTitle.js';
import '../styles/clean.css';
import '../styles/home.css';

/*
 * Werk: alle cases in de werk-sectie (zelfde component als op /branches), met filter op branche (?branche=),
 * eerst vier groot, daarna kleiner, en "Toon meer".
 */
export default function Cases() {
  usePageTitle('Werk', 'Werk van XPSR: video, foto en social content met echte mensen op echte vloeren. Geen stock.');
  return (
    <div className="cases-page-clean">
      <div className="ch-page-top" />
      <CasesFilter as="h1" />
    </div>
  );
}
