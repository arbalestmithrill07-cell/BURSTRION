import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, ArrowRight, ChevronLeft } from 'lucide-react';
import { Button } from './Button';

interface LeadFormProps {
  onSuccess?: () => void;
}

export const LeadForm: React.FC<LeadFormProps> = ({ onSuccess }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    propertyType: '',
    monthlyBill: '',
    zipCode: '',
    interestedInBattery: '',
    name: '',
    email: '',
    phone: ''
  });

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, send to API/CRM
    console.log('Lead submitted:', formData);
    onSuccess?.();
    nextStep(); // Go to thank you step
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <h3 className="text-xl font-bold text-zinc-900">What type of property is this for?</h3>
            <div className="grid grid-cols-1 gap-4">
              {['Residential', 'Commercial', 'New Construction'].map((type) => (
                <button
                  key={type}
                  onClick={() => { setFormData({ ...formData, propertyType: type }); nextStep(); }}
                  className={`p-4 text-left border-2 rounded-xl transition-all ${
                    formData.propertyType === type ? 'border-emerald-600 bg-emerald-50' : 'border-zinc-200 hover:border-emerald-200'
                  }`}
                >
                  <span className="font-medium">{type}</span>
                </button>
              ))}
            </div>
          </motion.div>
        );
      case 2:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <h3 className="text-xl font-bold text-zinc-900">Average monthly electric bill?</h3>
            <div className="grid grid-cols-1 gap-4">
              {['Under $100', '$100 - $200', '$200 - $400', '$400+'].map((range) => (
                <button
                  key={range}
                  onClick={() => { setFormData({ ...formData, monthlyBill: range }); nextStep(); }}
                  className={`p-4 text-left border-2 rounded-xl transition-all ${
                    formData.monthlyBill === range ? 'border-emerald-600 bg-emerald-50' : 'border-zinc-200 hover:border-emerald-200'
                  }`}
                >
                  <span className="font-medium">{range}</span>
                </button>
              ))}
            </div>
            <button onClick={prevStep} className="flex items-center text-sm text-zinc-500 hover:text-emerald-600">
              <ChevronLeft className="w-4 h-4 mr-1" /> Back
            </button>
          </motion.div>
        );
      case 3:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <h3 className="text-xl font-bold text-zinc-900">Contact Details</h3>
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Full Name"
                required
                className="w-full p-4 border-2 border-zinc-200 rounded-xl focus:border-emerald-600 outline-none"
                value={formData.name}
                onChange={e => setFormData({ ...formData, name: e.target.value })}
              />
              <input
                type="email"
                placeholder="Email Address"
                required
                className="w-full p-4 border-2 border-zinc-200 rounded-xl focus:border-emerald-600 outline-none"
                value={formData.email}
                onChange={e => setFormData({ ...formData, email: e.target.value })}
              />
              <input
                type="tel"
                placeholder="Phone Number"
                required
                className="w-full p-4 border-2 border-zinc-200 rounded-xl focus:border-emerald-600 outline-none"
                value={formData.phone}
                onChange={e => setFormData({ ...formData, phone: e.target.value })}
              />
              <input
                type="text"
                placeholder="ZIP Code"
                required
                className="w-full p-4 border-2 border-zinc-200 rounded-xl focus:border-emerald-600 outline-none"
                value={formData.zipCode}
                onChange={e => setFormData({ ...formData, zipCode: e.target.value })}
              />
            </div>
            <Button onClick={handleSubmit} className="w-full">
              Get My Free Quote <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <button onClick={prevStep} className="flex items-center text-sm text-zinc-500 hover:text-emerald-600">
              <ChevronLeft className="w-4 h-4 mr-1" /> Back
            </button>
          </motion.div>
        );
      case 4:
        return (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-8 space-y-4"
          >
            <div className="inline-flex items-center justify-center w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full mb-4">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-bold text-zinc-900">Request Received!</h3>
            <p className="text-zinc-600">
              A Burstrion solar specialist will review your property details and contact you within 24 hours.
            </p>
            <div className="pt-6">
              <p className="text-sm font-medium text-zinc-500 uppercase tracking-wider mb-4">What's next?</p>
              <ul className="text-left space-y-3 max-w-xs mx-auto">
                <li className="flex items-start text-sm text-zinc-600">
                  <span className="bg-emerald-600 text-white w-5 h-5 rounded-full flex items-center justify-center text-[10px] mr-3 mt-0.5 shrink-0">1</span>
                  Property assessment via satellite
                </li>
                <li className="flex items-start text-sm text-zinc-600">
                  <span className="bg-emerald-600 text-white w-5 h-5 rounded-full flex items-center justify-center text-[10px] mr-3 mt-0.5 shrink-0">2</span>
                  Custom savings proposal design
                </li>
                <li className="flex items-start text-sm text-zinc-600">
                  <span className="bg-emerald-600 text-white w-5 h-5 rounded-full flex items-center justify-center text-[10px] mr-3 mt-0.5 shrink-0">3</span>
                  Free virtual or in-person consultation
                </li>
              </ul>
            </div>
          </motion.div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="bg-white p-8 rounded-3xl shadow-2xl border border-zinc-100 max-w-md w-full">
      <div className="mb-8">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest">
            {step < 4 ? `Step ${step} of 3` : 'Complete'}
          </span>
          {step < 4 && (
            <div className="flex gap-1">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className={`h-1 w-8 rounded-full transition-all ${
                    i <= step ? 'bg-emerald-600' : 'bg-zinc-100'
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
      <AnimatePresence mode="wait">
        {renderStep()}
      </AnimatePresence>
    </div>
  );
};
