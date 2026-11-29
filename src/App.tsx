import { useEffect, useState } from 'react';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import CampusShopsPage from './pages/CampusShopsPage';
import FAQsPage from './pages/FAQsPage';
import ContactPage from './pages/ContactPage';
export default function App() {
  const [path, setPath] = useState(window.location.pathname.replace(/\/$/, '') || '/');
  useEffect(() => {
    const handleNavigation = () => setPath(window.location.pathname.replace(/\/$/, '') || '/');
    window.addEventListener('popstate', handleNavigation);
    return () => window.removeEventListener('popstate', handleNavigation);
  }, []);
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }); }, [path]);
  if (path === '/about') return <AboutPage/>;
  if (path === '/campus-shops') return <CampusShopsPage/>;
  if (path === '/faqs') return <FAQsPage/>;
  if (path === '/contact') return <ContactPage/>;
  return <HomePage/>;
}
