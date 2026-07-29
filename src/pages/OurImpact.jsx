import React, { useEffect, useState, useRef } from 'react';
import { ShoppingBag, Heart, ShieldCheck, ArrowRight } from 'lucide-react';
import { mockCharities } from '../data/mockData';

export default function OurImpact() {
  const [activeTab, setActiveTab] = useState("All");
  const [dotProgress, setDotProgress] = useState(0);
  const diagramRef = useRef(null);

  const causes = ["All", "Environment", "Education", "Health", "Community", "Animal Welfare"];

  const filteredCharities = activeTab === "All"
    ? mockCharities
    : mockCharities.filter(c => c.cause === activeTab);

  // Monitor scroll for the flow diagram dot animation
  useEffect(() => {
    const handleScroll = () => {
      if (!diagramRef.current) return;
      const rect = diagramRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      // Calculate how far through the viewport the diagram is
      if (rect.top < windowHeight && rect.bottom > 0) {
        const totalDistance = windowHeight + rect.height;
        const currentProgress = (windowHeight - rect.top) / totalDistance;
        setDotProgress(Math.min(Math.max(currentProgress * 1.5 - 0.2, 0), 1)); // adjust threshold for better sync
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="max-w-[1200px] mx-auto px-4 md:px-8 pt-24 pb-16 space-y-16">
      
      {/* Editorial Header */}
      <div className="space-y-3 pt-8">
        <div className="inline-flex items-center space-x-2 text-accent-gold font-mono text-xs uppercase tracking-wider">
          <span>Transparency Ledger</span>
          <span>•</span>
          <span>Verified Direct Giving</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-serif text-ink-primary">Our Impact</h1>
        <p className="text-sm text-ink-muted max-w-lg leading-relaxed">
          Every purchase makes a tangible difference. We work with certified, non-political non-profits on the ground. Below is our catalog of supported causes.
        </p>
      </div>

      {/* 1. Large Animated Donation Flow Diagram */}
      <div 
        ref={diagramRef}
        className="bg-bg-elevated border border-line rounded-2xl p-8 md:p-12 space-y-8 relative overflow-hidden"
      >
        <div className="text-center space-y-2">
          <h3 className="text-xs uppercase tracking-widest font-mono text-accent-gold font-bold">Purchase to Project</h3>
          <h2 className="text-2xl font-serif text-ink-primary">Where does your money go?</h2>
          <p className="text-xs text-ink-muted max-w-md mx-auto">As you scroll, watch how a simple transaction transforms into local community funding.</p>
        </div>

        {/* The Flow Diagram */}
        <div className="grid grid-cols-1 md:grid-cols-5 items-center gap-6 md:gap-4 max-w-3xl mx-auto py-8 relative">
          
          {/* Step 1: Shop */}
          <div className="flex flex-col items-center text-center space-y-3">
            <div className="w-16 h-16 rounded-full bg-bg-primary border border-line flex items-center justify-center text-accent-forest shadow-sm">
              <ShoppingBag className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-xs font-mono uppercase tracking-widest text-ink-primary font-bold">1. Purchase</h4>
              <p className="text-[10px] text-ink-muted mt-0.5">Checkout at Kindred Goods</p>
            </div>
          </div>

          {/* SVG Arrow/Line 1 */}
          <div className="hidden md:block relative h-6 w-full">
            <svg className="w-full h-full overflow-visible" fill="none">
              <line x1="0" y1="12" x2="100%" y2="12" stroke="#DCDACF" strokeWidth="1.5" strokeDasharray="4 4" />
              <circle cx={`${dotProgress * 100}%`} cy="12" r="5" fill="#A9824C" className="transition-all duration-75 ease-out shadow-sm" />
            </svg>
          </div>

          {/* Step 2: Split */}
          <div className="flex flex-col items-center text-center space-y-3">
            <div className="w-16 h-16 rounded-full bg-accent-gold/10 border border-accent-gold/20 flex items-center justify-center text-accent-gold shadow-sm relative">
              <Heart className="w-6 h-6 fill-accent-gold/5" />
              <span className="absolute -top-1 -right-1 font-mono text-[9px] bg-accent-gold text-white px-1.5 py-0.5 rounded font-bold">
                5-10%
              </span>
            </div>
            <div>
              <h4 className="text-xs font-mono uppercase tracking-widest text-ink-primary font-bold">2. Allocated</h4>
              <p className="text-[10px] text-ink-muted mt-0.5">Split directed at checkout</p>
            </div>
          </div>

          {/* SVG Arrow/Line 2 */}
          <div className="hidden md:block relative h-6 w-full">
            <svg className="w-full h-full overflow-visible" fill="none">
              <line x1="0" y1="12" x2="100%" y2="12" stroke="#DCDACF" strokeWidth="1.5" strokeDasharray="4 4" />
              <circle cx={`${Math.max((dotProgress - 0.5) * 2, 0) * 100}%`} cy="12" r="5" fill="#A9824C" className="transition-all duration-75 ease-out shadow-sm" />
            </svg>
          </div>

          {/* Step 3: Project Payout */}
          <div className="flex flex-col items-center text-center space-y-3">
            <div className="w-16 h-16 rounded-full bg-[#5E7080]/10 border border-[#5E7080]/20 flex items-center justify-center text-[#5E7080] shadow-sm">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-xs font-mono uppercase tracking-widest text-ink-primary font-bold">3. Direct Aid</h4>
              <p className="text-[10px] text-ink-muted mt-0.5">Disbursed automatically</p>
            </div>
          </div>

        </div>
      </div>

      {/* 2. Supported Charities Showcase Grid */}
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-line pb-4 gap-4">
          <h2 className="text-2xl font-serif text-ink-primary">Verified Causes</h2>
          
          {/* Cause Filter chips */}
          <div className="flex items-center space-x-2 overflow-x-auto pb-1 md:pb-0 hide-scrollbar -mx-4 px-4 md:mx-0 md:px-0">
            {causes.map((cause) => (
              <button
                key={cause}
                onClick={() => setActiveTab(cause)}
                className={`text-[10px] font-mono uppercase tracking-widest px-3 py-1.5 rounded border transition-all shrink-0 active-press ${
                  activeTab === cause
                    ? 'bg-accent-gold text-white border-accent-gold'
                    : 'bg-bg-elevated border-line text-ink-muted hover:border-ink-primary hover:text-ink-primary'
                }`}
              >
                {cause}
              </button>
            ))}
          </div>
        </div>

        {/* Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCharities.map((charity) => (
            <div 
              key={charity.id}
              className="bg-bg-elevated border border-line rounded-xl p-6 space-y-4 hover:shadow-md transition-shadow relative flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  {/* Initials badge */}
                  <div className="w-10 h-10 rounded-full bg-bg-primary border border-line flex items-center justify-center font-mono font-bold text-sm text-accent-gold">
                    {charity.initials}
                  </div>
                  <span className="text-[9px] font-mono uppercase tracking-widest text-[#5E7080] bg-[#5E7080]/5 px-2 py-0.5 border border-[#5E7080]/15 rounded">
                    {charity.cause}
                  </span>
                </div>
                
                <h3 className="text-lg font-serif text-ink-primary">{charity.name}</h3>
                <p className="text-xs text-ink-muted leading-relaxed">{charity.description}</p>
              </div>

              <div className="border-t border-line/35 pt-3 mt-4">
                <div className="flex items-center justify-between text-[10px] font-mono">
                  <span className="text-ink-muted">Impact Ratio:</span>
                  <span className="text-accent-gold font-bold">{charity.impactMetric}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Understated Testimonial Quote */}
      <section className="bg-bg-primary border border-line rounded-xl p-8 max-w-3xl mx-auto text-center space-y-6">
        <div className="flex justify-center">
          {/* Avatar matching style */}
          <div className="w-12 h-12 rounded-full bg-accent-forest text-white font-serif font-bold text-lg flex items-center justify-center">
            MR
          </div>
        </div>
        <blockquote className="text-md sm:text-lg font-serif text-ink-primary italic leading-relaxed max-w-2xl mx-auto">
          "Shopping has always felt transactional, but allocating a piece of my purchase to the Canopy Project right at checkout changes the experience. Seeing my dashboard reflect that 12 trees were planted because of a bedding set is incredibly rewarding."
        </blockquote>
        <div className="space-y-1">
          <cite className="not-italic font-semibold text-xs text-ink-primary font-mono uppercase tracking-wider block">Marcus R.</cite>
          <span className="text-[10px] text-ink-muted font-mono uppercase">Ambassador Member since 2025</span>
        </div>
      </section>

      <style>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}
