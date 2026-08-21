import React, { useState, useEffect } from 'react';
import { PageRoute } from '../types';
import { BUSINESS_INFO } from '../data/products';
import { BrandLogo } from './BrandLogo';
import { getGeneralWhatsAppUrl } from '../utils/whatsapp';
import { 
  Menu, 
  X, 
  Phone, 
  Mail, 
  MessageCircle, 
  ArrowRight,
  MapPin,
  ChevronDown
} from 'lucide-react';

interface NavbarProps {
  currentRoute: PageRoute;
  onRouteChange: (route: PageRoute) => void;
  onOpenQuoteModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentRoute,
  onRouteChange,
  onOpenQuoteModal,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks: { route: PageRoute; label: string }[] = [
    { route: 'home', label: 'Home' },
    { route: 'about', label: 'About Us' },
    { route: 'products', label: 'Products' },
    { route: 'process', label: 'Our Process' },
    { route: 'custom-processing', label: 'Custom Processing' },
    { route: 'b2b', label: 'B2B / Bulk' },
    { route: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (route: PageRoute) => {
    onRouteChange(route);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const whatsappUrl = getGeneralWhatsAppUrl();

  return (
    <header className="sticky top-0 z-40 w-full transition-all duration-300">
      {/* Top Announcement & Quick Contact Strip */}
      <div className="bg-[#174A25] text-white text-xs py-1.5 px-4 sm:px-6 lg:px-8 border-b border-[#286B35]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-1.5">
          <div className="flex items-center gap-4 text-white/90">
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-[#5FAE3B]" />
              Baramati, Pune, Maharashtra, India
            </span>
            <span className="hidden md:inline text-white/40">•</span>
            <span className="hidden md:inline text-[#D5A928] font-medium">
              100% Naturally Preserved &bull; Preservative Free
            </span>
          </div>

          <div className="flex items-center gap-4 text-white/90">
            <a 
              href={`tel:${BUSINESS_INFO.phone}`} 
              className="flex items-center gap-1.5 hover:text-[#D5A928] transition-colors"
            >
              <Phone className="w-3 h-3 text-[#5FAE3B]" />
              <span>{BUSINESS_INFO.phone}</span>
            </a>
            <span className="text-white/40">|</span>
            <a 
              href={`mailto:${BUSINESS_INFO.email}`} 
              className="flex items-center gap-1.5 hover:text-[#D5A928] transition-colors hidden sm:flex"
            >
              <Mail className="w-3 h-3 text-[#5FAE3B]" />
              <span>{BUSINESS_INFO.email}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className={`w-full transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-md border-b border-[#E8E2CC] py-3' 
          : 'bg-[#F7F5E9]/95 backdrop-blur-xs border-b border-[#E8E2CC]/80 py-4'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <div onClick={() => handleNavClick('home')}>
            <BrandLogo size="md" />
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center space-x-1 xl:space-x-2">
            {navLinks.map((item) => {
              const isActive = currentRoute === item.route;
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleNavClick(item.route)}
                  className={`px-3 py-2 rounded-xl text-sm font-semibold transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'text-[#174A25] bg-[#174A25]/10 shadow-xs'
                      : 'text-[#1F2922]/85 hover:text-[#174A25] hover:bg-[#E8E2CC]/60'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Action CTAs Desktop */}
          <div className="hidden sm:flex items-center gap-3">
            {/* Secondary CTA: WhatsApp */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-[#286B35]/40 text-[#174A25] hover:bg-[#5FAE3B]/15 text-xs font-bold transition-all duration-200"
            >
              <MessageCircle className="w-4 h-4 text-[#286B35]" />
              WhatsApp Us
            </a>

            {/* Primary CTA: Get a Quote */}
            <button
              type="button"
              onClick={onOpenQuoteModal}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#174A25] hover:bg-[#286B35] text-white text-xs font-bold transition-all duration-200 shadow-sm cursor-pointer"
            >
              Get a Quote
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={onOpenQuoteModal}
              className="sm:hidden px-3 py-1.5 rounded-lg bg-[#174A25] text-white text-xs font-bold"
            >
              Quote
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-[#174A25] hover:bg-[#E8E2CC] transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[88px] bg-white border-b border-[#E8E2CC] shadow-2xl p-6 space-y-4 animate-in slide-in-from-top duration-200 max-h-[calc(100vh-100px)] overflow-y-auto">
          <div className="space-y-1">
            {navLinks.map((item) => {
              const isActive = currentRoute === item.route;
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleNavClick(item.route)}
                  className={`w-full text-left px-4 py-3 rounded-xl text-base font-bold transition-colors flex items-center justify-between ${
                    isActive
                      ? 'bg-[#174A25] text-white'
                      : 'text-[#1F2922] hover:bg-[#F7F5E9]'
                  }`}
                >
                  <span>{item.label}</span>
                  <ArrowRight className={`w-4 h-4 ${isActive ? 'text-[#D5A928]' : 'text-[#1F2922]/40'}`} />
                </button>
              );
            })}
          </div>

          <div className="pt-4 border-t border-[#E8E2CC] space-y-3">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenQuoteModal();
              }}
              className="w-full py-3.5 px-4 rounded-xl bg-[#174A25] text-white text-center font-bold text-sm shadow-md flex items-center justify-center gap-2"
            >
              Get a Free Quote
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 px-4 rounded-xl border-2 border-[#286B35] text-[#174A25] text-center font-bold text-sm flex items-center justify-center gap-2 bg-[#5FAE3B]/10"
            >
              <MessageCircle className="w-5 h-5 text-[#286B35]" />
              Chat on WhatsApp (+91 7709863232)
            </a>

            <div className="p-3 bg-[#F7F5E9] rounded-xl text-xs text-[#1F2922]/80 space-y-1">
              <p className="font-semibold text-[#174A25]">PureWay Dehydrated Products</p>
              <p>Baramati, Pune, Maharashtra</p>
              <p>Email: purewayorganics32@gmail.com</p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
