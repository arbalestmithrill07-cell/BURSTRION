import React from 'react';
import { motion } from 'motion/react';
import { SERVICES } from '../constants';
import { Button } from '../components/Button';
import { Link } from 'react-router-dom';
import { Home, Building2, BatteryCharging, Wrench, Headphones, BadgeDollarSign, CheckCircle2 } from 'lucide-react';

const iconMap: Record<string, any> = {
  Home,
  Building2,
  BatteryCharging,
  Wrench,
  Headphones,
  BadgeDollarSign
};

export const Services: React.FC = () => {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-3xl mb-20 space-y-6">
          <h1 className="text-5xl lg:text-7xl font-black tracking-tight text-zinc-900 leading-[0.95]">
            Solar Solutions <span className="text-emerald-600">Tailored</span> to Your Needs.
          </h1>
          <p className="text-xl text-zinc-600 leading-relaxed">
            From residential rooftops to large-scale commercial arrays, we provide end-to-end solar engineering and installation.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12">
          {SERVICES.map((service, i) => {
            const Icon = iconMap[service.icon] || Home;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`flex flex-col lg:flex-row gap-12 p-12 rounded-[2.5rem] border border-zinc-100 ${
                  i % 2 === 1 ? 'lg:flex-row-reverse bg-zinc-900 text-white' : 'bg-zinc-50'
                }`}
              >
                <div className="flex-1 space-y-8">
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg ${
                    i % 2 === 1 ? 'bg-emerald-500 text-white' : 'bg-emerald-600 text-white'
                  }`}>
                    <Icon className="w-8 h-8" />
                  </div>
                  <h2 className="text-4xl font-bold">{service.title}</h2>
                  <p className={`text-lg leading-relaxed ${i % 2 === 1 ? 'text-zinc-400' : 'text-zinc-600'}`}>
                    {service.description}
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-3">
                        <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                        <span className="font-medium">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-4">
                    <Link to="/calculator">
                      <Button size="lg" variant={i % 2 === 1 ? 'primary' : 'primary'}>
                        Get {service.title} Quote
                      </Button>
                    </Link>
                  </div>
                </div>
                <div className="flex-1">
                  <img 
                    src={`https://picsum.photos/seed/${service.id}/800/600`} 
                    alt={service.title}
                    className="w-full h-full object-cover rounded-3xl shadow-2xl"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Maintenance & Support */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-12 bg-emerald-50 rounded-[2.5rem] space-y-6">
            <div className="w-12 h-12 bg-emerald-600 text-white rounded-xl flex items-center justify-center">
              <Wrench className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold text-zinc-900">Maintenance & Monitoring</h3>
            <p className="text-zinc-600 leading-relaxed">
              Our support doesn't end at installation. We provide 24/7 system monitoring and proactive maintenance to ensure your panels are always performing at peak efficiency.
            </p>
          </div>
          <div className="p-12 bg-amber-50 rounded-[2.5rem] space-y-6">
            <div className="w-12 h-12 bg-amber-500 text-white rounded-xl flex items-center justify-center">
              <BadgeDollarSign className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold text-zinc-900">Solar Financing</h3>
            <p className="text-zinc-600 leading-relaxed">
              We offer flexible, zero-down financing options that allow you to pay for your solar system with the savings from your utility bill. Own your power for less than you pay now.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
