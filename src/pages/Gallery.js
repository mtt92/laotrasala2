import React, { useState } from 'react';
import { motion } from 'framer-motion';
import './Gallery.css';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  const galleryImages = [
    { id: 1, title: 'Espacio Principal', category: 'workspace', emoji: '🏢' },
    { id: 2, title: 'Zona de Descanso', category: 'relax', emoji: '🛋️' },
    { id: 3, title: 'Sala de Reuniones', category: 'meeting', emoji: '💼' },
    { id: 4, title: 'Área de Café', category: 'social', emoji: '☕' },
    { id: 5, title: 'Escritorios Compartidos', category: 'workspace', emoji: '💻' },
    { id: 6, title: 'Terraza', category: 'outdoor', emoji: '🌿' },
    { id: 7, title: 'Zona Creativa', category: 'creative', emoji: '🎨' },
    { id: 8, title: 'Biblioteca', category: 'quiet', emoji: '📚' },
    { id: 9, title: 'Eventos y Talleres', category: 'events', emoji: '🎪' }
  ];

  const categories = [
    { id: 'all', label: 'Todo' },
    { id: 'workspace', label: 'Espacios de Trabajo' },
    { id: 'meeting', label: 'Salas de Reuniones' },
    { id: 'social', label: 'Áreas Sociales' },
    { id: 'creative', label: 'Zonas Creativas' }
  ];

  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredImages = selectedCategory === 'all' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === selectedCategory);

  return (
    <motion.div 
      className="gallery-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Hero Section */}
      <section className="gallery-hero">
        <div className="container">
          <motion.h1 
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            Nuestros Espacios
          </motion.h1>
          <motion.p 
            className="gallery-subtitle"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Descubre cada rincón de La Otra Sala Coworking
          </motion.p>
        </div>
      </section>

      {/* Gallery Content */}
      <section className="gallery-content">
        <div className="container">
          {/* Category Filter */}
          <div className="gallery-filter">
            {categories.map((category) => (
              <button
                key={category.id}
                className={`filter-btn ${selectedCategory === category.id ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category.id)}
              >
                {category.label}
              </button>
            ))}
          </div>

          {/* Images Grid */}
          <motion.div 
            className="gallery-grid"
            layout
          >
            {filteredImages.map((image, index) => (
              <motion.div
                key={image.id}
                className="gallery-item"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                onClick={() => setSelectedImage(image)}
                layout
              >
                <div className="image-placeholder">
                  <span className="image-emoji">{image.emoji}</span>
                </div>
                <div className="image-info">
                  <h3>{image.title}</h3>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Lightbox */}
      {selectedImage && (
        <motion.div 
          className="lightbox"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedImage(null)}
        >
          <div className="lightbox-content">
            <span className="lightbox-close" onClick={() => setSelectedImage(null)}>×</span>
            <div className="lightbox-image">
              <span className="lightbox-emoji">{selectedImage.emoji}</span>
            </div>
            <h2>{selectedImage.title}</h2>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default Gallery;
