import { Service, Testimonial, FAQItem, CaseStudy } from './types';

export const SERVICES: Service[] = [
  {
    id: 'residential',
    title: 'Residential Solar',
    description: 'Custom solar systems designed to eliminate your monthly electricity bill and increase your home value.',
    icon: 'Home',
    features: ['Zero-down financing', '25-year warranty', 'Smart monitoring app']
  },
  {
    id: 'commercial',
    title: 'Commercial Solar',
    description: 'Reduce operating costs and lock in energy rates for your business with high-efficiency commercial arrays.',
    icon: 'Building2',
    features: ['Tax incentive optimization', 'Scalable designs', 'ROI-focused engineering']
  },
  {
    id: 'battery',
    title: 'Battery Storage',
    description: 'Stay powered during outages and maximize your savings by storing excess solar energy for night use.',
    icon: 'BatteryCharging',
    features: ['Backup power', 'Peak-shaving technology', 'Tesla Powerwall certified']
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Jenkins',
    role: 'Homeowner',
    content: 'Burstrion made the switch to solar incredibly easy. Our monthly bill went from $240 to $12 almost immediately.',
    rating: 5
  },
  {
    id: '2',
    name: 'Mark Thompson',
    role: 'CEO, TechFlow Solutions',
    content: 'The commercial installation was seamless. We are on track to hit our ROI targets 18 months early.',
    rating: 5
  }
];

export const FAQS: FAQItem[] = [
  {
    question: 'How much can I actually save with solar?',
    answer: 'Most Burstrion customers reduce their electricity bills by 70-100%. The exact amount depends on your roof orientation, local utility rates, and energy usage.'
  },
  {
    question: 'How long does the installation process take?',
    answer: 'The physical installation usually takes 1-3 days. However, the entire process including permitting and utility approval typically takes 4-8 weeks.'
  },
  {
    question: 'Do you offer financing options?',
    answer: 'Yes, we offer multiple zero-down financing plans with competitive rates, allowing you to pay for your system with the money you save on electricity.'
  },
  {
    question: 'What happens on cloudy days or at night?',
    answer: 'Your system still generates power on cloudy days (at reduced capacity). At night, you draw power from the grid or your battery storage system.'
  }
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: '1',
    title: 'Modern Suburban Home',
    client: 'The Miller Family',
    type: 'Residential',
    outcome: '95% reduction in grid dependency',
    image: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '2',
    title: 'Retail Center Solar Array',
    client: 'GreenPlaza Commercial',
    type: 'Commercial',
    outcome: '$45,000 annual energy savings',
    image: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&q=80&w=800'
  }
];
