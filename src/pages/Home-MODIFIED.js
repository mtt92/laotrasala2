import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useInView } from 'react-intersection-observer';
import './Home.css';

const Home = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0.5]);
  
  const [currentWord, setCurrentWord] = useState(0);
  const [currentPhrase, setCurrentPhrase] = useState(0);
  
  // Arrays para las palabras que rotan - sin artículos en español
  const phrases = ['ideas', 'personas', 'proyectos'];
  const words = ['creatividad', 'innovación', 'comunidad', 'arte'];

  useEffect(() => {
    // Rallentata a 4 secondi per migliore leggibilità
    const wordInterval = setInterval(() => {
      setCurrentWord((prev) => (prev + 1) % words.length);
    }, 4000);
    return () => clearInterval(wordInterval);
  }, []);

  useEffect(() => {
    // Rallentata a 5 secondi
    const phraseInterval = setInterval(() => {
      setCurrentPhrase((prev) => (prev + 1) % phrases.length);
    }, 5000);
    return () => clearInterval(phraseInterval);
  }, []);

  const [ref1, inView1] = useInView({ threshold: 0.2, triggerOnce: true });
  const [ref2, inView2] = useInView({ threshold: 0.2, triggerOnce: true });
  const [ref3, inView3] = useInView({ threshold: 0.2, triggerOnce: true });

  const features = [
    {
      icon: '🎨',
      title: 'Espacio Artístico',
      description: 'Un ambiente vibrante donde artistas emergentes y consolidados pueden exponer, crear y compartir su arte.',
      color: 'var(--coral-pink)'
    },
    {
      icon: '💼',
      title: 'Coworking Moderno',
      description: 'Escritorios flexibles, salas de reuniones equipadas y espacios colaborativos para profesionales creativos.',
      color: 'var(--electric-blue)'
    },
    {
      icon: '🎭',
      title: 'Eventos Culturales',
      description: 'Talleres, exposiciones, performances y encuentros que enriquecen el tejido cultural de nuestra comunidad.',
      color: 'var(--deep-purple)'
    },
    {
      icon: '🤝',
      title: 'Centro Comunitario',
      description: 'Un punto de encuentro para mentes creativas, donde nacen colaboraciones y proyectos innovadores.',
      color: 'var(--vibrant-green)'
    }
  ];

  const upcomingEvents = [
    {
      date: '18 DIC',
      title: 'Workshop de Pintura Abstracta',
      time: '18:00',
      type: 'workshop'
    },
    {
      date: '20 DIC',
      title: 'Inauguración Exposición Urban Dreams',
      time: '19:00',
      type: 'exhibition'
    },
    {
      date: '22 DIC',
      title: 'Performance de Danza Contemporánea',
      time: '20:30',
      type: 'performance'
    },
    {
      date: '24 DIC',
      title: 'Aperitivo Creativo de Navidad',
      time: '18:30',
      type: 'networking'
    }
  ];

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <motion.div 
          className="hero-background"
          style={{ y }}
        >
          <div className="animated-bg"></div>
        </motion.div>
        
        <motion.div 
          className="hero-content"
          style={{ y, opacity }}
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="hero-title">
              <span className="title-line">
                <span>Donde </span>
                <motion.span
                  key={currentPhrase}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="rotating-phrase"
                >
                  {phrases[currentPhrase]}
                </motion.span>
                <span> encuentran </span>
                <motion.span
                  key={currentWord}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="rotating-word"
                >
                  {words[currentWord]}
                </motion.span>
              </span>
            </h1>
            
            <p className="hero-subtitle">
              Un espacio cultural vibrante en el corazón de Barcelona donde 
              <span className="accent-text"> creativos, artistas e innovadores </span> 
              se encuentran para dar vida a proyectos extraordinarios
            </p>

            <div className="hero-buttons">
              <Link to="/tarifas" className="btn btn-primary">
                Explora Espacios
              </Link>
              <Link to="/contacto" className="btn btn-secondary">
                Únete Ahora
              </Link>
            </div>

            <div className="hero-stats">
              <motion.div 
                className="stat"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <span className="stat-number">250+</span>
                <span className="stat-label">Miembros Activos</span>
              </motion.div>
              <motion.div 
                className="stat"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                <span className="stat-number">50+</span>
                <span className="stat-label">Eventos Mensuales</span>
              </motion.div>
              <motion.div 
                className="stat"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
              >
                <span className="stat-number">100%</span>
                <span className="stat-label">Energía Creativa</span>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="features-section" ref={ref1}>
        <div className="container">
          <motion.div 
            className="section-header"
            initial={{ opacity: 0, y: 30 }}
            animate={inView1 ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <h2>Un Espacio, Infinitas Posibilidades</h2>
            <p>Descubre todo lo que La Otra Sala tiene para ofrecerte</p>
          </motion.div>
          
          <div className="features-grid">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="feature-card"
                initial={{ opacity: 0, y: 50 }}
                animate={inView1 ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                style={{ '--feature-color': feature.color }}
              >
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
                <Link to="/programas" className="feature-link">
                  Descubre más →
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section - Chi Siamo */}
      <section className="about-section" ref={ref2}>
        <div className="container">
          <motion.div
            className="about-content"
            initial={{ opacity: 0, y: 30 }}
            animate={inView2 ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2>Quiénes Somos</h2>
            <div className="about-text">
              <p>
                La Otra Sala Coworking es un espacio creativo en Barcelona que nace de la 
                necesidad de reconciliar trabajo, bienestar y vida personal. Está pensado 
                para freelancers, creativos y profesionales remotos que buscan algo más que 
                un escritorio: un lugar donde sentirse parte de una comunidad.
              </p>
              <p>
                Somos un coworking alternativo, acogedor y humano, donde el trabajo convive 
                con el arte, la cultura y el cuidado personal. Aquí puedes concentrarte, 
                colaborar y también desconectar a través de talleres, actividades creativas, 
                bienestar y encuentros culturales.
              </p>
              <p>
                Creemos en la comunidad como motor creativo. En La Otra Sala se comparten 
                ideas, tiempo y experiencias. Más que un espacio de trabajo, somos una 
                segunda casa: un entorno cuidado e inspirador donde crecer juntos, crear 
                vínculos reales y encontrar nuevas formas de vivir el día a día profesional.
              </p>
            </div>
            <div className="about-cta">
              <a 
                href="https://wa.me/34633747937?text=Hola,%20me%20gustaría%20saber%20más%20sobre%20La%20Otra%20Sala%20Coworking" 
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary whatsapp-btn"
              >
                <span className="whatsapp-icon">💬</span>
                Solicitar más información
              </a>
              <Link to="/galeria" className="btn btn-secondary">
                Ver nuestros espacios
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Upcoming Events Preview */}
      <section className="events-preview" ref={ref3}>
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={inView3 ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="section-header"
          >
            <h2>Próximos Eventos</h2>
            <Link to="/eventos" className="view-all-link">
              Ver todos los eventos →
            </Link>
          </motion.div>

          <div className="events-preview-grid">
            {upcomingEvents.map((event, index) => (
              <motion.div
                key={index}
                className="event-preview-card"
                initial={{ opacity: 0, x: -30 }}
                animate={inView3 ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="event-date">
                  {event.date}
                </div>
                <h4>{event.title}</h4>
                <p className="event-time">⏰ {event.time}</p>
                <span className={`event-type ${event.type}`}>
                  {event.type}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
