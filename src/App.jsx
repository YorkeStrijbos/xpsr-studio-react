import { Suspense, lazy, useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { ApertureProvider } from './components/Aperture.jsx';
import { ReelProvider } from './components/Reel.jsx';
import Nav from './components/Nav.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
// Subpagina's per route laden: de homepage (en de eerste indruk) komt zo met een kleinere bundel.
const Cases = lazy(() => import('./pages/Cases.jsx'));
const CaseDetail = lazy(() => import('./pages/CaseDetail.jsx'));
const About = lazy(() => import('./pages/About.jsx'));
const Contact = lazy(() => import('./pages/Contact.jsx'));
const Branche = lazy(() => import('./pages/Branche.jsx'));
const BrancheRedirect = lazy(() => import('./pages/Branche.jsx').then((m) => ({ default: m.BrancheRedirect })));
const Dienst = lazy(() => import('./pages/Dienst.jsx'));
const Harderwijk = lazy(() => import('./pages/Dienst.jsx').then((m) => ({ default: m.Harderwijk })));
const Prospect = lazy(() => import('./pages/Prospect.jsx'));
const BranchesPage = lazy(() => import('./pages/Overview.jsx').then((m) => ({ default: m.BranchesPage })));
const DienstenPage = lazy(() => import('./pages/Overview.jsx').then((m) => ({ default: m.DienstenPage })));
import NotFound from './pages/NotFound.jsx';
import { initSmoothScroll } from './lib/scroll.js';
import { SectorProvider } from './lib/sector.jsx';
import VideoCursor from './components/VideoCursor.jsx';

export default function App() {
  useEffect(() => initSmoothScroll(), []);
  const { pathname } = useLocation();
  // /contact is een full-screen flow zonder menu en footer.
  const bare = pathname === '/contact';

  // Vorige pagina voor het contactformulier (gaat mee in de aanvraag).
  useEffect(() => {
    if (bare) return;
    try {
      sessionStorage.setItem('xpsr-from', pathname);
    } catch {
      /* geen opslag */
    }
  }, [pathname, bare]);

  return (
    <ApertureProvider>
      <SectorProvider>
      <ReelProvider>
        <a href="#main" className="skip-link">
          Naar de inhoud
        </a>
        {!bare && <Nav />}
        <main id="main" tabIndex={-1}>
          <Suspense fallback={null}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/cases" element={<Cases />} />
            <Route path="/cases/:slug" element={<CaseDetail />} />
            <Route path="/over-ons" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/branches/:slug" element={<Branche />} />
            <Route path="/branche/:slug" element={<BrancheRedirect />} />
            <Route path="/diensten" element={<DienstenPage />} />
            <Route path="/diensten/:slug" element={<Dienst />} />
            <Route path="/branches" element={<BranchesPage />} />
            <Route path="/marketingbureau-harderwijk" element={<Harderwijk />} />
            <Route path="/voor/:slug" element={<Prospect />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          </Suspense>
        </main>
        {!bare && <Footer />}
        <VideoCursor />
      </ReelProvider>
      </SectorProvider>
    </ApertureProvider>
  );
}
