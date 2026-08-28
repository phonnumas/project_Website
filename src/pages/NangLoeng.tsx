import ZoomableImage from '../components/ZoomableImage';
import AutoScrollGallery from '../components/AutoScrollGallery';

export default function NangLoeng() {

    return (
        <main className="community-page-layout">
            <div className="nang-loeng-bg-decoration"></div>
            <section id="nang-loeng" className="community-section">
              <div className="container">
                  <div className="community-header">
                      <h2>Nang Loeng</h2>
                      <div className="header-decoration"></div>
                  </div>

                  
                    <div className="community-page-layout">

                        <div className="community-main-content" style={{ paddingTop: '45vh' }}>
                            <div className="community-split">
                      <div className="left-column">
                          <div className="content-block">
                              <h3 id="origine">L’origine</h3>
                              <p>La communauté de Nang Loeng est une ancienne communauté située dans le district de Pom Prap Sattru Phai, à Bangkok. Des habitants de différentes origines y vivent, notamment des habitants d’origines chinoise, vietnamienne et mône, ainsi que des communautés chrétiennes. La communauté est également connue pour la préservation de son patrimoine culturel, en particulier le théâtre traditionnel Lakhon Chatri ainsi que l’artisanat lié au Khon, notamment la confection de masques et de costumes.</p>
                              <p>Le marché de Nang Loeng est le premier marché terrestre de Thaïlande. Ouvert en 1900, il propose une grande variété de desserts et de plats thaïlandais. Le nom « Nang Loeng » vient du mot môn « I Loeng », qui signifie « jarre » ou « pot en terre ». Selon une hypothèse, autrefois, des Môns du district de Sam Khok, dans la province de Pathum Thani, remontaient le canal Phadung Krung Kasem en bateau pour vendre des poteries. Avec le temps, ce nom est devenu le nom de la communauté. Plus tard, sous le règne du roi Rama V, le nom a été changé en « Nang Loeng », une appellation jugée plus polie à cette époque.</p>
                          </div>

                          <div className="content-block">
                              <h3 id="particularites">Les particularités de la communauté</h3>
                              <div className="list-item">
                                  <h4>1. C'est un centre d'art, de culture et de divertissement.</h4>
                                  <p>La communauté de Nang Loeng est considérée comme le centre de l'art, de la culture et du divertissement. On y trouve le théâtre Lakhon Chatri et l’artisanat lié au Khon. On peut également y découvrir le pavillon Chalerm Thani, l’un des premiers cinémas en bois de Thaïlande.</p>
                              </div>
                              <div className="list-item">
                                  <h4>2. L’architecture occidentale et chinoise</h4>
                                  <p>Dans la communauté de Nang Loeng, vous pourrez découvrir d’anciens bâtiments de style colonial. Ils combinent des influences architecturales occidentales et chinoises. Ces bâtiments ont été construits entre les règnes des rois Rama V et Rama VI. Leur architecture reflète le mode de vie des habitants de l’époque.</p>
                              </div>
                              <div className="list-item">
                                  <h4>3. Un véritable paradis de la gastronomie</h4>
                                  <p>La communauté de Nang Loeng est un quartier réputé pour sa cuisine. Elle abrite également le premier marché terrestre de Thaïlande, qui existe depuis plus de cent ans. Vous y trouverez une grande variété de plats salés et sucrés, des desserts thaïlandais traditionnels préparés selon les recettes de la cour royale, ainsi que des spécialités rares que l’on trouve difficilement ailleurs.</p>
                              </div>
                          </div>
                      </div>

                      <div className="right-column">
                          <div className="content-block">
                              <h3 id="produits">Les produits emblématiques de la communauté</h3>
                              
                              <AutoScrollGallery className="image-grid-4">
                                  <ZoomableImage src="/NangLoeng_1.jpg" alt="Nang Loeng - Image 1" className="grid-image" />
                                  <ZoomableImage src="/NangLoeng_2.jpg" alt="Nang Loeng - Image 2" className="grid-image" />
                                  <ZoomableImage src="/NangLoeng_3.jpg" alt="Nang Loeng - Image 3" className="grid-image" />
                                  <ZoomableImage src="/NangLoeng_4.jpg" alt="Nang Loeng - Image 4" className="grid-image" />
                              </AutoScrollGallery>
                              <div className="list-item">
                                  <h4>1. La maison Narasin</h4>
                                  <p>C’est un atelier qui fabrique des masques Khon et des costumes de danse traditionnelle thaïlandaise. Les artisans y préservent et transmettent le savoir-faire traditionnel.</p>
                              </div>
                              <div className="list-item">
                                  <h4>2. Le restaurant So Rungrot</h4>
                                  <p>Ce restaurant est situé dans le pavillon Chalerm Thani. Il propose plusieurs spécialités comme le canard mijoté aux cinq épices (Ped Phalo), le sauté de basilic au poivre noir (Krapao Prik Thai Dam) et les pattes d’oie braisées avec des langues de canard. Sa décoration rappelle l’atmosphère du passé.</p>
                              </div>
                              <div className="list-item">
                                  <h4>3. La boutique de desserts thaïlandais Nantha</h4>
                                  <p>Cette boutique propose des desserts thaïlandais traditionnels que l’on trouve rarement aujourd’hui. Vous pourrez déguster des desserts à base de taro, de banane ou de patate douce, ainsi que du riz gluant avec de la crème aux œufs</p>
                              </div>
                              <div className="list-item">
                                  <h4>4. Les saucisses au pla naem</h4>
                                  <p>Les saucisses au « pla naem » sont des saucisses thaïlandaises servies avec des légumes frais, des herbes et une sauce traditionnelle. C’est une spécialité célèbre du marché de Nang Loeng. On y vend aussi des saucisses de porc et des saucisses de riz.  Elles sont savoureuses, joliment présentées et préparées avec soin.</p>
                              </div>
                              <div className="list-item">
                                  <h4>5. Le restaurant Boonlert</h4>
                                  <p>Ce restaurant est célèbre pour ses nouilles aux raviolis et son riz au porc rouge grillé. C’est une adresse à ne pas manquer. Il a été recommandé par le Michelin Guide Thailand 2021.</p>
                              </div>
                          </div>

                          <div className="content-block">
                              <h3 id="mode-de-vie">Le mode de vie et l’identité culturelle</h3>
                              
                              <AutoScrollGallery className="image-grid-4">
                                  <ZoomableImage src="/NangLoeng_5.jpg" alt="Nang Loeng Lifestyle 1" className="grid-image" />
                                  <ZoomableImage src="/NangLoeng_6.jpg" alt="Nang Loeng Lifestyle 2" className="grid-image" />
                                  <ZoomableImage src="/NangLoeng_7.jpg" alt="Nang Loeng Lifestyle 3" className="grid-image" />
                                  <ZoomableImage src="/NangLoeng_8.jpg" alt="Nang Loeng Lifestyle 4" className="grid-image" />
                              </AutoScrollGallery>

                              <p>La communauté de Nang Loeng est une communauté multiculturelle où vivent ensemble des Thaïlandais d’origines chinoise, vietnamienne et mône depuis de nombreuses années.</p>
                              <p>Autrefois, Nang Loeng était un quartier très animé, comparable à ce qu’est Siam Square aujourd’hui. Il était célèbre pour une forme de théâtre traditionnel thaïlandais appelée Lakhon Chatri, un art qui mérite d’être préservé. On y trouve également le pavillon Chalerm Thani, l’un des premiers cinémas de Thaïlande, installé dans un ancien bâtiment en bois.</p>
                              <p>Ce quartier possède une pharmacie traditionnelle datant du règne du roi Rama VI. Vous pourrez également découvrir de nombreuses spécialités culinaires, comme les nouilles hokkiennes, les crêpes vietnamiennes et des desserts thaïlandais traditionnels préparés selon les recettes de la cour royale.</p>
                              <p>Enfin, la communauté conserve plusieurs bâtiments de style colonial qui témoignent du mélange harmonieux des différentes cultures présentes à Nang Loeng.</p>
                          </div>

                          <div className="content-block transport-block">
                              <h3 id="transport">Comment s’y rendre</h3>
                              <ul>
                                  <li><strong>En MRT (métro) :</strong> ligne bleue : Descendez à la station Sam Yot (BL30), sortie 1. Le trajet coûte environ 17 à 45 bahts, selon votre station de départ. Ensuite, marchez environ 15 minutes ou prenez un bus, un taxi ou un tuk-tuk.</li>
                                  <li><strong>En BTS (skytrain) :</strong> ligne Sukhumvit : Descendez à la station Ratchathewi (N1). Le trajet coûte environ 16 à 45 bahts, selon votre station de départ. Ensuite, prenez un taxi ou un tuk-tuk pour un trajet d’environ 10 minutes</li>
                                  <li><strong>En bus :</strong> Prenez l’une des lignes de bus suivantes : S1, 2, A4, 5, 8, 10, 44, 53, 60, 79, 509, 511 (AC), 1-7E, 1-9E, 70E, 3-2E et 4-68.Le tarif est d’environ 15 à 25 bahts, selon la distance. Descendez près du carrefour de Nang Loeng, de la rue Ratchadamnoen Nok ou de la rue Nakhon Sawan, puis marchez moins de 500 mètres</li>
                                  <li><strong>En voiture :</strong> Vous pouvez  garer le long du chemin Nakhon Sawan ou du chemin Krung Kasem pendant les horaires autorisés. Il est également possible de se garer au temple Somanat Ratchaworawihan, situé à environ 300 à 500 mètres du marché.</li>
                              </ul>
                              <div style={{ marginTop: '20px' }}>
                                  <iframe
                                      src="https://maps.google.com/maps?q=Nang+Loeng+Market,+Bangkok&t=&z=15&ie=UTF8&iwloc=&hl=fr&output=embed"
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
                  
                  <AutoScrollGallery>
                      {Array.from({ length: 18 }, (_, i) => i + 1).map(num => (
                          <ZoomableImage key={num} src={`/Nang_Loeng/LINE_ALBUM_Nang%20Loeng_260724_${num}.jpg`} alt={`Nang Loeng Gallery ${num}`} />
                      ))}
                  </AutoScrollGallery>
                  <p className="mobile-scroll-hint">👈 Faites glisser pour voir plus de photos 👉</p>

</div>
</div>
</div>
</section>
        </main>
    );
}
