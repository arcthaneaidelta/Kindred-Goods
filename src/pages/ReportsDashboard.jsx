import React, { useState } from 'react';
import { TrendingUp, AlertTriangle, Package, ShoppingCart, Percent, Heart, DollarSign } from 'lucide-react';
import { mockDashboardData, mockRecentOrders, mockProducts } from '../data/mockData';

export default function ReportsDashboard() {
  const [timeframe, setTimeframe] = useState('weekly'); // daily | weekly | monthly
  
  const data = mockDashboardData[timeframe];
  const recentOrders = mockRecentOrders;
  
  // Find low-stock items from catalog (stock <= 10)
  const lowStockProducts = mockProducts.filter(p => p.stock <= 10).slice(0, 4);

  // Custom SVG Sparkline Path Generator
  const generateSparklinePath = (points, width = 120, height = 40) => {
    if (!points || points.length === 0) return "";
    const maxVal = Math.max(...points);
    const minVal = Math.min(...points);
    const range = maxVal - minVal || 1;
    
    return points.map((p, idx) => {
      const x = (idx / (points.length - 1)) * width;
      const y = height - ((p - minVal) / range) * height + 2; // pad top
      return `${idx === 0 ? 'M' : 'L'} ${x} ${y}`;
    }).join(' ');
  };

  // Custom Chart Points Generator (main chart area)
  const generateChartPoints = (chartData, width = 600, height = 200) => {
    if (!chartData || chartData.length === 0) return { path: "", area: "" };
    const values = chartData.map(d => d.value);
    const maxVal = Math.max(...values) * 1.1; // 10% breathing room
    
    const points = chartData.map((d, idx) => {
      const x = (idx / (chartData.length - 1)) * (width - 80) + 40;
      const y = height - (d.value / maxVal) * (height - 60) - 30;
      return { x, y, label: d.label, val: d.value };
    });

    const path = points.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
    const area = `${path} L ${points[points.length - 1].x} ${height - 30} L ${points[0].x} ${height - 30} Z`;

    return { path, area, points };
  };

  const chartWidth = 600;
  const chartHeight = 220;
  const { path: linePath, area: areaPath, points: chartPoints } = generateChartPoints(data.salesChart, chartWidth, chartHeight);

  return (
    <div className="max-w-[1200px] mx-auto px-4 md:px-8 pt-24 pb-16 space-y-8 font-sans">
      
      {/* Page Header with Timeframe Toggles */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pt-8 border-b border-line pb-6">
        <div className="space-y-2">
          <div className="inline-flex items-center space-x-2 text-accent-slate font-mono text-xs uppercase tracking-wider">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Store Operations View</span>
          </div>
          <h1 className="text-3xl font-serif text-ink-primary">Reports Dashboard</h1>
          <p className="text-xs text-ink-muted">Month-end allocations, gross earnings, and catalog stock status.</p>
        </div>

        {/* Daily/Weekly/Monthly Toggle buttons */}
        <div className="flex bg-bg-elevated border border-line rounded-lg p-1 self-start font-mono text-xs uppercase tracking-wider">
          {['daily', 'weekly', 'monthly'].map((tf) => (
            <button
              key={tf}
              onClick={() => setTimeframe(tf)}
              className={`px-4 py-2 rounded-md font-bold transition-all active-press ${
                timeframe === tf
                  ? 'bg-accent-slate text-white'
                  : 'text-ink-muted hover:text-ink-primary'
              }`}
            >
              {tf}
            </button>
          ))}
        </div>
      </div>

      {/* 1. Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {[
          { label: "Gross Sales", val: `$${data.grossSales.toFixed(2)}`, trend: "+12.4%", color: "text-ink-primary", icon: DollarSign },
          { label: "Net Sales", val: `$${data.netSales.toFixed(2)}`, trend: "+11.8%", color: "text-accent-forest", icon: DollarSign },
          { label: "Tax Collected", val: `$${data.taxCollected.toFixed(2)}`, trend: "+8.2%", color: "text-ink-muted", icon: Percent },
          { label: "Order Volume", val: data.orderVolume, trend: "+14.1%", color: "text-accent-slate", icon: ShoppingCart },
          { label: "Charity Payouts", val: `$${data.charityPayout.toFixed(2)}`, trend: "+15.0%", color: "text-accent-gold", icon: Heart }
        ].map((card, idx) => (
          <div key={idx} className="bg-bg-elevated border border-line rounded-xl p-5 relative overflow-hidden flex flex-col justify-between h-36">
            
            {/* Background Sparkline for visual depth */}
            <div className="absolute bottom-0 left-0 right-0 h-10 opacity-15 pointer-events-none">
              <svg width="100%" height="100%" viewBox="0 0 120 40" preserveAspectRatio="none" className="overflow-visible">
                <path 
                  d={generateSparklinePath(data.sparkline)} 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="2.5"
                  className={card.color}
                />
              </svg>
            </div>

            <div className="flex justify-between items-start z-10">
              <span className="text-[10px] uppercase tracking-widest font-mono text-ink-muted font-bold">{card.label}</span>
              <card.icon className={`w-3.5 h-3.5 ${card.color}`} />
            </div>

            <div className="space-y-1 z-10">
              <div className={`font-mono text-xl font-bold tracking-tight ${card.color}`}>{card.val}</div>
              <div className="flex items-center space-x-1">
                <span className="text-[9px] font-mono text-accent-forest font-bold">{card.trend}</span>
                <span className="text-[9px] text-ink-muted">vs prev period</span>
              </div>
            </div>
            
          </div>
        ))}
      </div>

      {/* 2. Main Sales Chart & Charity Split Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Sales Chart Card */}
        <div className="lg:col-span-7 bg-bg-elevated border border-line rounded-xl p-6 space-y-4">
          <div className="flex justify-between items-center pb-2 border-b border-line/40">
            <h3 className="text-xs font-mono uppercase tracking-widest text-ink-primary font-bold">Sales Curve</h3>
            <span className="text-[10px] font-mono text-accent-forest font-semibold uppercase">Real-time update</span>
          </div>

          {/* Custom SVG Line Chart */}
          <div className="w-full overflow-hidden">
            <svg 
              viewBox={`0 0 ${chartWidth} ${chartHeight}`} 
              className="w-full h-auto overflow-visible select-none"
            >
              <defs>
                <linearGradient id="chartAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#5E7080" stopOpacity="0.18" />
                  <stop offset="100%" stopColor="#5E7080" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Gridlines */}
              <line x1="40" y1="30" x2={chartWidth - 40} y2="30" stroke="#E6E4DD" strokeWidth="1" strokeDasharray="4 4" />
              <line x1="40" y1="95" x2={chartWidth - 40} y2="95" stroke="#E6E4DD" strokeWidth="1" strokeDasharray="4 4" />
              <line x1="40" y1="160" x2={chartWidth - 40} y2="160" stroke="#E6E4DD" strokeWidth="1" strokeDasharray="4 4" />
              <line x1="40" y1={chartHeight - 30} x2={chartWidth - 40} y2={chartHeight - 30} stroke="#DCDACF" strokeWidth="1" />

              {/* Area path */}
              <path d={areaPath} fill="url(#chartAreaGrad)" />

              {/* Line path */}
              <path d={linePath} fill="none" stroke="#5E7080" strokeWidth="2.5" strokeLinecap="round" />

              {/* Data points */}
              {chartPoints.map((pt, idx) => (
                <g key={idx} className="group cursor-pointer">
                  <circle 
                    cx={pt.x} 
                    cy={pt.y} 
                    r="4" 
                    fill="#FFFFFF" 
                    stroke="#5E7080" 
                    strokeWidth="2.5"
                    className="hover:r-6 transition-all"
                  />
                  {/* Tooltip labels */}
                  <text 
                    x={pt.x} 
                    y={pt.y - 12} 
                    textAnchor="middle" 
                    className="font-mono text-[9px] font-bold text-ink-primary fill-ink-primary"
                  >
                    ${pt.val}
                  </text>
                  
                  {/* Axis Label */}
                  <text 
                    x={pt.x} 
                    y={chartHeight - 12} 
                    textAnchor="middle" 
                    className="font-mono text-[9px] fill-ink-muted text-ink-muted"
                  >
                    {pt.label}
                  </text>
                </g>
              ))}
            </svg>
          </div>
        </div>

        {/* Charity Payout Breakdown Table */}
        <div className="lg:col-span-5 bg-bg-elevated border border-line rounded-xl p-6 space-y-4">
          <div className="flex justify-between items-center pb-2 border-b border-line/40">
            <h3 className="text-xs font-mono uppercase tracking-widest text-ink-primary font-bold">Month-End Charity Payouts</h3>
            <span className="text-[10px] font-mono text-accent-gold font-bold uppercase">{timeframe} Ledger</span>
          </div>

          <div className="max-h-48 overflow-y-auto pr-1">
            <table className="w-full text-left text-xs font-mono">
              <thead>
                <tr className="border-b border-line pb-1 text-ink-muted text-[10px] uppercase font-bold">
                  <th className="pb-2">Charity</th>
                  <th className="pb-2 text-center">Orders</th>
                  <th className="pb-2 text-right">Payout Owed</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line/45 text-ink-primary">
                {data.charityPayouts.map((row, idx) => (
                  <tr key={idx} className="hover:bg-bg-primary/25 transition-colors">
                    <td className="py-2.5 font-sans font-medium text-ink-primary truncate max-w-[140px]">
                      {row.name}
                    </td>
                    <td className="text-center text-ink-muted">{row.orders}</td>
                    <td className="text-right text-accent-gold font-bold">${row.amount.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>

      {/* 3. Stock Status & Open Orders Operations split */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Low Stock Warning Panel (WordPress All Import sync warnings) */}
        <div className="bg-bg-elevated border border-line rounded-xl p-6 space-y-4">
          <div className="flex justify-between items-center pb-2 border-b border-line/45">
            <div className="flex items-center space-x-2">
              <AlertTriangle className="w-4 h-4 text-accent-gold" />
              <h3 className="text-xs font-mono uppercase tracking-widest text-ink-primary font-bold">Low Stock Warning</h3>
            </div>
            <span className="text-[9px] font-mono bg-accent-gold/10 text-accent-gold border border-accent-gold/15 py-0.5 px-2 rounded">
              Needs Sync
            </span>
          </div>

          <div className="space-y-3">
            {lowStockProducts.map((p) => (
              <div key={p.id} className="flex items-center justify-between text-xs border-b border-line/35 pb-2 last:border-0 last:pb-0">
                <div className="flex items-center space-x-3">
                  <img src={p.image} alt="" className="w-8 h-8 rounded object-cover bg-bg-primary border border-line" />
                  <div>
                    <h4 className="font-sans font-medium text-ink-primary truncate max-w-[160px] sm:max-w-[200px]">{p.name}</h4>
                    <span className="font-mono text-[9px] text-ink-muted">SKU: KG-{p.id}902</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="font-mono text-xs text-red-600 font-bold">{p.stock} units left</span>
                  <p className="text-[9px] text-ink-muted font-mono">WP All Import: Locked</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Open Orders Pending Payout Allocation */}
        <div className="bg-bg-elevated border border-line rounded-xl p-6 space-y-4">
          <div className="flex justify-between items-center pb-2 border-b border-line/45">
            <div className="flex items-center space-x-2">
              <Package className="w-4 h-4 text-accent-slate" />
              <h3 className="text-xs font-mono uppercase tracking-widest text-ink-primary font-bold">Pending Fulfillment</h3>
            </div>
            <span className="text-[9px] font-mono bg-accent-slate/10 text-accent-slate border border-accent-slate/15 py-0.5 px-2 rounded">
              4 Orders Open
            </span>
          </div>

          <div className="space-y-3">
            {recentOrders.map((ord) => (
              <div key={ord.id} className="flex items-center justify-between text-xs border-b border-line/35 pb-2 last:border-0 last:pb-0">
                <div>
                  <div className="flex items-center space-x-1.5">
                    <span className="font-mono font-bold text-ink-primary">{ord.id}</span>
                    <span className="font-sans font-medium text-ink-muted">• {ord.customer}</span>
                  </div>
                  <span className="text-[9px] font-mono text-accent-gold truncate max-w-[180px] block">
                    Gives to: {ord.charity}
                  </span>
                </div>
                <div className="text-right">
                  <span className="font-mono text-xs font-semibold">${ord.total.toFixed(2)}</span>
                  <span className="block text-[9px] font-mono text-accent-slate">{ord.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
