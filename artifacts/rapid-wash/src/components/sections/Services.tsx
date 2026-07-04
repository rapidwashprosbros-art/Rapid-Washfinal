import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { LeadInputServiceNeeded } from '@workspace/api-client-react';

export function Services() {
  const services = Object.values(LeadInputServiceNeeded);

  return (
    <section id="services" className="py-24 bg-secondary relative overflow-hidden scroll-mt-10">
      {/* Background Texture/Pattern */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)',
          backgroundSize: '32px 32px'
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-secondary/80 pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-extrabold text-white mb-6"
          >
            Our Services
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-slate-300"
          >
            Comprehensive exterior cleaning solutions tailored to your property's specific needs.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-16 max-w-5xl mx-auto">
          {services.map((service, index) => (
            <motion.div
              key={service}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-6 flex items-center gap-4 hover:bg-white/15 hover:border-primary/50 transition-all group"
            >
              <div className="bg-primary p-2 rounded-full text-white shrink-0 group-hover:scale-110 transition-transform">
                <Check className="w-5 h-5" strokeWidth={3} />
              </div>
              <span className="text-white font-semibold text-lg">{service}</span>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <motion.a
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            href="#quote"
            className="inline-flex justify-center items-center bg-white text-secondary px-8 py-4 rounded-xl font-bold text-lg hover:bg-slate-100 transition-colors shadow-lg hover:-translate-y-1 duration-200"
          >
            Get a Quote for Your Project
          </motion.a>
        </div>
      </div>
    </section>
  );
}
