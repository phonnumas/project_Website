export default function Contact() {
    return (
        <main>
            <section id="contact" className="contact-section">
              <div className="container">
                  <div className="community-header">
                      <h1>L'équipe de réalisation</h1>
                      <div className="header-decoration"></div>
                  </div>
                  
                  

                  <div className="authors-section">

                      <div className="author">
                          <div className="author-avatar">
                              <img src="/profile/LINE_ALBUM_l’équipe de réalisation_260818_3.jpg" alt="Mlle. Phatcharawan BAENCHAD" loading="lazy" decoding="async" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 15%' }} />
                          </div>
                          <h3>Mlle Phatcharawan BAENCHAD</h3>
                          <p>Jeune Ambassadrice Francophone</p>
                      </div>
                      <div className="author">
                          <div className="author-avatar">
                              <img src="/profile/LINE_ALBUM_l’équipe de réalisation_260818_2.jpg?v=3" alt="Mlle. Rattanaphon DAPTHAISONG" loading="lazy" decoding="async" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 15%' }} />
                          </div>
                          <h3>Mlle Rattanaphon DAPTHAISONG</h3>
                          <p>Jeune Ambassadrice Francophone</p>
                      </div>
                  </div>

                  <div className="authors-section" style={{ marginTop: '20px' }}>
                      <div className="author">
                          <div className="author-avatar">
                              <img src="/profile/LINE_ALBUM_l’équipe de réalisation_260818_1.jpg" alt="Dr. Sivasilp SIRICHAKKARASET" loading="lazy" decoding="async" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }} />
                          </div>
                          <h3>Dr. Sivasilp SIRICHAKKARASET</h3>
                          <p>Parrain</p>
                      </div>
                  </div>

                  <p className="site-credit">Ce site a été réalisé par deux étudiantes de la faculté d’archéologie de l’université Silpakorn, passionnées par le patrimoine et les communautés de Bangkok.</p>
              </div>
          </section>
        </main>
    );
}
