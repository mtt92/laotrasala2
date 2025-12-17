import React, { useState } from 'react';
import { motion } from 'framer-motion';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    type: 'artist',
    portfolio: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('¡Gracias por tu mensaje! Te contactaremos pronto.');
    setFormData({
      name: '',
      email: '',
      type: 'artist',
      portfolio: '',
      message: ''
    });
  };

  return (
    <motion.div 
      className="contact-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="animated-blob blob-1"></div>
        <div className="animated-blob blob-2"></div>
        <div className="container">
          <motion.h1 
            className="gradient-text"
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            Únete a la Comunidad
          </motion.h1>
          <motion.p 
            className="hero-subtitle"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Forma parte de nuestro espacio creativo
          </motion.p>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="contact-content">
        <div className="container">
          <div className="contact-grid">
            
            {/* Contact Form */}
            <motion.div 
              className="contact-form-section"
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <div className="form-header">
                <h2>Solicita tu Espacio</h2>
                <p>Cuéntanos sobre tu trabajo y tus proyectos</p>
              </div>
              
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group">
                  <label htmlFor="name">Nombre Completo</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Juan García"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="juan@ejemplo.com"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="type">Tipo de Solicitud</label>
                  <select
                    id="type"
                    name="type"
                    value={formData.type}
                    onChange={handleChange}
                  >
                    <option value="artist">Candidatura Artista</option>
                    <option value="workshop">Propuesta Workshop</option>
                    <option value="event">Organizar Evento</option>
                    <option value="coworking">Info Coworking</option>
                    <option value="other">Otro</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="portfolio">Portfolio / Web</label>
                  <input
                    type="url"
                    id="portfolio"
                    name="portfolio"
                    value={formData.portfolio}
                    onChange={handleChange}
                    placeholder="https://tuweb.com"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message">Mensaje</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="6"
                    required
                    placeholder="Háblanos de tu trabajo, tus proyectos y cómo te gustaría contribuir a nuestra comunidad..."
                  ></textarea>
                </div>

                <motion.button 
                  type="submit" 
                  className="submit-btn"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Enviar Solicitud
                  <span className="btn-arrow">→</span>
                </motion.button>
              </form>
            </motion.div>

            {/* Info Section */}
            <motion.div 
              className="contact-info-section"
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              {/* Location Card */}
              <div className="info-card">
                <div className="info-icon">📍</div>
                <h3>Dónde Estamos</h3>
                <p>Calle de la Creatividad, 42<br/>
                08001 Barcelona, España</p>
                <a href="#" className="map-link">Ver en el mapa →</a>
              </div>

              {/* Hours Card */}
              <div className="info-card">
                <div className="info-icon">⏰</div>
                <h3>Horario de Apertura</h3>
                <div className="hours-list">
                  <div className="hours-row">
                    <span>Lun - Vie</span>
                    <span className="hours-time">8:00 - 22:00</span>
                  </div>
                  <div className="hours-row">
                    <span>Sábado</span>
                    <span className="hours-time">10:00 - 20:00</span>
                  </div>
                  <div className="hours-row">
                    <span>Domingo</span>
                    <span className="hours-time">10:00 - 18:00</span>
                  </div>
                </div>
              </div>

              {/* Contact Info Card */}
              <div className="info-card">
                <div className="info-icon">💬</div>
                <h3>Contacto Directo</h3>
                <div className="contact-methods">
                  <a href="tel:+34123456789" className="contact-link">
                    <span className="contact-icon">📞</span>
                    +34 123 456 789
                  </a>
                  <a href="mailto:info@laotrasala.com" className="contact-link">
                    <span className="contact-icon">✉️</span>
                    info@laotrasala.com
                  </a>
                  <a href="#" className="contact-link">
                    <span className="contact-icon">💬</span>
                    WhatsApp
                  </a>
                </div>
              </div>

              {/* Social Card */}
              <div className="info-card social-card">
                <h3>Síguenos</h3>
                <div className="social-links">
                  <a href="#" className="social-link instagram">
                    <span>Instagram</span>
                  </a>
                  <a href="#" className="social-link facebook">
                    <span>Facebook</span>
                  </a>
                  <a href="#" className="social-link linkedin">
                    <span>LinkedIn</span>
                  </a>
                  <a href="#" className="social-link youtube">
                    <span>YouTube</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section">
        <div className="container">
          <h2 className="section-title">Preguntas Frecuentes</h2>
          <div className="faq-grid">
            <motion.div 
              className="faq-item"
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h3>¿Cómo puedo reservar un espacio?</h3>
              <p>Puedes reservar directamente desde nuestro sitio o contactarnos para una visita guiada del espacio.</p>
            </motion.div>
            <motion.div 
              className="faq-item"
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <h3>¿Ofrecen períodos de prueba?</h3>
              <p>¡Sí! Ofrecemos una semana de prueba gratuita para todos los nuevos miembros.</p>
            </motion.div>
            <motion.div 
              className="faq-item"
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <h3>¿Puedo organizar eventos?</h3>
              <p>¡Por supuesto! Tenemos espacios dedicados para eventos, workshops y presentaciones.</p>
            </motion.div>
            <motion.div 
              className="faq-item"
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <h3>¿Hay estacionamiento disponible?</h3>
              <p>Tenemos estacionamiento para bicicletas y estamos cerca de varias opciones de transporte público.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="map-section">
        <div className="map-placeholder">
          <div className="map-overlay">
            <div className="map-content">
              <h3>📍 La Otra Sala</h3>
              <p>Calle de la Creatividad, 42<br/>Barcelona</p>
              <button className="directions-btn">Obtener Direcciones →</button>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default Contact;
