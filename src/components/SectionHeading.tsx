import React from 'react';

interface SectionHeadingProps {
  badge?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  dark?: boolean;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  badge,
  title,
  subtitle,
  align = 'center',
  dark = false,
}) => {
  const isCenter = align === 'center';

  return (
    <div className={`mb-10 sm:mb-14 ${isCenter ? 'text-center max-w-3xl mx-auto' : 'max-w-2xl'}`}>
      {badge && (
        <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-3 ${
          dark 
            ? 'bg-white/10 text-[#D5A928] border border-white/10' 
            : 'bg-[#174A25]/10 text-[#174A25] border border-[#174A25]/15'
        }`}>
          <span className="w-1.5 h-1.5 rounded-full bg-[#5FAE3B]" />
          {badge}
        </div>
      )}
      
      <h2 className={`text-2xl sm:text-3xl lg:text-4xl font-display font-bold tracking-tight leading-tight ${
        dark ? 'text-white' : 'text-[#174A25]'
      }`}>
        {title}
      </h2>

      {subtitle && (
        <p className={`mt-3 text-base sm:text-lg leading-relaxed ${
          dark ? 'text-white/80' : 'text-[#1F2922]/75'
        }`}>
          {subtitle}
        </p>
      )}
    </div>
  );
};
