import { useRef, useEffect } from 'react';

export default function KudiChin() {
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
        <main className="community-page-layout">
            <div className="kudi-chin-bg-decoration"></div>
            <section id="kudi-chin" className="community-section">
              <div className="container">
                  <div className="community-header">
                      <h2>Kudi Chin</h2>
                      <div className="header-decoration"></div>
                  </div>

                  
                    <div className="community-page-layout">

                        <div className="community-main-content" style={{ paddingTop: '45vh' }}>
                            <div className="community-split">
                      <div className="left-column">
                          <div className="content-block">
                              <h3 id="origine">L’origine</h3>
                              <p>Kudi Chin est une communauté historique située sur les rives du fleuve Chao Phraya. Son origine remonte à l’époque du royaume de Thonburi, il y a plus de 250 ans. Après avoir établi Thonburi comme capitale du Siam, le roi Taksin accorda des terres dans cette zone aux Portugais qui avaient apporté leur soutien au royaume sur les plans militaire et commercial. Cette concession favorisa l’installation d’une communauté portugaise et catholique qui s’y développa progressivement.</p>
                              <p>Le nom « Kudi Chin » proviendrait de deux mots : kudi qui désigne un lieu de résidence ou un établissement religieux et chin, terme autrefois employé pour désigner les Chinois ou certaines communautés étrangères. Cette appellation est restée en usage jusqu’à aujourd’hui. Au fil du temps, Kudi Chin est devenue une communauté multiculturelle où coexistent harmonieusement les cultures thaïlandaise, chinoise, portugaise et mône. Cette diversité se reflète dans la langue, la religion, la gastronomie ainsi que dans les traditions locales, contribuant à forger l’identité particulière du quartier.</p>
                              <p>Aujourd’hui, la communauté préserve encore son patrimoine architectural, son mode de vie traditionnel et son héritage culinaire. Parmi ses spécialités les plus emblématiques figure le Khanom Farang Kudi Chin, une pâtisserie transmise de génération en génération et considérée comme un précieux héritage culturel. Grâce à sa richesse historique et culturelle, Kudi Chin constitue aujourd’hui l’un des sites patrimoniaux les plus remarquables de Bangkok.</p>
                          </div>

                          <div className="content-block">
                              <h3 id="particularites">Les particularités de la communauté</h3>
                              <div className="list-item">
                                  <h4>1. Une destination culturelle au bord du fleuve Chao Phraya</h4>
                                  <p>La communauté possède de nombreuses ruelles anciennes, une atmosphère paisible ainsi qu’une architecture traditionnelle bien préservée. C’est un lieu idéal pour se promener, découvrir le mode de vie des habitants et apprécier l’identité culturelle du quartier</p>
                              </div>
                              <div className="list-item">
                                  <h4>2. Une gastronomie locale aux saveurs uniques</h4>
                                  <p>Kudi Chin est réputée pour ses spécialités culinaires traditionnelles, notamment le célèbre Khanom Farang Kudi Chin. Ces produits sont encore préparés selon des recettes familiales transmises de génération en génération, permettant aux visiteurs de découvrir des saveurs authentiques devenues rares ailleurs.</p>
                              </div>
                              <div className="list-item">
                                  <h4>3. Un lieu de découverte historique et culturelle</h4>
                                  <p>La communauté abrite plusieurs musées, lieux de culte et sites historiques permettant aux visiteurs de mieux comprendre son histoire, ses croyances et son patrimoine culturel à travers une expérience immersive sur place.</p>
                              </div>
                          </div>
                      </div>

                      <div className="right-column">
                          <div className="content-block">
                              <h3 id="produits">Les produits emblématiques de la communauté</h3>
                              
                              <div className="image-grid-4">
                                  <img src="/KudiChin_2.jpg" alt="Kudi Chin - Image 2" className="grid-image" />
                                  <img src="/KudiChin_3.jpg" alt="Kudi Chin - Image 3" className="grid-image" />
                                  <img src="/KudiChin_4.jpg" alt="Kudi Chin - Image 4" className="grid-image" />
                                  <img src="/KudiChin_5.jpg" alt="Kudi Chin - Image 5" className="grid-image" style={{ objectPosition: 'center 30%' }} />
                              </div>
                              <div className="list-item">
                                  <h4>1. Khanom Farang Kudi Chin</h4>
                                  <p>Cette pâtisserie traditionnelle est l’un des symboles de la communauté. Inspirée de l’influence portugaise, elle possède une texture moelleuse et un parfum délicat. Elle est généralement décorée de raisins secs, de fruits confits ou de fruits séchés. Elle constitue également un souvenir incontournable pour les visiteurs.</p>
                              </div>
                              <div className="list-item">
                                  <h4>2. Les chaussons au curry traditionnels de Kudi Chin</h4>
                                  <p>Préparés selon une recette familiale transmise depuis plusieurs générations, ces chaussons au curry témoignent des influences occidentales et portugaises présentes dans la communauté. Leur pâte croustillante et friable peut être garnie de poulet ou d’une préparation sucrée. Ils sont souvent appréciés comme collation ou souvenir gourmand par les visiteurs.</p>
                              </div>
                              <div className="list-item">
                                  <h4>3. Khanom Chin de Kudi Chin</h4>
                                  <p>Le Khanom Chin de Kudi Chin est l’une des spécialités culinaires de la communauté. Préparé à partir de nouilles de riz fermentées accompagnées d’une sauce traditionnelle, ce plat illustre le riche héritage culturel et gastronomique du quartier. Sa recette, transmise au fil des générations, fait partie intégrante de l’identité locale.</p>
                              </div>
                              <div className="list-item">
                                  <h4>4. Les souvenirs et l’artisanat local</h4>
                                  <p>La communauté propose également divers souvenirs et créations artisanales inspirés de son histoire et de son identité culturelle, tels originaux objets faits main, aimants, cartes postales et d’autres produits locaux. Ces articles constituent des cadeaux appréciés pour garder un souvenir de la visite.</p>
                              </div>
                          </div>

                          <div className="content-block">
                              <h3 id="mode-de-vie">Le mode de vie et l’identité culturelle</h3>
                              
                              <div className="image-grid-4">
                                  <img src="/KudiChin_1.jpg" alt="Kudi Chin Lifestyle 1" className="grid-image" />
                                  <img src="/KudiChin_51.jpg" alt="Kudi Chin Lifestyle 2" className="grid-image" />
                              </div>

                              <p>Les habitants de Kudi Chin continuent de mener un mode de vie traditionnel. Beaucoup exercent des activités commerciales ou se consacrent à la préparation de plats et de pâtisseries traditionnels dont les recettes ont été transmises au sein des familles depuis plusieurs générations. De nombreuses familles utilisent encore les recettes et les méthodes de fabrication transmises de génération en génération, ce qui permet de préserver le patrimoine culinaire local.</p>
                              <p>L’identité de la communauté repose sur la coexistence et le mélange harmonieux des cultures thaïlandaise, chinoise et portugaise. Cette diversité se reflète dans la gastronomie, l’architecture, les lieux de culte et le quotidien des habitants. Grâce à cette richesse culturelle, Kudi Chin demeure aujourd’hui une communauté multiculturelle pleine de charme et d’une grande valeur historique à Bangkok.</p>
                          </div>

                          <div className="content-block transport-block">
                              <h3 id="transport">Comment s’y rendre</h3>
                              <ul>
                                  <li><strong>En MRT (métro) :</strong> Ligne bleue: descendre à la station Itsaraphap (BL32), sortie 2. La communauté se trouve à environ 800 à 1 000 mètres de la station. Il est également possible de prendre un moto-taxi pour rejoindre le quartier. Le tarif du MRT varie généralement entre 17 et 43 bahts selon la station de départ.</li>
                                  <li><strong>En bus :</strong> Les lignes 40, 56, 57, 81, 146 et 149 desservent les environs du temple de Kalayanamit ou de la rue Itsaraphap. Il suffit ensuite de marcher quelques minutes pour rejoindre la communauté. Le tarif varie généralement entre 8 et 25 bahts selon la distance et le type de bus.</li>
                                  <li><strong>En bateau express du Chao Phraya :</strong> Les visiteurs peuvent descendre à l’embarcadère de Rachini ou à celui de Yodpiman, puis prendre un ferry pour rejoindre la communauté de Kudi Chin. Le tarif du bateau varie généralement entre 16 et 30 bahts selon le point de départ.</li>
                                  <li><strong>En voiture particulière :</strong> Il est possible d’accéder à Kudi Chin par Arun Amarin Road ou Itsaraphap Road. Toutefois, les rues à l’intérieur du quartier sont étroites et les places de stationnement sont limitées. Il est donc conseillé de se garer à proximité et de poursuivre la visite à pied.</li>
                              </ul>
                              <div style={{ marginTop: '20px' }}>
                                  <iframe
                                      src="https://maps.google.com/maps?q=Kudi+Chin,+Bangkok&t=&z=15&ie=UTF8&iwloc=&hl=fr&output=embed"
                                      width="100%"
                                      height="300"
                                      style={{ border: 0, borderRadius: '8px' }}
                                      allowFullScreen={true}
                                      loading="lazy"
                                      referrerPolicy="no-referrer-when-downgrade"
                                  ></iframe>
                              </div>
                          </div>
                      </div>
                  </div>
                  
                  <div className="horizontal-scroll-gallery" ref={galleryRef}>
                      {Array.from({ length: 35 }, (_, i) => i + 1)
                          .filter(num => num !== 2 && num !== 8)
                          .map(num => (
                          <img key={num} src={`/Kudi_Chin/LINE_ALBUM_Kudi%20Chin_260724_${num}.jpg`} alt={`Kudi Chin Gallery ${num}`} />
                      ))}
                  </div>
                  <p className="mobile-scroll-hint">👈 Faites glisser pour voir plus de photos 👉</p>

</div>
</div>
</div>
</section>
        </main>
    );
}
