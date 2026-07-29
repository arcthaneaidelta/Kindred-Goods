import React, { useEffect, useState } from 'react';

export default function Preloader({ onComplete }) {
  const [isVisible, setIsVisible] = useState(true);
  const [isDrawing, setIsDrawing] = useState(false);
  const [isFadingOut, setIsFadingOut] = useState(false);

  useEffect(() => {
    // Check user preference for reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (prefersReducedMotion) {
      // Fast fade path
      const timer = setTimeout(() => {
        setIsVisible(false);
        onComplete();
      }, 400);
      return () => clearTimeout(timer);
    }

    // Standard high-fidelity path
    setIsDrawing(true);
    
    // Total animation timer (line draw + unspool + fade out)
    const fadeTimer = setTimeout(() => {
      setIsFadingOut(true);
    }, 1200);

    const completeTimer = setTimeout(() => {
      setIsVisible(false);
      onComplete();
    }, 1700);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  if (!isVisible) return null;

  return (
    <div 
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-bg-primary transition-opacity duration-500 ${
        isFadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="text-center relative">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-ink-primary select-none tracking-wide">
          Kindred Goods
        </h1>
        
        {/* Underline Drawing SVG */}
        <div className="w-48 md:w-64 h-2 mt-4 mx-auto overflow-visible relative">
          <svg 
            viewBox="0 0 200 10" 
            className="w-full h-full overflow-visible"
            fill="none"
          >
            <path 
              d="M 10,5 Q 100,8 190,5" 
              stroke="#A9824C" 
              strokeWidth="2.5" 
              strokeLinecap="round"
              className={`transition-all duration-[1100ms] ease-out ${
                isDrawing ? 'draw-active' : 'draw-inactive'
              }`}
              style={{
                strokeDasharray: 200,
                strokeDashoffset: isDrawing ? 0 : 200,
              }}
            />
          </svg>
        </div>
        
        <p className="text-xs font-mono uppercase tracking-widest text-accent-gold mt-6 opacity-0 animate-fade-in" style={{ animationDelay: '0.4s', animationFillMode: 'forwards' }}>
          give-back marketplace
        </p>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(4px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fadeIn 0.8s cubic-bezier(0.16, 1, 0.3, 1);
        }
      `}</style>
    </div>
  );
}
