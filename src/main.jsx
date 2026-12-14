import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './styles/tokens.css';
import './styles/base.css';
import './styles/viewfinder.css';
import './styles/pages.css';
import './styles/theme-light.css';
import App from './App.jsx';

// ?markeer=1: tijdelijke inhoud zichtbaar maken (blijft aan in deze sessie; ?markeer=0 zet hem uit).
try {
  const m = new URLSearchParams(window.location.search).get('markeer');
  if (m !== null) sessionStorage.setItem('xpsr-markeer', m);
  if (sessionStorage.getItem('xpsr-markeer') === '1') document.documentElement.classList.add('is-markeer');
} catch {
  /* geen opslag */
}

// Thema: xpsr_Dark is de standaard; de lichte versie (wit, rood en zwart, geen groen) via VITE_THEME=light.
// In development kan ?thema=licht of ?thema=donker het thema voor deze sessie wisselen.
try {
  const t = new URLSearchParams(window.location.search).get('thema');
  if (t) sessionStorage.setItem('xpsr-thema', t);
  const licht = import.meta.env.DEV && sessionStorage.getItem('xpsr-thema') ? sessionStorage.getItem('xpsr-thema') === 'licht' : import.meta.env.VITE_THEME === 'light';
  if (licht) document.documentElement.dataset.theme = 'light';
} catch {
  /* geen opslag */
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '') || '/'}>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
