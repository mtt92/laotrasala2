import React, { useState } from 'react';
import { motion } from 'framer-motion';
import './Artists.css';

const Artists = () => {
  const [showForm, setShowForm] = useState(false);

  const artists = [
    {
      name: 'Maria González',
      specialty: 'Pintura Abstracta',
      bio: 'Artista visual especializada en grandes lienzos abstractos que exploran el color y el movimiento.',
      emoji: '🎨'
    },
    {
      name: 'Luca Bianchi',
      specialty: 'Escultura Digital',
      bio: 'Creador de esculturas 3D que fusionan arte tradicional y tecnología moderna.',
      emoji: '🗿'
    },
    {
      name: 'Sofia Martín',
      specialty: 'Fotografía',
      bio: 'Fotógrafa documental enfocada en historias urbanas y retratos contemporáneos.',
      emoji: '📷'
    },
    {
      name: 'Carlos Ruiz',
      specialty: 'Arte Urbano',
      bio: 'Muralista que transforma espacios urbanos en galerías al aire libre.',
      emoji: '🎭'
    },
    {
      name: 'Elena Rossi',
      specialty: 'Cerámica',
      bio: 'Ceramista que crea piezas funcionales con un toque artístico contemporáneo.',
      emoji: '🏺'
    },
    {
      name: 'Ahmed Hassan',
      specialty: 'Arte Digital',
      bio: 'Artista digital que explora NFT y realidad virtual como nuevos medios expresivos.',
      emoji: '💻'
    }
  ];

  return (
    <div className="artists-page">
      <section className="artists-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="artists-hero-content"
          >
            <h1>Nuestros Artistas</h1>
            <p className="artists-subtitle">
              Una comunidad vibrante de creativos que definen el futuro del arte
            </p>
          </motion.div>
        </div>
      </section>

      <section className="artists-grid-section">
        <div className="container">
          <div className="artists-grid">
            {artists.map((artist, index) => (
              <motion.div
                key={index}
                className="artist-card"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className="artist-avatar">{artist.emoji}</div>
                <h3>{artist.name}</h3>
                <span className="artist-specialty">{artist.specialty}</span>
                <p>{artist.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="artist-cta">
        <div className="container">
          <motion.div
            className="cta-box"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2>Únete a Nuestra Comunidad</h2>
            <p>¿Eres artista? Solicita exponer tus obras en La Otra Sala</p>
            <button 
              className="btn btn-primary"
              onClick={() => setShowForm(!showForm)}
            >
              Solicitar Ahora
            </button>
          </motion.div>

          {showForm && (
            <motion.form
              className="artist-form"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              transition={{ duration: 0.5 }}
              onSubmit={(e) => e.preventDefault()}
            >
              <div className="form-grid">
                <input type="text" placeholder="Nombre completo" required />
                <input type="email" placeholder="Email" required />
                <input type="text" placeholder="Especialidad artística" required />
                <input type="url" placeholder="Portfolio/Web (opcional)" />
              </div>
              <textarea 
                placeholder="Háblanos sobre tu arte y por qué te gustaría unirte a La Otra Sala"
                rows="5"
                required
              ></textarea>
              <button type="submit" className="btn btn-accent">
                Enviar solicitud
              </button>
            </motion.form>
          )}
        </div>
      </section>
    </div>
  );
};

export default Artists;
