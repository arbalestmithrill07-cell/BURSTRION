export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
  image?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  client: string;
  type: 'Residential' | 'Commercial';
  outcome: string;
  image: string;
}
