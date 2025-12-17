import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Chatbot.css';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, text: '¡Hola! Soy el asistente de La Otra Sala. ¿En qué puedo ayudarte?', sender: 'bot' }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    // Add user message
    const userMessage = {
      id: Date.now(),
      text: inputMessage,
      sender: 'user'
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate bot response (replace with actual OpenAI API call)
    setTimeout(() => {
      const botResponse = {
        id: Date.now() + 1,
        text: getBotResponse(inputMessage),
        sender: 'bot'
      };
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1000);
  };

  // Temporary response logic - replace with OpenAI API
  const getBotResponse = (message) => {
    const lowerMessage = message.toLowerCase();
    
    if (lowerMessage.includes('precio') || lowerMessage.includes('tarifa')) {
      return 'Tenemos varios planes disponibles:\n- Residentes: 200€/mes\n- Flex: 170€/mes\n- Medio Flex: 150€/mes\n¿Te gustaría saber más detalles sobre algún plan?';
    } else if (lowerMessage.includes('horario')) {
      return 'Nuestros horarios son:\n- Lunes a Viernes: 8:00 - 22:00\n- Sábado: 10:00 - 20:00\n- Domingo: 10:00 - 18:00';
    } else if (lowerMessage.includes('evento') || lowerMessage.includes('taller')) {
      return 'Organizamos talleres creativos, charlas, exposiciones y eventos de networking. Puedes ver todos los próximos eventos en nuestra sección de Eventos.';
    } else if (lowerMessage.includes('visita') || lowerMessage.includes('conocer')) {
      return '¡Estaríamos encantados de recibirte! Puedes agendar una visita llamando al +34 123 456 789 o escribiendo a info@laotrasala.com';
    } else {
      return 'Gracias por tu mensaje. Para más información específica, puedes contactarnos en info@laotrasala.com o llamar al +34 123 456 789';
    }
  };

  const quickReplies = [
    { id: 1, text: '💰 Precios', value: 'Cuáles son los precios?' },
    { id: 2, text: '⏰ Horarios', value: 'Qué horarios tienen?' },
    { id: 3, text: '🎨 Eventos', value: 'Qué eventos organizan?' },
    { id: 4, text: '📍 Visitar', value: 'Puedo visitar el espacio?' }
  ];

  return (
    <>
      {/* Chat Button */}
      <motion.button
        className="chatbot-toggle"
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        {isOpen ? '✕' : '💬'}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="chatbot-window"
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
          >
            {/* Header */}
            <div className="chatbot-header">
              <div className="chatbot-status">
                <span className="status-dot"></span>
                <span>La Otra Sala Assistant</span>
              </div>
              <button className="chatbot-close" onClick={() => setIsOpen(false)}>
                ✕
              </button>
            </div>

            {/* Messages */}
            <div className="chatbot-messages">
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  className={`message ${message.sender}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="message-bubble">
                    {message.text}
                  </div>
                </motion.div>
              ))}
              {isTyping && (
                <div className="message bot">
                  <div className="message-bubble typing">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Replies */}
            {messages.length === 1 && (
              <div className="quick-replies">
                {quickReplies.map((reply) => (
                  <button
                    key={reply.id}
                    className="quick-reply"
                    onClick={() => setInputMessage(reply.value)}
                  >
                    {reply.text}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <form className="chatbot-input" onSubmit={handleSendMessage}>
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="Escribe tu mensaje..."
                disabled={isTyping}
              />
              <button type="submit" disabled={isTyping || !inputMessage.trim()}>
                ➤
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Chatbot;
