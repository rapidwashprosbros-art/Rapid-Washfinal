import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, MessageSquare, CheckCircle } from 'lucide-react';
import heroImg from '@assets/DJI_20260427114116_0632_D_1783189551449.JPG';

export function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } }
  };

  return (
    <section className="relative pt-32 pb-16 md:pt-40 md:pb-24 overflow-hidden bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Left Column - Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="max-w-2xl"
          >
            <motion.div variants={itemVariants} className="mb-6">
              <span className="inline-flex items-center gap-1.5 bg-primary/10 text-primary px-4 py-2 rounded-full font-medium text-sm">
                <MapPin className="w-4 h-4" />
                Serving Smith County, TN & Surrounding Areas
              </span>
            </motion.div>

            <motion.h1 variants={itemVariants} className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-secondary leading-tight mb-6 tracking-tight">
              Restore Your Property's <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">
                Curb Appeal
              </span>
            </motion.h1>

            <motion.p variants={itemVariants} className="text-lg md:text-xl text-muted-foreground mb-8 max-w-xl leading-relaxed">
              Professional residential & commercial pressure washing — we make your property look brand new without the damage.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 mb-10">
              <a
                href="#quote"
                className="inline-flex justify-center items-center bg-primary text-primary-foreground px-8 py-4 rounded-xl font-bold text-lg hover:bg-primary/90 transition-colors shadow-lg hover:shadow-xl hover:-translate-y-0.5 duration-200"
              >
                Get My Free Quote
              </a>
              <a
                href="sms:6293011813"
                className="inline-flex justify-center items-center gap-2 bg-white text-secondary border-2 border-slate-200 px-8 py-4 rounded-xl font-bold text-lg hover:border-primary/30 hover:bg-slate-50 transition-colors"
              >
                <MessageSquare className="w-5 h-5" />
                Text Us Now
              </a>
            </motion.div>

            <motion.div variants={itemVariants} className="flex items-center gap-4">
              <div className="flex -space-x-3">
                {[...Array(5)].map((_, i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full border-2 border-background flex items-center justify-center text-white font-bold text-xs shadow-sm"
                    style={{
                      background: `linear-gradient(135deg, hsl(222, 47%, ${20 + i*10}%), hsl(199, 89%, ${40 + i*10}%))`
                    }}
                  >
                    {String.fromCharCode(65 + i)}
                  </div>
                ))}
              </div>
              <p className="text-sm font-semibold text-secondary">
                Trusted by local<br/>homeowners
              </p>
            </motion.div>
          </motion.div>

          {/* Right Column - Image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="relative"
          >
            {/* Background Blur Effect */}
            <div className="absolute inset-0 bg-primary/20 blur-[80px] rounded-full transform -translate-x-10 translate-y-10 -z-10" />
            
            <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3] lg:aspect-[3/4] xl:aspect-[4/3]">
              <img
                src={heroImg}
                alt="Pressure washing technician working"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </div>

            {/* Floating Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="absolute -bottom-6 -left-6 md:bottom-8 md:-left-12 bg-white p-4 rounded-xl shadow-xl flex items-center gap-4 max-w-[240px]"
            >
              <div className="bg-green-100 p-2 rounded-full text-green-600">
                <CheckCircle className="w-6 h-6" />
              </div>
              <div>
                <p className="font-bold text-secondary leading-tight">100% Guaranteed</p>
                <p className="text-xs text-muted-foreground font-medium">Satisfaction Focused</p>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
