import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, MapPin, Droplets } from 'lucide-react';

const reasons = [
  {
    icon: ShieldCheck,
    title: "Professional-Grade Equipment",
    description: "We use commercial-grade pressure and soft washing systems that clean deeper and safer than store-bought units, protecting your investment."
  },
  {
    icon: MapPin,
    title: "Local & Trusted",
    description: "As a Smith County business, we treat our neighbors right. We show up when we say we will, and we stand by every job we complete."
  },
  {
    icon: Droplets,
    title: "Detailed & Focused",
    description: "We don't just blast water. We assess the surface, choose the right pressure and cleaning solutions, and focus on the details that make a difference."
  }
];

export function WhyChoose() {
  return (
    <section className="py-20 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-secondary mb-4">
            Why Choose Rapid Wash?
          </h2>
          <p className="text-lg text-muted-foreground">
            We deliver reliable, professional results that speak for themselves. Here's why homeowners trust us with their biggest investment.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
            >
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                <reason.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-secondary mb-3">{reason.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
