import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { TESTIMONIALS } from '../constants';

export const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-dark-800">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-display font-bold text-white uppercase">
            Quem seguiu, <span className="text-neon">Evoluiu</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-dark-900 p-8 border border-dark-700 hover:border-gray-500 transition-all duration-300 flex flex-col"
            >
              <div className="mb-6 text-neon opacity-50">
                  <Quote size={40} />
              </div>

              <p className="text-gray-300 font-light mb-8 flex-grow">"{testimonial.text}"</p>

              <div className="flex items-center gap-4 pt-6 border-t border-dark-700">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name} 
                  className="w-12 h-12 rounded-full object-cover grayscale"
                />
                <div>
                  <h4 className="font-display font-bold text-white uppercase tracking-wide">{testimonial.name}</h4>
                  <span className="text-xs font-bold text-neon uppercase">
                    {testimonial.result}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};