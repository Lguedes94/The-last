import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';

export const Hero: React.FC = () => {
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="inicio" className="relative w-full min-h-screen flex flex-col justify-center overflow-hidden bg-dark-900">
      
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://i.postimg.cc/3Nqs0nFg/IMG-0130.jpg" 
          alt="Lucas Guedes Background" 
          className="w-full h-full object-cover object-center opacity-85"
        />
        {/* Gradient Overlay to ensure text readability - Made lighter at the top */}
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/70 to-dark-900/10"></div>
        {/* Grain overlay for texture */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10 pt-20">
        
        {/* Text Content */}
        <div className="w-full max-w-4xl mx-auto text-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-neon font-display font-bold text-xl lg:text-2xl tracking-widest uppercase mb-4 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
              Consultoria Online 100% Individualizada
            </h2>
            <h1 className="text-5xl lg:text-8xl font-display font-bold text-white leading-tight tracking-wide mb-6 uppercase drop-shadow-2xl">
              Não é Sorte,<br />
              É <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon to-green-500 drop-shadow-sm">Método</span>.
            </h1>
          </motion.div>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-gray-100 text-lg lg:text-xl max-w-2xl mx-auto mb-10 leading-relaxed font-light drop-shadow-lg font-medium"
          >
            Pare de perder tempo com treinos genéricos de academia. 
            Aplique a ciência da biomecânica e periodização para ter resultados sólidos em semanas.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <a 
              href="#planos"
              onClick={(e) => scrollToSection(e, 'planos')}
              className="group bg-neon text-dark-900 px-8 py-4 rounded-none skew-x-[-10deg] font-display font-bold text-xl hover:bg-white transition-all flex items-center justify-center gap-2 uppercase tracking-wide neon-glow shadow-lg cursor-pointer"
            >
              <span className="skew-x-[10deg] flex items-center gap-2">
                Garantir Vaga
                <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </span>
            </a>
            <a 
              href="#metodo"
              onClick={(e) => scrollToSection(e, 'metodo')}
              className="px-8 py-4 rounded-none skew-x-[-10deg] font-display font-bold text-white border-2 border-white/20 hover:border-neon hover:text-neon backdrop-blur-sm transition-all flex items-center justify-center uppercase tracking-wide bg-black/40 hover:bg-black/60 cursor-pointer"
            >
              <span className="skew-x-[10deg]">
                Conhecer Método
              </span>
            </a>
          </motion.div>
        </div>

      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce text-white/70 z-20">
        <ChevronDown size={32} />
      </div>
    </section>
  );
};