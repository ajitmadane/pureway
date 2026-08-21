import React from 'react';
import { Leaf, ShieldCheck, HeartPulse, MapPin } from 'lucide-react';

export const TrustStrip: React.FC = () => {
  const trustItems = [
    {
      icon: Leaf,
      title: '100% Natural',
      subtitle: 'No Preservatives • No Additives',
      badge: 'Purity First'
    },
    {
      icon: ShieldCheck,
      title: 'Premium Quality',
      subtitle: 'Carefully Selected & Processed',
      badge: 'Batch Inspected'
    },
    {
      icon: HeartPulse,
      title: 'Rich in Nutrients',
      subtitle: 'Healthy Choice for You & Your Family',
      badge: 'Naturally Dried'
    },
    {
      icon: MapPin,
      title: 'Baramati, Pune',
      subtitle: 'Maharashtra, India',
      badge: 'Direct Farm Hub'
    }
  ];

  return (
    <section className="relative z-20 -mt-10 sm:-mt-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-white rounded-2xl shadow-xl shadow-black/5 border border-[#E8E2CC] p-4 sm:p-6 lg:p-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 divide-y sm:divide-y-0 sm:divide-x divide-[#E8E2CC]/80">
          {trustItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div 
                key={idx} 
                className={`flex items-start gap-4 pt-4 sm:pt-0 ${idx > 0 ? 'sm:pl-6 lg:pl-8' : ''}`}
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-[#F7F5E9] border border-[#E8E2CC] flex items-center justify-center text-[#174A25]">
                  <Icon className="w-6 h-6 text-[#286B35]" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-bold text-[#174A25] font-display">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-[#1F2922]/70 mt-0.5 leading-snug">
                    {item.subtitle}
                  </p>
                  <span className="inline-block mt-1.5 text-[11px] font-semibold text-[#5FAE3B] uppercase tracking-wide">
                    {item.badge}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
