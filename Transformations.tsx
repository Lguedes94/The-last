import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Trophy } from 'lucide-react';
import { TRANSFORMATIONS } from '../constants';

export const Transformations: React.FC = () => {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % TRANSFORMATIONS.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + TRANSFORMATIONS.length) % TRANSFORMATIONS.length);
  };

  // Auto-play effect
  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => clearInterval(timer);
  }, [current]);

  const currentItem = TRANSFORMATIONS[current];

  return (
    <section id="resultados" className="py-24 bg-dark-900 overflow-hidden relative scroll-mt-20">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
             <span className="text-neon font-display font-bold tracking-widest text-sm uppercase">Antes e Depois</span>
            <h2 className="text-4xl lg:text-6xl font-display font-bold text-white mt-2 uppercase">
              Resultados <span className="text-stroke text-transparent">Extremos</span>
            </h2>
          </div>
          <div className="flex gap-4">
            <button 
                onClick={prevSlide}
                className="w-12 h-12 border border-gray-600 text-white flex items-center justify-center hover:bg-neon hover:text-dark-900 hover:border-neon transition-all"
            >
                <ChevronLeft />
            </button>
            <button 
                onClick={nextSlide}
                className="w-12 h-12 border border-gray-600 text-white flex items-center justify-center hover:bg-neon hover:text-dark-900 hover:border-neon transition-all"
            >
                <ChevronRight />
            </button>
          </div>
        </div>

        <div className="w-full max-w-5xl mx-auto">
          {/* Aspect ratio container */}
          <div className="relative aspect-[4/5] md:aspect-[16/9] bg-dark-800 border border-dark-700 overflow-hidden shadow-2xl">
            <AnimatePresence mode='wait'>
              <motion.div
                key={current}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8 }}
                className="absolute inset-0 flex flex-col md:flex-row"
              >
                {currentItem.beforeImage ? (
                  // Layout for Split Before/After Images
                  <>
                    <div className="w-full md:w-1/2 h-1/2 md:h-full relative border-b md:border-b-0 md:border-r border-dark-700 group">
                      <div className="absolute top-4 left-4 bg-black/80 text-white px-4 py-1 font-display font-bold text-sm tracking-widest z-10 border border-gray-700">
                        ANTES
                      </div>
                      <img 
                        src={currentItem.beforeImage} 
                        alt="Antes" 
                        className="w-full h-full object-cover object-center grayscale contrast-125 transition-all duration-700 group-hover:scale-105"
                      />
                    </div>

                    <div className="w-full md:w-1/2 h-1/2 md:h-full relative group">
                      <div className="absolute top-4 right-4 bg-neon text-dark-900 px-4 py-1 font-display font-bold text-sm tracking-widest z-10">
                        DEPOIS
                      </div>
                      <img 
                        src={currentItem.afterImage} 
                        alt="Depois" 
                        className="w-full h-full object-cover object-center contrast-110 transition-all duration-700 group-hover:scale-105"
                      />
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-dark-900 via-dark-900/90 to-transparent p-6 md:p-8 flex items-end justify-between">
                         {/* Info Overlay content handled below to avoid code dup, but kept here for split view specific styling if needed */}
                         <div>
                            <h3 className="text-xl md:text-2xl font-display font-bold text-white uppercase mb-1 drop-shadow-lg">{currentItem.label}</h3>
                            <p className="text-neon font-mono text-sm tracking-widest flex items-center gap-2 drop-shadow-md">
                                <Trophy size={14} />
                                {currentItem.duration}
                            </p>
                        </div>
                      </div>
                    </div>
                  </>
                ) : (
                  // Layout for Single Image (Collage/Result)
                  <div className="w-full h-full relative group">
                    {/* Blurred Background for aesthetic fill */}
                    <img 
                       src={currentItem.afterImage} 
                       className="absolute inset-0 w-full h-full object-cover blur-xl opacity-30 scale-110"
                       alt="Background blur"
                    />
                    
                    {/* Main Image - Contain to show full collage */}
                    <img 
                      src={currentItem.afterImage} 
                      alt="Resultado" 
                      className="relative z-10 w-full h-full object-contain transition-all duration-700 group-hover:scale-[1.02]"
                    />

                    {/* Face Blur Overlay */}
                    {currentItem.blurFace && (
                      <div className="absolute top-[8%] left-1/2 -translate-x-1/2 w-24 h-24 md:w-32 md:h-32 bg-dark-900/80 backdrop-blur-md rounded-full blur-2xl z-20 pointer-events-none mix-blend-multiply" />
                    )}
                    
                    <div className="absolute bottom-0 left-0 right-0 z-20 bg-gradient-to-t from-dark-900 via-dark-900/80 to-transparent p-6 md:p-8 flex items-end justify-between">
                        <div>
                            <h3 className="text-xl md:text-2xl font-display font-bold text-white uppercase mb-1 drop-shadow-lg">{currentItem.label}</h3>
                            <p className="text-neon font-mono text-sm tracking-widest flex items-center gap-2 drop-shadow-md">
                                 <Trophy size={14} />
                                 {currentItem.duration}
                            </p>
                        </div>
                         {/* Progress dots */}
                        <div className="flex gap-2 mb-1">
                          {TRANSFORMATIONS.map((_, idx) => (
                            <div 
                              key={idx} 
                              className={`h-1.5 rounded-full transition-all duration-300 ${idx === current ? 'w-6 bg-neon' : 'w-1.5 bg-gray-600'}`}
                            />
                          ))}
                        </div>
                    </div>
                  </div>
                )}
                
                {/* Progress Dots for Split View (Added conditionally if split view was rendered, but easier to render absolutely on top of everything) */}
                 {currentItem.beforeImage && (
                    <div className="absolute bottom-6 right-6 md:bottom-8 md:right-8 z-30 flex gap-2">
                        {TRANSFORMATIONS.map((_, idx) => (
                            <div 
                            key={idx} 
                            className={`h-1.5 rounded-full transition-all duration-300 ${idx === current ? 'w-6 bg-neon' : 'w-1.5 bg-gray-600'}`}
                            />
                        ))}
                    </div>
                 )}

              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};