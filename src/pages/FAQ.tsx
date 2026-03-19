import React from 'react';
import { motion } from 'motion/react';
import { FAQS } from '../constants';
import { ChevronDown, MessageCircle, Phone, Mail } from 'lucide-react';
import { Button } from '../components/Button';
import { Link } from 'react-router-dom';

export const FAQ: React.FC = () => {
  return (
    <div className="pt-32 pb-24 bg-zinc-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-20 space-y-6">
          <h2 className="text-xs font-bold text-emerald-600 uppercase tracking-widest">Help Center</h2>
          <h1 className="text-5xl lg:text-7xl font-black tracking-tight text-zinc-900 leading-[0.95]">
            Frequently Asked <span className="text-emerald-600">Questions.</span>
          </h1>
          <p className="text-xl text-zinc-600 leading-relaxed">
            Everything you need to know about switching to solar with Burstrion.
          </p>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, i) => (
            <motion.details 
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="group bg-white rounded-3xl border border-zinc-100 overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            >
              <summary className="flex items-center justify-between p-8 cursor-pointer list-none font-bold text-xl text-zinc-900">
                {faq.question}
                <div className="w-8 h-8 rounded-full bg-zinc-50 flex items-center justify-center group-open:rotate-180 transition-transform">
                  <ChevronDown className="w-5 h-5 text-zinc-400" />
                </div>
              </summary>
              <div className="px-8 pb-8 text-zinc-600 text-lg leading-relaxed">
                {faq.answer}
              </div>
            </motion.details>
          ))}
        </div>

        {/* Contact Support Card */}
        <div className="mt-20 p-12 bg-zinc-900 rounded-[3rem] text-center space-y-8">
          <h3 className="text-3xl font-bold text-white">Still have questions?</h3>
          <p className="text-zinc-400 text-lg">Our solar specialists are ready to help you understand your options.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-white/5 rounded-2xl space-y-3">
              <Phone className="w-6 h-6 text-emerald-500 mx-auto" />
              <p className="text-white font-bold">Call Us</p>
              <p className="text-zinc-400 text-sm">1-800-BURSTRION</p>
            </div>
            <div className="p-6 bg-white/5 rounded-2xl space-y-3">
              <Mail className="w-6 h-6 text-emerald-500 mx-auto" />
              <p className="text-white font-bold">Email Us</p>
              <p className="text-zinc-400 text-sm">hello@burstrion.com</p>
            </div>
            <div className="p-6 bg-white/5 rounded-2xl space-y-3">
              <MessageCircle className="w-6 h-6 text-emerald-500 mx-auto" />
              <p className="text-white font-bold">Live Chat</p>
              <p className="text-zinc-400 text-sm">Available 9am - 6pm</p>
            </div>
          </div>
          <div className="pt-4">
            <Link to="/contact">
              <Button size="lg">Contact Support</Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
