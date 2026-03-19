import React from 'react';
import { motion } from 'motion/react';
import { CASE_STUDIES } from '../constants';
import { ArrowRight, TrendingDown, Zap, ShieldCheck } from 'lucide-react';
import { Button } from '../components/Button';
import { Link } from 'react-router-dom';

export const CaseStudies: React.FC = () => {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-3xl mb-20 space-y-6">
          <h2 className="text-xs font-bold text-emerald-600 uppercase tracking-widest">Our Portfolio</h2>
          <h1 className="text-5xl lg:text-7xl font-black tracking-tight text-zinc-900 leading-[0.95]">
            Real Projects. <span className="text-emerald-600">Real Savings.</span>
          </h1>
          <p className="text-xl text-zinc-600 leading-relaxed">
            Explore how Burstrion has helped homeowners and businesses achieve energy independence and massive financial returns.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {CASE_STUDIES.map((study) => (
            <motion.div
              key={study.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-[2.5rem] mb-8">
                <img 
                  src={study.image} 
                  alt={study.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-6 left-6 px-4 py-2 bg-white/90 backdrop-blur-md rounded-full text-xs font-bold text-zinc-900 uppercase tracking-wider">
                  {study.type}
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-3xl font-bold text-zinc-900">{study.title}</h3>
                    <p className="text-zinc-500 font-medium">{study.client}</p>
                  </div>
                  <div className="bg-emerald-100 text-emerald-700 px-4 py-2 rounded-xl text-sm font-bold">
                    {study.outcome}
                  </div>
                </div>
                <p className="text-zinc-600 leading-relaxed">
                  A custom-engineered solution focused on maximizing ROI and reducing grid dependency through high-efficiency panels and smart storage.
                </p>
                <div className="pt-2">
                  <span className="inline-flex items-center text-emerald-600 font-bold group-hover:gap-2 transition-all">
                    View Full Case Study <ArrowRight className="ml-2 w-5 h-5" />
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-32 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { label: 'Avg. Residential Savings', value: '$1,800/yr', icon: TrendingDown },
            { label: 'Avg. Commercial ROI', value: '4.2 Years', icon: Zap },
            { label: 'System Uptime', value: '99.9%', icon: ShieldCheck }
          ].map((stat, i) => (
            <div key={i} className="p-10 bg-zinc-900 text-white rounded-3xl space-y-4 text-center">
              <div className="w-12 h-12 bg-emerald-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                <stat.icon className="w-6 h-6" />
              </div>
              <p className="text-4xl font-black text-emerald-500">{stat.value}</p>
              <p className="text-sm text-zinc-400 uppercase font-bold tracking-widest">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-32 text-center space-y-8">
          <h3 className="text-3xl font-bold text-zinc-900">Ready to be our next success story?</h3>
          <Link to="/calculator">
            <Button size="lg">Get Your Free Quote</Button>
          </Link>
        </div>
      </div>
    </div>
  );
};
