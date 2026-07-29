import React, { useState } from 'react';
import { Users, DollarSign, Award, CheckCircle, ArrowRight, Loader2, Sparkles } from 'lucide-react';
import { mockReferrals } from '../data/mockData';

export default function ReferralProgram() {
  const [referrals, setReferrals] = useState(mockReferrals);
  
  // Payout request states
  const [requestStatus, setRequestStatus] = useState('idle'); // idle | loading | success
  const [pendingAmount, setPendingAmount] = useState(13.60);
  const [paidOutAmount, setPaidOutAmount] = useState(72.20);
  
  const handleRequestPayout = () => {
    if (pendingAmount === 0) return;
    
    setRequestStatus('loading');
    
    // Simulate server request delay
    setTimeout(() => {
      setRequestStatus('success');
      
      // Update values to simulate transfer approval
      setTimeout(() => {
        setPaidOutAmount(p => p + pendingAmount);
        setPendingAmount(0);
        
        // Update Amelia's status in the list to "Approved"
        setReferrals(prev => 
          prev.map(r => r.id === 'ref-1002' ? { ...r, status: 'Approved' } : r)
        );
        
        setRequestStatus('idle');
      }, 2000);
    }, 1200);
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 md:px-8 pt-24 pb-16 space-y-12">
      
      {/* Editorial Header */}
      <div className="space-y-3 pt-8">
        <div className="inline-flex items-center space-x-2 text-accent-slate font-mono text-xs uppercase tracking-wider">
          <span>Ambassador Hub</span>
          <span>•</span>
          <span>AffiliateWP Integration</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-serif text-ink-primary">Referral Program</h1>
        <p className="text-sm text-ink-muted max-w-lg leading-relaxed">
          Introduce Kindred Goods to your community. As an ambassador, you earn commissions on referred sales, aligning retail commerce with real-world impact.
        </p>
      </div>

      {/* 1. Slate Explainer Steps */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { step: "01", title: "Join & Share", desc: "Access custom referral links for products, categories, or the homepage directly from your dashboard." },
          { step: "02", title: "Track Purchases", desc: "When a customer visits via your link and checks out, AffiliateWP logs the order and commissions." },
          { step: "03", title: "Clear Commission", desc: "Receive transparent payouts monthly. Request instant payouts directly once you reach $10 in cleared rewards." }
        ].map((item, idx) => (
          <div key={idx} className="bg-bg-elevated border border-line p-6 rounded-xl space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold text-accent-slate uppercase tracking-widest">Step {item.step}</span>
              <div className="w-2 h-2 rounded-full bg-accent-slate" />
            </div>
            <div className="space-y-2">
              <h3 className="text-md font-semibold text-ink-primary">{item.title}</h3>
              <p className="text-xs text-ink-muted leading-relaxed">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* 2. Mock Affiliate Dashboard */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-4">
        
        {/* Left Side: Summary Cards & Request Payout */}
        <div className="lg:col-span-4 space-y-6">
          
          <div className="bg-bg-elevated border border-line rounded-xl p-6 space-y-6">
            <h3 className="text-xs font-mono uppercase tracking-widest text-accent-slate font-bold">Earnings Summary</h3>
            
            <div className="space-y-4">
              
              {/* Stat 1 */}
              <div className="flex items-center justify-between border-b border-line/45 pb-3">
                <div className="flex items-center space-x-2 text-ink-muted">
                  <Users className="w-4 h-4 text-accent-slate" />
                  <span className="text-xs">Total Referrals</span>
                </div>
                <span className="font-mono text-sm font-bold text-ink-primary">7 Members</span>
              </div>

              {/* Stat 2 */}
              <div className="flex items-center justify-between border-b border-line/45 pb-3">
                <div className="flex items-center space-x-2 text-ink-muted">
                  <DollarSign className="w-4 h-4 text-accent-slate" />
                  <span className="text-xs font-medium">Pending Commission</span>
                </div>
                <span className="font-mono text-lg font-bold text-accent-slate">${pendingAmount.toFixed(2)}</span>
              </div>

              {/* Stat 3 */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2 text-ink-muted">
                  <Award className="w-4 h-4 text-accent-slate" />
                  <span className="text-xs">Paid Out (Lifetime)</span>
                </div>
                <span className="font-mono text-sm font-bold text-ink-primary">${paidOutAmount.toFixed(2)}</span>
              </div>

            </div>

            {/* Payout Action Button */}
            {requestStatus === 'idle' && (
              <button
                onClick={handleRequestPayout}
                disabled={pendingAmount === 0}
                className={`w-full py-3 px-4 rounded-lg font-mono text-xs uppercase tracking-wider font-bold transition-all text-center flex items-center justify-center space-x-2 active-press ${
                  pendingAmount > 0
                    ? 'bg-accent-slate hover:bg-slate-700 text-white shadow-md shadow-accent-slate/15'
                    : 'bg-bg-primary border border-line text-ink-muted cursor-not-allowed'
                }`}
              >
                <span>Request Payout</span>
              </button>
            )}

            {requestStatus === 'loading' && (
              <div className="w-full bg-accent-slate/10 border border-accent-slate/20 text-accent-slate py-3 px-4 rounded-lg font-mono text-xs uppercase tracking-wider font-bold flex items-center justify-center space-x-2">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Processing Request...</span>
              </div>
            )}

            {requestStatus === 'success' && (
              <div className="w-full bg-accent-forest/10 border border-accent-forest/30 text-accent-forest py-3 px-4 rounded-lg font-mono text-xs uppercase tracking-wider font-bold flex items-center justify-center space-x-2 animate-pulse">
                <CheckCircle className="w-4 h-4" />
                <span>Payout Requested</span>
              </div>
            )}

          </div>

          {/* Marketing share banner */}
          <div className="bg-accent-slate/5 border border-accent-slate/20 rounded-xl p-5 text-center space-y-3">
            <Sparkles className="w-5 h-5 text-accent-slate mx-auto" />
            <h4 className="text-xs font-bold text-ink-primary">Need promotional assets?</h4>
            <p className="text-[11px] text-ink-muted leading-relaxed">Download social graphics and product mockups pre-configured with your partner tokens.</p>
            <button className="text-xs font-mono uppercase font-bold text-accent-slate hover:underline flex items-center space-x-1 mx-auto active-press">
              <span>Media Kit</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>

        </div>

        {/* Right Side: Referrals Ledger */}
        <div className="lg:col-span-8 bg-bg-elevated border border-line rounded-xl p-6 space-y-6">
          <h3 className="text-xs font-mono uppercase tracking-widest text-ink-muted font-bold">Referral Ledger</h3>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-line pb-2 font-mono text-ink-muted uppercase text-[10px] tracking-wider">
                  <th className="py-2.5">Referral ID</th>
                  <th>Customer</th>
                  <th>Date</th>
                  <th>Order Value</th>
                  <th>Commission</th>
                  <th className="text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line/45 font-mono text-ink-primary">
                {referrals.map((ref) => (
                  <tr key={ref.id} className="hover:bg-bg-primary/20 transition-colors">
                    <td className="py-3 font-semibold text-ink-muted">{ref.id}</td>
                    <td className="font-sans font-medium">{ref.customer}</td>
                    <td className="text-ink-muted">{ref.date}</td>
                    <td>${ref.orderValue.toFixed(2)}</td>
                    <td className="text-accent-slate font-bold">${ref.commission.toFixed(2)}</td>
                    <td className="text-right">
                      <span className={`inline-block px-2.5 py-1 rounded text-[10px] uppercase font-bold tracking-wider ${
                        ref.status === 'Paid'
                          ? 'bg-accent-forest/10 text-accent-forest border border-accent-forest/15'
                          : ref.status === 'Approved'
                          ? 'bg-[#5E7080]/15 text-[#5E7080] border border-[#5E7080]/20'
                          : 'bg-accent-gold/10 text-accent-gold border border-accent-gold/15'
                      }`}>
                        {ref.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>

    </div>
  );
}
