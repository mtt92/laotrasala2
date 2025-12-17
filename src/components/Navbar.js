import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { path: '/', label: 'Inicio', color: '#FF6B6B' },
    { path: '/eventos', label: 'Eventos', color: '#4ECDC4' },
    { path: '/programas', label: 'Programas', color: '#FFE66D' },
    { path: '/tarifas', label: 'Tarifas', color: '#6C5CE7' },
    { path: '/quienes-somos', label: 'Quiénes Somos', color: '#00D9A5' },
    { path: '/galeria', label: 'Galería', color: '#FF8C42' },
    { path: '/contacto', label: 'Contacto', color: '#4ECDC4' }
  ];

  return (
    <>
      <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
        <div className="navbar-container">
          <Link to="/" className="navbar-logo">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="logo-wrapper"
            >
              <span className="logo-text">La</span>
              <span className="logo-accent">Otra</span>
              <span className="logo-text">Sala</span>
            </motion.div>
          </Link>

          <div className="desktop-nav">
            {navLinks.map((link, index) => (
              <motion.div
                key={link.path}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Link
                  to={link.path}
                  className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
                  style={{ '--link-color': link.color }}
                >
                  <span>{link.label}</span>
                  {location.pathname === link.path && (
                    <motion.div
                      className="nav-indicator"
                      layoutId="nav-indicator"
                      style={{ backgroundColor: link.color }}
                    />
                  )}
                </Link>
              </motion.div>
            ))}
          </div>

          <button
            className={`mobile-menu-btn ${isOpen ? 'active' : ''}`}
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="mobile-nav"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25 }}
          >
            <div className="mobile-nav-content">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 50 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Link
                    to={link.path}
                    className="mobile-nav-link"
                    onClick={() => setIsOpen(false)}
                    style={{ '--link-color': link.color }}
                  >
                    <span className="link-number">0{index + 1}</span>
                    <span className="link-text">{link.label}</span>
                  </Link>
                </motion.div>
              ))}
              
              <div className="mobile-nav-footer">
                <p className="mobile-nav-tagline">
                  Dove l'arte incontra la <span className="highlight">creatività</span>
                </p>
              </div>
            </div>

            {/* Decorative blobs for mobile menu */}
            <div className="mobile-blob mobile-blob-1"></div>
            <div className="mobile-blob mobile-blob-2"></div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
