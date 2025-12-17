import React, { useState } from 'react';
import { motion } from 'framer-motion';
import './Pricing.css';

const Pricing = () => {
  const [billingPeriod, setBillingPeriod] = useState('monthly');

  const plans = [
    {
      name: 'Explorer',
      price: billingPeriod === 'monthly' ? '29' : '290',
      description: 'Perfetto per iniziare',
      features: [
        '5 giorni al mese di coworking',
        'Accesso eventi gratuiti',
        'WiFi alta velocità',
        'Area lounge',
        'Sconti workshop 10%'
      ],
      color: 'var(--electric-blue)',
      popular: false
    },
    {
      name: 'Creator',
      price: billingPeriod === 'monthly' ? '89' : '890',
      description: 'Per creativi professionisti',
      features: [
        'Accesso illimitato coworking',
        'Studio dedicato 2 giorni/settimana',
        'Tutti gli eventi gratuiti',
        'Sale riunioni 10 ore/mese',
        'Sconti workshop 25%',
        'Guest pass mensili'
      ],
      color: 'var(--coral-pink)',
      popular: true
    },
    {
      name: 'Studio',
      price: billingPeriod === 'monthly' ? '199' : '1990',
      description: 'Spazio dedicato completo',
      features: [
        'Studio privato 24/7',
        'Accesso VIP tutti gli eventi',
        'Sale riunioni illimitate',
        'Storage personale',
        'Workshop gratuiti',
        '5 Guest pass mensili',
        'Supporto prioritario'
      ],
      color: 'var(--deep-purple)',
      popular: false
    }
  ];

  return (
    <div className="pricing-page">
      <section className="pricing-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="pricing-hero-content"
          >
            <h1>Scegli il Tuo Piano</h1>
            <p className="pricing-subtitle">
              Membership flessibili per ogni esigenza creativa
            </p>

            <div className="billing-toggle">
              <button
                className={billingPeriod === 'monthly' ? 'active' : ''}
                onClick={() => setBillingPeriod('monthly')}
              >
                Mensile
              </button>
              <button
                className={billingPeriod === 'yearly' ? 'active' : ''}
                onClick={() => setBillingPeriod('yearly')}
              >
                Annuale
                <span className="discount-badge">-15%</span>
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="pricing-content">
        <div className="container">
          <div className="pricing-grid">
            {plans.map((plan, index) => (
              <motion.div
                key={index}
                className={`pricing-card ${plan.popular ? 'popular' : ''}`}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                style={{ '--plan-color': plan.color }}
              >
                {plan.popular && (
                  <div className="popular-badge">Più Popolare</div>
                )}
                
                <h3>{plan.name}</h3>
                <div className="price">
                  <span className="currency">€</span>
                  <span className="amount">{plan.price}</span>
                  <span className="period">/{billingPeriod === 'monthly' ? 'mese' : 'anno'}</span>
                </div>
                <p className="plan-description">{plan.description}</p>
                
                <ul className="features-list">
                  {plan.features.map((feature, idx) => (
                    <li key={idx}>
                      <span className="check">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <button className={`plan-btn ${plan.popular ? 'btn-primary' : ''}`}>
                  Inizia ora
                </button>
              </motion.div>
            ))}
          </div>

          <motion.div 
            className="pricing-note"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <p>
              <strong>💡 Prova gratuita:</strong> Tutti i piani includono 7 giorni di prova gratuita. 
              Nessuna carta di credito richiesta per iniziare.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Pricing;
