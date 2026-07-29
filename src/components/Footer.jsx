import React, { useState } from 'react';
import { Mail, ArrowRight } from 'lucide-react';

export default function Footer({ setActivePage }) {
  const [emailSubscribed, setEmailSubscribed] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (newsletterEmail) {
      setEmailSubscribed(true);
      setNewsletterEmail('');
      setTimeout(() => setEmailSubscribed(false), 4000);
    }
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (contactForm.name && contactForm.email && contactForm.message) {
      setFormSubmitted(true);
      setContactForm({ name: '', email: '', message: '' });
      setTimeout(() => setFormSubmitted(false), 5000);
    }
  };

  const navigateTo = (pageId) => {
    setActivePage(pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-ink-primary text-[#ECEBE6] py-16 px-4 md:px-8 border-t border-line/20">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
        
        {/* Editorial Brand Info */}
        <div className="lg:col-span-4 space-y-6">
          <h3 className="text-3xl font-serif tracking-wide text-white">Kindred Goods</h3>
          <p className="text-[#A9B1A6] text-[15px] leading-relaxed max-w-sm">
            A give-back retail platform where every purchase is divided, sending 5–10% to support verified local and global charities of your choosing. Built on transparency and trust.
          </p>
          <div className="flex space-x-4">
            <a href="#instagram" className="p-2 rounded-full border border-[#5C6659] hover:border-[#ECEBE6] hover:text-white transition-colors" aria-label="Instagram">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
            </a>
            <a href="#website" className="p-2 rounded-full border border-[#5C6659] hover:border-[#ECEBE6] hover:text-white transition-colors" aria-label="Website">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>
            </a>
            <a href="#chat" className="p-2 rounded-full border border-[#5C6659] hover:border-[#ECEBE6] hover:text-white transition-colors" aria-label="Chat">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>
            </a>
          </div>
          <div className="text-xs text-[#5C6659] pt-4 font-mono">
            Kindred Goods Inc. &copy; 2026<br/>
            1048 Commonwealth Avenue, Suite 4B<br/>
            Boston, MA 02215
          </div>
        </div>

        {/* Directory Links */}
        <div className="lg:col-span-3 grid grid-cols-2 gap-8">
          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-widest font-mono text-[#A9824C]">Directory</h4>
            <ul className="space-y-2 text-sm text-[#A9B1A6]">
              <li><button onClick={() => navigateTo('shop')} className="hover:text-white transition-colors text-left">Shop Collection</button></li>
              <li><button onClick={() => navigateTo('impact')} className="hover:text-white transition-colors text-left">Our Impact</button></li>
              <li><button onClick={() => navigateTo('referral')} className="hover:text-white transition-colors text-left">Referral Program</button></li>
              <li><button onClick={() => navigateTo('reports')} className="hover:text-white transition-colors text-left font-mono text-xs">Admin Reports</button></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-widest font-mono text-[#A9824C]">Company</h4>
            <ul className="space-y-2 text-sm text-[#A9B1A6]">
              <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">FAQ</a></li>
              <li><a href="#terms" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#privacy" className="hover:text-white transition-colors">Privacy Policy</a></li>
            </ul>
          </div>
        </div>

        {/* Dynamic Interactive Forms (Newsletter & Contact) */}
        <div className="lg:col-span-5 space-y-8">
          {/* Newsletter Form */}
          <div className="space-y-3">
            <h4 className="text-xs uppercase tracking-widest font-mono text-[#A9824C]">Join the Circle</h4>
            <p className="text-sm text-[#A9B1A6]">Weekly dispatches of new curated items and donation impact statements.</p>
            
            {emailSubscribed ? (
              <div className="text-sm text-accent-forest bg-[#3E5943]/20 border border-[#3E5943]/30 px-4 py-2 rounded-md font-medium text-[#ECEBE6]">
                Welcome. You are now subscribed.
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="flex border-b border-[#5C6659] pb-2 focus-within:border-white transition-colors">
                <input 
                  type="email"
                  required
                  placeholder="Your email address"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="bg-transparent border-none text-white w-full text-sm placeholder-[#5C6659] focus:outline-none focus:ring-0 mr-2"
                />
                <button type="submit" className="text-[#A9B1A6] hover:text-white transition-colors active-press">
                  <ArrowRight className="w-5 h-5" />
                </button>
              </form>
            )}
          </div>

          {/* Inline Contact Form */}
          <div className="space-y-3 border-t border-[#5C6659]/30 pt-6">
            <h4 className="text-xs uppercase tracking-widest font-mono text-[#A9824C]">Send a Message</h4>
            {formSubmitted ? (
              <div className="text-sm bg-accent-forest/20 border border-accent-forest/30 text-white px-4 py-3 rounded-md transition-all duration-300">
                🌿 Thanks — we'll be in touch soon.
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <input 
                    type="text"
                    required
                    placeholder="Name"
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    className="w-full bg-[#20281F]/50 border border-[#5C6659]/50 rounded-md px-3 py-2 text-sm text-white placeholder-[#5C6659] focus:outline-none focus:border-[#A9824C] transition-colors"
                  />
                  <input 
                    type="email"
                    required
                    placeholder="Email"
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    className="w-full bg-[#20281F]/50 border border-[#5C6659]/50 rounded-md px-3 py-2 text-sm text-white placeholder-[#5C6659] focus:outline-none focus:border-[#A9824C] transition-colors"
                  />
                </div>
                <textarea 
                  required
                  rows="2"
                  placeholder="How can we help?"
                  value={contactForm.message}
                  onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                  className="w-full bg-[#20281F]/50 border border-[#5C6659]/50 rounded-md px-3 py-2 text-sm text-white placeholder-[#5C6659] focus:outline-none focus:border-[#A9824C] transition-colors resize-none"
                />
                <button 
                  type="submit"
                  className="w-full text-xs font-mono uppercase tracking-widest bg-accent-forest hover:bg-accent-forest-hover active-press text-white font-medium py-2.5 px-4 rounded-md transition-colors"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>

      </div>
    </footer>
  );
}
