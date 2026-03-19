import React from 'react';
import { motion } from 'motion/react';
import { Sun, ShieldCheck, Users, Target, CheckCircle2 } from 'lucide-react';
import { Button } from '../components/Button';
import { Link } from 'react-router-dom';

export const About: React.FC = () => {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Mission */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
          <div className="space-y-8">
            <h2 className="text-xs font-bold text-emerald-600 uppercase tracking-widest">Our Mission</h2>
            <h1 className="text-5xl lg:text-7xl font-black tracking-tight text-zinc-900 leading-[0.95]">
              Accelerating the World's Transition to <span className="text-emerald-600">Smart Energy.</span>
            </h1>
            <p className="text-xl text-zinc-600 leading-relaxed">
              At Burstrion, we believe that energy independence should be accessible, transparent, and financially rewarding for every property owner.
            </p>
            <div className="grid grid-cols-2 gap-8 pt-4">
              <div>
                <p className="text-4xl font-black text-zinc-900">500+</p>
                <p className="text-sm text-zinc-500 uppercase font-bold tracking-wider">Installations</p>
              </div>
              <div>
                <p className="text-4xl font-black text-zinc-900">12MW</p>
                <p className="text-sm text-zinc-500 uppercase font-bold tracking-wider">Clean Power</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1509391366360-fe5bb58583bb?auto=format&fit=crop&q=80&w=1200" 
              className="rounded-[3rem] shadow-2xl"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-10 -left-10 bg-white p-8 rounded-3xl shadow-xl border border-zinc-100 hidden md:block">
              <div className="flex items-center gap-4">
                <div className="bg-emerald-600 p-3 rounded-2xl">
                  <ShieldCheck className="w-8 h-8 text-white" />
                </div>
                <div>
                  <p className="text-lg font-bold text-zinc-900">Licensed & Insured</p>
                  <p className="text-sm text-zinc-500">Full liability coverage</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="mb-32">
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <h2 className="text-xs font-bold text-emerald-600 uppercase tracking-widest">Our Values</h2>
            <h3 className="text-4xl font-black tracking-tight text-zinc-900">What Drives Burstrion</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Target, title: 'ROI Focused', desc: 'We prioritize financial outcomes. If solar doesn\'t make economic sense for you, we\'ll tell you.' },
              { icon: ShieldCheck, title: 'Radical Transparency', desc: 'No hidden fees, no aggressive sales tactics. Just clear data and honest advice.' },
              { icon: Users, title: 'Local Expertise', desc: 'Our teams live and work in the communities we serve, ensuring fast support.' }
            ].map((value, i) => (
              <div key={i} className="p-10 bg-zinc-50 rounded-3xl border border-zinc-100 space-y-6">
                <div className="w-14 h-14 bg-white text-emerald-600 rounded-2xl flex items-center justify-center shadow-sm">
                  <value.icon className="w-7 h-7" />
                </div>
                <h4 className="text-2xl font-bold text-zinc-900">{value.title}</h4>
                <p className="text-zinc-600 leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Final CTA */}
        <div className="bg-zinc-900 rounded-[3rem] p-12 lg:p-24 text-center space-y-10">
          <h2 className="text-4xl lg:text-6xl font-black tracking-tight text-white leading-[0.95]">
            Join the Clean Energy Revolution.
          </h2>
          <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
            Ready to see what Burstrion can do for your property? Let's start with a free assessment.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/calculator">
              <Button size="lg">Get Free Quote</Button>
            </Link>
            <Link to="/contact">
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10">Book Consultation</Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
