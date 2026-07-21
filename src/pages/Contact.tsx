import React from 'react';

export default function Contact() {
    return (
        <main>
            <section id="contact" className="contact-section">
              <div className="container">
                  <div className="community-header">
                      <h2>Contactez-nous</h2>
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

                  <p className="site-credit">Ce site a été réalisé par deux étudiantes passionnées par le patrimoine et les communautés de Bangkok, en faculté d'archéologie - spécialité langue.</p>

                  <div className="contact-form-container">
                      <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
                          <div className="form-group">
                              <label htmlFor="name">Prénom / Nom</label>
                              <input type="text" id="name" name="name" required />
                          </div>
                          <div className="form-group">
                              <label htmlFor="email"><i className="fa-regular fa-envelope"></i> Adresse e-mail</label>
                              <input type="email" id="email" name="email" required />
                          </div>
                          <div className="form-group full-width">
                              <label htmlFor="subject"><i className="fa-regular fa-comment-dots"></i> Sujet</label>
                              <input type="text" id="subject" name="subject" required />
                          </div>
                          <div className="form-group full-width">
                              <label htmlFor="message">Message</label>
                              <textarea id="message" name="message" rows={5} required></textarea>
                          </div>
                          <div className="form-submit">
                              <button type="submit">Envoyer le message</button>
                              <p className="response-note">Nous vous répondrons rapidement !</p>
                          </div>
                      </form>
                  </div>
              </div>
          </section>
        </main>
    );
}
