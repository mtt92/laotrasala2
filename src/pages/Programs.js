import React from 'react';
import { motion } from 'framer-motion';
import './Programs.css';

const Programs = () => {
  const programs = [
    {
      title: 'Coworking Flexible',
      icon: '💻',
      description: 'Espacios de trabajo compartidos con WiFi rápido, impresoras y área de descanso.',
      features: ['Escritorios Hot Desk', 'Salas de Reuniones', 'Área Lounge', 'Cocina Compartida'],
      color: 'var(--electric-blue)'
    },
    {
      title: 'Residencia Artística',
      icon: '🎨',
      description: 'Programa de residencia para artistas con estudio dedicado y mentoría.',
      features: ['Estudio Privado', 'Mentoría', 'Exposición Final', 'Red Artística'],
      color: 'var(--coral-pink)'
    },
    {
      title: 'Talleres y Cursos',
      icon: '📚',
      description: 'Formación continua con talleres y masterclasses de profesionales.',
      features: ['Cursos Semanales', 'Masterclasses', 'Certificados', 'Materiales Incluidos'],
      color: 'var(--deep-purple)'
    },
    {
      title: 'Espacio para Eventos',
      icon: '🎭',
      description: 'Espacios versátiles para eventos culturales, exposiciones y performances.',
      features: ['Sala de Eventos 100 plazas', 'Equipamiento Audio/Video', 'Catering Partner', 'Soporte Técnico'],
      color: 'var(--vibrant-green)'
    }
  ];

  return (
    <div className="programs-page">
      <section className="programs-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="programs-hero-content"
          >
            <h1>Nuestros Programas</h1>
            <p className="programs-subtitle">
              Soluciones flexibles para creativos, artistas y profesionales
            </p>
          </motion.div>
        </div>
      </section>

      <section className="programs-content">
        <div className="container">
          <div className="programs-grid">
            {programs.map((program, index) => (
              <motion.div
                key={index}
                className="program-card"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                style={{ '--program-color': program.color }}
              >
                <div className="program-icon">{program.icon}</div>
                <h3>{program.title}</h3>
                <p>{program.description}</p>
                <ul className="program-features">
                  {program.features.map((feature, idx) => (
                    <li key={idx}>✓ {feature}</li>
                  ))}
                </ul>
                <a 
                  href="https://wa.me/34633747937?text=Hola!%20Me%20interesa%20el%20programa:%20" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="program-btn"
                >
                  Más información
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* WhatsApp CTA Section */}
      <section className="whatsapp-cta-section">
        <div className="container">
          <div className="whatsapp-cta-box">
            <h2>¿Tienes preguntas sobre nuestros programas?</h2>
            <p>Chatea con nosotros por WhatsApp para información personalizada</p>
            <a 
              href="https://wa.me/34633747937?text=Hola!%20Me%20gustaría%20saber%20más%20sobre%20los%20programas%20de%20La%20Otra%20Sala" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-whatsapp-large"
            >
              <span className="whatsapp-icon">💬</span>
              Chatea por WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Programs;
