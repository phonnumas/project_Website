import { useRef, useEffect } from 'react';

export default function KhlongLatMayom() {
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
            <div className="khlong-lat-mayom-bg-decoration"></div>
            <section id="khlong-lat-mayom" className="community-section">
              <div className="container">
                  <div className="community-header">
                      <h2>Khlong Lat Mayom</h2>
                      <div className="header-decoration"></div>
                  </div>

                  
                    <div className="community-page-layout">

                        <div className="community-main-content" style={{ paddingTop: '45vh' }}>
                            <div className="community-split">
                      <div className="left-column">
                          <div className="content-block">
                              <h3 id="origine">L’origine</h3>
                              <p>Le marché flottant de Khlong Lat Mayom est situé sur le long du canal Lat Mayom, sous-district de Bang Ramad, district de Taling Chan, province de Bangkok. Ce marché se situe sur une superficie d'environ 3.2 hectares, fondé en 2004 par Monsieur Chuan Chuchan. Il avait l'idée de créer un marché pour être une zone de vente de produits agricoles des gens de la communauté et de préserver le style de vie unique du canal du côté de Thonburi.</p>
                              <p>En 2007, le marché a reçu le prix de la communauté touristique exceptionnelle de l'Autorité du tourisme de Thaïlande (TAT), ce qui l'a rendu largement connu.<br/>En 2011, ce marché a également reçu un prix de louange pour la gestion de l'eau par la communauté conformément à l'initiative royale. Reflétant le développement communautaire ainsi que la conservation des ressources naturelles.</p>
                          </div>

                          <div className="content-block">
                              <h3 id="particularites">Les particularités de la communauté</h3>
                              <div className="list-item">
                                  <h4>1. L’ambiance communautaire traditionnelle</h4>
                                  <p>Le marché flottant de Khlong Lat Mayom a une atmosphère communautaire traditionnelle. La plupart des marchands sont des locaux qui apportent des produits de leurs jardins à vendre.</p>
                              </div>
                              <div className="list-item">
                                  <h4>2. La variété de produits</h4>
                                  <p>Ce marché est divisé en plusieurs zones comme des aliments sucrés et salés, des fruits frais, des produits agricoles et des produits communautaires. Donc, les touristes peuvent choisir une variété de produits.</p>
                              </div>
                              <div className="list-item">
                                  <h4>3. Il y a beaucoup d’activités à faire</h4>
                                  <p>À l'intérieur du marché, il y a une promenade en bateau pour voir la nature et étudier le style de vie des villageois le long du canal Lat Mayom. Cela prend environ 40 à 50 minutes, le tarif est de 20 bahts par personne. Un bateau peut accueillir environ 8 personnes et peut affréter un bateau lorsqu'il vient en groupe. Par conséquent, c'est une activité qui permet aux touristes de découvrir de près l'atmosphère et le charme de la communauté le long du canal. Il y a aussi des activités artisanales pour peindre des pots de plantes. On peut dire que le marché flottant de Khlong Lat Mayom peut être visité par tous les âges.</p>
                              </div>
                          </div>
                      </div>

                      <div className="right-column">
                          <div className="content-block">
                              <h3 id="produits">Les produits emblématiques de la communauté</h3>
                              
                              <div className="image-grid-4">
                                  <img src="/Mayom_8.jpg" alt="Khlong Lat Mayom - Image 1" className="grid-image" />
                                  <img src="/Mayom_3.jpg" alt="Khlong Lat Mayom - Image 2" className="grid-image" />
                                  <img src="/Mayom_5.jpg" alt="Khlong Lat Mayom - Image 3" className="grid-image" />
                                  <img src="/Mayom_6.jpg" alt="Khlong Lat Mayom - Image 4" className="grid-image" />
                              </div>

                              <div className="list-item">
                                  <h4>1. Des produits OTOP et des fruits transformés</h4>
                                  <p>On peut y voir des produits OTOP (une commune, un produit) par exemple un jus de fruit, un fruit sec et une productivité dans le jardin communautaire. Cequi reflète l'identité agricole de la région.</p>
                              </div>
                              <div className="list-item">
                                  <h4>2. Des nouilles de bateau traditionnelles</h4>
                                  <p>La nourriture célèbre à partir de bateaux à rames dans le canal. Ce plat laisse les touristes découvrir l'atmosphère traditionnelle du marché flottant en dégustant la cuisine thaïlandaise ancienne.</p>
                              </div>
                              <div className="list-item">
                                  <h4>3. Des cuisines locaux et des fruits de mer</h4>
                                  <p>Vous y trouvez des nouilles avec la sauce du sud de la Thaïlande (Khanom Jeen Nam Ya), des fruits de mer cuisent à la vapeur en papillote (Hor Mok Talay) et des omelettes aux moules (Hoi Tod).</p>
                              </div>
                              <div className="list-item">
                                  <h4>4. Des œuvres d’arts et des souvenirs par la communauté</h4>
                                  <p>On trouve des boutiques de souvenirs qui vendent des cartes postales, des herbes thaïlandaises et des produits artisanaux locaux. Il y a aussi des activités de peinture des poupées en stuc, y compris de nombreux jouets pour des enfants.</p>
                              </div>
                          </div>

                          <div className="content-block">
                              <h3 id="mode-de-vie">Le mode de vie et l’identité culturelle</h3>
                              
                              <div className="image-grid-4">
                                  <img src="/Mayom.jpg" alt="Khlong Lat Mayom Lifestyle 1" className="grid-image" />
                                  <img src="/Mayom_9.jpg" alt="Khlong Lat Mayom Lifestyle 2" className="grid-image" />
                              </div>

                              <p>Les habitants de la communauté de Khlong Lat Mayom vivent encore d’une manière simple au bord du canal. Ils travaillent dans les jardins, cultivent des légumes et des fruits, puis vendent eux-mêmes leurs produits frais sur le marché. Ce marché montre bien le lien entre les habitants et leur mode de vie au bord de l’eau.</p>
                              <p>La communauté est connue pour son marché traditionnel au bord du canal, qu’elle continue de préserver. Elle conserve aussi la cuisine locale et les traditions de la région. Les touristes peuvent découvrir la vie des habitants en faisant une promenade en bateau, en visitant les jardins et en observant le commerce au bord du canal. Grâce à cela, la communauté garde encore aujourd’hui le charme de la culture traditionnelle des canaux.</p>
                          </div>

                          <div className="content-block transport-block">
                              <h3 id="transport">Comment s’y rendre</h3>
                              <ul>
                                  <li><strong>En MRT (métro) :</strong> Prenez la ligne bleue de métro : descendez à la sortie 1 de Bang Khun Non Station (BL04) et prenez un taxi, une moto ou un bus public jusqu'au marché flottant de Khlong Lat Mayom. Cela prend environ 10 à 15 minutes. Le tarif du métro est d'environ 17-43 bahts (selon la station de départ).</li>
                                  <li><strong>En transport public :</strong><br/>
                                  1. Prenez le bus n° 101 passe par la route de Kanchanaphisek. Descendez à l'arrêt en face de l’Association de Pak Tai. Prenez ensuite un minibus rouge aux deux rangées jusqu'au marché. Le tarif est d'environ 8 à 15 bahts (selon le type de voiture et la distance).<br/>
                                  2. Voyagez en minibus rouge aux deux rangées circule entre l'Association de Pak Tai et le marché flottant de Khlong Lat Mayom. Le tarif est d'environ 10 bahts par personne.<br/>
                                  3. Montez dans le minibus rouge aux deux rangées de Wang Lang Pier (Siriraj) avec le panneau "École Photisan – l’Association de Pak Tai", puis transfert au marché. Le tarif est d'environ 8 à 10 bahts par personne.</li>
                                  <li><strong>En voiture :</strong><br/>
                                  1. Depuis la route de Kanchanaphisek, entrez sur la route Bang Ramad environ 1 kilomètre pour atteindre le marché flottant de Khlong Lat Mayom.<br/>
                                  2. Depuis la rue Phutthamonthon 1, entrez sur la route Bang Ramad et continuez tout droit sur environ 1,5 kilomètre et vous atteindrez le marché. Vous pouvez garer votre voiture près du marché flottant.</li>
                              </ul>
                              <div style={{ marginTop: '20px' }}>
                                  <iframe
                                      src="https://maps.google.com/maps?q=Khlong+Lat+Mayom+Floating+Market,+Bangkok&t=&z=15&ie=UTF8&iwloc=&hl=fr&output=embed"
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
                      {Array.from({ length: 34 }, (_, i) => i + 1).map(num => (
                          <img key={num} src={`/Khlong_Lat_Mayom/LINE_ALBUM_Khlong%20Lat%20Mayom_260724_${num}.jpg`} alt={`Khlong Lat Mayom Gallery ${num}`} />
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
