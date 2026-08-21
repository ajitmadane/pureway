import React from 'react';
import { PageRoute } from '../types';
import { BUSINESS_INFO } from '../data/products';
import { BrandLogo } from './BrandLogo';
import { Phone, Mail, MapPin, MessageCircle, ArrowUpRight, Shield } from 'lucide-react';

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
              Specialists in premium dehydrated fruits, vegetables, garlic, ginger, and pure ground spices. Preserving natural goodness without synthetic chemicals or artificial additives.
            </p>

            <div className="pt-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/10 text-[#D5A928] border border-white/10">
                <Shield className="w-3.5 h-3.5" />
                Naturally Dehydrated • Baramati Hub
              </span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-base font-bold font-display text-white tracking-wide uppercase mb-4 text-[#D5A928]">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('home')}
                  className="text-white/80 hover:text-white hover:translate-x-1 transition-all flex items-center gap-1"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('about')}
                  className="text-white/80 hover:text-white hover:translate-x-1 transition-all flex items-center gap-1"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('products')}
                  className="text-white/80 hover:text-white hover:translate-x-1 transition-all flex items-center gap-1"
                >
                  Products Catalogue
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('process')}
                  className="text-white/80 hover:text-white hover:translate-x-1 transition-all flex items-center gap-1"
                >
                  Our Process &amp; Quality
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('custom-processing')}
                  className="text-white/80 hover:text-white hover:translate-x-1 transition-all flex items-center gap-1"
                >
                  Custom Processing
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('b2b')}
                  className="text-white/80 hover:text-white hover:translate-x-1 transition-all flex items-center gap-1"
                >
                  B2B &amp; Bulk Orders
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('faq')}
                  className="text-white/80 hover:text-white hover:translate-x-1 transition-all flex items-center gap-1"
                >
                  FAQ
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('contact')}
                  className="text-white/80 hover:text-white hover:translate-x-1 transition-all flex items-center gap-1"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Products Categories */}
          <div>
            <h4 className="text-base font-bold font-display text-white tracking-wide uppercase mb-4 text-[#D5A928]">
              Product Categories
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => handleProductCategory('powders')}
                  className="text-white/80 hover:text-white hover:translate-x-1 transition-all flex items-center gap-1"
                >
                  Vegetable &amp; Spice Powders
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleProductCategory('flakes')}
                  className="text-white/80 hover:text-white hover:translate-x-1 transition-all flex items-center gap-1"
                >
                  Vegetable Flakes &amp; Slices
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleProductCategory('chips')}
                  className="text-white/80 hover:text-white hover:translate-x-1 transition-all flex items-center gap-1"
                >
                  Okra, Beetroot &amp; Sweet Potato Chips
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleProductCategory('vegetables')}
                  className="text-white/80 hover:text-white hover:translate-x-1 transition-all flex items-center gap-1"
                >
                  Dehydrated Vegetables
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleProductCategory('fruits')}
                  className="text-white/80 hover:text-white hover:translate-x-1 transition-all flex items-center gap-1"
                >
                  Dehydrated Fruits
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleProductCategory('spices')}
                  className="text-white/80 hover:text-white hover:translate-x-1 transition-all flex items-center gap-1"
                >
                  Turmeric &amp; Coriander Spices
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('custom-processing')}
                  className="text-white/80 hover:text-white hover:translate-x-1 transition-all flex items-center gap-1 text-[#5FAE3B] font-semibold"
                >
                  Custom Cut &amp; Mesh Milling
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Information */}
          <div className="space-y-4">
            <h4 className="text-base font-bold font-display text-white tracking-wide uppercase mb-4 text-[#D5A928]">
              Contact Details
            </h4>
            
            <div className="space-y-3 text-sm text-white/85">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#5FAE3B] mt-1 shrink-0" />
                <span>
                  <strong>PureWay</strong><br />
                  Baramati, Pune, Maharashtra, India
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

              <div className="flex items-center gap-3">
                <ArrowUpRight className="w-4 h-4 text-[#5FAE3B] shrink-0" />
                <a href={`http://${BUSINESS_INFO.website}`} target="_blank" rel="noopener noreferrer" className="hover:text-[#D5A928] transition-colors">
                  {BUSINESS_INFO.website}
                </a>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={onOpenQuoteModal}
                className="w-full py-2.5 px-4 rounded-xl bg-[#5FAE3B] text-[#174A25] hover:bg-[#D5A928] font-bold text-xs transition-colors shadow-sm text-center"
              >
                Request Commercial Quote
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-white/65 gap-4">
          <p>
            &copy; 2026 PureWay. All Rights Reserved. Natural Goodness, Purely Preserved.
          </p>

          <div className="flex items-center space-x-6">
            <button
              type="button"
              onClick={() => handleNav('privacy')}
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </button>
            <span>•</span>
            <button
              type="button"
              onClick={() => handleNav('terms')}
              className="hover:text-white transition-colors"
            >
              Terms &amp; Conditions
            </button>
            <span>•</span>
            <button
              type="button"
              onClick={() => handleNav('contact')}
              className="hover:text-white transition-colors"
            >
              Support &amp; Directions
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
