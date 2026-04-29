import { BrowserRouter, Routes, Route, useLocation } from 'react-router';
import { useEffect } from 'react';
import { HomePage } from './pages/home-page';
import { TopInfosPage } from './pages/top-infos-page';
import { LiveMatchesPage } from './pages/live-matches-page';
import { EvenementsPage } from './pages/evenements-page';
import { AboutPage } from './pages/about-page';
import { ContactPage } from './pages/contact-page';

function ScrollToTop() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/top-infos" element={<TopInfosPage />} />
        <Route path="/matchs-live" element={<LiveMatchesPage />} />
        <Route path="/evenements" element={<EvenementsPage />} />
        <Route path="/a-propos" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
    </BrowserRouter>
  );
}