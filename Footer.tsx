import React from 'react';
import { Instagram, Linkedin, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white py-16 border-t border-dark-700">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <h2 className="text-4xl font-bold font-display tracking-tighter text-white">
                LUCAS GUEDES<span className="text-neon">.</span>
            </h2>
            <p className="text-gray-500 text-sm mt-4 max-w-xs">
                Metodologia de treino baseada em evidência científica e resultados práticos.
            </p>
          </div>
          
          <div className="flex gap-6">
            <a 
                href="https://www.instagram.com/_personallucas/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-neon transition-colors p-2 border border-dark-700 hover:border-neon"
            >
                <Instagram size={20} />
            </a>
            <a 
                href="#" 
                className="text-gray-500 hover:text-neon transition-colors p-2 border border-dark-700 hover:border-neon"
            >
                <Linkedin size={20} />
            </a>
            <a 
                href="mailto:lguedes7915@gmail.com" 
                className="text-gray-500 hover:text-neon transition-colors p-2 border border-dark-700 hover:border-neon"
            >
                <Mail size={20} />
            </a>
          </div>
        </div>
        
        <div className="border-t border-dark-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-600 font-mono uppercase tracking-wider">
          <p>&copy; {new Date().getFullYear()} Lucas Guedes Consultoria.</p>
          <p>CREF: 152111-G/SP</p>
        </div>
      </div>
    </footer>
  );
};