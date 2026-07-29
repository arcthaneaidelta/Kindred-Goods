import React, { useState } from 'react';
import { Heart, Search, Check, Copy, Share2, ArrowLeft, Plus, Minus, ShoppingCart } from 'lucide-react';
import { mockProducts, mockCharities } from '../data/mockData';

export default function ProductDetail({ productId, onBack, addToCart, onProductClick }) {
  const product = mockProducts.find(p => p.id === productId) || mockProducts[0];
  
  // Image gallery state
  const [selectedImage, setSelectedImage] = useState(product.image);
  
  // Stepper state
  const [quantity, setQuantity] = useState(1);

  // Charity picker state
  const [charitySearch, setCharitySearch] = useState('');
  const [selectedCharity, setSelectedCharity] = useState(mockCharities[0]);

  // Affiliate copy state
  const [copied, setCopied] = useState(false);

  // Gallery thumbnails (using standard placeholders derived from product image)
  const thumbnails = [
    product.image,
    "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?q=80&w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1517256064527-09c53b2d0bc6?q=80&w=600&auto=format&fit=crop"
  ];

  const handleCopyLink = () => {
    setCopied(true);
    // In a real app we'd call navigator.clipboard.writeText
    setTimeout(() => setCopied(false), 1500);
  };

  const filteredCharities = mockCharities.filter(c => 
    c.name.toLowerCase().includes(charitySearch.toLowerCase()) ||
    c.cause.toLowerCase().includes(charitySearch.toLowerCase())
  );

  const donationAmount = (product.price * quantity * parseFloat(product.givesBack) / 100).toFixed(2);

  // Related products
  const relatedProducts = mockProducts.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div className="max-w-[1200px] mx-auto px-4 md:px-8 pt-24 pb-16 space-y-16">
      
      {/* Back Button */}
      <button 
        onClick={onBack}
        className="inline-flex items-center space-x-2 text-xs font-mono uppercase tracking-widest text-ink-muted hover:text-ink-primary pt-8 active-press"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Collection</span>
      </button>

      {/* Product Detail Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        
        {/* Left Column: Image Gallery */}
        <div className="lg:col-span-6 space-y-4">
          <div className="aspect-[4/5] rounded-xl overflow-hidden bg-[#ECEBE6] border border-line">
            <img 
              src={selectedImage} 
              alt={product.name}
              className="w-full h-full object-cover transition-all duration-300"
            />
          </div>
          {/* Thumbnails Row */}
          <div className="grid grid-cols-4 gap-3">
            {thumbnails.map((thumb, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedImage(thumb)}
                className={`aspect-square rounded-md overflow-hidden bg-[#ECEBE6] border transition-all active-press ${
                  selectedImage === thumb ? 'border-accent-forest ring-1 ring-accent-forest' : 'border-line hover:border-ink-muted'
                }`}
              >
                <img src={thumb} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Right Column: Information & Interactive Widgets */}
        <div className="lg:col-span-6 space-y-8">
          
          {/* Header Info */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono uppercase tracking-widest text-ink-muted">{product.category}</span>
              <span className="inline-flex items-center space-x-1.5 text-xs font-mono text-accent-gold uppercase font-bold border border-accent-gold/20 bg-accent-gold/5 py-1 px-2.5 rounded-full">
                <Heart className="w-3.5 h-3.5 fill-accent-gold/15" />
                <span>{product.givesBack} Gives Back</span>
              </span>
            </div>
            
            <h1 className="text-3xl md:text-4xl font-serif text-ink-primary leading-tight">
              {product.name}
            </h1>
            
            <p className="font-mono text-xl text-ink-primary font-medium">${product.price.toFixed(2)}</p>
          </div>

          <hr className="border-line" />

          {/* Description */}
          <p className="text-sm text-ink-muted leading-relaxed">
            {product.description}
          </p>

          {/* Stepper & Add to Bag */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center border border-line bg-bg-elevated rounded-full px-3 py-1">
              <button 
                onClick={() => setQuantity(q => Math.max(1, q - 1))}
                className="p-1 text-ink-muted hover:text-ink-primary active-press"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="font-mono text-sm px-4 select-none w-10 text-center text-ink-primary font-bold">
                {quantity}
              </span>
              <button 
                onClick={() => setQuantity(q => q + 1)}
                className="p-1 text-ink-muted hover:text-ink-primary active-press"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <button
              onClick={() => addToCart(product, quantity, selectedCharity)}
              className="flex-1 bg-accent-forest hover:bg-accent-forest-hover active-press text-white font-medium py-3 px-6 rounded-full flex items-center justify-center space-x-2 transition-colors shadow-md shadow-accent-forest/10"
            >
              <ShoppingCart className="w-4 h-4" />
              <span>Add to Bag</span>
            </button>
          </div>

          {/* Core Widget A: Charity Picker */}
          <div className="bg-bg-elevated border border-line rounded-xl p-5 space-y-4">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-sm font-mono uppercase tracking-widest text-accent-gold font-bold">
                  02 / Select Your Cause
                </h3>
                <p className="text-xs text-ink-muted mt-1">We split the profit from this sale to support them.</p>
              </div>
              <span className="text-[10px] font-mono bg-bg-primary text-accent-gold font-semibold py-1 px-2.5 border border-line rounded">
                100+ Total Causes
              </span>
            </div>

            {/* Search Input */}
            <div className="relative">
              <input 
                type="text"
                placeholder="Search causes (e.g. environment, child)..."
                value={charitySearch}
                onChange={(e) => setCharitySearch(e.target.value)}
                className="w-full bg-bg-primary border border-line rounded-md pl-9 pr-4 py-2 text-xs focus:outline-none focus:border-accent-gold transition-colors text-ink-primary"
              />
              <Search className="w-3.5 h-3.5 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
            </div>

            {/* Scrollable Charity List */}
            <div className="max-h-48 overflow-y-auto border border-line rounded-md divide-y divide-line/45">
              {filteredCharities.map((charity) => {
                const isSelected = selectedCharity.id === charity.id;
                return (
                  <div
                    key={charity.id}
                    onClick={() => setSelectedCharity(charity)}
                    className={`flex items-center justify-between p-3 cursor-pointer transition-colors ${
                      isSelected ? 'bg-accent-gold/5' : 'hover:bg-bg-primary/40'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      {/* Initials badge */}
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-mono font-bold text-xs ${
                        isSelected 
                          ? 'bg-accent-gold text-white' 
                          : 'bg-bg-primary text-ink-muted border border-line'
                      }`}>
                        {charity.initials}
                      </div>
                      <div>
                        <h4 className="text-xs font-semibold text-ink-primary">{charity.name}</h4>
                        <span className="text-[9px] uppercase tracking-wider text-accent-gold font-mono">{charity.cause}</span>
                      </div>
                    </div>
                    {isSelected && (
                      <div className="w-5 h-5 bg-accent-gold text-white rounded-full flex items-center justify-center animate-scale-in">
                        <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Active Donation Math */}
            <div className="bg-bg-primary/50 border border-line/60 rounded-md p-3.5 text-center">
              <p className="text-xs text-ink-primary">
                🌿 <span className="font-semibold text-accent-gold">{product.givesBack}</span> of this purchase (<span className="font-mono font-bold text-accent-gold">${donationAmount}</span>) will support <span className="font-semibold underline text-ink-primary">{selectedCharity.name}</span>.
              </p>
            </div>
          </div>

          {/* Core Widget B: Affiliate Share & Earn Widget */}
          <div className="bg-bg-elevated border border-line rounded-xl p-5 space-y-4">
            <div className="flex items-center space-x-2 text-accent-slate font-mono text-xs uppercase tracking-wider">
              <Share2 className="w-4 h-4" />
              <span>Partner Share Widget</span>
            </div>
            
            <div className="space-y-1">
              <h4 className="text-xs font-bold text-ink-primary">Share & Earn 10%</h4>
              <p className="text-xs text-ink-muted">Spread the word about this product. Earn commission on referrals.</p>
            </div>

            <div className="flex items-center bg-bg-primary border border-line rounded-md overflow-hidden">
              <span className="text-[11px] font-mono text-ink-muted truncate px-3 py-2 flex-1 select-all">
                https://kindredgoods.com/ref/partner-1052/?p={product.id}
              </span>
              <button 
                onClick={handleCopyLink}
                className="bg-accent-slate hover:bg-slate-700 active-press text-white text-xs font-mono uppercase tracking-widest font-semibold px-4 py-2 flex items-center space-x-1 transition-colors border-l border-line"
              >
                {copied ? (
                  <>
                    <Check className="w-3 h-3 stroke-[2.5]" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Spec Sheet details list */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-widest text-ink-muted">Specifications</h4>
            <ul className="text-xs text-ink-muted grid grid-cols-2 gap-2 list-disc list-inside">
              {product.details.map((detail, idx) => (
                <li key={idx}>{detail}</li>
              ))}
            </ul>
          </div>

        </div>

      </div>

      {/* You Might Also Like Section */}
      {relatedProducts.length > 0 && (
        <section className="space-y-6 pt-12 border-t border-line">
          <div className="space-y-2">
            <h4 className="text-xs uppercase tracking-widest font-mono text-accent-gold font-bold">Suggestions</h4>
            <h2 className="text-2xl font-serif text-ink-primary">You might also like</h2>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {relatedProducts.map((p) => (
              <div 
                key={p.id}
                onClick={() => onProductClick(p.id)}
                className="bg-bg-elevated border border-line rounded-lg overflow-hidden cursor-pointer hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 active-press group"
              >
                <div className="h-48 overflow-hidden bg-[#ECEBE6] relative">
                  <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <span className="absolute top-2.5 right-2.5 bg-bg-elevated/95 border border-line text-accent-gold text-[9px] font-mono font-bold uppercase tracking-wider py-0.5 px-2 rounded-full">
                    {p.givesBack} Gives
                  </span>
                </div>
                <div className="p-4 space-y-1">
                  <h3 className="text-xs font-serif text-ink-primary truncate group-hover:text-accent-forest transition-colors">{p.name}</h3>
                  <span className="font-mono text-xs text-ink-primary font-medium">${p.price.toFixed(2)}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

    </div>
  );
}
