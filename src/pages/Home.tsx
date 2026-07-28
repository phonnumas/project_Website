import { useRef, useEffect } from 'react';

export default function Home() {
    const galleryRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleWheel = (e: WheelEvent) => {
            if (galleryRef.current && galleryRef.current.contains(e.target as Node)) {
                e.preventDefault();
                galleryRef.current.scrollLeft += e.deltaY;
            }
        };

        const currentRef = galleryRef.current;
        if (currentRef) {
            currentRef.addEventListener('wheel', handleWheel, { passive: false });
        }

        return () => {
            if (currentRef) {
                currentRef.removeEventListener('wheel', handleWheel);
            }
        };
    }, []);

    return (
        <>
            <div className="home-bg-decoration"></div>
            <header id="accueil" className="hero-section">
          <div className="hero-content">
              <h1 className="main-title">Découvrez les quartiers de Bangkok</h1>
              <h2 className="subtitle">Bienvenue pour un nouveau voyage à Bangkok</h2>
              <div className="intro-text">
                  <p>Lorsque l’on pense à Bangkok, on imagine souvent les temples, le Grand Palais, la cuisine de rue ou les quartiers commerçants animés. Pourtant, derrière la modernité de la capitale thaïlandaise se cachent de nombreuses communautés anciennes, riches en histoire, en culture et en traditions. Ces communautés ne sont pas seulement des destinations touristiques : elles reflètent aussi le mode de vie, l’identité et le savoir-faire transmis de génération en génération.</p>
                  <p>Ce site vous invite à découvrir cinq communautés emblématiques de Bangkok : Nang Loeng, Ban Chang Mai, Khlong Lat Mayom, Talat Noi et Kudi Chin. Chacune possède un charme unique. Certaines sont célèbres pour leur cuisine et leurs desserts traditionnels, d’autres racontent une longue histoire liée à des habitants de différentes origines. D’autres encore ont su préserver leurs métiers artisanaux et leur mode de vie traditionnel.</p>
                  <p>Vous y trouverez des informations sur leur histoire, leurs lieux d’intérêt, leurs produits locaux, leur mode de vie ainsi que des conseils pratiques pour préparer votre visite. Nous espérons que ce site vous permettra de découvrir Bangkok sous un autre regard, à travers les histoires et la vie quotidienne de ces communautés qui continuent de préserver leur patrimoine culturel.</p>
                  <p>Que vous soyez touriste, passionné de culture ou simplement à la recherche de nouveaux endroits à visiter à Bangkok, nous vous invitons à partir avec nous à la découverte de ces communautés locales. Vous y trouverez un patrimoine vivant, des traditions précieuses et des expériences que l’on ne trouve pas toujours dans les guides touristiques.</p>
              </div>
              
              <div className="horizontal-scroll-gallery" ref={galleryRef}>
                  {Array.from({ length: 4 }, (_, i) => i + 1).map(num => (
                      <img key={num} src={`/Homepage/LINE_ALBUM_Homepage_260724_${num}.jpg`} alt={`Homepage Gallery ${num}`} />
                  ))}
              </div>
              <p className="mobile-scroll-hint">👈 Faites glisser pour voir plus de photos 👉</p>
          </div>
      </header>
        </>
    );
}
