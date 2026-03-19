import React from 'react';
import { LeadForm } from '../components/LeadForm';
import { motion } from 'motion/react';
import { Zap, ShieldCheck, TrendingDown } from 'lucide-react';

export const Calculator: React.FC = () => {
  return (
    <div className="pt-32 pb-24 bg-zinc-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-10">
            <div className="space-y-6">
              <h1 className="text-5xl lg:text-7xl font-black tracking-tight text-zinc-900 leading-[0.95]">
                See How Much You Could <span className="text-emerald-600">Save.</span>
              </h1>
              <p className="text-xl text-zinc-600 leading-relaxed">
                Our proprietary assessment tool uses satellite data and local utility rates to calculate your property's solar potential in seconds.
              </p>
            </div>

            <div className="space-y-8">
              {[
                { icon: Zap, title: 'Instant Estimates', desc: 'Get a rough idea of your system size and monthly savings immediately.' },
                { icon: ShieldCheck, title: 'No Commitment', desc: 'Your assessment is 100% free and carries no obligation to purchase.' },
                { icon: TrendingDown, title: 'ROI Focused', desc: 'We show you exactly when your system will pay for itself.' }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-6"
                >
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm text-emerald-600 shrink-0">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-bold text-zinc-900">{item.title}</h4>
                    <p className="text-zinc-600 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="p-8 bg-white rounded-3xl border border-zinc-100 shadow-sm">
              <p className="text-sm italic text-zinc-500">
                "The savings estimate was spot on. Our actual bill reduction was within 3% of what Burstrion predicted during the first consultation."
              </p>
              <p className="mt-4 text-sm font-bold text-zinc-900">— David R., Residential Customer</p>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <LeadForm />
          </div>
        </div>
      </div>
    </div>
  );
};
