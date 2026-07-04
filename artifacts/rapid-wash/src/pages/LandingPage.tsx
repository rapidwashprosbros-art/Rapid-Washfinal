import React from 'react';
import { Header } from '@/components/sections/Header';
import { Hero } from '@/components/sections/Hero';
import { QuoteForm } from '@/components/sections/QuoteForm';
import { TrustStrip } from '@/components/sections/TrustStrip';
import { WhyChoose } from '@/components/sections/WhyChoose';
import { Services } from '@/components/sections/Services';
import { Portfolio } from '@/components/sections/Portfolio';
import { Reviews } from '@/components/sections/Reviews';
import { BottomCTA } from '@/components/sections/BottomCTA';
import { Footer } from '@/components/sections/Footer';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Header />
      <main>
        <Hero />
        <QuoteForm />
        <TrustStrip />
        <WhyChoose />
        <Services />
        <Portfolio />
        <Reviews />
        <BottomCTA />
      </main>
      <Footer />
    </div>
  );
}
