import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const reviews = [
  {
    initials: "MT",
    name: "Mark T.",
    quote: "Rapid Wash completely transformed our driveway. They showed up on time, the pricing was exactly what they quoted, and the results were incredible. Highest recommendation!",
    color: "bg-blue-100 text-blue-700"
  },
  {
    initials: "SW",
    name: "Sarah W.",
    quote: "Had them soft wash the house before listing it for sale. They removed all the algae without any damage to the siding. The house looked 10 years newer. Absolutely worth it.",
    color: "bg-emerald-100 text-emerald-700"
  },
  {
    initials: "JD",
    name: "James D.",
    quote: "They cleaned our gutters and patio in a single afternoon. Hard-working guys who didn't leave until everything was spotless. Will definitely call them again.",
    color: "bg-amber-100 text-amber-700"
  }
];

export function Reviews() {
  return (
    <section id="reviews" className="py-24 bg-slate-50 scroll-mt-10">
      <div className="container mx-auto px-4 md:px-6">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold text-secondary mb-8">
            What Our Neighbors Say
          </h2>
          
          <div className="flex flex-col items-center gap-3">
            <div className="flex items-center gap-4">
              <span className="text-5xl font-black text-secondary tracking-tighter">5.0</span>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="w-8 h-8 fill-amber-400 text-amber-400" />
                ))}
              </div>
            </div>
            <p className="text-muted-foreground font-medium">Based on local customer reviews</p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {reviews.map((review, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15, duration: 0.5 }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 relative"
            >
              <div className="flex gap-1 mb-6">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-secondary/80 text-lg leading-relaxed mb-8 italic">
                "{review.quote}"
              </p>
              <div className="flex items-center gap-4 mt-auto">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg ${review.color}`}>
                  {review.initials}
                </div>
                <span className="font-bold text-secondary">{review.name}</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
