import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';
import Home from './pages/Home';
import Events from './pages/Events';
import Programs from './pages/Programs';
import Pricing from './pages/Pricing';
import Contact from './pages/Contact';
import About from './pages/About';
import Gallery from './pages/Gallery';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/eventos" element={<Events />} />
            <Route path="/programas" element={<Programs />} />
            <Route path="/tarifas" element={<Pricing />} />
            <Route path="/quienes-somos" element={<About />} />
            <Route path="/galeria" element={<Gallery />} />
            <Route path="/contacto" element={<Contact />} />
          </Routes>
        </AnimatePresence>
        <Footer />
        <Chatbot />
      </div>
    </Router>
  );
}

export default App;
