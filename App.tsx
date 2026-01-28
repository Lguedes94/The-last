import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Hero } from './components/Hero';
import { Methodology } from './components/Methodology';
import { Transformations } from './components/Transformations';
import { Testimonials } from './components/Testimonials';
import { Pricing } from './components/Pricing';
import { FAQ } from './components/FAQ';
import { TestimonialPrints } from './components/TestimonialPrints';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { WHATSAPP_LINK } from './constants';

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen font-sans bg-dark-900 text-white overflow-x-hidden selection:bg-neon selection:text-black">
      
      {/* NAVBAR */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-dark-950/90 backdrop-blur-md h-16 border-b border-dark-700' : 'bg-transparent h-20'}`}>
        <div className="container mx-auto px-4 h-full flex items-center justify-between">
          <div className="font-display font-bold text-2xl tracking-tighter italic cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
            LUCAS<span className="text-neon">GUEDES</span>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8 text-sm font-bold font-display uppercase tracking-widest text-gray-400">
            <button onClick={() => scrollTo('inicio')} className="hover:text-neon transition-colors">Início</button>
            <button onClick={() => scrollTo('metodo')} className="hover:text-neon transition-colors">Método</button>
            <button onClick={() => scrollTo('resultados')} className="hover:text-neon transition-colors">Resultados</button>
            <button onClick={() => scrollTo('planos')} className="hover:text-neon transition-colors">Planos</button>
          </div>

          <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="hidden md:block bg-white text-dark-900 px-6 py-2 font-display font-bold uppercase tracking-wide hover:bg-neon transition-all text-sm">
            Entrar em Contato
          </a>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        {isMenuOpen && (
          <div className="fixed inset-0 top-16 bg-dark-950 z-40 md:hidden flex flex-col p-6 gap-6 text-xl font-display font-bold uppercase tracking-widest animate-in fade-in slide-in-from-top-4">
            <button onClick={() => scrollTo('inicio')} className="text-left border-b border-dark-800 pb-4">Início</button>
            <button onClick={() => scrollTo('metodo')} className="text-left border-b border-dark-800 pb-4">Método</button>
            <button onClick={() => scrollTo('resultados')} className="text-left border-b border-dark-800 pb-4">Resultados</button>
            <button onClick={() => scrollTo('planos')} className="text-left border-b border-dark-800 pb-4">Planos</button>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="bg-neon text-dark-900 px-6 py-4 text-center mt-4">
              Falar com Lucas
            </a>
          </div>
        )}
      </nav>

      {/* MODULAR SECTIONS */}
      <Hero />
      <Methodology />
      <Transformations />
      <TestimonialPrints />
      <Testimonials />
      <Pricing />
      <FAQ />
      <Footer />

      {/* FLOATING ACTION */}
      <WhatsAppButton />
    </div>
  );
}