import { useState, useEffect, useCallback } from 'react';
import Navbar from './components/layout/Navbar.jsx';
import Footer from './components/layout/Footer.jsx';
import BootSequence from './components/ui/BootSequence.jsx';
import WelcomeModal from './components/ui/WelcomeModal.jsx';
import HomePage from './pages/HomePage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import BlogPage from './pages/BlogPage.jsx';
import WorkPage from './pages/WorkPage.jsx';

const PAGES = { home: HomePage, about: AboutPage, blog: BlogPage, work: WorkPage };

export default function App() {
  const [page, setPage] = useState('home');
  const [theme, setTheme] = useState('dark');
  const [booting, setBooting] = useState(true);
  const [showWelcome, setShowWelcome] = useState(false);

  const navigate = useCallback((id) => { setPage(id); window.scrollTo({ top: 0 }); }, []);
  const toggleTheme = useCallback(() => setTheme((t) => (t === 'dark' ? 'light' : 'dark')), []);
  useEffect(() => { document.body.setAttribute('data-theme', theme); }, [theme]);
  const finishBoot = useCallback(() => { setBooting(false); setShowWelcome(true); }, []);

  const Current = PAGES[page];
  return (
    <>
      <div className="crt-overlay" aria-hidden="true" />
      {booting && <BootSequence onDone={finishBoot} />}
      {showWelcome && <WelcomeModal onClose={() => setShowWelcome(false)} />}
      <Navbar page={page} onNavigate={navigate} theme={theme} onToggleTheme={toggleTheme} />
      <main aria-hidden={booting}><Current onNavigate={navigate} /></main>
      <Footer onNavigate={navigate} />
    </>
  );
}
