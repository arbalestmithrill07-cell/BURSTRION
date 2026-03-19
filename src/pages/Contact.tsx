import React from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Clock, ArrowRight } from 'lucide-react';
import { Button } from '../components/Button';
import { LeadForm } from '../components/LeadForm';

export const Contact: React.FC = () => {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div className="space-y-12">
            <div className="space-y-6">
              <h2 className="text-xs font-bold text-emerald-600 uppercase tracking-widest">Contact Us</h2>
              <h1 className="text-5xl lg:text-7xl font-black tracking-tight text-zinc-900 leading-[0.95]">
                Let's Start Your <span className="text-emerald-600">Solar Journey.</span>
              </h1>
              <p className="text-xl text-zinc-600 leading-relaxed">
                Whether you're ready for a quote or just have a few questions, our team is here to provide the data you need to make an informed decision.
              </p>
            </div>

            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600 shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-zinc-900">Phone</h4>
                  <p className="text-zinc-600">1-800-BURSTRION</p>
                  <p className="text-zinc-400 text-sm">Mon-Fri: 8am - 8pm EST</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600 shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-zinc-900">Email</h4>
                  <p className="text-zinc-600">hello@burstrion.com</p>
                  <p className="text-zinc-400 text-sm">We respond within 2 hours</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600 shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-zinc-900">Headquarters</h4>
                  <p className="text-zinc-600">123 Solar Way, Energy City, CA 90210</p>
                </div>
              </div>
            </div>

            <div className="p-10 bg-zinc-900 rounded-[2.5rem] text-white space-y-6">
              <h3 className="text-2xl font-bold">Service Areas</h3>
              <div className="grid grid-cols-2 gap-4 text-zinc-400 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                  California (All Regions)
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                  Arizona
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                  Nevada
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                  Texas
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                  Florida
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                  New Jersey
                </div>
              </div>
              <p className="text-xs text-zinc-500 pt-4">
                Don't see your state? We're expanding fast. Contact us to check availability in your specific ZIP code.
              </p>
            </div>
          </div>

          <div className="flex flex-col items-center lg:items-end">
            <div className="w-full max-w-md space-y-6">
              <div className="text-center lg:text-left">
                <h3 className="text-2xl font-bold text-zinc-900">Book Your Consultation</h3>
                <p className="text-zinc-500">Fill out the form below to get started.</p>
              </div>
              <LeadForm />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
