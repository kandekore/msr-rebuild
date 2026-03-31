import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';

function ScrollRestoration() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import Home from './pages/Home';
import Services from './pages/Services';
import About from './pages/About';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';
import AdminLogin from './admin/AdminLogin';
import AdminDashboard from './admin/AdminDashboard';

function SiteLayout({ settings }) {
  return (
    <>
      <Navbar settings={settings} />
      <Routes>
        <Route path="/" element={<Home settings={settings} />} />
        <Route path="/services" element={<Services />} />
        <Route path="/about" element={<About settings={settings} />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/contact" element={<Contact settings={settings} />} />
      </Routes>
      <Footer settings={settings} />
      <WhatsAppButton settings={settings} />
    </>
  );
}

export default function App() {
  const [settings, setSettings] = useState(null);

  useEffect(() => {
    fetch('/api/settings')
      .then(r => r.json())
      .then(setSettings)
      .catch(() => setSettings({}));
  }, []);

  return (
    <BrowserRouter>
      <ScrollRestoration />
      <Routes>
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route
          path="/admin/*"
          element={<AdminDashboard onSettingsChange={setSettings} />}
        />
        <Route
          path="/*"
          element={<SiteLayout settings={settings} />}
        />
      </Routes>
    </BrowserRouter>
  );
}
