import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { name: 'Instagram', icon: '📷', url: '#' },
    { name: 'Facebook', icon: '👥', url: '#' },
    { name: 'Twitter', icon: '🐦', url: '#' },
    { name: 'LinkedIn', icon: '💼', url: '#' }
  ];

  const quickLinks = [
    { label: 'Eventos', path: '/eventos' },
    { label: 'Programas', path: '/programas' },
    { label: 'Tarifas', path: '/tarifas' },
    { label: 'Quiénes Somos', path: '/quienes-somos' },
    { label: 'Galería', path: '/galeria' }
  ];

  const contactInfo = [
    { label: 'Email', value: 'info@laotrasala.com', icon: '📧' },
    { label: 'Teléfono', value: '+34 123 456 789', icon: '📞' },
    { label: 'Dirección', value: 'Carrer de l\'Art, 42\nBarcelona, España', icon: '📍' }
  ];

  return (
    <footer className="footer">
      <div className="footer-wave">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
          <path
            d="M0,60 C360,20 720,100 1440,60 L1440,120 L0,120 Z"
            fill="var(--midnight)"
          />
        </svg>
      </div>

      <div className="footer-content">
        <div className="container">
          <div className="footer-grid">
            {/* Brand Column */}
            <div className="footer-column footer-brand">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <h3 className="footer-logo">
                  <span>La</span> <span className="accent">Otra</span> <span>Sala</span>
                </h3>
                <p className="footer-tagline">
                  Dove l'arte incontra la creatività e nascono progetti straordinari.
                </p>
                <div className="social-links">
                  {socialLinks.map((link) => (
                    <a
                      key={link.name}
                      href={link.url}
                      className="social-link"
                      aria-label={link.name}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>{link.icon}</span>
                    </a>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Quick Links */}
            <div className="footer-column">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <h4>Esplora</h4>
                <ul className="footer-links">
                  {quickLinks.map((link) => (
                    <li key={link.path}>
                      <Link to={link.path}>{link.label}</Link>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>

            {/* Contact Info */}
            <div className="footer-column">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <h4>Contatti</h4>
                <div className="contact-items">
                  {contactInfo.map((item) => (
                    <div key={item.label} className="contact-item">
                      <span className="contact-icon">{item.icon}</span>
                      <div>
                        <span className="contact-label">{item.label}:</span>
                        <span className="contact-value">{item.value}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Newsletter */}
            <div className="footer-column">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <h4>Boletín</h4>
                <p>¡Mantente actualizado sobre nuestros eventos y talleres!</p>
                <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
                  <input
                    type="email"
                    placeholder="Tu correo electrónico"
                    className="newsletter-input"
                    required
                  />
                  <button type="submit" className="newsletter-btn">
                    Suscríbete
                  </button>
                </form>
              </motion.div>
            </div>
          </div>

          <div className="footer-bottom">
            <div className="footer-divider"></div>
            <div className="footer-bottom-content">
              <p>&copy; {currentYear} La Otra Sala. Todos los derechos reservados.</p>
              <div className="footer-bottom-links">
                <a href="#">Política de Privacidad</a>
                <a href="#">Términos de Servicio</a>
                <a href="#">Política de Cookies</a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="footer-decoration">
        <div className="footer-blob footer-blob-1"></div>
        <div className="footer-blob footer-blob-2"></div>
      </div>
    </footer>
  );
};

export default Footer;
