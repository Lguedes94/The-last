import React from 'react';
import { motion } from 'framer-motion';
import { Target, Activity, Zap } from 'lucide-react';

export const Methodology: React.FC = () => {
  const pillars = [
    {
      icon: <Target className="text-dark-900" size={32} />,
      title: "PERIODIZAÇÃO",
      desc: "Não treine no aleatório. Cada pessoa tem um objetivo específico e por isso cada programa de treino é pensado para maximizar os resultados e garantir que o corpo nunca se adapte e pare de evoluir."
    },
    {
      icon: <Activity className="text-dark-900" size={32} />,
      title: "BIOMECÂNICA",
      desc: "Ajuste fino da execução. O segredo não é apenas quanto peso você levanta, mas como você levanta. Direcionamos a tensão 100% para o músculo alvo."
    },
    {
      icon: <Zap className="text-dark-900" size={32} />,
      title: "INTENSIDADE",
      desc: "Aprenda a treinar de verdade com instruções precisas que ajudam a extrair o máximo do seu potencial genético com segurança."
    }
  ];

  return (
    <section id="metodo" className="py-24 bg-dark-800 border-t border-dark-700 relative scroll-mt-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-neon font-display font-bold tracking-widest text-sm uppercase">Diferenciais</span>
          <h2 className="text-4xl lg:text-5xl font-display font-bold text-white mt-2 uppercase">
            Os 3 Pilares da <span className="text-neon">Evolução</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pillars.map((pillar, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="bg-dark-900 border border-dark-700 p-8 hover:border-neon transition-colors duration-300 group"
            >
              <div className="w-16 h-16 bg-neon rounded-none skew-x-[-10deg] flex items-center justify-center mb-6 group-hover:shadow-[0_0_15px_rgba(204,255,0,0.5)] transition-shadow">
                <div className="skew-x-[10deg]">
                  {pillar.icon}
                </div>
              </div>
              <h3 className="text-2xl font-display font-bold text-white mb-4 uppercase">{pillar.title}</h3>
              <p className="text-gray-400 leading-relaxed text-sm">
                {pillar.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};