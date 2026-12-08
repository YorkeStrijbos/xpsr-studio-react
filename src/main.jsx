import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './styles/tokens.css';
import './styles/base.css';
import './styles/viewfinder.css';
import './styles/pages.css';
import App from './App.jsx';

// ?markeer=1: tijdelijke inhoud zichtbaar maken (blijft aan in deze sessie; ?markeer=0 zet hem uit).
try {
  const m = new URLSearchParams(window.location.search).get('markeer');
  if (m !== null) sessionStorage.setItem('xpsr-markeer', m);
  if (sessionStorage.getItem('xpsr-markeer') === '1') document.documentElement.classList.add('is-markeer');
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
