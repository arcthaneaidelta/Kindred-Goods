import React, { useState, useEffect, useRef } from 'react';
import { ShoppingBag, ArrowRight, Heart, Sparkles, Handshake, Users, ShieldCheck } from 'lucide-react';
import { mockProducts } from '../data/mockData';

// Custom CountUp Component
function CountUp({ end, prefix = "", suffix = "", duration = 1500 }) {
  const [count, setCount] = useState(0);
  const elementRef = useRef(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted) {
          setHasStarted(true);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, [hasStarted]);

  useEffect(() => {
    if (!hasStarted) return;

    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      // Easing function outQuad
      const easedProgress = progress * (2 - progress);
      
      setCount(Math.floor(easedProgress * end));
      
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [hasStarted, end, duration]);

  return (
    <span ref={elementRef} className="font-mono text-3xl md:text-5xl font-bold tracking-tight">
      {prefix}
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function Home({ onNavigate, onProductClick, addToCart }) {
  // Grab a subset of products for the featured strip (first 6 items)
  const featuredProducts = mockProducts.slice(0, 6);

  // Scroll animations observer
  const [revealSteps, setRevealSteps] = useState(false);
  const stepsRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealSteps(true);
        }
      },
      { threshold: 0.15 }
    );
    if (stepsRef.current) {
      observer.observe(stepsRef.current);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <div className="space-y-24 pb-16">
      
      {/* 1. Hero Section */}
      <section id="hero" className="min-height-hero flex flex-col justify-center pt-32 pb-16 px-4 md:px-8 max-w-[1200px] mx-auto relative">
        <div className="max-w-2xl space-y-8 pl-0 sm:pl-[8%] md:pl-[12%]">
          <div className="inline-flex items-center space-x-2 bg-accent-gold/10 border border-accent-gold/20 py-1.5 px-3 rounded-full text-xs font-mono text-accent-gold uppercase tracking-wider">
            <Sparkles className="w-3 h-3" />
            <span>Redefining Retail Giving</span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif text-ink-primary leading-[1.08] tracking-tight">
            Buy something you love.<br/>
            <span className="text-accent-gold font-normal italic">Give something</span> that matters.
          </h1>
          
          <p className="text-[17px] md:text-lg text-ink-muted leading-relaxed max-w-lg">
            Kindred Goods is a curated marketplace that splits profits automatically. Select one of over 100 verified grassroots charities at checkout, and we transfer 5% to 10% of your total order at no extra cost to you.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <button 
              onClick={() => onNavigate('shop')}
              className="bg-accent-forest hover:bg-accent-forest-hover active-press text-white font-medium py-3.5 px-8 rounded-full text-[15px] flex items-center space-x-2 transition-all shadow-md shadow-accent-forest/10"
            >
              <span>Shop the Collection</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button 
              onClick={() => onNavigate('impact')}
              className="border border-line hover:border-ink-primary hover:bg-bg-elevated/40 active-press text-ink-primary font-medium py-3.5 px-8 rounded-full text-[15px] transition-all"
            >
              See Our Impact
            </button>
          </div>
        </div>
      </section>

      {/* 2. Featured Products Strip */}
      <section id="featured-products" className="space-y-6 px-4 md:px-8 max-w-[1200px] mx-auto pl-0 sm:pl-[8%] md:pl-[12%]">
        <div className="flex items-end justify-between pr-4">
          <div className="space-y-2">
            <h4 className="text-xs uppercase tracking-widest font-mono text-accent-gold">Curated Collection</h4>
            <h2 className="text-3xl font-serif text-ink-primary">Featured Goods</h2>
          </div>
          <button 
            onClick={() => onNavigate('shop')}
            className="text-xs font-mono uppercase tracking-widest text-ink-muted hover:text-accent-forest transition-colors flex items-center space-x-1"
          >
            <span>View All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Snap-scroll horizontal container */}
        <div className="flex space-x-6 overflow-x-auto pb-6 pt-2 scroll-smooth snap-x-mandatory hide-scrollbar">
          {featuredProducts.map((product) => (
            <div 
              key={product.id}
              onClick={() => onProductClick(product.id)}
              className="snap-start shrink-0 w-[260px] sm:w-[290px] bg-bg-elevated border border-line rounded-lg overflow-hidden cursor-pointer hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1.5 active-press group"
            >
              {/* Product Image */}
              <div className="h-64 sm:h-72 overflow-hidden bg-[#ECEBE6] relative">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <span className="absolute top-3 right-3 bg-bg-elevated/90 backdrop-blur-sm border border-line text-accent-gold text-[10px] font-mono font-bold uppercase tracking-wider py-1 px-2.5 rounded-full shadow-sm">
                  {product.givesBack} Gives
                </span>
              </div>

              {/* Product Info */}
              <div className="p-5 space-y-2">
                <p className="text-xs text-ink-muted font-mono uppercase tracking-wider">{product.category}</p>
                <h3 className="text-md font-serif text-ink-primary truncate group-hover:text-accent-forest transition-colors">
                  {product.name}
                </h3>
                <div className="flex items-center justify-between pt-1 border-t border-line/40">
                  <span className="font-mono text-sm text-ink-primary">${product.price.toFixed(2)}</span>
                  <span className="text-[11px] text-accent-forest font-medium flex items-center space-x-0.5">
                    <Heart className="w-3 h-3 fill-accent-forest/10" />
                    <span>Free Shipping</span>
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. How Giving Works */}
      <section id="how-giving-works" ref={stepsRef} className="py-8 px-4 md:px-8 max-w-[1200px] mx-auto pl-0 sm:pl-[8%] md:pl-[12%]">
        <div className="max-w-xl space-y-2 mb-12">
          <h4 className="text-xs uppercase tracking-widest font-mono text-accent-gold">The Process</h4>
          <h2 className="text-3xl sm:text-4xl font-serif text-ink-primary">Making giving effortless.</h2>
          <p className="text-sm text-ink-muted">A seamless bridge between high-quality craftsmanship and community funding.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              step: "01",
              title: "Shop the Collection",
              desc: "Browse our slow-made linen, organic wellness goods, and hand-glazed stoneware. Purchase with intent.",
              icon: ShoppingBag,
              color: "text-accent-forest"
            },
            {
              step: "02",
              title: "Choose Your Cause",
              desc: "Select a local or global charity at checkout. Filters help locate environment, health, or school projects.",
              icon: Heart,
              color: "text-accent-gold"
            },
            {
              step: "03",
              title: "We Fund & Report",
              desc: "We send the donation and post public transaction receipts. View your profile ledger at any time.",
              icon: ShieldCheck,
              color: "text-accent-slate"
            }
          ].map((item, idx) => (
            <div 
              key={idx}
              className={`bg-bg-elevated border border-line p-8 rounded-xl space-y-6 transition-all duration-700 ${
                revealSteps 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${idx * 150}ms` }}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-sm text-ink-muted font-bold tracking-widest">{item.step}</span>
                <div className={`p-2.5 rounded-full bg-bg-primary ${item.color}`}>
                  <item.icon className="w-5 h-5" />
                </div>
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-serif text-ink-primary">{item.title}</h3>
                <p className="text-[14px] text-ink-muted leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Impact Counter Band */}
      <section id="impact-stats" className="w-full bg-accent-forest text-white py-16 px-4 md:px-8 border-y border-line/10 relative overflow-hidden">
        <div 
          className="absolute inset-0 opacity-5 bg-[radial-gradient(#fff_1px,transparent_1px)]" 
          style={{ backgroundSize: '16px 16px' }}
        />
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 text-center relative z-10 pl-0 sm:pl-[8%] md:pl-[12%]">
          
          <div className="space-y-2">
            <h4 className="text-xs uppercase tracking-widest font-mono text-[#A9B1A6]">Total Funds Granted</h4>
            <div className="block">
              <CountUp end={482190} prefix="$" />
            </div>
            <p className="text-xs text-[#A9B1A6] font-light">Sent straight to field operators</p>
          </div>

          <div className="space-y-2 border-y md:border-y-0 md:border-x border-[#ECEBE6]/10 py-8 md:py-0">
            <h4 className="text-xs uppercase tracking-widest font-mono text-[#A9B1A6]">Charities Supported</h4>
            <div className="block">
              <CountUp end={128} suffix="+" />
            </div>
            <p className="text-xs text-[#A9B1A6] font-light">Across environment, education & health</p>
          </div>

          <div className="space-y-2">
            <h4 className="text-xs uppercase tracking-widest font-mono text-[#A9B1A6]">Members Giving Back</h4>
            <div className="block">
              <CountUp end={14203} />
            </div>
            <p className="text-xs text-[#A9B1A6] font-light">Active referral ambassadors</p>
          </div>

        </div>
      </section>

      {/* 5. Affiliate Teaser */}
      <section id="affiliate-teaser" className="px-4 md:px-8 max-w-[1200px] mx-auto pl-0 sm:pl-[8%] md:pl-[12%]">
        <div className="bg-bg-elevated border border-line rounded-2xl p-8 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center space-x-2 text-accent-slate font-mono text-xs uppercase tracking-wider">
              <Users className="w-4 h-4" />
              <span>AffiliateWP Partner Program</span>
            </div>
            <h2 className="text-3xl font-serif text-ink-primary">
              Share the products you love.<br/>
              Earn rewards while supporting causes.
            </h2>
            <p className="text-sm text-ink-muted max-w-xl leading-relaxed">
              Earn a 10% commission on every purchase referred by your link. Payouts are directly recorded and cleared via our transparent partner dashboard. It is community commerce, aligned.
            </p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <button 
              onClick={() => onNavigate('referral')}
              className="w-full lg:w-auto inline-flex items-center justify-center space-x-2 bg-accent-slate hover:bg-slate-700 active-press text-white font-medium py-3.5 px-8 rounded-full text-[15px] transition-colors shadow-md shadow-accent-slate/15"
            >
              <span>Partner Dashboard</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Helper Anchor for Thread measuring */}
      <div id="footer-anchor" className="h-4"></div>

      <style>{`
        /* Hide default scrollbars for carousels */
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;  /* IE and Edge */
          scrollbar-width: none;  /* Firefox */
        }
        
        .min-height-hero {
          min-height: calc(100vh - 120px);
        }
      `}</style>
    </div>
  );
}
