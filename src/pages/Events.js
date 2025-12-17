import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Events.css';

const Events = () => {
  const [selectedCategory, setSelectedCategory] = useState('todos');
  const [selectedTimeFilter, setSelectedTimeFilter] = useState('todos');
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [bookingStep, setBookingStep] = useState(1);
  const [bookingData, setBookingData] = useState({ email: '', name: '', cardNumber: '' });
  
  const categories = [
    { id: 'todos', label: 'Todos', color: 'var(--midnight)' },
    { id: 'talleres', label: 'Talleres', color: 'var(--coral-pink)' },
    { id: 'exposiciones', label: 'Exposiciones', color: 'var(--electric-blue)' },
    { id: 'performance', label: 'Performance', color: 'var(--deep-purple)' },
    { id: 'conferencias', label: 'Conferencias', color: 'var(--vibrant-green)' },
    { id: 'networking', label: 'Networking', color: 'var(--warm-orange)' }
  ];

  const timeFilters = [
    { id: 'todos', label: 'Todos', icon: '📅' },
    { id: 'hoy', label: 'Hoy', icon: '☀️' },
    { id: 'esta-semana', label: 'Esta Semana', icon: '📆' },
    { id: 'este-weekend', label: 'Este Weekend', icon: '🎉' },
    { id: 'proxima-semana', label: 'Próxima Semana', icon: '➡️' }
  ];

  const events = [
    {
      id: 1,
      title: 'Taller de Pintura Abstracta',
      category: 'talleres',
      date: '18 Diciembre',
      time: '18:00 - 21:00',
      description: 'Explora las técnicas de la pintura abstracta con la artista María González.',
      price: '45€',
      spots: '5 plazas disponibles',
      image: '🎨'
    },
    {
      id: 2,
      title: 'Inauguración Exposición "Urban Dreams"',
      category: 'exposiciones',
      date: '20 Diciembre',
      time: '19:00 - 22:00',
      description: 'Vernissage de la nueva exposición colectiva de arte urbano contemporáneo.',
      price: 'Gratis',
      spots: 'Abierto a todos',
      image: '🏙️'
    },
    {
      id: 3,
      title: 'Performance de Danza Contemporánea',
      category: 'performance',
      date: '22 Diciembre',
      time: '20:30',
      description: 'Una noche de danza experimental con el colectivo MovimientoX.',
      price: '15€',
      spots: '30 plazas disponibles',
      image: '💃'
    },
    {
      id: 4,
      title: 'Charla: El Futuro del Arte Digital',
      category: 'conferencias',
      date: '23 Diciembre',
      time: '17:00 - 18:30',
      description: 'Discusión sobre el rol de la tecnología en el arte contemporáneo.',
      price: '10€',
      spots: '20 plazas disponibles',
      image: '🖥️'
    },
    {
      id: 5,
      title: 'Aperitivo Creativo',
      category: 'networking',
      date: '24 Diciembre',
      time: '18:30 - 21:00',
      description: 'Conoce artistas y creativos de la comunidad en un ambiente informal.',
      price: '12€ (incluye bebida)',
      spots: 'Ilimitado',
      image: '🥂'
    },
    {
      id: 6,
      title: 'Taller de Cerámica',
      category: 'talleres',
      date: '26 Diciembre',
      time: '10:00 - 13:00',
      description: 'Crea tu pieza única con las técnicas tradicionales de la cerámica.',
      price: '55€',
      spots: '8 plazas disponibles',
      image: '🏺'
    }
  ];

  const filteredEvents = selectedCategory === 'todos' 
    ? events 
    : events.filter(event => event.category === selectedCategory);

  return (
    <div className="events-page">
      <section className="events-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="events-hero-content"
          >
            <h1>Eventos y Actividades</h1>
            <p className="events-subtitle">
              Descubre talleres, exposiciones, performances y mucho más en nuestro calendario cultural
            </p>
          </motion.div>
        </div>

        {/* Animated background shapes */}
        <div className="events-hero-shapes">
          <motion.div 
            className="hero-shape hero-shape-1"
            animate={{ 
              scale: [1, 1.2, 1],
              rotate: [0, 90, 0]
            }}
            transition={{ duration: 10, repeat: Infinity }}
          />
          <motion.div 
            className="hero-shape hero-shape-2"
            animate={{ 
              scale: [1, 0.8, 1],
              rotate: [0, -90, 0]
            }}
            transition={{ duration: 12, repeat: Infinity }}
          />
        </div>
      </section>

      <section className="events-content">
        <div className="container">
          {/* Time Filter */}
          <motion.div 
            className="time-filter"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {timeFilters.map((filter) => (
              <button
                key={filter.id}
                className={`time-btn ${selectedTimeFilter === filter.id ? 'active' : ''}`}
                onClick={() => setSelectedTimeFilter(filter.id)}
              >
                <span className="time-icon">{filter.icon}</span>
                {filter.label}
              </button>
            ))}
          </motion.div>

          {/* Category Filter */}
          <motion.div 
            className="category-filter"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {categories.map((category) => (
              <button
                key={category.id}
                className={`category-btn ${selectedCategory === category.id ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category.id)}
                style={{ '--category-color': category.color }}
              >
                {category.label}
              </button>
            ))}
          </motion.div>

          {/* Events Grid */}
          <motion.div 
            className="events-grid"
            layout
          >
            {filteredEvents.map((event, index) => (
              <motion.div
                key={event.id}
                className="event-item"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                layout
              >
                <div className="event-image">
                  <span className="event-emoji">{event.image}</span>
                  <span className="event-category-badge">
                    {categories.find(c => c.id === event.category)?.label}
                  </span>
                </div>
                
                <div className="event-details">
                  <div className="event-date-time">
                    <span className="event-date">📅 {event.date}</span>
                    <span className="event-time">⏰ {event.time}</span>
                  </div>
                  
                  <h3>{event.title}</h3>
                  <p>{event.description}</p>
                  
                  <div className="event-footer">
                    <div className="event-meta">
                      <span className="event-price">{event.price}</span>
                      <span className="event-spots">{event.spots}</span>
                    </div>
                    <button 
                      className="event-btn"
                      onClick={() => {
                        setSelectedEvent(event);
                        setBookingStep(1);
                      }}
                    >
                      Reservar ahora
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {filteredEvents.length === 0 && (
            <motion.div 
              className="no-events"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <p>No se encontraron eventos en esta categoría.</p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="events-newsletter">
        <div className="container">
          <motion.div
            className="newsletter-card"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <h2>¡No te pierdas ningún evento!</h2>
            <p>Suscríbete a nuestro boletín para recibir actualizaciones sobre próximos eventos y talleres.</p>
            <form className="newsletter-form-inline" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Tu correo electrónico"
                className="newsletter-input-large"
                required
              />
              <button type="submit" className="btn btn-primary">
                Suscríbete ahora
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Modal di Prenotazione */}
      <AnimatePresence>
        {selectedEvent && (
          <motion.div 
            className="booking-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedEvent(null)}
          >
            <motion.div 
              className="booking-modal"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button className="modal-close" onClick={() => setSelectedEvent(null)}>×</button>
              
              <h2>Reservar: {selectedEvent.title}</h2>
              <div className="booking-info">
                <p>📅 {selectedEvent.date} | ⏰ {selectedEvent.time}</p>
                <p className="price-info">Precio: {selectedEvent.price}</p>
              </div>

              {bookingStep === 1 && (
                <div className="booking-step">
                  <h3>Paso 1: Tus datos</h3>
                  <form onSubmit={(e) => {
                    e.preventDefault();
                    setBookingStep(2);
                  }}>
                    <input
                      type="text"
                      placeholder="Tu nombre"
                      value={bookingData.name}
                      onChange={(e) => setBookingData({...bookingData, name: e.target.value})}
                      required
                    />
                    <input
                      type="email"
                      placeholder="Tu correo electrónico"
                      value={bookingData.email}
                      onChange={(e) => setBookingData({...bookingData, email: e.target.value})}
                      required
                    />
                    <button type="submit" className="btn btn-primary">
                      Continuar al pago
                    </button>
                  </form>
                </div>
              )}

              {bookingStep === 2 && (
                <div className="booking-step">
                  <h3>Paso 2: Pago (Simulación)</h3>
                  <form onSubmit={(e) => {
                    e.preventDefault();
                    setBookingStep(3);
                  }}>
                    <input
                      type="text"
                      placeholder="Número de tarjeta"
                      value={bookingData.cardNumber}
                      onChange={(e) => setBookingData({...bookingData, cardNumber: e.target.value})}
                      pattern="[0-9]{16}"
                      maxLength="16"
                      required
                    />
                    <div className="card-row">
                      <input type="text" placeholder="MM/YY" pattern="[0-9]{2}/[0-9]{2}" maxLength="5" required />
                      <input type="text" placeholder="CVV" pattern="[0-9]{3}" maxLength="3" required />
                    </div>
                    <button type="submit" className="btn btn-success">
                      Confirmar pago
                    </button>
                    <p className="demo-note">⚠️ Esto es una demostración - No se procesará ningún pago real</p>
                  </form>
                </div>
              )}

              {bookingStep === 3 && (
                <div className="booking-step success">
                  <div className="success-icon">✅</div>
                  <h3>¡Reserva confirmada!</h3>
                  <p>Hemos enviado la confirmación a: <strong>{bookingData.email}</strong></p>
                  <p>Te esperamos en: <strong>{selectedEvent.title}</strong></p>
                  <button 
                    className="btn btn-primary"
                    onClick={() => {
                      setSelectedEvent(null);
                      setBookingData({ email: '', name: '', cardNumber: '' });
                    }}
                  >
                    Cerrar
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Events;
