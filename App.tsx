import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PricingCard } from './components/PricingCard';
import { Features } from './components/Features';
import { AiRecommender } from './components/AiRecommender';
import { Footer } from './components/Footer';
import { PACKAGES } from './constants';

export default function App() {
  const [highlightedPkg, setHighlightedPkg] = useState<string | null>(null);

  const handleRecommendation = (pkgId: string) => {
    setHighlightedPkg(pkgId);
    const pricingSection = document.getElementById('pricing');
    if (pricingSection) {
      pricingSection.scrollIntoView({ behavior: 'smooth' });
    }
    // Remove highlight after 5 seconds to reset attention
    setTimeout(() => setHighlightedPkg(null), 5000);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans selection:bg-primary-500 selection:text-white">
      <Navbar />
      <Hero />
      <Features />
      
      <AiRecommender onRecommend={handleRecommendation} />

      <section id="pricing" className="py-20 px-4 scroll-mt-24">
        <div className="max-w-screen-xl mx-auto">
          <div className="mx-auto max-w-screen-md text-center mb-12 lg:mb-16">
            <h2 className="mb-4 text-4xl tracking-tight font-extrabold text-white">Choose Your Power</h2>
            <p className="mb-5 font-light text-gray-400 sm:text-xl">
              Flexible bi-monthly billing plans designed to scale with your community. No hidden fees.
            </p>
          </div>
          
          <div className="grid gap-8 xl:grid-cols-4 lg:grid-cols-2 md:grid-cols-2">
            {PACKAGES.map((pkg) => (
              <PricingCard 
                key={pkg.id} 
                pkg={pkg} 
                isRecommended={pkg.recommended || false} 
                highlighted={highlightedPkg === pkg.id}
              />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}