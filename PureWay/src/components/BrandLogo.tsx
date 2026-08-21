import React from 'react';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'dark',
  size = 'md',
  showTagline = false
}) => {
  const isLight = variant === 'light';
  
  const iconSizes = {
    sm: 'w-7 h-7',
    md: 'w-9 h-9',
    lg: 'w-12 h-12'
  };

  const textSizes = {
    sm: 'text-lg',
    md: 'text-2xl',
    lg: 'text-3xl'
  };

  return (
    <div className="flex items-center gap-2.5 group cursor-pointer select-none">
      {/* Emblem SVG: Stylized Sun & Dehydrated Natural Leaf */}
      <div className={`relative flex items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105 ${
        isLight ? 'bg-white/10 text-white border border-white/20' : 'bg-[#174A25] text-white shadow-sm'
      } ${iconSizes[size]}`}>
        <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-4/5 h-4/5">
          {/* Sun rays representing natural solar & controlled dehydration */}
          <path d="M18 3V6M18 30V33M3 18H6M30 18H33M7.4 7.4L9.5 9.5M26.5 26.5L28.6 28.6M7.4 28.6L9.5 26.5M26.5 9.5L28.6 7.4" 
                stroke="#D5A928" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
          {/* Natural Leaf motif */}
          <path d="M18 10C13 10 11 15 11 20C11 25 15 27 18 27C21 27 25 25 25 20C25 14 20 10 18 10Z" 
                fill="#5FAE3B" />
          <path d="M18 12V25M18 16C15 17 14 19 14 20M18 19C21 20 22 22 22 23" 
                stroke="#174A25" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </div>

      {/* Brand Typography */}
      <div className="flex flex-col">
        <div className="flex items-center">
          <span className={`font-display font-bold tracking-tight leading-none ${
            isLight ? 'text-white' : 'text-[#174A25]'
          } ${textSizes[size]}`}>
            Pure<span className="text-[#5FAE3B]">Way</span>
          </span>
        </div>
        
        {showTagline ? (
          <span className={`text-[10px] uppercase tracking-wider font-semibold mt-0.5 ${
            isLight ? 'text-white/75' : 'text-[#286B35]'
          }`}>
            Natural Goodness, Purely Preserved
          </span>
        ) : (
          <span className={`text-[9px] uppercase tracking-widest font-semibold mt-0.5 ${
            isLight ? 'text-white/60' : 'text-[#286B35]/80'
          }`}>
            Dehydrated Foods • Baramati
          </span>
        )}
      </div>
    </div>
  );
};
