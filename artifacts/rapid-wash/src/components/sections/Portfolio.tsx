import React from 'react';
import { motion } from 'framer-motion';

import beforeConcrete from '@assets/20260519_155241_1783189551448.jpg';
import afterConcrete from '@assets/20260519_124610_1783189551448.jpg';
import beforeDeck from '@assets/DJI_20260427093238_0623_D_1783189551448.JPG';
import afterDriveway from '@assets/20260609_121107_1783189551448.jpg';

import grid1 from '@assets/DJI_20260608082437_0669_D_1783189551449.JPG';
import grid2 from '@assets/DJI_20260608082519_0675_D_1783189551449.JPG';
import grid3 from '@assets/DJI_20260608171400_0735_D_1783189551450.JPG';
import grid4 from '@assets/DJI_20260610075919_0778_D_1783189551450.JPG';

const comparisons = [
  {
    title: "Concrete & Driveway Restoration",
    before: beforeConcrete,
    after: afterConcrete,
  },
  {
    title: "Long Driveway Cleaning",
    before: beforeDeck, 
    after: afterDriveway,
  }
];

export function Portfolio() {
  return (
    <section id="portfolio" className="py-24 bg-white scroll-mt-10">
      <div className="container mx-auto px-4 md:px-6">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-extrabold text-secondary mb-4"
          >
            See The Difference
          </motion.h2>
          <p className="text-lg text-muted-foreground">
            Real results from homes and businesses in our community.
          </p>
        </div>

        {/* Comparisons */}
        <div className="grid lg:grid-cols-2 gap-12 mb-24">
          {comparisons.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="flex flex-col gap-4"
            >
              <div className="grid grid-cols-2 gap-2 md:gap-4 rounded-2xl overflow-hidden shadow-lg bg-slate-100 p-2 md:p-4 border border-slate-100">
                <div className="relative aspect-[4/5] rounded-lg overflow-hidden group">
                  <img src={item.before} alt={`Before ${item.title}`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute top-3 left-3 bg-secondary/90 backdrop-blur-sm text-white px-3 py-1 rounded-md text-xs font-bold tracking-wider">
                    BEFORE
                  </div>
                </div>
                <div className="relative aspect-[4/5] rounded-lg overflow-hidden group">
                  <img src={item.after} alt={`After ${item.title}`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute top-3 right-3 bg-primary/90 backdrop-blur-sm text-white px-3 py-1 rounded-md text-xs font-bold tracking-wider">
                    AFTER
                  </div>
                </div>
              </div>
              <h3 className="text-xl font-bold text-center text-secondary mt-2">
                {item.title}
              </h3>
            </motion.div>
          ))}
        </div>

        {/* Recent Projects Grid */}
        <div className="max-w-6xl mx-auto">
          <h3 className="text-2xl font-bold text-secondary mb-8 text-center">Recent Projects</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[grid1, grid2, grid3, grid4].map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                className="aspect-square rounded-xl overflow-hidden shadow-sm"
              >
                <img src={img} alt="Recent washing project" className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
