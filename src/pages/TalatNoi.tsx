import { useRef, useEffect } from 'react';

export default function TalatNoi() {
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
            <div className="talat-noi-bg-decoration"></div>
            <section id="talat-noi" className="community-section">
              <div className="container">
                  <div className="community-header">
                      <h2>Talat Noi</h2>
                      <div className="header-decoration"></div>
                  </div>

                  
                    <div className="community-page-layout">

                        <div className="community-main-content" style={{ paddingTop: '45vh' }}>
                            <div className="community-split">
                      <div className="left-column">
                          <div className="content-block">
                              <h3 id="origine">L’origine</h3>
                              <p>Talat Noi est l’une des plus anciennes communautés de Bangkok. Située dans le quartier historique de Charoen Krung. Cette communauté existe depuis plus de 200 ans, depuis le début de l’époque de Rattanakosin. Autrefois connue sous le nom de Ban Rong Kratha, cette zone accueillait principalement des artisans chinois hokkiens spécialisés dans le travail du métal. Grâce à sa proximité avec Sampheng, principal centre commercial de Bangkok à l’époque, le quartier est rapidement devenu un lieu d’installation privilégié pour les marchands chinois arrivés par voie fluviale.</p>
                              <p>Au fil du temps, Talat Noi s’est développé comme un espace de rencontre entre différentes communautés. Chinois, Vietnamiens, Portugais et Français y ont vécu côte à côte, laissant chacun leur empreinte dans l’histoire, l’architecture et l’identité culturelle du quartier.</p>
                          </div>

                          <div className="content-block">
                              <h3 id="particularites">Les particularités de la communauté</h3>
                              <div className="list-item">
                                  <h4>1. Une remarquable diversité architecturale</h4>
                                  <p>Talat Noi est un quartier historique qui témoigne de la coexistence harmonieuse des cultures thaïlandaise et chinoise. On y trouve de nombreux bâtiments centenaires, notamment des maisons traditionnelles chinoises, d’anciens entrepôts et des édifices de style colonial. Les visiteurs peuvent ainsi découvrir une atmosphère authentique au cœur de la ville moderne.</p>
                              </div>
                              <div className="list-item">
                                  <h4>2. Le Street Art au cœur des ruelles de Talat Noi</h4>
                                  <p>Les petites ruelles de Talat Noi abritent de nombreuses œuvres de Street Art réalisées par des artistes thaïlandais et étrangers. Ces fresques racontent l’histoire, la vie quotidienne et l’identité du quartier. Elles transforment les murs en véritables galeries d’art à ciel ouvert et attirent de nombreux amateurs de photographie.</p>
                              </div>
                              <div className="list-item">
                                  <h4>3. Le quartier de Siang Kong, célèbre pour les pièces automobiles et les objets anciens</h4>
                                  <p>Talat Noi est considéré comme l’un des premiers quartiers « Siang Kong » de Bangkok. On y trouve de nombreux commerces spécialisés dans les pièces détachées automobiles, les moteurs et les objets anciens. L’ambiance unique de ses ateliers et boutiques traditionnelles témoigne du riche passé commercial de la communauté chinoise du quartier.</p>
                              </div>
                              <div className="list-item">
                                  <h4>4. Le musée de Talat Noi</h4>
                                  <p>Installé dans un ancien atelier de mécanique rénové au bord du fleuve Chao Phraya, le musée de Talat Noi présente l’histoire, l’économie, la culture et le mode de vie de la communauté. Les visiteurs peuvent y découvrir l’évolution du quartier, depuis l’époque des artisan's chinois jusqu’à son développement en tant que centre de Siang Kong. C’est un excellent point de départ pour mieux comprendre l’histoire de Talat Noi.</p>
                              </div>
                              <div className="list-item">
                                  <h4>5. Kuay Tiao Roo, une adresse incontournable de Talat Noi</h4>
                                  <p>Kuay Tiao Roo est un restaurant emblématique du quartier, réputé pour ses nouilles tom yum préparées selon une recette traditionnelle. Son nom vient de la petite ouverture ressemblant à un « trou » (roo en thaï) utilisée autrefois pour servir les plats. Cette adresse historique attire les visiteurs depuis plusieurs décennies.</p>
                              </div>
                          </div>
                      </div>

                      <div className="right-column">
                          <div className="content-block">
                              <h3 id="produits">Les produits emblématiques de la communauté</h3>
                              
                              <div className="image-grid-4">
                                  <img src="/TalatNoi_1.jpg" alt="Talat Noi - Image 1" className="grid-image" />
                                  <img src="/TalatNoi_2.jpg" alt="Talat Noi - Image 2" className="grid-image" />
                                  <img src="/TalatNoi_3.jpg" alt="Talat Noi - Image 3" className="grid-image" />
                                  <img src="/TalatNoi_4.jpg" alt="Talat Noi - Image 4" className="grid-image" />
                              </div>
                              <div className="list-item">
                                  <h4>1. Les coussins d’offrande de la boutique Heng Seng</h4>
                                  <p>La boutique Heng Seng est aujourd’hui le dernier atelier de Thaïlande spécialisé dans la fabrication traditionnelle de coussins destinés aux rites et cérémonies traditionnels chinois. Ces objets représentent un important héritage culturel de la communauté chinoise.</p>
                              </div>
                              <div className="list-item">
                                  <h4>2. Les pâtisseries chinoises traditionnelles Teochew</h4>
                                  <p>Ces pâtisseries anciennes, issues d’une recette traditionnelle transmise de génération en génération au sein de la communauté teochew, sont devenues une spécialité de Talat Noi. Leur saveur authentique et leur rareté en font un véritable patrimoine gastronomique local.</p>
                              </div>
                              <div className="list-item">
                                  <h4>3. Kuay Tiao Roo</h4>
                                  <p>Cette célèbre échoppe de nouilles est présente dans le quartier depuis plus de soixante ans. Située dans une ruelle étroite, elle fait partie des adresses incontournables de Talat Noi.</p>
                              </div>
                              <div className="list-item">
                                  <h4>4. L’inhalateur aux plantes de la boutique Iae Sae</h4>
                                  <p>Fabriqué selon une formule chinoise vieille de plus de cent ans, cet inhalateur aux plantes naturelles est apprécié pour son parfum rafraîchissant. Il est utilisé pour soulager le nez bouché, les symptômes du rhume et les sensations de vertige.</p>
                              </div>
                              <div className="list-item">
                                  <h4>5. Les produits artisanaux</h4>
                                  <p>Talat Noi propose également de nombreuses créations artisanales associant savoir-faire traditionnel chinois et design contemporain. Les visiteurs peuvent découvrir des objets d’art, des produits artisanaux modernes ainsi que des créations liées à la gastronomie et aux boissons.</p>
                              </div>
                          </div>

                          <div className="content-block">
                              <h3 id="mode-de-vie">Le mode de vie et l’identité culturelle</h3>
                              
                              <div className="image-grid-4">
                                  <img src="/TalatNoi_6.jpg" alt="Talat Noi Lifestyle 1" className="grid-image" />
                                  <img src="/Talat_Noi/S__55312386.jpg" alt="Talat Noi Lifestyle 2" className="grid-image" />
                              </div>

                              <p>Surnommé Talak Kia par les habitants d’origine chinoise, Talat Noi est un quartier historique situé sur les rives du fleuve Chao Phraya. Malgré l’évolution rapide de Bangkok, le quartier a su préserver son mode de vie traditionnel ainsi que le charme de son patrimoine culturel.</p>
                              <p>Ancien quartier commerçant lié au transport fluvial, Talat Noi est aujourd’hui connu pour ses activités artisanales, notamment les activités artisanales liées au travail du métal et au commerce de pièces détachées anciennes dans le quartier de Siang Kong. Ces activités coexistent harmonieusement avec les galeries d’art, les cafés modernes et les espaces créatifs.</p>
                              <p>L’un des principaux attraits de Talat Noi est son caractère multiculturel. Les visiteurs peuvent y découvrir d’anciens sanctuaires chinois, d’anciennes demeures chinoises ainsi qu’une église catholique de style gothique. En parcourant les ruelles décorées de Street Art, ils plongent dans une histoire riche où traditions et modernité se rencontrent avec élégance.</p>
                          </div>

                          <div className="content-block transport-block">
                              <h3 id="transport">Comment s’y rendre</h3>
                              <ul>
                                  <li><strong>En MRT (métro) :</strong> Ligne bleue : descendre à la station Hua Lamphong (BL28), sortie 1. Le tarif varie généralement entre 17 et 45 bahts selon la station de départ. Depuis la station, Talat Noi se trouve à environ 650 mètres à pied. Il est également possible de poursuivre le trajet en moto-taxi.</li>
                                  <li><strong>En BTS (Skytrain) :</strong> Ligne Silom : descendre à la station Saphan Taksin (S6), sortie 1. Le tarif varie entre 17 et 45 bahts selon la station de départ. Ensuite, prendre le bateau à Sathorn Pier (Central Pier) jusqu’à Marine Department Pier (N4). Le trajet en bateau coûte environ 21 bahts. Il reste ensuite environ 100 mètres à parcourir à pied.</li>
                                  <li><strong>En bateau express du Chao Phraya :</strong> Pour profiter des paysages du fleuve, il est possible de descendre à Si Phraya Pier (N3). Le tarif ne dépasse généralement pas 24 bahts selon le point d’embarquement. Talat Noi se situe à environ 750 mètres du quai.</li>
                                  <li><strong>En bus :</strong> Les lignes 1, 35, 3-52, 75, 36 (climatisée) et 108 desservent le quartier. Il est conseillé de descendre sur Charoen Krung Road, à l’arrêt Talat Noi ou à proximité de Si Phraya Pier. Le tarif est généralement compris entre 15 et 25 bahts selon la distance parcourue.</li>
                              </ul>
                              <div style={{ marginTop: '20px' }}>
                                  <iframe
                                      src="https://maps.google.com/maps?q=Talat+Noi,+Bangkok&t=&z=15&ie=UTF8&iwloc=&hl=fr&output=embed"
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
                      {Array.from({ length: 16 }, (_, i) => i + 1).map(num => (
                          <img key={num} src={`/Talat_Noi/LINE_ALBUM_Talat%20Noi_260724_${num}.jpg`} alt={`Talat Noi Gallery ${num}`} />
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
