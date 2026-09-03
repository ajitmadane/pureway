import React, { useState, useEffect } from 'react';
import { PageRoute } from '../types';
import { BUSINESS_INFO } from '../data/products';
import { BrandLogo } from './BrandLogo';
import { useLanguage } from '../context/LanguageContext';
import { 
  Menu, 
  X, 
  Phone, 
  ArrowRight,
  Globe,
  Lock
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
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks: { route: PageRoute; label: string }[] = [
    { route: 'home', label: t('nav_home') },
    { route: 'about', label: t('nav_about') },
    { route: 'products', label: t('nav_products') },
    { route: 'process', label: t('nav_process') },
    { route: 'custom-processing', label: t('nav_custom_processing') },
    { route: 'b2b', label: t('nav_b2b') },
    { route: 'contact', label: t('nav_contact') },
  ];

  const handleNavClick = (route: PageRoute) => {
    onRouteChange(route);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 w-full transition-all duration-300">
      {/* Main Navbar */}
      <nav className={`w-full transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-md border-b border-[#E8E2CC] py-2.5 sm:py-3' 
          : 'bg-[#FAF8F2]/95 backdrop-blur-xs border-b border-[#E8E2CC]/80 py-3 sm:py-4'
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
              const isContact = item.route === 'contact';

              if (isContact) {
                return (
                  <button
                    key={item.route}
                    type="button"
                    onClick={() => handleNavClick(item.route)}
                    className={`ml-1 px-3.5 py-2 rounded-xl text-sm font-bold transition-all duration-200 cursor-pointer flex items-center gap-1.5 ${
                      isActive
                        ? 'bg-[#174A25] text-white shadow-md ring-2 ring-[#5FAE3B]'
                        : 'bg-[#174A25]/10 text-[#174A25] border-2 border-[#174A25]/30 hover:bg-[#174A25] hover:text-white hover:border-[#174A25] shadow-xs'
                    }`}
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>{item.label}</span>
                    <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse" />
                  </button>
                );
              }

              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleNavClick(item.route)}
                  className={`px-3 py-2 rounded-xl text-sm font-semibold transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'text-[#174A25] bg-[#174A25]/10 shadow-xs font-bold'
                      : 'text-[#1F2922]/85 hover:text-[#174A25] hover:bg-[#E8E2CC]/60'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Action CTAs Desktop: Language Switcher & Quote CTA */}
          <div className="hidden sm:flex items-center gap-3">
            {/* Language Switcher Button */}
            <div className="flex items-center rounded-xl bg-white border border-[#E8E2CC] p-1 shadow-xs">
              <Globe className="w-3.5 h-3.5 text-[#174A25] ml-1.5 mr-1" />
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  language === 'en'
                    ? 'bg-[#174A25] text-white shadow-xs'
                    : 'text-[#1F2922]/70 hover:text-[#174A25]'
                }`}
                title="Switch to English"
              >
                English
              </button>
              <button
                type="button"
                onClick={() => setLanguage('mr')}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  language === 'mr'
                    ? 'bg-[#174A25] text-white shadow-xs'
                    : 'text-[#1F2922]/70 hover:text-[#174A25]'
                }`}
                title="मराठीत बदला"
              >
                मराठी
              </button>
            </div>

            {/* Admin Access Button */}
            <button
              type="button"
              onClick={() => handleNavClick('admin')}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all border shadow-xs cursor-pointer ${
                currentRoute === 'admin'
                  ? 'bg-[#174A25] text-white border-[#174A25]'
                  : 'bg-white text-[#174A25] hover:bg-[#F7F5E9] border-[#E8E2CC]'
              }`}
              title="Admin Portal (Leads & Inquiries)"
            >
              <Lock className="w-3.5 h-3.5 text-[#5FAE3B]" />
              <span>{t('nav_admin')}</span>
            </button>

            {/* Primary CTA: Get a Quote */}
            <button
              type="button"
              onClick={onOpenQuoteModal}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#174A25] hover:bg-[#286B35] text-white text-xs font-bold transition-all duration-200 shadow-sm cursor-pointer"
            >
              {t('nav_quote_btn')}
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Actions: Language & Hamburger */}
          <div className="flex lg:hidden items-center gap-2">
            {/* Mobile Language Toggle */}
            <button
              type="button"
              onClick={() => setLanguage(language === 'en' ? 'mr' : 'en')}
              className="px-2.5 py-1.5 rounded-xl border border-[#E8E2CC] bg-white text-xs font-bold text-[#174A25] flex items-center gap-1 shadow-xs cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5 text-[#5FAE3B]" />
              <span>{language === 'en' ? 'मराठी' : 'EN'}</span>
            </button>

            <button
              type="button"
              onClick={onOpenQuoteModal}
              className="sm:hidden px-3 py-1.5 rounded-lg bg-[#174A25] text-white text-xs font-bold"
            >
              {t('nav_quote_btn')}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-[#174A25] hover:bg-[#E8E2CC] transition-colors cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[65px] bg-white border-b border-[#E8E2CC] shadow-2xl p-6 space-y-4 animate-in slide-in-from-top duration-200 max-h-[calc(100vh-70px)] overflow-y-auto z-50">
          {/* Mobile Language Bar */}
          <div className="p-3 bg-[#FAF8F2] rounded-2xl border border-[#E8E2CC] flex items-center justify-between">
            <span className="text-xs font-bold text-[#174A25] flex items-center gap-1.5">
              <Globe className="w-4 h-4 text-[#5FAE3B]" />
              {language === 'en' ? 'Language / भाषा निवडा:' : 'भाषा निवडा / Language:'}
            </span>
            <div className="flex items-center gap-1 bg-white p-1 rounded-xl border border-[#E8E2CC]">
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`px-3 py-1 rounded-lg text-xs font-bold ${
                  language === 'en' ? 'bg-[#174A25] text-white' : 'text-[#1F2922]/70'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => setLanguage('mr')}
                className={`px-3 py-1 rounded-lg text-xs font-bold ${
                  language === 'mr' ? 'bg-[#174A25] text-white' : 'text-[#1F2922]/70'
                }`}
              >
                मराठी
              </button>
            </div>
          </div>

          <div className="space-y-1.5">
            {navLinks.map((item) => {
              const isActive = currentRoute === item.route;
              const isContact = item.route === 'contact';

              if (isContact) {
                return (
                  <button
                    key={item.route}
                    type="button"
                    onClick={() => handleNavClick(item.route)}
                    className={`w-full text-left p-3.5 rounded-2xl text-base font-bold transition-all flex items-center justify-between border-2 shadow-xs ${
                      isActive
                        ? 'bg-[#174A25] text-white border-[#174A25]'
                        : 'bg-[#174A25]/10 border-[#174A25]/40 text-[#174A25] hover:bg-[#174A25] hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-[#174A25] text-white flex items-center justify-center shadow-xs">
                        <Phone className="w-4 h-4 text-[#5FAE3B]" />
                      </div>
                      <div>
                        <p className="leading-none text-sm font-bold">{item.label}</p>
                        <p className="text-[11px] font-normal text-[#1F2922]/70 mt-1">
                          {language === 'mr' ? 'थेट कॉलिंग व प्लांट पत्ता' : 'Direct Calling & Plant Location'}
                        </p>
                      </div>
                    </div>
                    <span className="w-2.5 h-2.5 rounded-full bg-[#25D366] animate-pulse mr-1" />
                  </button>
                );
              }

              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleNavClick(item.route)}
                  className={`w-full text-left px-4 py-3 rounded-xl text-sm font-bold transition-colors flex items-center justify-between ${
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

            {/* Mobile Admin Link */}
            <button
              type="button"
              onClick={() => handleNavClick('admin')}
              className={`w-full text-left px-4 py-3 rounded-xl text-sm font-bold transition-colors flex items-center justify-between border mt-2 ${
                currentRoute === 'admin'
                  ? 'bg-[#174A25] text-white border-[#174A25]'
                  : 'bg-[#FAF8F2] text-[#174A25] border-[#E8E2CC] hover:bg-[#F7F5E9]'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Lock className="w-4 h-4 text-[#5FAE3B]" />
                <span>{t('nav_admin')}</span>
              </div>
              <ArrowRight className={`w-4 h-4 ${currentRoute === 'admin' ? 'text-[#D5A928]' : 'text-[#1F2922]/40'}`} />
            </button>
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
              {t('quote_modal_title')}
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="p-3.5 bg-[#FAF8F2] rounded-xl text-xs text-[#1F2922]/80 space-y-1 border border-[#E8E2CC]">
              <p className="font-semibold text-[#174A25]">PureWay Dehydrated Products</p>
              <p>{BUSINESS_INFO.location}</p>
              <p>Email: {BUSINESS_INFO.email}</p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
