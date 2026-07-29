import React, { useState, useEffect } from 'react';
import { Heart, Search, SlidersHorizontal } from 'lucide-react';
import { mockProducts, categories } from '../data/mockData';

export default function Shop({ onProductClick }) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("Featured");
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [filteredProducts, setFilteredProducts] = useState(mockProducts);

  // Simulate data fetch delay on filter/sort change
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      let result = [...mockProducts];

      // 1. Filter by category
      if (selectedCategory !== "All") {
        result = result.filter(p => p.category === selectedCategory);
      }

      // 2. Filter by search query
      if (searchQuery.trim() !== "") {
        result = result.filter(p => 
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.description.toLowerCase().includes(searchQuery.toLowerCase())
        );
      }

      // 3. Sort
      if (sortBy === "Price: Low to High") {
        result.sort((a, b) => a.price - b.price);
      } else if (sortBy === "Price: High to Low") {
        result.sort((a, b) => b.price - a.price);
      } else if (sortBy === "Gives Back %") {
        result.sort((a, b) => parseFloat(b.givesBack) - parseFloat(a.givesBack));
      } else {
        // Default "Featured" sort (original ID order)
        result.sort((a, b) => a.id - b.id);
      }

      setFilteredProducts(result);
      setIsLoading(false);
    }, 400); // 400ms shimmer fetch delay

    return () => clearTimeout(timer);
  }, [selectedCategory, sortBy, searchQuery]);

  return (
    <div className="max-w-[1200px] mx-auto px-4 md:px-8 pt-24 pb-16 space-y-8">
      
      {/* Editorial Header */}
      <div className="space-y-3 pt-8">
        <div className="inline-flex items-center space-x-2 text-accent-gold font-mono text-xs uppercase tracking-wider">
          <span>Curated Goods</span>
          <span>•</span>
          <span>100% Impact</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-serif text-ink-primary">The Collection</h1>
        <p className="text-sm text-ink-muted max-w-lg leading-relaxed">
          Crafted with care, slow-designed, and built to last. Browse our selections, knowing that up to 10% of your total order supports grassroots causes.
        </p>
      </div>

      {/* Sticky Filter & Sort Control Bar */}
      <div className="sticky top-[68px] z-20 bg-bg-primary/95 backdrop-blur-sm py-4 border-b border-line flex flex-col md:flex-row md:items-center justify-between gap-4">
        
        {/* Category Chips scroll list */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-1 md:pb-0 hide-scrollbar -mx-4 px-4 md:mx-0 md:px-0">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`text-xs font-mono uppercase tracking-widest px-4 py-2 rounded-full border transition-all shrink-0 active-press ${
                selectedCategory === cat
                  ? 'bg-accent-forest text-white border-accent-forest'
                  : 'bg-bg-elevated border-line text-ink-muted hover:border-ink-primary hover:text-ink-primary'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search & Sort controls */}
        <div className="flex items-center space-x-3">
          
          {/* Search Box */}
          <div className="relative flex-1 sm:w-60 md:w-48 lg:w-60">
            <input 
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-bg-elevated border border-line rounded-full pl-9 pr-4 py-2 text-xs focus:outline-none focus:border-accent-forest transition-colors text-ink-primary placeholder-ink-muted"
            />
            <Search className="w-3.5 h-3.5 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
          </div>

          {/* Sort Selector */}
          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-bg-elevated border border-line rounded-full pl-4 pr-8 py-2 text-xs font-mono uppercase tracking-wider focus:outline-none focus:border-accent-forest transition-colors text-ink-primary cursor-pointer appearance-none"
            >
              <option value="Featured">Sort: Featured</option>
              <option value="Price: Low to High">Price: Low-High</option>
              <option value="Price: High to Low">Price: High-Low</option>
              <option value="Gives Back %">Highest Payout</option>
            </select>
            <SlidersHorizontal className="w-3 h-3 text-ink-muted absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

        </div>

      </div>

      {/* Product Grid */}
      {isLoading ? (
        // Skeleton shimmer state
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, idx) => (
            <div key={idx} className="bg-bg-elevated border border-line rounded-lg overflow-hidden p-4 space-y-4">
              <div className="skeleton-shimmer h-60 w-full rounded-md" />
              <div className="space-y-2">
                <div className="skeleton-shimmer h-3 w-16 rounded" />
                <div className="skeleton-shimmer h-4 w-4/5 rounded" />
                <div className="skeleton-shimmer h-3.5 w-1/3 rounded pt-1" />
              </div>
            </div>
          ))}
        </div>
      ) : filteredProducts.length === 0 ? (
        // Empty state
        <div className="text-center py-20 bg-bg-elevated border border-line rounded-xl space-y-4">
          <p className="text-lg font-serif text-ink-muted">No items matched your filters.</p>
          <button 
            onClick={() => { setSelectedCategory("All"); setSearchQuery(""); setSortBy("Featured"); }}
            className="text-xs font-mono uppercase tracking-widest text-accent-forest hover:text-accent-forest-hover transition-colors font-bold underline"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        // Product Grid
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              onClick={() => onProductClick(product.id)}
              className="bg-bg-elevated border border-line rounded-lg overflow-hidden cursor-pointer hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 active-press group relative flex flex-col justify-between"
            >
              <div>
                {/* Product Image */}
                <div className="h-60 overflow-hidden bg-[#ECEBE6] relative">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103"
                    loading="lazy"
                  />
                  <span className="absolute top-2.5 right-2.5 bg-bg-elevated/95 backdrop-blur-sm border border-line text-accent-gold text-[9px] font-mono font-bold uppercase tracking-wider py-0.5 px-2 rounded-full shadow-sm">
                    {product.givesBack} Gives
                  </span>
                </div>

                {/* Product Info */}
                <div className="p-4 space-y-1.5">
                  <p className="text-[10px] text-ink-muted font-mono uppercase tracking-widest">{product.category}</p>
                  <h3 className="text-sm font-serif text-ink-primary line-clamp-2 leading-snug group-hover:text-accent-forest transition-colors">
                    {product.name}
                  </h3>
                </div>
              </div>

              {/* Price & Payout Meta footer */}
              <div className="px-4 pb-4 pt-2 flex items-center justify-between border-t border-line/30 bg-bg-elevated">
                <span className="font-mono text-xs text-ink-primary font-medium">${product.price.toFixed(2)}</span>
                <span className="text-[10px] text-accent-gold font-medium flex items-center space-x-0.5">
                  <Heart className="w-2.5 h-2.5 fill-accent-gold/10" />
                  <span>Gives ${ (product.price * parseFloat(product.givesBack) / 100).toFixed(2) }</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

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
