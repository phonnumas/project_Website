import { Link } from 'react-router-dom';
import ZoomableImage from '../components/ZoomableImage';
import { useEffect, useRef } from 'react';

export default function Home() {
    const communities = [
        { name: "Nang Loeng", path: "/nang-loeng", image: "/NangLoeng.jpg", tag: "Quartier historique" },
        { name: "Ban Chang Mai", path: "/ban-chang-mai", image: "/banchangmai_1.jpg", tag: "Communauté des artisans" },
        { name: "Khlong Lat Mayom", path: "/khlong-lat-mayom", image: "/Mayom_2.jpg", tag: "Marché flottant" },
        { name: "Talat Noi", path: "/talat-noi", image: "/TalatNoi.jpg", tag: "Quartier chinois" },
        { name: "Kudi Chin", path: "/kudi-chin", image: "/KudiChin.jpg", tag: "Héritage portugais" }
    ];

    const horizontalRef = useRef<HTMLDivElement>(null);
    const isDown = useRef(false);
    const startX = useRef(0);
    const scrollLeftPos = useRef(0);

    const handleMouseDown = (e: React.MouseEvent) => {
        isDown.current = true;
        if (horizontalRef.current) {
            horizontalRef.current.style.cursor = 'grabbing';
        }
        document.body.style.userSelect = 'none';
        startX.current = e.clientX;
        scrollLeftPos.current = window.scrollX;
    };

    const handleMouseLeave = () => {
        isDown.current = false;
        if (horizontalRef.current) {
            horizontalRef.current.style.cursor = 'grab';
        }
        document.body.style.userSelect = 'auto';
    };

    const handleMouseUp = () => {
        isDown.current = false;
        if (horizontalRef.current) {
            horizontalRef.current.style.cursor = 'grab';
        }
        document.body.style.userSelect = 'auto';
    };

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!isDown.current) return;
        e.preventDefault();
        const walk = (e.clientX - startX.current) * 1.5; // Scroll speed multiplier
        window.scrollTo(scrollLeftPos.current - walk, window.scrollY);
    };

    useEffect(() => {
        const handleWheel = (e: WheelEvent) => {
            if (e.defaultPrevented) return; // Allow AutoScrollGallery to handle its own wheel

            if (window.innerWidth > 768 && e.deltaY !== 0) {
                // We only do this if they are scrolling vertically on mouse wheel
                window.scrollBy({
                    left: e.deltaY,
                    behavior: 'auto'
                });
                e.preventDefault(); // prevent default vertical scroll if there is any
            }
        };

        window.addEventListener('wheel', handleWheel, { passive: false });
        return () => window.removeEventListener('wheel', handleWheel);
    }, []);

    return (
        <>
            <div className="home-bg-decoration"></div>
            <header id="accueil" className="hero-section">
                <div 
                    className="hero-content horizontal-page-scroll" 
                    ref={horizontalRef}
                    onMouseDown={handleMouseDown}
                    onMouseLeave={handleMouseLeave}
                    onMouseUp={handleMouseUp}
                    onMouseMove={handleMouseMove}
                    style={{ cursor: 'grab' }}
                >
                    
                    {/* Column 1: Intro Text */}
                    <div className="home-col-intro">
                        <h1 className="main-title">Découvrez les quartiers de Bangkok</h1>
                        <h2 className="subtitle">Bienvenue pour un nouveau voyage à Bangkok</h2>
                        <div className="intro-text">
                            <p>Lorsque l’on pense à Bangkok, on imagine souvent les temples, le Grand Palais, la cuisine de rue ou les quartiers commerçants animés. Pourtant, derrière la modernité de la capitale thaïlandaise se cachent de nombreuses communautés anciennes, riches en histoire, en culture et en traditions. Ces communautés ne sont pas seulement des destinations touristiques : elles reflètent aussi le mode de vie, l’identité et le savoir-faire transmis de génération en génération.</p>
                            <p>Ce site vous invite à découvrir cinq communautés emblématiques de Bangkok : Nang Loeng, Ban Chang Mai, Khlong Lat Mayom, Talat Noi et Kudi Chin. Chacune possède un charme unique. Certaines sont célèbres pour leur cuisine et leurs desserts traditionnels, d’autres racontent une longue histoire liée à des habitants de différentes origines. D’autres encore ont su préserver leurs métiers artisanaux et leur mode de vie traditionnel.</p>
                            <p>Vous y trouverez des informations sur leur histoire, leurs lieux d’intérêt, leurs produits locaux, leur mode de vie ainsi que des conseils pratiques pour préparer votre visite. Nous espérons que ce site vous permettra de découvrir Bangkok sous un autre regard, à travers les histoires et la vie quotidienne de ces communautés qui continuent de préserver leur patrimoine culturel.</p>
                            <p>Que vous soyez touriste, passionné de culture ou simplement à la recherche de nouveaux endroits à Bangkok, nous vous invitons à partir avec nous à la découverte de ces communautés locales. Vous y trouverez un patrimoine vivant, des traditions précieuses et des expériences que l’on ne trouve pas toujours dans les guides touristiques.</p>
                        </div>
                    </div>
                    
                    {/* Column 2: Cards */}
                    <div className="home-col-cards">
                        <div className="community-cards-grid">
                            {communities.map((comm, idx) => (
                                <Link to={comm.path} key={idx} className="community-card">
                                    <div className="card-image-container">
                                        <img src={comm.image} alt={comm.name} />
                                    </div>
                                    <div className="card-content">
                                        <h3 className="card-title">{comm.name}</h3>
                                        <div className="card-meta">
                                            <span>{comm.tag}</span>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Column 3: Gallery */}
                    <div className="home-col-gallery">
                        <div className="home-masonry-gallery marquee-wrapper">
                            <div className="marquee-col scroll-up">
                                <div className="marquee-content">
                                    {[1, 3, 1, 3].map((num, i) => (
                                        <div key={`left-${i}`} className="masonry-item">
                                            <ZoomableImage src={`/Homepage/LINE_ALBUM_Homepage_260724_${num}.jpg`} alt={`Homepage Gallery ${num}`} />
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="marquee-col scroll-down">
                                <div className="marquee-content">
                                    {[2, 4, 2, 4].map((num, i) => (
                                        <div key={`right-${i}`} className="masonry-item">
                                            <ZoomableImage src={`/Homepage/LINE_ALBUM_Homepage_260724_${num}.jpg`} alt={`Homepage Gallery ${num}`} />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </header>
        </>
    );
}
