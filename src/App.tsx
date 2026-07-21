import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import './index.css';

import Home from './pages/Home';
import NangLoeng from './pages/NangLoeng';
import BanChangMai from './pages/BanChangMai';
import KhlongLatMayom from './pages/KhlongLatMayom';
import TalatNoi from './pages/TalatNoi';
import KudiChin from './pages/KudiChin';
import Contact from './pages/Contact';

function ScrollToTop() {
    const { pathname } = useLocation();
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);
    return null;
}

function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <BrowserRouter>
      <ScrollToTop />
      <nav className="navbar">
          <div className="nav-container">
              <a href="/" className="logo">Carte de Bangkok</a>
              
              <div className="hamburger" onClick={toggleMenu}>
                  <span></span>
                  <span></span>
                  <span></span>
              </div>
              
              <ul className={`nav-links ${isMobileMenuOpen ? 'active' : ''}`}>
                  <li><a href="/nang-loeng">Nang Loeng</a></li>
                  <li><a href="/ban-chang-mai">Ban Chang Mai</a></li>
                  <li><a href="/khlong-lat-mayom">Khlong Lat Mayom</a></li>
                  <li><a href="/talat-noi">Talat Noi</a></li>
                  <li><a href="/kudi-chin">Kudi Chin</a></li>
                  <li><a href="/contact">Contact</a></li>
              </ul>
          </div>
      </nav>

      <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/nang-loeng" element={<NangLoeng />} />
          <Route path="/ban-chang-mai" element={<BanChangMai />} />
          <Route path="/khlong-lat-mayom" element={<KhlongLatMayom />} />
          <Route path="/talat-noi" element={<TalatNoi />} />
          <Route path="/kudi-chin" element={<KudiChin />} />
          <Route path="/contact" element={<Contact />} />
      </Routes>

      <footer>
          <div className="container">
              <p>&copy; 2024 Carte des communautés de Bangkok. Projet par Maprang et Praew.</p>
          </div>
      </footer>
    </BrowserRouter>
  );
}

export default App;
