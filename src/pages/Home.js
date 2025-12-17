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
  
  // Solo una parola che cambia lentamente
  const words = ['creatividad', 'innovación', 'comunidad', 'arte'];

  useEffect(() => {
    // Cambio ogni 4 secondi per essere più stabile
    const wordInterval = setInterval(() => {
      setCurrentWord((prev) => (prev + 1) % words.length);
    }, 4000);
    return () => clearInterval(wordInterval);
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

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-background">
          <div className="hero-gradient"></div>
          <div className="floating-shapes">
            <motion.div 
              className="shape shape-1"
              animate={{ 
                y: [0, -20, 0],
                rotate: [0, 180, 360]
              }}
              transition={{ duration: 20, repeat: Infinity }}
            />
            <motion.div 
              className="shape shape-2"
              animate={{ 
                y: [0, 20, 0],
                rotate: [0, -180, -360]
              }}
              transition={{ duration: 15, repeat: Infinity }}
            />
            <motion.div 
              className="shape shape-3"
              animate={{ 
                x: [0, 30, 0],
                y: [0, -30, 0]
              }}
              transition={{ duration: 18, repeat: Infinity }}
            />
          </div>
        </div>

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
                <span>Donde el trabajo encuentra </span>
                <motion.span
                  key={currentWord}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="rotating-word"
                  transition={{ duration: 0.5 }}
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
              <Link to="/eventos" className="btn btn-primary">
                Descubre los Eventos
              </Link>
              <Link to="/tarifas" className="btn btn-secondary">
                Hazte Miembro
              </Link>
            </div>
          </motion.div>

          <motion.div
            className="hero-stats"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            <div className="stat">
              <span className="stat-number">150+</span>
              <span className="stat-label">Artistas</span>
            </div>
            <div className="stat">
              <span className="stat-number">50+</span>
              <span className="stat-label">Eventos/mes</span>
            </div>
            <div className="stat">
              <span className="stat-number">500m²</span>
              <span className="stat-label">De espacio</span>
            </div>
          </motion.div>
        </motion.div>

        <motion.div 
          className="scroll-indicator"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <span>↓</span>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="features" ref={ref1}>
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={inView1 ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="section-header"
          >
            <h2>Un Ecosistema Creativo Completo</h2>
            <p className="section-subtitle">
              La Otra Sala es más que un espacio: es un catalizador para la innovación cultural
            </p>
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
          <div className="scroll-indicator">
            Desliza para ver más opciones
          </div>
        </div>
      </section>

      {/* Chi Siamo Section */}
      <section className="about-section" ref={ref2}>
        <div className="container">
          <motion.div
            className="about-content"
            initial={{ opacity: 0, y: 50 }}
            animate={inView2 ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="about-wrapper">
              <h2>Quiénes Somos</h2>
              <p className="lead-text">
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
              <div className="about-buttons">
                <a 
                  href="https://wa.me/34633747937?text=Hola!%20Me%20gustaría%20saber%20más%20sobre%20La%20Otra%20Sala%20Coworking" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp"
                >
                  <span className="whatsapp-icon">💬</span>
                  Chatea por WhatsApp
                </a>
                <Link to="/contacto" className="btn btn-secondary">
                  Visítanos
                </Link>
              </div>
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
            <p className="section-subtitle">No te pierdas nuestras actividades más interesantes</p>
          </motion.div>

          <div className="events-grid">
            {[1, 2, 3].map((item, index) => (
              <motion.div
                key={index}
                className="event-card"
                initial={{ opacity: 0, x: -50 }}
                animate={inView3 ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.03 }}
              >
                <div className="event-date">
                  <span className="day">{15 + index}</span>
                  <span className="month">DIC</span>
                </div>
                <div className="event-content">
                  <span className="event-category">Taller</span>
                  <h3>Taller de {index === 0 ? 'Pintura Abstracta' : index === 1 ? 'Cerámica Creativa' : 'Arte Digital'}</h3>
                  <p>Una experiencia inmersiva para explorar nuevas técnicas creativas con artistas profesionales.</p>
                  <span className="event-time">18:00 - 21:00</span>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-4">
            <Link to="/eventos" className="btn btn-primary">
              Ver todos los eventos
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
