import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { FAQ_ITEMS } from '../constants';

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 bg-dark-800">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="text-center mb-12">
           <span className="text-neon font-display font-bold tracking-widest text-sm uppercase">Dúvidas Frequentes</span>
          <h2 className="text-3xl font-display font-bold text-white mt-2 uppercase">
            Perguntas & Respostas
          </h2>
        </div>

        <div className="space-y-4">
          {FAQ_ITEMS.map((item, index) => (
            <div key={item.id} className="border border-dark-700 bg-dark-900">
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex justify-between items-center p-6 text-left hover:bg-dark-800 transition-colors"
              >
                <span className="text-white font-bold font-display uppercase tracking-wide pr-4">
                    {item.question}
                </span>
                {openIndex === index ? (
                  <Minus className="text-neon flex-shrink-0" />
                ) : (
                  <Plus className="text-gray-500 flex-shrink-0" />
                )}
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 pt-0 text-gray-400 leading-relaxed text-sm">
                      {item.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};