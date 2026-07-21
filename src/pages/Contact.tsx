export default function Contact() {
    return (
        <main>
            <section id="contact" className="contact-section">
              <div className="container">
                  <div className="community-header">
                      <h2>L'équipe de réalisation</h2>
                      <div className="header-decoration"></div>
                  </div>
                  
                  <p className="contact-intro">Une question, une suggestion ou envie d’échanger avec nous ?<br/>Nous serons ravies de vous répondre.</p>

                  <div className="authors-section">
                      <div className="author">
                          <div className="author-avatar">
                              <i className="fa-solid fa-user-graduate"></i>
                          </div>
                          <h3>Maprang</h3>
                          <p>Étudiante en archéologie (français)</p>
                      </div>
                      <div className="author">
                          <div className="author-avatar">
                              <i className="fa-solid fa-user-graduate"></i>
                          </div>
                          <h3>Praew</h3>
                          <p>Étudiante en archéologie (français)</p>
                      </div>
                  </div>

                  <p className="site-credit">Ce site a été réalisé par deux étudiantes passionnées par le patrimoine et les communautés de Bangkok, en faculté d'archéologie . à l’université Silpakorn .</p>
              </div>
          </section>
        </main>
    );
}
