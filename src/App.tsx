import { useEffect, useState } from 'react';
import { Routes, Route, useLocation, Link } from 'react-router-dom';
import './index.css';

import Home from './pages/Home';
import NangLoeng from './pages/NangLoeng';
import BanChangMai from './pages/BanChangMai';
import KhlongLatMayom from './pages/KhlongLatMayom';
import TalatNoi from './pages/TalatNoi';
import KudiChin from './pages/KudiChin';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';
import RouteSeo from './components/RouteSeo';

function ScrollToTop() {
    const { pathname, hash } = useLocation();
    useEffect(() => {
        if (hash) {
            setTimeout(() => {
                const element = document.getElementById(hash.replace('#', ''));
                if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                }
            }, 100);
        } else {
            window.scrollTo(0, 0);
        }
    }, [pathname, hash]);
    return null;
}

// New Component: Floating Scroll To Top Button
function ScrollToTopButton() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const toggleVisibility = () => {
            if (window.scrollY > 300) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };
        window.addEventListener('scroll', toggleVisibility);
        return () => window.removeEventListener('scroll', toggleVisibility);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        });
    };

    if (!isVisible) return null;

    return (
        <button className="scroll-to-top-btn" onClick={scrollToTop} aria-label="Scroll to top">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="12" y1="19" x2="12" y2="5"></line>
                <polyline points="5 12 12 5 19 12"></polyline>
            </svg>
        </button>
    );
}

function App() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(true);
    const { pathname } = useLocation();
    const [openDropdown, setOpenDropdown] = useState<string | null>(pathname);

    useEffect(() => {
        setOpenDropdown(pathname);
    }, [pathname]);

    const toggleMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    const handleTopicClick = (e: React.MouseEvent, path: string) => {
        if (openDropdown === path) {
            e.preventDefault();
            setOpenDropdown(null);
        } else if (pathname === path) {
            e.preventDefault();
            setOpenDropdown(path);
        }
    };

    return (
        <>
            <RouteSeo />
            <ScrollToTop />
            <ScrollToTopButton />
            <nav className={`navbar ${isSidebarCollapsed ? 'collapsed' : ''} ${pathname === '/' ? 'home-navbar' : ''}`}>
                <div className="nav-container">
                    <div className="nav-header-row">
                        <div className="sidebar-toggle" onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)} title="Toggle Sidebar">
                            <i className="fa-solid fa-bars"></i>
                        </div>
                        <Link to="/" className="logo">Regards sur Bangkok</Link>
                    </div>

                    <div className="hamburger" onClick={toggleMenu}>
                        <i className={`fa-solid ${isMobileMenuOpen ? 'fa-xmark' : 'fa-bars'}`}></i>
                    </div>

                    {isMobileMenuOpen && (
                        <div className="mobile-menu-overlay" onClick={toggleMenu}></div>
                    )}

                    <ul className={`nav-links ${isMobileMenuOpen ? 'active' : ''}`}>
                        <li className={`nav-item-dropdown ${openDropdown === '/nang-loeng' ? 'active-dropdown' : ''}`}>
                            <Link to="/nang-loeng" className="nav-topic-link" onClick={(e) => handleTopicClick(e, '/nang-loeng')}>Nang Loeng <i className="fa-solid fa-chevron-down dropdown-arrow"></i></Link>
                            <ul className="dropdown-menu">
                                <li><Link to="/nang-loeng#origine" onClick={() => setIsMobileMenuOpen(false)}>L'origine</Link></li>
                                <li><Link to="/nang-loeng#particularites" onClick={() => setIsMobileMenuOpen(false)}>Les particularités</Link></li>
                                <li><Link to="/nang-loeng#produits" onClick={() => setIsMobileMenuOpen(false)}>Les produits</Link></li>
                                <li><Link to="/nang-loeng#mode-de-vie" onClick={() => setIsMobileMenuOpen(false)}>Le mode de vie</Link></li>
                                <li><Link to="/nang-loeng#transport" onClick={() => setIsMobileMenuOpen(false)}>Comment s’y rendre</Link></li>
                            </ul>
                        </li>
                        <li className={`nav-item-dropdown ${openDropdown === '/ban-chang-mai' ? 'active-dropdown' : ''}`}>
                            <Link to="/ban-chang-mai" className="nav-topic-link" onClick={(e) => handleTopicClick(e, '/ban-chang-mai')}>Ban Chang Mai <i className="fa-solid fa-chevron-down dropdown-arrow"></i></Link>
                            <ul className="dropdown-menu">
                                <li><Link to="/ban-chang-mai#origine" onClick={() => setIsMobileMenuOpen(false)}>L'origine</Link></li>
                                <li><Link to="/ban-chang-mai#particularites" onClick={() => setIsMobileMenuOpen(false)}>Les particularités</Link></li>
                                <li><Link to="/ban-chang-mai#produits" onClick={() => setIsMobileMenuOpen(false)}>Les produits</Link></li>
                                <li><Link to="/ban-chang-mai#mode-de-vie" onClick={() => setIsMobileMenuOpen(false)}>Le mode de vie</Link></li>
                                <li><Link to="/ban-chang-mai#transport" onClick={() => setIsMobileMenuOpen(false)}>Comment s’y rendre</Link></li>
                            </ul>
                        </li>
                        <li className={`nav-item-dropdown ${openDropdown === '/khlong-lat-mayom' ? 'active-dropdown' : ''}`}>
                            <Link to="/khlong-lat-mayom" className="nav-topic-link" onClick={(e) => handleTopicClick(e, '/khlong-lat-mayom')}>Khlong Lat Mayom <i className="fa-solid fa-chevron-down dropdown-arrow"></i></Link>
                            <ul className="dropdown-menu">
                                <li><Link to="/khlong-lat-mayom#origine" onClick={() => setIsMobileMenuOpen(false)}>L'origine</Link></li>
                                <li><Link to="/khlong-lat-mayom#particularites" onClick={() => setIsMobileMenuOpen(false)}>Les particularités</Link></li>
                                <li><Link to="/khlong-lat-mayom#produits" onClick={() => setIsMobileMenuOpen(false)}>Les produits</Link></li>
                                <li><Link to="/khlong-lat-mayom#mode-de-vie" onClick={() => setIsMobileMenuOpen(false)}>Le mode de vie</Link></li>
                                <li><Link to="/khlong-lat-mayom#transport" onClick={() => setIsMobileMenuOpen(false)}>Comment s’y rendre</Link></li>
                            </ul>
                        </li>
                        <li className={`nav-item-dropdown ${openDropdown === '/talat-noi' ? 'active-dropdown' : ''}`}>
                            <Link to="/talat-noi" className="nav-topic-link" onClick={(e) => handleTopicClick(e, '/talat-noi')}>Talat Noi <i className="fa-solid fa-chevron-down dropdown-arrow"></i></Link>
                            <ul className="dropdown-menu">
                                <li><Link to="/talat-noi#origine" onClick={() => setIsMobileMenuOpen(false)}>L'origine</Link></li>
                                <li><Link to="/talat-noi#particularites" onClick={() => setIsMobileMenuOpen(false)}>Les particularités</Link></li>
                                <li><Link to="/talat-noi#produits" onClick={() => setIsMobileMenuOpen(false)}>Les produits</Link></li>
                                <li><Link to="/talat-noi#mode-de-vie" onClick={() => setIsMobileMenuOpen(false)}>Le mode de vie</Link></li>
                                <li><Link to="/talat-noi#transport" onClick={() => setIsMobileMenuOpen(false)}>Comment s’y rendre</Link></li>
                            </ul>
                        </li>
                        <li className={`nav-item-dropdown ${openDropdown === '/kudi-chin' ? 'active-dropdown' : ''}`}>
                            <Link to="/kudi-chin" className="nav-topic-link" onClick={(e) => handleTopicClick(e, '/kudi-chin')}>Kudi Chin <i className="fa-solid fa-chevron-down dropdown-arrow"></i></Link>
                            <ul className="dropdown-menu">
                                <li><Link to="/kudi-chin#origine" onClick={() => setIsMobileMenuOpen(false)}>L'origine</Link></li>
                                <li><Link to="/kudi-chin#particularites" onClick={() => setIsMobileMenuOpen(false)}>Les particularités</Link></li>
                                <li><Link to="/kudi-chin#produits" onClick={() => setIsMobileMenuOpen(false)}>Les produits</Link></li>
                                <li><Link to="/kudi-chin#mode-de-vie" onClick={() => setIsMobileMenuOpen(false)}>Le mode de vie</Link></li>
                                <li><Link to="/kudi-chin#transport" onClick={() => setIsMobileMenuOpen(false)}>Comment s’y rendre</Link></li>
                            </ul>
                        </li>
                        <li><Link to="/contact" onClick={() => setIsMobileMenuOpen(false)}>L'équipe de réalisation</Link></li>
                    </ul>
                </div>
            </nav>

            <div className={`main-content-wrapper ${isSidebarCollapsed ? 'expanded' : ''} ${pathname === '/' ? 'home-layout' : ''}`}>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/nang-loeng" element={<NangLoeng />} />
                    <Route path="/ban-chang-mai" element={<BanChangMai />} />
                    <Route path="/khlong-lat-mayom" element={<KhlongLatMayom />} />
                    <Route path="/talat-noi" element={<TalatNoi />} />
                    <Route path="/kudi-chin" element={<KudiChin />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="*" element={<NotFound />} />
                </Routes>

                <footer>
                    <div className="container">
                        <p>&copy; 2026 Regards sur Bangkok, projet de l’université Silpakorn</p>
                    </div>
                </footer>
            </div>
        </>
    );
}

export default App;
