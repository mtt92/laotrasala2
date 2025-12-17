import React from 'react';
import { motion } from 'framer-motion';
import './About.css';

const About = () => {
  return (
    <motion.div 
      className="about-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Hero Section */}
      <section className="about-hero">
        <div className="animated-blob blob-1"></div>
        <div className="animated-blob blob-2"></div>
        <div className="container">
          <motion.h1 
            className="gradient-text"
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            Quiénes Somos
          </motion.h1>
        </div>
      </section>

      {/* About Content */}
      <section className="about-content">
        <div className="container">
          <motion.div 
            className="about-text"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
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
          </motion.div>

          {/* Values Section */}
          <motion.div 
            className="values-section"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2>Nuestros Valores</h2>
            <div className="values-grid">
              <div className="value-card">
                <div className="value-icon">🌱</div>
                <h3>Bienestar</h3>
                <p>Equilibrio entre trabajo productivo y cuidado personal</p>
              </div>
              <div className="value-card">
                <div className="value-icon">🎨</div>
                <h3>Creatividad</h3>
                <p>Arte y cultura como parte integral del espacio de trabajo</p>
              </div>
              <div className="value-card">
                <div className="value-icon">🤝</div>
                <h3>Comunidad</h3>
                <p>Conexiones reales y colaboración genuina entre personas</p>
              </div>
              <div className="value-card">
                <div className="value-icon">💡</div>
                <h3>Innovación</h3>
                <p>Nuevas formas de entender el trabajo y la vida profesional</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

export default About;
