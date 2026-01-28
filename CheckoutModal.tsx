
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, User, Calendar, Mail, Target } from 'lucide-react';
import { Plan } from '../types';

interface CheckoutModalProps {
  plan: Plan | null;
  onClose: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({ plan, onClose }) => {
  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    age: '', 
    goal: 'Hipertrofia' // Default Goal
  });

  if (!plan) return null;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Constrói a mensagem do WhatsApp com os dados preenchidos conforme solicitado
    const message = `Olá Lucas! Tenho interesse no plano *${plan.name}* (${plan.period} - R$ ${plan.price}).
    
📋 *Meus Dados:*
*Nome:* ${formData.name}
*Idade:* ${formData.age} anos
*Email:* ${formData.email}
*Objetivo:* ${formData.goal}
    
Gostaria de saber como faço para efetuar o pagamento e começar.`;

    const whatsappUrl = `https://wa.me/message/DEE525QYAHYQA1?text=${encodeURIComponent(message)}`;
    
    // Abre o WhatsApp
    window.open(whatsappUrl, '_blank');
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[60] flex items-center justify-center px-4">
        {/* Backdrop */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/90 backdrop-blur-sm cursor-pointer"
        />

        {/* Modal Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-lg bg-dark-800 border border-dark-700 rounded-xl shadow-2xl overflow-hidden"
        >
          {/* Header */}
          <div className="flex justify-between items-center p-6 border-b border-dark-700 bg-dark-900">
            <div>
              <h3 className="text-xl font-display font-bold text-white uppercase tracking-wide">Iniciar Consultoria</h3>
              <p className="text-gray-400 text-sm mt-1">Plano selecionado: <span className="text-neon">{plan.name}</span></p>
            </div>
            <button onClick={onClose} className="text-gray-500 hover:text-white transition-colors">
              <X size={24} />
            </button>
          </div>

          <div className="p-6">
            <p className="text-gray-300 mb-6 text-sm leading-relaxed">
              Para garantir sua vaga e personalizar seu treino, preencha os dados abaixo. Você será redirecionado para o meu WhatsApp pessoal para finalizarmos sua inscrição.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Personal Data */}
              <div className="space-y-1">
                  <label className="text-xs text-neon font-bold uppercase flex items-center gap-2">
                    <User size={12} /> Nome Completo
                  </label>
                  <input 
                      required
                      type="text" 
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Seu nome completo"
                      className="w-full bg-dark-900 border border-dark-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-neon transition-colors placeholder-gray-600"
                  />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                      <label className="text-xs text-neon font-bold uppercase flex items-center gap-2">
                        <Calendar size={12} /> Idade
                      </label>
                      <input 
                          required
                          type="number" 
                          name="age"
                          value={formData.age}
                          onChange={handleInputChange}
                          placeholder="Sua idade"
                          className="w-full bg-dark-900 border border-dark-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-neon transition-colors placeholder-gray-600"
                      />
                  </div>
                  <div className="space-y-1">
                      <label className="text-xs text-neon font-bold uppercase flex items-center gap-2">
                        <Mail size={12} /> E-mail
                      </label>
                      <input 
                          required
                          type="email" 
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="seu@email.com"
                          className="w-full bg-dark-900 border border-dark-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-neon transition-colors placeholder-gray-600"
                      />
                  </div>
              </div>

              <div className="space-y-1">
                  <label className="text-xs text-neon font-bold uppercase flex items-center gap-2">
                    <Target size={12} /> Principal Objetivo
                  </label>
                  <select 
                      name="goal"
                      value={formData.goal}
                      onChange={handleInputChange}
                      className="w-full bg-dark-900 border border-dark-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-neon transition-colors"
                  >
                      <option value="Hipertrofia">Hipertrofia (Ganho de Massa)</option>
                      <option value="Emagrecimento">Emagrecimento (Perda de Gordura)</option>
                      <option value="Definição">Definição Muscular</option>
                      <option value="Condicionamento">Condicionamento Físico</option>
                      <option value="Saúde">Saúde e Bem-estar</option>
                  </select>
              </div>

              <button
                type="submit"
                className="w-full mt-6 bg-neon hover:bg-white text-dark-900 font-display font-bold uppercase tracking-widest py-4 rounded-lg transition-colors flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(204,255,0,0.3)] hover:shadow-[0_0_25px_rgba(204,255,0,0.5)]"
              >
                <Send size={18} />
                Solicitar Vaga no WhatsApp
              </button>
              
              <p className="text-center text-[10px] text-gray-500 uppercase tracking-wider mt-2">
                  Atendimento direto e personalizado
              </p>
            </form>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
