import React, { useState, useEffect } from 'react';
import { ShoppingBag, Menu, X, Settings } from 'lucide-react';

export default function Navbar({ activePage, setActivePage, cartCount, openCart }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'shop', label: 'Shop Collection' },
    { id: 'impact', label: 'Our Impact' },
    { id: 'referral', label: 'Referrals' }
  ];

  const handleNavClick = (pageId) => {
    setActivePage(pageId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled 
          ? 'bg-bg-elevated/90 backdrop-blur-md py-3 border-b border-line shadow-sm' 
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 flex items-center justify-between">
        
        {/* Brand Logo Wordmark */}
        <button 
          onClick={() => handleNavClick('home')}
          className="text-2xl font-serif font-semibold tracking-wide text-ink-primary hover:opacity-80 transition-opacity active-press"
        >
          Kindred Goods
        </button>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center space-x-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`text-[15px] font-medium link-underline transition-colors ${
                activePage === item.id 
                  ? 'text-accent-forest font-semibold' 
                  : 'text-ink-muted hover:text-ink-primary'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Action Controls (Reports + Cart) */}
        <div className="flex items-center space-x-3 md:space-x-4">
          {/* Admin Dashboard Quick Link */}
          <button
            onClick={() => handleNavClick('reports')}
            title="Operational Reports Dashboard"
            className={`p-2 rounded-full border border-line bg-bg-elevated hover:bg-bg-primary text-ink-muted hover:text-accent-slate transition-colors active-press ${
              activePage === 'reports' ? 'border-accent-slate text-accent-slate bg-accent-slate/5' : ''
            }`}
          >
            <Settings className="w-4 h-4" />
          </button>

          {/* Cart Icon Button */}
          <button 
            onClick={openCart}
            className="flex items-center space-x-2 border border-line bg-bg-elevated hover:bg-bg-primary transition-colors py-2 px-3 md:px-4 rounded-full text-ink-primary relative active-press"
          >
            <ShoppingBag className="w-[18px] h-[18px] text-accent-forest" />
            <span className="text-sm font-medium hidden sm:inline">Bag</span>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-accent-gold text-white font-mono text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold animate-pulse">
                {cartCount}
              </span>
            )}
          </button>

          {/* Mobile Menu Toggle */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-ink-primary active-press"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-[60px] bg-bg-elevated border-b border-line py-6 px-6 flex flex-col space-y-4 shadow-lg animate-fade-in">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`text-lg font-medium text-left py-2 border-b border-line/40 transition-colors ${
                activePage === item.id 
                  ? 'text-accent-forest font-semibold' 
                  : 'text-ink-muted'
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => handleNavClick('reports')}
            className={`text-lg font-medium text-left py-2 text-accent-slate flex items-center space-x-2 ${
              activePage === 'reports' ? 'font-semibold' : ''
            }`}
          >
            <Settings className="w-5 h-5" />
            <span>Admin Reports</span>
          </button>
        </div>
      )}
    </header>
  );
}
