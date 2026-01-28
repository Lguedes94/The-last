import React from 'react';
import { motion } from 'framer-motion';
import { WHATSAPP_LINK } from '../constants';

export const WhatsAppButton: React.FC = () => {
  return (
    <motion.a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-white hover:bg-gray-100 text-dark-900 px-6 py-4 rounded-full md:rounded-xl shadow-[0_0_20px_rgba(37,211,102,0.4)] transition-all duration-300 font-display font-bold uppercase tracking-wide border-2 border-transparent"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <img 
        src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/WhatsApp.svg/512px-WhatsApp.svg.png" 
        alt="WhatsApp Logo" 
        className="w-8 h-8" 
      />
      <span className="hidden md:inline">Garantir Vaga</span>
    </motion.a>
  );
};