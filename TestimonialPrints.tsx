import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare } from 'lucide-react';
import { TESTIMONIAL_PRINTS } from '../constants';

export const TestimonialPrints: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto rotate prints
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % TESTIMONIAL_PRINTS.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-16 bg-dark-800 border-t border-dark-700 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-3 mb-8 justify-center">
            <MessageSquare className="text-neon" size={24} />
            <h3 className="text-xl font-display font-bold text-white uppercase tracking-widest">
                O que dizem no WhatsApp
            </h3>
        </div>

        {/* Carousel Container */}
        <div className="relative w-full max-w-xs md:max-w-4xl mx-auto h-[500px] md:h-[600px] flex items-center justify-center">
            <AnimatePresence mode="popLayout">
                {TESTIMONIAL_PRINTS.map((print, index) => {
                    // Logic to show 3 items on desktop with focus on center
                    // We simply calculate offset from current index
                    const offset = (index - currentIndex + TESTIMONIAL_PRINTS.length) % TESTIMONIAL_PRINTS.length;
                    
                    // Only render if it's the current, previous or next (for a 3-item view effect)
                    // Simplified: We will stack them nicely
                    
                    let position = 0; // 0 = center, 1 = right, 2 = hidden/back, 3 = left (in a 4 item array)
                    if (offset === 0) position = 0;
                    else if (offset === 1) position = 1;
                    else if (offset === TESTIMONIAL_PRINTS.length - 1) position = -1;
                    else position = 2; // hidden

                    if (position === 2) return null;

                    return (
                        <motion.div
                            key={print.id}
                            initial={{ opacity: 0, scale: 0.8, x: position * 100 }}
                            animate={{ 
                                opacity: position === 0 ? 1 : 0.4,
                                scale: position === 0 ? 1 : 0.85,
                                x: `${position * 60}%`, // Percentage based spacing
                                zIndex: position === 0 ? 10 : 1,
                                rotate: position === 0 ? 0 : position * 5
                            }}
                            transition={{ duration: 0.6, type: "spring" }}
                            className="absolute w-[280px] md:w-[320px] aspect-[9/16] rounded-2xl overflow-hidden border-4 border-dark-900 shadow-2xl"
                            style={{
                                boxShadow: position === 0 ? '0 20px 50px rgba(0,0,0,0.5)' : 'none'
                            }}
                        >
                             {/* Fake phone header */}
                             <div className="bg-dark-900 h-8 flex items-center justify-center">
                                <div className="w-16 h-1 bg-gray-700 rounded-full"></div>
                             </div>
                             
                             {/* Image */}
                             <img 
                                src={print.image} 
                                alt={print.alt} 
                                className="w-full h-full object-cover"
                             />
                             
                             {/* Gradient Overlay for better integration */}
                             <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/20 pointer-events-none"></div>
                        </motion.div>
                    );
                })}
            </AnimatePresence>
        </div>
      </div>
    </section>
  );
};