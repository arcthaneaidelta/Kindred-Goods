import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CanvasBackground from './components/CanvasBackground';
import Preloader from './components/Preloader';
import ImpactThread from './components/ImpactThread';

// Pages
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import OurImpact from './pages/OurImpact';
import ReferralProgram from './pages/ReferralProgram';
import ReportsDashboard from './pages/ReportsDashboard';

// Icons for Cart
import { X, Trash2, Heart, Sparkles, CheckCircle } from 'lucide-react';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [activePage, setActivePage] = useState('home');
  const [selectedProductId, setSelectedProductId] = useState(null);
  
  // Cart state
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  
  // Checkout success modal state
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);
  const [lastOrderDetails, setLastOrderDetails] = useState(null);

  // Manage body scroll lock during preloader
  useEffect(() => {
    if (loading) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [loading]);

  const handleProductClick = (productId) => {
    setSelectedProductId(productId);
    setActivePage('product');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToShop = () => {
    setActivePage('shop');
    setSelectedProductId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addToCart = (product, quantity, charity) => {
    setCart((prev) => {
      // Find if item with same product ID AND same charity exists
      const existingIdx = prev.findIndex(item => item.product.id === product.id && item.charity.id === charity.id);
      
      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx].quantity += quantity;
        return updated;
      }
      return [...prev, { product, quantity, charity }];
    });
    
    // Open cart drawer for instant feedback
    setIsCartOpen(true);
  };

  const removeFromCart = (idx) => {
    setCart(prev => prev.filter((_, i) => i !== idx));
  };

  // Calculations
  const cartSubtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const taxRate = 0.08;
  const cartTax = cartSubtotal * taxRate;
  const cartTotal = cartSubtotal + cartTax;
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Calculate total donations in cart
  const cartDonations = cart.reduce((sum, item) => {
    const rate = parseFloat(item.product.givesBack) / 100;
    return sum + (item.product.price * item.quantity * rate);
  }, 0);

  const handleCheckoutSubmit = (e) => {
    e.preventDefault();
    if (cart.length === 0) return;

    // Record details for success screen
    setLastOrderDetails({
      id: `ord-${Math.floor(1000 + Math.random() * 9000)}`,
      total: cartTotal,
      donations: cartDonations,
      charities: cart.map(item => item.charity.name).filter((v, i, a) => a.indexOf(v) === i) // unique
    });

    // Clear cart and close drawer
    setCart([]);
    setIsCartOpen(false);
    setCheckoutSuccess(true);
  };

  return (
    <div className="relative min-h-screen flex flex-col justify-between overflow-x-hidden selection:bg-accent-gold/20">
      
      {/* 1. Generative canvas backdrop */}
      <CanvasBackground />

      {/* 2. Loading Preloader */}
      <Preloader onComplete={() => setLoading(false)} />

      {/* 3. Global Navigation Header */}
      {!loading && (
        <Navbar 
          activePage={activePage} 
          setActivePage={setActivePage} 
          cartCount={cartCount} 
          openCart={() => setIsCartOpen(true)} 
        />
      )}

      {/* 4. Signature Element: The Impact Thread (only on Home) */}
      {!loading && (
        <ImpactThread isHomeActive={activePage === 'home'} />
      )}

      {/* 5. Main Content Wrapper */}
      <main className="flex-1 w-full max-w-[1200px] mx-auto px-4 md:px-0 z-20">
        {!loading && (
          <div className="transition-opacity duration-300">
            {activePage === 'home' && (
              <Home 
                onNavigate={setActivePage} 
                onProductClick={handleProductClick} 
                addToCart={addToCart}
              />
            )}
            {activePage === 'shop' && (
              <Shop 
                onProductClick={handleProductClick} 
              />
            )}
            {activePage === 'product' && (
              <ProductDetail 
                productId={selectedProductId}
                onBack={handleBackToShop}
                addToCart={addToCart}
                onProductClick={handleProductClick}
              />
            )}
            {activePage === 'impact' && (
              <OurImpact />
            )}
            {activePage === 'referral' && (
              <ReferralProgram />
            )}
            {activePage === 'reports' && (
              <ReportsDashboard />
            )}
          </div>
        )}
      </main>

      {/* 6. Inverted Footer */}
      {!loading && (
        <Footer setActivePage={setActivePage} />
      )}

      {/* 7. Cart Slide-in Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden font-sans">
          {/* Backdrop */}
          <div 
            onClick={() => setIsCartOpen(false)}
            className="absolute inset-0 bg-ink-primary/40 backdrop-blur-xs transition-opacity"
          />

          <div className="absolute inset-y-0 right-0 max-w-full flex">
            <div className="w-screen max-w-md bg-bg-elevated border-l border-line flex flex-col justify-between shadow-2xl h-full transform animate-slide-in">
              
              {/* Header */}
              <div className="p-6 border-b border-line flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="font-serif text-xl font-bold text-ink-primary">Your Shopping Bag</span>
                  <span className="font-mono text-xs text-ink-muted">({cartCount})</span>
                </div>
                <button 
                  onClick={() => setIsCartOpen(false)}
                  className="p-1 rounded-full hover:bg-bg-primary text-ink-muted hover:text-ink-primary transition-colors active-press"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Items List */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {cart.length === 0 ? (
                  <div className="text-center py-20 space-y-4">
                    <p className="text-sm text-ink-muted">Your shopping bag is currently empty.</p>
                    <button 
                      onClick={() => { setIsCartOpen(false); setActivePage('shop'); }}
                      className="text-xs font-mono uppercase tracking-widest bg-accent-forest hover:bg-accent-forest-hover text-white px-6 py-2.5 rounded-full font-bold transition-colors"
                    >
                      Browse Store
                    </button>
                  </div>
                ) : (
                  cart.map((item, idx) => {
                    const lineTotal = item.product.price * item.quantity;
                    const donationValue = lineTotal * parseFloat(item.product.givesBack) / 100;
                    
                    return (
                      <div key={idx} className="flex space-x-4 border-b border-line/45 pb-4 last:border-0 last:pb-0">
                        {/* Image */}
                        <div className="w-16 h-20 rounded-md overflow-hidden bg-bg-primary border border-line shrink-0">
                          <img src={item.product.image} alt="" className="w-full h-full object-cover" />
                        </div>

                        {/* Details */}
                        <div className="flex-1 flex flex-col justify-between min-w-0">
                          <div className="space-y-1">
                            <h4 className="text-xs font-serif font-bold text-ink-primary truncate">{item.product.name}</h4>
                            <div className="flex items-center justify-between text-xs">
                              <span className="font-mono text-ink-muted">{item.quantity}x @ ${item.product.price.toFixed(2)}</span>
                              <span className="font-mono font-bold text-ink-primary">${lineTotal.toFixed(2)}</span>
                            </div>
                          </div>

                          {/* Charity Attribution (The Hero Detail) */}
                          <div className="mt-2 bg-accent-gold/5 border border-accent-gold/15 rounded p-1.5 flex items-start space-x-1.5">
                            <Heart className="w-3 h-3 text-accent-gold shrink-0 mt-0.5 fill-accent-gold/10" />
                            <div className="text-[10px] leading-tight text-ink-primary">
                              <span className="font-bold text-accent-gold">{item.product.givesBack} Gives</span> (${donationValue.toFixed(2)}) to <span className="font-semibold underline">{item.charity.name}</span>
                            </div>
                          </div>

                          {/* Delete Item */}
                          <div className="flex justify-end pt-1">
                            <button 
                              onClick={() => removeFromCart(idx)}
                              className="text-red-500 hover:text-red-700 p-1 flex items-center space-x-0.5 text-[10px] font-mono uppercase"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>Remove</span>
                            </button>
                          </div>

                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              {/* Footer Calculations & Checkout */}
              {cart.length > 0 && (
                <div className="p-6 border-t border-line bg-bg-primary/45 space-y-6">
                  
                  {/* Totals ledger */}
                  <div className="space-y-2 text-xs font-mono">
                    <div className="flex justify-between text-ink-muted">
                      <span>Subtotal</span>
                      <span>${cartSubtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-ink-muted">
                      <span>Tax (8%)</span>
                      <span>${cartTax.toFixed(2)}</span>
                    </div>
                    
                    {/* Charity Summary Math */}
                    <div className="flex justify-between text-accent-gold border-t border-dashed border-line/70 pt-2 font-bold">
                      <span className="flex items-center gap-1">🌿 Donated by Store</span>
                      <span>-${cartDonations.toFixed(2)}</span>
                    </div>
                    
                    <div className="flex justify-between text-ink-primary font-bold text-sm border-t border-line pt-2">
                      <span>Total Due</span>
                      <span>${cartTotal.toFixed(2)}</span>
                    </div>
                  </div>

                  {/* Checkout Button */}
                  <form onSubmit={handleCheckoutSubmit}>
                    <button 
                      type="submit"
                      className="w-full bg-accent-forest hover:bg-accent-forest-hover active-press text-white py-3 px-6 rounded-full font-mono text-xs uppercase tracking-wider font-bold transition-all text-center flex items-center justify-center space-x-2 shadow-md shadow-accent-forest/15"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>Confirm Checkout</span>
                    </button>
                  </form>

                  <p className="text-[10px] text-ink-muted text-center leading-relaxed">
                    This is a frontend-only interactive prototype. No payment credentials or real funding transfers are collected.
                  </p>
                </div>
              )}

            </div>
          </div>
        </div>
      )}

      {/* 8. Checkout Success Modal Dialog */}
      {checkoutSuccess && lastOrderDetails && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink-primary/50 backdrop-blur-xs">
          <div className="w-full max-w-md bg-bg-elevated border border-line rounded-2xl p-6 md:p-8 space-y-6 text-center shadow-2xl animate-scale-in">
            <div className="w-16 h-16 bg-accent-forest text-white rounded-full flex items-center justify-center mx-auto shadow-md">
              <CheckCircle className="w-8 h-8 stroke-[2.5]" />
            </div>
            
            <div className="space-y-2">
              <h2 className="text-2xl font-serif text-ink-primary">Order Placed Successfully</h2>
              <p className="text-xs font-mono text-ink-muted">Receipt ID: {lastOrderDetails.id}</p>
            </div>

            <div className="bg-bg-primary/50 border border-line rounded-lg p-4 space-y-3 text-left">
              <div className="flex justify-between text-xs font-mono border-b border-line/45 pb-2">
                <span className="text-ink-muted">Paid Total:</span>
                <span className="font-bold text-ink-primary">${lastOrderDetails.total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-xs font-mono border-b border-line/45 pb-2">
                <span className="text-accent-gold font-semibold">Store Contribution:</span>
                <span className="font-bold text-accent-gold">${lastOrderDetails.donations.toFixed(2)}</span>
              </div>
              <div className="text-[11px] leading-relaxed text-ink-muted pt-1">
                Your purchase was divided successfully! <span className="font-semibold text-ink-primary">${lastOrderDetails.donations.toFixed(2)}</span> has been allocated directly to support <span className="font-semibold text-ink-primary">{lastOrderDetails.charities.join(', ')}</span>.
              </div>
            </div>

            <button
              onClick={() => { setCheckoutSuccess(false); setLastOrderDetails(null); setActivePage('home'); }}
              className="w-full bg-accent-forest hover:bg-accent-forest-hover active-press text-white py-3 px-6 rounded-full font-mono text-xs uppercase tracking-wider font-bold transition-all"
            >
              Return Home
            </button>
          </div>
        </div>
      )}

      <style>{`
        /* CSS Animations */
        @keyframes slideIn {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        @keyframes scaleIn {
          from { transform: scale(0.95); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        .animate-slide-in {
          animation: slideIn 300ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .animate-scale-in {
          animation: scaleIn 250ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
    </div>
  );
}
