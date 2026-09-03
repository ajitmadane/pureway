import React from 'react';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showTagline?: boolean;
  showTextBeside?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'dark',
  size = 'md',
  showTagline = false,
  showTextBeside = true,
}) => {
  const isLight = variant === 'light';

  const badgeSizes = {
    sm: 'w-10 h-10',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
    xl: 'w-24 h-24'
  };

  const textSizes = {
    sm: 'text-lg',
    md: 'text-2xl',
    lg: 'text-3xl',
    xl: 'text-4xl'
  };

  return (
    <div className="flex items-center gap-3 group cursor-pointer select-none">
      {/* Authentic Circular PureWay Emblem SVG */}
      <div className={`relative flex-shrink-0 rounded-full transition-transform duration-300 group-hover:scale-105 shadow-sm overflow-hidden ${badgeSizes[size]}`}>
        <svg 
          viewBox="0 0 200 200" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          {/* Circular Badge Background */}
          <circle cx="100" cy="100" r="98" fill="#FFFFFF" />
          <circle cx="100" cy="100" r="96" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="3" />

          {/* Top Green Arc Frame */}
          <path 
            d="M 50 88 A 54 54 0 0 1 150 88" 
            fill="none" 
            stroke="#0D4B26" 
            strokeWidth="4" 
            strokeLinecap="round" 
          />

          {/* Sun Rays */}
          <line x1="100" y1="44" x2="100" y2="24" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
          <line x1="88" y1="47" x2="77" y2="30" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
          <line x1="112" y1="47" x2="123" y2="30" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
          <line x1="77" y1="56" x2="60" y2="43" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
          <line x1="123" y1="56" x2="140" y2="43" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
          <line x1="68" y1="69" x2="48" y2="61" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
          <line x1="132" y1="69" x2="152" y2="61" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />

          {/* Golden Sun */}
          <path 
            d="M 76 74 A 24 24 0 0 1 124 74 Z" 
            fill="#F59E0B" 
          />

          {/* Left Leaf (Light Green) */}
          <path 
            d="M 99 104 C 95 82 72 68 56 70 C 50 84 56 106 99 104 Z" 
            fill="#7CB342" 
          />
          <path 
            d="M 99 104 C 84 92 68 82 56 70" 
            stroke="#558B2F" 
            strokeWidth="1.5" 
            strokeLinecap="round" 
          />

          {/* Right Leaf (Dark Forest Green) */}
          <path 
            d="M 101 104 C 105 82 128 68 144 70 C 150 84 144 106 101 104 Z" 
            fill="#0D4B26" 
          />
          <path 
            d="M 101 104 C 116 92 132 82 144 70" 
            stroke="#1B5E20" 
            strokeWidth="1.5" 
            strokeLinecap="round" 
          />

          {/* Ground Swoop Curve */}
          <path 
            d="M 40 102 C 60 96 85 96 100 105 C 115 96 140 96 160 102 C 140 98 115 99 100 108 C 85 99 60 98 40 102 Z" 
            fill="#0D4B26" 
          />

          {/* PureWay Main Serif Typography */}
          <text 
            x="100" 
            y="146" 
            textAnchor="middle" 
            fontFamily="'Playfair Display', Georgia, serif" 
            fontWeight="bold" 
            fontSize="36" 
            fill="#0B3E1F"
            letterSpacing="-0.5"
          >
            PureWay
          </text>

          {/* Bottom Accent Lines */}
          <line x1="38" y1="160" x2="86" y2="160" stroke="#7CB342" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="114" y1="160" x2="162" y2="160" stroke="#7CB342" strokeWidth="2.5" strokeLinecap="round" />

          {/* Small Bottom Center Leaves */}
          <path 
            d="M 100 160 C 96 153 88 153 87 160 C 88 167 96 167 100 160 Z" 
            fill="#7CB342" 
          />
          <path 
            d="M 100 160 C 104 153 112 153 113 160 C 112 167 104 167 100 160 Z" 
            fill="#0D4B26" 
          />
        </svg>
      </div>

      {/* Optional Brand Typography beside logo */}
      {showTextBeside && (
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
              isLight ? 'text-white/80' : 'text-[#286B35]'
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
      )}
    </div>
  );
};
