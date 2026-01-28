import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, ArrowRight } from 'lucide-react';
import { PLANS } from '../constants';
import { CheckoutModal } from './CheckoutModal';
import { Plan } from '../types';

export const Pricing: React.FC = () => {
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);

  const handlePlanClick = (plan: Plan) => {
    // Se tiver link de pagamento direto (Mercado Pago, Stripe, etc), abre em nova aba
    if (plan.paymentLink) {
      window.open(plan.paymentLink, '_blank');
    } else {
      // Se não, abre o modal de contato/inscrição manual
      setSelectedPlan(plan);
    }
  };

  return (
    <section id="planos" className="py-24 bg-dark-900 relative scroll-mt-20">
      {/* Background Strips */}
      <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.02)_50%,transparent_75%,transparent_100%)] bg-[length:20px_20px]"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-6xl font-display font-bold text-white mb-4 uppercase">
            Escolha seu <span className="text-neon">Protocolo</span>
          </h2>
          <p className="text-gray-400">Vagas limitadas para garantir a qualidade do acompanhamento.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-center">
          {PLANS.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className={`relative flex flex-col h-full ${
                plan.recommended 
                  ? 'bg-dark-800 border-2 border-neon scale-105 z-10 shadow-[0_0_30px_rgba(204,255,0,0.15)]' 
                  : 'bg-dark-900 border border-dark-700 hover:border-gray-500'
              } p-8 transition-all duration-300`}
            >
              {plan.recommended && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-neon text-dark-900 px-6 py-1 font-display font-bold text-sm tracking-widest uppercase skew-x-[-10deg]">
                  <span className="skew-x-[10deg] block">Mais Escolhido</span>
                </div>
              )}

              <div className="text-center mb-8 pt-4">
                <h3 className={`text-2xl font-display font-bold uppercase mb-2 ${plan.recommended ? 'text-white' : 'text-gray-300'}`}>
                    {plan.name}
                </h3>
                <div className="flex items-end justify-center gap-1 text-white">
                  <span className="text-lg font-medium mb-4 text-gray-400">R$</span>
                  <span className={`text-6xl font-display font-bold ${plan.recommended ? 'text-neon' : 'text-white'}`}>
                      {plan.price.split(',')[0]}
                  </span>
                  <span className="text-lg font-bold mb-4 text-gray-400">,{plan.price.split(',')[1]}</span>
                </div>
                <p className="text-gray-500 text-sm font-mono uppercase tracking-widest mt-2">Plano {plan.period}</p>
              </div>

              <ul className="space-y-4 mb-8 flex-grow">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-300 text-sm">
                    <Check size={16} className="text-neon mt-0.5 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <button 
                onClick={() => handlePlanClick(plan)}
                className={`w-full py-4 uppercase font-display font-bold tracking-widest flex items-center justify-center gap-2 transition-all group cursor-pointer ${
                  plan.recommended
                    ? 'bg-neon text-dark-900 hover:bg-white'
                    : 'bg-dark-700 text-white hover:bg-white hover:text-dark-900'
                }`}
              >
                Garantir Vaga
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Checkout Modal - Agora focado em captação de lead para venda manual se não houver link */}
      {selectedPlan && (
        <CheckoutModal 
            plan={selectedPlan} 
            onClose={() => setSelectedPlan(null)} 
        />
      )}
    </section>
  );
};