import React from 'react';
import { PageRoute } from '../types';
import { BUSINESS_INFO } from '../data/products';
import { BrandLogo } from './BrandLogo';
import { useLanguage } from '../context/LanguageContext';
import { Phone, Mail, MapPin, Shield, Lock } from 'lucide-react';

interface FooterProps {
  onRouteChange: (route: PageRoute) => void;
  onOpenQuoteModal: () => void;
  onCategorySelect?: (categoryId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onRouteChange,
  onOpenQuoteModal,
  onCategorySelect,
}) => {
  const { language, t } = useLanguage();
  const isMr = language === 'mr';

  const handleNav = (route: PageRoute) => {
    onRouteChange(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleProductCategory = (catId: string) => {
    if (onCategorySelect) {
      onCategorySelect(catId);
    }
    handleNav('products');
  };

  return (
    <footer className="bg-[#174A25] text-white pt-16 pb-12 border-t-4 border-[#5FAE3B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 pb-12 border-b border-white/15">
          {/* Column 1: Brand & Bio */}
          <div className="space-y-4">
            <div onClick={() => handleNav('home')}>
              <BrandLogo variant="light" size="lg" showTagline={true} />
            </div>

            <p className="text-white/80 text-sm leading-relaxed">
              {t('footer_about_text')}
            </p>

            <div className="pt-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/10 text-[#D5A928] border border-white/10">
                <Shield className="w-3.5 h-3.5" />
                {isMr ? 'नैसर्गिक डिहायड्रेशन • बारामती हब' : 'Naturally Dehydrated • Baramati Hub'}
              </span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-base font-bold font-display text-white tracking-wide uppercase mb-4 text-[#D5A928]">
              {t('footer_quick_links')}
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('home')}
                  className="text-white/80 hover:text-white hover:translate-x-1 transition-all flex items-center gap-1 cursor-pointer"
                >
                  {t('nav_home')}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('about')}
                  className="text-white/80 hover:text-white hover:translate-x-1 transition-all flex items-center gap-1 cursor-pointer"
                >
                  {t('nav_about')}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('products')}
                  className="text-white/80 hover:text-white hover:translate-x-1 transition-all flex items-center gap-1 cursor-pointer"
                >
                  {t('nav_products')}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('process')}
                  className="text-white/80 hover:text-white hover:translate-x-1 transition-all flex items-center gap-1 cursor-pointer"
                >
                  {t('nav_process')}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('custom-processing')}
                  className="text-white/80 hover:text-white hover:translate-x-1 transition-all flex items-center gap-1 cursor-pointer"
                >
                  {t('nav_custom_processing')}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('b2b')}
                  className="text-white/80 hover:text-white hover:translate-x-1 transition-all flex items-center gap-1 cursor-pointer"
                >
                  {t('nav_b2b')}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('faq')}
                  className="text-white/80 hover:text-white hover:translate-x-1 transition-all flex items-center gap-1 cursor-pointer"
                >
                  {t('footer_faq')}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('contact')}
                  className="text-white/80 hover:text-white hover:translate-x-1 transition-all flex items-center gap-1 cursor-pointer"
                >
                  {t('nav_contact')}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('admin')}
                  className="text-[#D5A928] hover:text-white hover:translate-x-1 transition-all flex items-center gap-1.5 font-semibold text-xs cursor-pointer pt-1"
                >
                  <Lock className="w-3.5 h-3.5 text-[#D5A928]" />
                  <span>{t('footer_admin_link')}</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Products Categories */}
          <div>
            <h4 className="text-base font-bold font-display text-white tracking-wide uppercase mb-4 text-[#D5A928]">
              {t('footer_products_col')}
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => handleProductCategory('powders')}
                  className="text-white/80 hover:text-white hover:translate-x-1 transition-all flex items-center gap-1 cursor-pointer"
                >
                  {isMr ? 'भाजीपाला व मसाल्यांची पावडर' : 'Vegetable & Spice Powders'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleProductCategory('flakes')}
                  className="text-white/80 hover:text-white hover:translate-x-1 transition-all flex items-center gap-1 cursor-pointer"
                >
                  {isMr ? 'व्हेजिटेबल फ्लेक्स आणि काप' : 'Vegetable Flakes & Slices'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleProductCategory('chips')}
                  className="text-white/80 hover:text-white hover:translate-x-1 transition-all flex items-center gap-1 cursor-pointer"
                >
                  {isMr ? 'भेंडी, बीट आणि रताळे चिप्स' : 'Okra, Beetroot & Sweet Potato Chips'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleProductCategory('vegetables')}
                  className="text-white/80 hover:text-white hover:translate-x-1 transition-all flex items-center gap-1 cursor-pointer"
                >
                  {t('cat_vegetables')}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleProductCategory('fruits')}
                  className="text-white/80 hover:text-white hover:translate-x-1 transition-all flex items-center gap-1 cursor-pointer"
                >
                  {t('cat_fruits')}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleProductCategory('spices')}
                  className="text-white/80 hover:text-white hover:translate-x-1 transition-all flex items-center gap-1 cursor-pointer"
                >
                  {t('cat_spices')}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('custom-processing')}
                  className="text-white/80 hover:text-white hover:translate-x-1 transition-all flex items-center gap-1 text-[#5FAE3B] font-semibold cursor-pointer"
                >
                  {isMr ? 'सानुकूल कटिंग व मेश ग्राइंडिंग' : 'Custom Cut & Mesh Milling'}
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Information */}
          <div className="space-y-4">
            <h4 className="text-base font-bold font-display text-white tracking-wide uppercase mb-4 text-[#D5A928]">
              {t('footer_contact_col')}
            </h4>
            
            <div className="space-y-3 text-sm text-white/85">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#5FAE3B] mt-1 shrink-0" />
                <span>
                  <strong>PureWay</strong><br />
                  {isMr ? 'बारामती, पुणे, महाराष्ट्र, भारत' : 'Baramati, Pune, Maharashtra, India'}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#5FAE3B] shrink-0" />
                <a href={`tel:${BUSINESS_INFO.phone}`} className="hover:text-[#D5A928] transition-colors font-medium">
                  {BUSINESS_INFO.phone}
                </a>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#5FAE3B] shrink-0" />
                <a href={`mailto:${BUSINESS_INFO.email}`} className="hover:text-[#D5A928] transition-colors break-all">
                  {BUSINESS_INFO.email}
                </a>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={onOpenQuoteModal}
                className="w-full py-2.5 px-4 rounded-xl bg-[#5FAE3B] text-[#174A25] hover:bg-[#D5A928] font-bold text-xs transition-colors shadow-sm text-center cursor-pointer"
              >
                {t('quote_modal_title')}
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-white/65 gap-4 pr-0 sm:pr-24">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3">
            <p>
              &copy; 2026 {t('footer_rights')}
            </p>
            <span className="hidden sm:inline text-white/30">•</span>
            <button
              type="button"
              onClick={() => handleNav('admin')}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 text-white hover:text-[#D5A928] transition-all text-xs font-semibold border border-white/15 cursor-pointer shadow-xs"
              title="Admin Portal (Leads & Inquiries)"
            >
              <Lock className="w-3.5 h-3.5 text-[#D5A928]" />
              <span>{t('footer_admin_link')}</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-x-4 gap-y-2">
            <button
              type="button"
              onClick={() => handleNav('privacy')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              {t('footer_privacy')}
            </button>
            <span>•</span>
            <button
              type="button"
              onClick={() => handleNav('terms')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              {t('footer_terms')}
            </button>
            <span>•</span>
            <button
              type="button"
              onClick={() => handleNav('contact')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              {t('footer_support')}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
