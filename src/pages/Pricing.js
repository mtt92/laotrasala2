import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import './Pricing.css';

const Pricing = () => {
  const [activeTab, setActiveTab] = useState('coworking');

  // Planes de Coworking
  const coworkingPlans = [
    {
      name: 'Residentes',
      price: '200',
      priceNote: '+ IVA / mes',
      description: 'La opción para quienes quieren hacer del espacio su lugar de trabajo diario.',
      features: [
        'Escritorio personal (siempre el mismo)',
        'Taquilla',
        'Recepción de correo y paquetes',
        '1 clase de yoga a la semana incluida'
      ],
      popular: true,
      color: 'var(--coral-pink)'
    },
    {
      name: 'Flex',
      price: '170',
      priceNote: '+ IVA / mes',
      description: 'Perfecto si quieres un escritorio compartido en un entorno creativo.',
      features: [
        'Escritorio compartido',
        'Taquilla',
        'Recepción de correo y paquetes'
      ],
      color: 'var(--electric-blue)'
    },
    {
      name: 'Medio Flex',
      price: '150',
      priceNote: '+ IVA / mes',
      description: 'Para quienes trabajan por medias jornadas.',
      features: [
        'Escritorio compartido',
        'Horario a elegir: 9h-15h o 14h-20h',
        'Recepción de correo y paquetes'
      ],
      color: 'var(--sunny-yellow)'
    }
  ];

  // Passes
  const passes = [
    { 
      name: 'Pass de 10 días', 
      price: '120€', 
      priceNote: '+ IVA',
      validity: 'Válido durante 6 meses', 
      icon: '📅',
      features: ['Escritorio compartido', 'Recepción de paquetes durante tu estancia']
    },
    { 
      name: 'Pass semanal', 
      price: '70€', 
      priceNote: '+ IVA',
      validity: '5 días seguidos', 
      icon: '📆',
      features: ['Escritorio compartido', 'Recepción de paquetes durante tu estancia']
    },
    { 
      name: 'Pass diario', 
      price: '17€', 
      priceNote: '+ IVA',
      validity: 'Jornada completa', 
      icon: '☀️',
      features: ['Escritorio compartido', 'Recepción de paquetes durante tu estancia']
    },
    { 
      name: 'Pass medio día', 
      price: '10€', 
      priceNote: '+ IVA',
      validity: 'Media jornada', 
      icon: '🌤️',
      features: ['Escritorio compartido', 'Recepción de paquetes durante tu estancia']
    }
  ];

  // Servicios adicionales
  const additionalServices = [
    {
      category: 'Sala de reuniones (8-10 personas)',
      icon: '🏠',
      items: [
        { name: 'Externos', price: '20€/hora' },
        { name: 'Coworkers', price: '15€/hora' }
      ]
    },
    {
      category: 'Alquiler espacios para eventos',
      icon: '🎤',
      items: [
        { name: 'Por hora', price: '25€' },
        { name: 'Media jornada', price: '90€' },
        { name: 'Jornada completa', price: '150€' },
        { name: 'Suplemento proyector', price: '+10€' },
        { name: 'Suplemento limpieza', price: '+20€' }
      ]
    },
    {
      category: 'Servicios adicionales',
      icon: '🧩',
      items: [
        { name: 'Impresiones B/N', price: '0.15€' },
        { name: 'Impresiones color', price: '0.50€' },
        { name: 'Taquilla adicional', price: '10€/mes' }
      ]
    },
    {
      category: 'Domiciliación Social',
      icon: '🔹',
      items: [
        { name: 'Mensual', price: '50€ + IVA', 
          description: 'Uso de dirección, recepción de correo, 1h sala reuniones/mes' }
      ]
    }
  ];

  // Otros servicios
  const otherServices = [
    {
      title: 'Eventos propios',
      icon: '🌼',
      items: [
        'Talleres creativos semanales: 25-30€/persona',
        'Cursos mensuales: 35-60€/persona',
        'Yoga para externos: 15€/clase',
        'Yoga para coworkers: 10€/clase',
        'Mercadillos creativos: 50€/mesa'
      ]
    },
    {
      title: 'Exhibiciones y publicidad',
      icon: '🎨',
      items: [
        'Exposición de arte: 10-30€/semana',
        'Venta de obra: 15-25% comisión',
        'Corner patrocinado: 50-120€/mes',
        'Product placement: 20-60€/mes'
      ]
    },
    {
      title: 'Servicios creativos',
      icon: '🛠',
      items: [
        'Asesoría de diseño: 35-50€/h coworkers',
        'Asesoría de diseño: 60-90€/h externos',
        'Branding básico: 150-300€',
        'Renders/moodboards: 35-65€',
        'Consultoría startups: 50-80€/h'
      ]
    },
    {
      title: 'Rodajes y sesiones',
      icon: '🎬',
      items: [
        'Sesión fotos (2h): 80-120€',
        'Vídeo/reels: 50-80€/hora',
        'Producciones comerciales: 150-250€ media jornada'
      ]
    }
  ];

  return (
    <motion.div 
      className="pricing-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Hero Section */}
      <section className="pricing-hero">
        <div className="animated-blob blob-1"></div>
        <div className="animated-blob blob-2"></div>
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="pricing-hero-content"
          >
            <h1 className="gradient-text">TARIFAS · LA OTRA SALA COWORKING</h1>
            <p className="pricing-subtitle">
              Un espacio creativo, alternativo y saludable en Barcelona
            </p>
          </motion.div>
        </div>
      </section>

      {/* Navigation Tabs */}
      <section className="pricing-tabs">
        <div className="container">
          <div className="tabs-nav">
            <button 
              className={activeTab === 'coworking' ? 'active' : ''}
              onClick={() => setActiveTab('coworking')}
            >
              💼 Planes Coworking
            </button>
            <button 
              className={activeTab === 'passes' ? 'active' : ''}
              onClick={() => setActiveTab('passes')}
            >
              📅 Passes Flexibles
            </button>
            <button 
              className={activeTab === 'services' ? 'active' : ''}
              onClick={() => setActiveTab('services')}
            >
              🎯 Servicios Adicionales
            </button>
            <button 
              className={activeTab === 'otros' ? 'active' : ''}
              onClick={() => setActiveTab('otros')}
            >
              ✨ Otros Servicios
            </button>
          </div>
        </div>
      </section>

      {/* Content based on active tab */}
      <section className="pricing-content">
        <div className="container">
          
          {/* Coworking Plans */}
          {activeTab === 'coworking' && (
            <>
              <div className="pricing-grid">
                {coworkingPlans.map((plan, index) => (
                  <motion.div
                    key={index}
                    className={`pricing-card ${plan.popular ? 'popular' : ''}`}
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{ y: -10 }}
                    style={{ '--card-color': plan.color }}
                  >
                    {plan.popular && <div className="popular-badge">Más Popular</div>}
                    <div className="card-header">
                      <h3>{plan.name}</h3>
                      <p className="card-description">{plan.description}</p>
                    </div>
                    <div className="price-section">
                      <span className="currency">€</span>
                      <span className="price">{plan.price}</span>
                      <span className="period">{plan.priceNote}</span>
                    </div>
                    <ul className="features-list">
                      {plan.features.map((feature, idx) => (
                        <li key={idx}>
                          <span className="check">✓</span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <motion.button 
                      className="cta-button"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Solicitar Información
                    </motion.button>
                  </motion.div>
                ))}
              </div>
              
              {/* Team Pass */}
              <motion.div 
                className="team-pass-section"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <div className="team-pass-card">
                  <h3>🏢 Team Pass - Empresas y Startups</h3>
                  <p>Planes personalizados según horarios, necesidades y volumen de equipo.</p>
                  <p className="note">Presupuesto a medida</p>
                  <Link to="/contacto" className="btn btn-primary">
                    Solicitar Presupuesto
                  </Link>
                </div>
              </motion.div>
            </>
          )}

          {/* Passes */}
          {activeTab === 'passes' && (
            <div className="passes-grid">
              {passes.map((pass, index) => (
                <motion.div
                  key={index}
                  className="pass-card"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                >
                  <div className="pass-icon">{pass.icon}</div>
                  <h3>{pass.name}</h3>
                  <div className="pass-price">
                    {pass.price} <span className="price-note">{pass.priceNote}</span>
                  </div>
                  <p className="pass-validity">{pass.validity}</p>
                  <ul className="pass-features">
                    {pass.features.map((feature, idx) => (
                      <li key={idx}>{feature}</li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          )}

          {/* Additional Services */}
          {activeTab === 'services' && (
            <div className="services-grid">
              {additionalServices.map((service, index) => (
                <motion.div
                  key={index}
                  className="service-card"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <div className="service-header">
                    <span className="service-icon">{service.icon}</span>
                    <h3>{service.category}</h3>
                  </div>
                  <div className="service-items">
                    {service.items.map((item, idx) => (
                      <div key={idx} className="service-item">
                        <span className="item-name">{item.name}</span>
                        <span className="item-price">{item.price}</span>
                        {item.description && (
                          <p className="item-description">{item.description}</p>
                        )}
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {/* Other Services */}
          {activeTab === 'otros' && (
            <div className="other-services-grid">
              {otherServices.map((service, index) => (
                <motion.div
                  key={index}
                  className="other-service-card"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <div className="service-title">
                    <span>{service.icon}</span>
                    <h3>{service.title}</h3>
                  </div>
                  <ul className="service-list">
                    {service.items.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="pricing-cta">
        <div className="container">
          <motion.div 
            className="cta-content"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <h2>¿Listo para unirte?</h2>
            <p>Encuentra el plan perfecto para ti o contáctanos para una solución personalizada</p>
            <div className="cta-buttons">
              <a 
                href="https://wa.me/34633747937?text=Hola!%20Me%20interesan%20los%20planes%20de%20La%20Otra%20Sala" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
              >
                <span className="whatsapp-icon">💬</span>
                Consulta por WhatsApp
              </a>
              <Link to="/contacto" className="btn btn-secondary">
                Visítanos
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

export default Pricing;