export interface Testimonial {
  id: number;
  name: string;
  result: string;
  text: string;
  image: string;
}

export interface Transformation {
  id: number;
  beforeImage?: string;
  afterImage: string;
  label: string;
  duration: string;
  blurFace?: boolean;
}

export interface Plan {
  id: string;
  name: string;
  price: string;
  period: string;
  features: string[];
  recommended?: boolean;
  paymentLink?: string; // Link externo (Stripe, Mercado Pago, Kiwify)
}

export interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

export interface TestimonialPrint {
  id: number;
  image: string;
  alt: string;
}