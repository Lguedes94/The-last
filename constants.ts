
import { Plan, Transformation, FAQItem, Testimonial, TestimonialPrint } from './types';

export const WHATSAPP_LINK = "https://wa.me/message/DEE525QYAHYQA1";

export const PLANS: Plan[] = [
  {
    id: 'monthly',
    name: 'Start',
    price: '147,00',
    period: 'Mensal',
    features: [
      'Treino individualizado',
      'Correção via WhatsApp (horário comercial)',
      'Rotina de treino via app'
    ]
  },
  {
    id: 'quarterly',
    name: 'Pro Evolution',
    price: '397,00',
    period: 'Trimestral',
    recommended: true,
    features: [
      'Economize R$ 130,00',
      'Avaliação por fotos',
      'Suporte em horário estendido',
      'Ajustes pontuais após entrega do treino',
      'Cardápio de sugestão de alimentos genéricos'
    ]
  },
  {
    id: 'yearly',
    name: 'Elite',
    price: '1.197,00',
    period: 'Anual',
    features: [
      'Menos de R$ 99,00/mês',
      'Periodização anual com projeção de resultados',
      'Treinos auxiliares',
      'Acompanhamento VIP',
      'Cardápio de sugestão de alimentos genéricos'
    ]
  }
];

export const TRANSFORMATIONS: Transformation[] = [
  { 
    id: 1, 
    afterImage: 'https://i.postimg.cc/rsQqz1KJ/photo-output.jpg', 
    label: '+ Músculos e - Gordura', 
    duration: 'Definição' 
  },
  { 
    id: 2, 
    afterImage: 'https://i.postimg.cc/vZpb1HZw/photo-output.jpg', 
    label: 'Ganho de Massa Muscular', 
    duration: 'Hipertrofia' 
  },
  { 
    id: 3, 
    afterImage: 'https://i.postimg.cc/hvPBFXps/IMG-7039.jpg', 
    label: '-8kg Eliminados', 
    duration: 'Em 3 Meses' 
  },
  { 
    id: 4, 
    afterImage: 'https://i.postimg.cc/vZyCCgTD/photo-output.jpg', 
    label: '-18kg Eliminados', 
    duration: 'Em 4 Meses' 
  },
  { 
    id: 5, 
    afterImage: 'https://i.postimg.cc/bJZ511CL/photo-output.jpg', 
    label: 'Evolução Sólida', 
    duration: '4 Meses' 
  }
];

export const FAQ_ITEMS: FAQItem[] = [
  { 
    id: 1, 
    question: "A consultoria serve para iniciantes?", 
    answer: "Absolutamente. Se você nunca pisou numa academia, é a melhor hora para começar do jeito certo. Começar com orientação especializada economiza anos de tentativa e erro, além de prevenir lesões que poderiam te afastar dos treinos." 
  },
  { 
    id: 2, 
    question: "Como recebo os treinos?", 
    answer: "Tudo na palma da sua mão através do nosso App exclusivo. Você terá acesso a vídeos demonstrativos de cada exercício, cronômetro de descanso integrado e sua ficha completa de treino. É a tecnologia trabalhando a favor da sua evolução." 
  },
  { 
    id: 3, 
    question: "Tem plano alimentar?", 
    answer: "Nos planos Pro Evolution e Elite, entrego um Cardápio de Sugestão de Alimentos Genéricos. É um guia estratégico de macronutrientes desenhado para potencializar seus resultados. Ressalto que, para uma dieta prescrita especificamente para suas necessidades clínicas, o ideal é consultar um nutricionista." 
  },
  {
    id: 4, 
    question: "Tenho pouco tempo para treinar. Funciona para mim?", 
    answer: "Com certeza. A intensidade compensa o volume. Meus treinos são otimizados para encaixar na sua rotina, seja ela de 30, 40 ou 60 minutos. O segredo não é morar na academia, é treinar com inteligência no tempo que você tem."
  },
  {
    id: 5, 
    question: "E se eu não me adaptar ao treino?", 
    answer: "A consultoria é dinâmica. Eu monitoro seu feedback constantemente. Se algum exercício causar desconforto ou não estiver fluindo, fazemos ajustes pontuais imediatos. O treino precisa ser desafiador, mas também prazeroso e seguro."
  }
];

export const TESTIMONIALS: Testimonial[] = [
  { 
    id: 1, 
    name: "Felipe J.", 
    text: "Mudei meu corpo em 4 meses. A estrutura do treino é surreal, nunca tinha treinado com essa inteligência.", 
    result: "Emagrecimento", 
    image: "https://i.postimg.cc/HLQM0HLm/IMG-0165.jpg" 
  },
  { 
    id: 2, 
    name: "Ricardo S.", 
    text: "Intensidade que eu nunca vi igual. O Lucas sabe exatamente onde apertar pra gente evoluir.", 
    result: "Hipertrofia", 
    image: "https://i.postimg.cc/HLQM0HLm/IMG-0165.jpg" 
  },
  { 
    id: 3, 
    name: "Mariana T.", 
    text: "Eu achava que sabia treinar até começar a consultoria. A correção de postura fez toda a diferença nos meus glúteos.", 
    result: "Definição", 
    image: "https://i.postimg.cc/HLQM0HLm/IMG-0165.jpg" 
  },
  { 
    id: 4, 
    name: "Gustavo B.", 
    text: "O melhor investimento que fiz no ano. Perdi 10kg sem passar fome, só ajustando o treino e a alimentação sugerida.", 
    result: "Perda de Peso", 
    image: "https://i.postimg.cc/HLQM0HLm/IMG-0165.jpg" 
  }
];

export const TESTIMONIAL_PRINTS: TestimonialPrint[] = [
  { 
    id: 1, 
    image: 'https://i.postimg.cc/WbzdgzTw/IMG-0781.jpg', 
    alt: 'Feedback WhatsApp 1' 
  },
  { 
    id: 2, 
    image: 'https://i.postimg.cc/TY1Kg1fq/IMG-3362.jpg', 
    alt: 'Feedback WhatsApp 2' 
  },
  { 
    id: 3, 
    image: 'https://i.postimg.cc/pXrmzrRB/IMG-7035.jpg', 
    alt: 'Feedback WhatsApp 3' 
  },
  { 
    id: 4, 
    image: 'https://i.postimg.cc/gkjx8jm3/IMG-7036.jpg', 
    alt: 'Feedback WhatsApp 4' 
  }
];
