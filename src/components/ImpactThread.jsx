import React, { useState, useEffect, useRef } from 'react';
import { ShoppingBag, Heart, Handshake, Sparkles, HelpCircle } from 'lucide-react';

export default function ImpactThread({ isHomeActive }) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('hero');
  const [positions, setPositions] = useState({
    hero: 100,
    featured: 800,
    howItWorks: 1500,
    stats: 2200,
    teaser: 2900,
    footer: 3600
  });

  const threadRef = useRef(null);

  // Measure sections on scroll or resize
  const measureSections = () => {
    if (!isHomeActive) return;

    const sections = [
      { id: 'hero', name: 'hero' },
      { id: 'featured-products', name: 'featured' },
      { id: 'how-giving-works', name: 'howItWorks' },
      { id: 'impact-stats', name: 'stats' },
      { id: 'affiliate-teaser', name: 'teaser' },
      { id: 'footer-anchor', name: 'footer' }
    ];

    const newPositions = {};
    const docScrollTop = window.scrollY || document.documentElement.scrollTop;

    sections.forEach((sec) => {
      const el = document.getElementById(sec.id);
      if (el) {
        const rect = el.getBoundingClientRect();
        // Calculate absolute position relative to the document
        newPositions[sec.name] = rect.top + docScrollTop + (rect.height / 2);
      }
    });

    if (Object.keys(newPositions).length > 0) {
      setPositions((prev) => ({ ...prev, ...newPositions }));
    }
  };

  useEffect(() => {
    if (!isHomeActive) return;

    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? window.scrollY / docHeight : 0;
      setScrollProgress(progress);

      // Find which section center we are closest to
      const docScrollTop = window.scrollY;
      const viewportCenter = docScrollTop + (window.innerHeight / 2);
      
      let closestSection = 'hero';
      let minDistance = Infinity;

      Object.entries(positions).forEach(([secName, posVal]) => {
        const dist = Math.abs(viewportCenter - posVal);
        if (dist < minDistance) {
          minDistance = dist;
          closestSection = secName;
        }
      });

      setActiveSection(closestSection);
    };

    // Initial measurement
    setTimeout(() => {
      measureSections();
      handleScroll();
    }, 500);

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', measureSections);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', measureSections);
    };
  }, [isHomeActive, positions.hero]); // re-run if positions change

  // Only render if home page is active
  if (!isHomeActive) return null;

  // Let's create path points based on positions
  // A slightly winding line down the spine
  const sortedPositions = Object.entries(positions).sort((a, b) => a[1] - b[1]);
  const startY = sortedPositions[0]?.[1] || 100;
  const endY = sortedPositions[sortedPositions.length - 1]?.[1] || 3000;
  const height = endY - startY;

  // Construct a winding path using quadratic beziers
  let pathD = `M 24 ${startY}`;
  for (let i = 1; i < sortedPositions.length; i++) {
    const prevY = sortedPositions[i-1][1];
    const currY = sortedPositions[i][1];
    const midY = (prevY + currY) / 2;
    const offset = i % 2 === 0 ? 32 : 16;
    pathD += ` Q ${offset} ${midY}, 24 ${currY}`;
  }

  // Calculate the Y coordinate of the dot based on scroll progress
  const dotY = startY + (scrollProgress * height);

  const icons = {
    hero: Sparkles,
    featured: ShoppingBag,
    howItWorks: HelpCircle,
    stats: Heart,
    teaser: Handshake,
    footer: Sparkles
  };

  return (
    <div 
      ref={threadRef}
      className="absolute top-0 bottom-0 left-[4%] sm:left-[6%] md:left-[8%] w-12 pointer-events-none z-10 hidden sm:block"
      style={{ minHeight: `${endY}px` }}
    >
      <svg 
        className="w-full h-full overflow-visible"
        fill="none"
      >
        {/* Background Grey Path */}
        <path 
          d={pathD} 
          stroke="#DCDACF" 
          strokeWidth="1.5" 
          strokeLinecap="round" 
        />
        
        {/* Animated Gold Draw Path (matches scroll) */}
        <path 
          d={pathD} 
          stroke="#A9824C" 
          strokeWidth="2" 
          strokeLinecap="round" 
          strokeDasharray="4000"
          strokeDashoffset={4000 - (scrollProgress * 4000)}
          className="transition-all duration-300 ease-out"
        />

        {/* Traveling Dot */}
        <circle 
          cx="24" 
          cy={dotY} 
          r="6" 
          fill="#A9824C" 
          className="shadow-md transition-all duration-200 ease-out"
        />
        <circle 
          cx="24" 
          cy={dotY} 
          r="12" 
          fill="none" 
          stroke="#A9824C" 
          strokeWidth="1"
          className="animate-ping"
          style={{ animationDuration: '2s' }}
        />
      </svg>

      {/* Floating Bloom Icons */}
      {sortedPositions.map(([secName, yVal]) => {
        const IconComponent = icons[secName] || Sparkles;
        const isActive = activeSection === secName;

        return (
          <div
            key={secName}
            className="absolute left-6 -translate-x-[26px] -translate-y-1/2 flex items-center justify-center"
            style={{ top: `${yVal}px` }}
          >
            <div 
              className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 border ${
                isActive 
                  ? 'bg-accent-gold text-white border-accent-gold scale-125 shadow-md shadow-accent-gold/20' 
                  : 'bg-bg-elevated text-ink-muted border-line scale-95 hover:scale-100'
              }`}
            >
              <IconComponent className="w-[18px] h-[18px]" />
            </div>
          </div>
        );
      })}
    </div>
  );
}
