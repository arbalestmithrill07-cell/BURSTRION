import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ShieldCheck, Zap, TrendingDown, Home as HomeIcon, Building2, BatteryCharging, CheckCircle2, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../components/Button';
import { LeadForm } from '../components/LeadForm';
import { TESTIMONIALS, FAQS } from '../constants';

export const Home: React.FC = () => {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 bg-zinc-50">
        <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-500 rounded-full blur-[120px] -mr-64 -mt-64" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-amber-500 rounded-full blur-[120px] -ml-64 -mb-64" />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-100 text-emerald-700 rounded-full text-xs font-bold uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4" />
                Certified Solar Installation
              </div>
              <h1 className="text-5xl lg:text-7xl font-black tracking-tight text-zinc-900 leading-[0.95]">
                Power Your Property with <span className="text-emerald-600">Smarter Solar.</span>
              </h1>
              <p className="text-xl text-zinc-600 max-w-lg leading-relaxed">
                Custom residential and commercial solar solutions from Burstrion designed to reduce energy costs and give you more control over your power.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/calculator">
                  <Button size="lg" className="w-full sm:w-auto">Get Free Quote</Button>
                </Link>
                <Link to="/contact">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto">Book Consultation</Button>
                </Link>
              </div>
              <div className="flex items-center gap-8 pt-4">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map(i => (
                    <img 
                      key={i}
                      src={`https://picsum.photos/seed/user${i}/100/100`} 
                      className="w-10 h-10 rounded-full border-2 border-white shadow-sm"
                      referrerPolicy="no-referrer"
                    />
                  ))}
                </div>
                <div>
                  <div className="flex text-amber-500">
                    {'★'.repeat(5)}
                  </div>
                  <p className="text-sm font-bold text-zinc-900">500+ Happy Customers</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex justify-center lg:justify-end"
            >
              <LeadForm />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="py-12 border-y border-zinc-100 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-xs font-bold text-zinc-400 uppercase tracking-[0.2em] mb-8">Trusted by Industry Leaders</p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-50 grayscale">
            {['Tesla', 'SunPower', 'Enphase', 'LG Solar', 'Panasonic'].map(brand => (
              <span key={brand} className="text-xl font-black tracking-tighter text-zinc-900">{brand}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <h2 className="text-xs font-bold text-emerald-600 uppercase tracking-widest">Why Solar?</h2>
            <h3 className="text-4xl lg:text-5xl font-black tracking-tight text-zinc-900">
              Outcome-Focused Energy Solutions.
            </h3>
            <p className="text-lg text-zinc-600">
              We don't just install panels; we design systems that deliver measurable financial results.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: TrendingDown, title: 'Lower Monthly Bills', desc: 'Slash your electricity costs from day one and lock in low rates for decades.' },
              { icon: Zap, title: 'Energy Independence', desc: 'Protect your property against rising utility rates and grid instability.' },
              { icon: ShieldCheck, title: 'Increase Property Value', desc: 'Solar-equipped homes and businesses often command a premium on the market.' }
            ].map((benefit, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                className="p-10 bg-zinc-50 rounded-3xl border border-zinc-100 space-y-6"
              >
                <div className="w-14 h-14 bg-emerald-600 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-200">
                  <benefit.icon className="w-7 h-7" />
                </div>
                <h4 className="text-2xl font-bold text-zinc-900">{benefit.title}</h4>
                <p className="text-zinc-600 leading-relaxed">{benefit.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-zinc-900 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8">
              <h2 className="text-xs font-bold text-emerald-500 uppercase tracking-widest">The Process</h2>
              <h3 className="text-4xl lg:text-6xl font-black tracking-tight leading-[0.95]">
                From Assessment to <span className="text-emerald-500">Savings.</span>
              </h3>
              <p className="text-xl text-zinc-400 leading-relaxed">
                We've streamlined the solar journey to make it as simple as possible for you. No jargon, no hidden fees, just results.
              </p>
              <Link to="/calculator">
                <Button size="lg" className="bg-white text-zinc-900 hover:bg-zinc-100">Start Your Assessment</Button>
              </Link>
            </div>

            <div className="space-y-12">
              {[
                { step: '01', title: 'Free Assessment', desc: 'We analyze your roof and energy usage via satellite to determine your potential.' },
                { step: '02', title: 'Custom Design', desc: 'Our engineers design a system tailored to your property\'s specific needs.' },
                { step: '03', title: 'Expert Installation', desc: 'Certified local teams handle everything from permitting to final inspection.' },
                { step: '04', title: 'Savings + Monitoring', desc: 'Turn on your system and track your savings in real-time via our app.' }
              ].map((item, i) => (
                <div key={i} className="flex gap-8 group">
                  <span className="text-4xl font-black text-emerald-500/30 group-hover:text-emerald-500 transition-colors">{item.step}</span>
                  <div className="space-y-2">
                    <h4 className="text-xl font-bold">{item.title}</h4>
                    <p className="text-zinc-400 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Teaser */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
            <div className="max-w-2xl space-y-4">
              <h2 className="text-xs font-bold text-emerald-600 uppercase tracking-widest">Our Solutions</h2>
              <h3 className="text-4xl lg:text-5xl font-black tracking-tight text-zinc-900">
                Solar for Every Property.
              </h3>
            </div>
            <Link to="/services">
              <Button variant="outline">View All Services <ArrowRight className="ml-2 w-5 h-5" /></Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: HomeIcon, title: 'Residential', desc: 'Eliminate your home electricity bill and increase your property value.' },
              { icon: Building2, title: 'Commercial', desc: 'Scale your business with sustainable energy and tax incentives.' },
              { icon: BatteryCharging, title: 'Battery Storage', desc: 'Backup power and peak-shaving for maximum energy control.' }
            ].map((service, i) => (
              <Link key={i} to="/services" className="group">
                <div className="p-10 bg-zinc-50 rounded-3xl border border-zinc-100 space-y-6 transition-all group-hover:bg-emerald-600 group-hover:border-emerald-600">
                  <div className="w-14 h-14 bg-white text-emerald-600 rounded-2xl flex items-center justify-center shadow-sm group-hover:bg-white/20 group-hover:text-white">
                    <service.icon className="w-7 h-7" />
                  </div>
                  <h4 className="text-2xl font-bold text-zinc-900 group-hover:text-white">{service.title}</h4>
                  <p className="text-zinc-600 leading-relaxed group-hover:text-white/80">{service.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-zinc-50">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-xs font-bold text-emerald-600 uppercase tracking-widest">FAQ</h2>
            <h3 className="text-4xl font-black tracking-tight text-zinc-900">Common Questions</h3>
          </div>
          <div className="space-y-4">
            {FAQS.map((faq, i) => (
              <details key={i} className="group bg-white rounded-2xl border border-zinc-100 overflow-hidden">
                <summary className="flex items-center justify-between p-6 cursor-pointer list-none font-bold text-zinc-900">
                  {faq.question}
                  <ChevronDown className="w-5 h-5 text-zinc-400 group-open:rotate-180 transition-transform" />
                </summary>
                <div className="px-6 pb-6 text-zinc-600 leading-relaxed">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
          <div className="mt-12 text-center">
            <p className="text-zinc-500 mb-6">Still have questions?</p>
            <Link to="/contact">
              <Button variant="outline">Contact Support</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-emerald-600 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent" />
        </div>
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10 space-y-10">
          <h2 className="text-4xl lg:text-6xl font-black tracking-tight text-white leading-[0.95]">
            Ready to Find Out if Solar Makes Sense for Your Property?
          </h2>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Join 500+ property owners who have already switched to smarter, cleaner, and cheaper energy with Burstrion.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/calculator">
              <Button size="lg" className="bg-white text-emerald-600 hover:bg-zinc-100 w-full sm:w-auto">Get Free Quote</Button>
            </Link>
            <Link to="/contact">
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10 w-full sm:w-auto">Book Consultation</Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
