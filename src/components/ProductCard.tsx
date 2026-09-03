import React from 'react';
import { Product } from '../types';
import { getProductWhatsAppUrl } from '../utils/whatsapp';
import { useLanguage } from '../context/LanguageContext';
import { ArrowRight, MessageCircle, FileText, Sparkles } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
  onRequestQuote: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onSelect,
  onRequestQuote,
}) => {
  const { language, t } = useLanguage();
  const isMr = language === 'mr';
  const whatsappUrl = getProductWhatsAppUrl(product.name);

  return (
    <div className="group bg-white rounded-2xl border border-[#E8E2CC] overflow-hidden flex flex-col hover:border-[#5FAE3B]/50 hover:shadow-xl transition-all duration-300">
      {/* Product Image Container */}
      <div 
        onClick={() => onSelect(product)}
        className="relative aspect-4/3 bg-[#F7F5E9] overflow-hidden cursor-pointer"
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
        />

        {/* Category Pill */}
        <div className="absolute top-3 left-3 z-10">
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-[#174A25]/90 text-white backdrop-blur-sm shadow-sm">
            {product.categoryLabel}
          </span>
        </div>

        {/* Featured / Popular Badge */}
        {product.featured && (
          <div className="absolute top-3 right-3 z-10">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-[#D5A928] text-[#174A25] shadow-sm">
              <Sparkles className="w-3 h-3" />
              {isMr ? 'प्रमुख उत्पादन' : 'Featured'}
            </span>
          </div>
        )}

        {/* Overlay hover effect */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
          <span className="text-white text-xs font-medium flex items-center gap-1">
            {isMr ? 'तपशील पाहण्यासाठी क्लिक करा' : 'Click to view specifications'} <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>

      {/* Content Container */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
        <div>
          {/* Title & Raw ingredient */}
          <div className="cursor-pointer" onClick={() => onSelect(product)}>
            <h3 className="text-xl font-bold font-display text-[#174A25] group-hover:text-[#286B35] transition-colors line-clamp-1">
              {product.name}
            </h3>
            <p className="text-xs text-[#286B35] font-medium mt-0.5">
              {isMr ? 'शेतमाल:' : 'Source:'} {product.rawIngredient}
            </p>
          </div>

          {/* Short Description */}
          <p className="text-sm text-[#1F2922]/75 mt-2.5 line-clamp-2 leading-relaxed">
            {product.shortDescription}
          </p>

          {/* Available Formats Chips */}
          <div className="mt-4 pt-3 border-t border-[#E8E2CC]/60">
            <span className="text-[11px] font-semibold text-[#1F2922]/60 uppercase tracking-wider block mb-1.5">
              {t('prod_available_formats')}:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {product.availableFormats.slice(0, 2).map((fmt, i) => (
                <span 
                  key={i} 
                  className="inline-block text-xs bg-[#F7F5E9] text-[#174A25] px-2.5 py-0.5 rounded-md border border-[#E8E2CC] font-medium"
                >
                  {fmt}
                </span>
              ))}
              {product.availableFormats.length > 2 && (
                <span className="inline-block text-xs bg-[#F7F5E9] text-[#1F2922]/60 px-2 py-0.5 rounded-md border border-[#E8E2CC]">
                  +{product.availableFormats.length - 2} {isMr ? 'आणखी' : 'more'}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Pricing Notice & Actions */}
        <div className="mt-6 pt-4 border-t border-[#E8E2CC]">
          <div className="flex items-center justify-between mb-3">
            <div>
              <span className="text-[11px] uppercase tracking-wider text-[#1F2922]/60 block font-medium">
                {isMr ? 'दर / किंमत' : 'Pricing'}
              </span>
              <span className="text-sm font-bold text-[#174A25] flex items-center gap-1">
                {isMr ? 'दर विचारणा करा' : 'Request Price'}
                <span className="text-[10px] font-normal text-[#1F2922]/60">({isMr ? 'घाऊक' : 'Bulk / Custom'})</span>
              </span>
            </div>

            {/* Quick WhatsApp Inquiry */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#174A25] bg-[#5FAE3B]/15 hover:bg-[#5FAE3B]/25 px-2.5 py-1.5 rounded-lg transition-colors"
              title="Inquire via WhatsApp"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#286B35]" />
              {isMr ? 'व्हॉट्सअ‍ॅप' : 'WhatsApp'}
            </a>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onSelect(product)}
              className="w-full py-2.5 px-3 rounded-xl border border-[#174A25]/20 text-[#174A25] hover:bg-[#F7F5E9] text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" />
              {isMr ? 'तपशील' : 'View Product'}
            </button>
            <button
              type="button"
              onClick={() => onRequestQuote(product)}
              className="w-full py-2.5 px-3 rounded-xl bg-[#174A25] text-white hover:bg-[#286B35] text-xs font-semibold transition-colors shadow-sm flex items-center justify-center gap-1.5 cursor-pointer"
            >
              {t('prod_req_quote')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
