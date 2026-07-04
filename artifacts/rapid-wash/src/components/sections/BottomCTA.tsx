import React from 'react';
import { motion } from 'framer-motion';

export function BottomCTA() {
  return (
    <section className="py-20 bg-primary">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto"
        >
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
            Ready to Transform Your Property?
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-10 font-medium">
            Get your free quote today — fast, friendly, and local.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="#quote"
              className="inline-flex justify-center items-center bg-white text-primary px-8 py-4 rounded-xl font-bold text-lg hover:bg-slate-100 transition-colors shadow-lg"
            >
              Get a Quote Now
            </a>
            <a
              href="tel:6293011813"
              className="inline-flex justify-center items-center bg-transparent text-white border-2 border-white/30 px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/10 transition-colors"
            >
              Call (629) 301-1813
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
