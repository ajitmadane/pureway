import React, { useState, useEffect } from 'react';
import { PageRoute, Product, CategoryType } from './types';
import { PRODUCTS } from './data/products';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { WhatsAppFloatingButton } from './components/WhatsAppFloatingButton';
import { QuoteModal } from './components/QuoteModal';
import { AdminLeadsDrawer } from './components/AdminLeadsDrawer';

// Pages
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ProductsPage } from './pages/ProductsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ProcessPage } from './pages/ProcessPage';
import { CustomProcessingPage } from './pages/CustomProcessingPage';
import { B2BPage } from './pages/B2BPage';
import { ContactPage } from './pages/ContactPage';
import { FAQPage } from './pages/FAQPage';
import { LegalPage } from './pages/LegalPage';
import { AdminPage } from './pages/AdminPage';

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<PageRoute>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [initialCategory, setInitialCategory] = useState<CategoryType>('all');
  
  // Quote Modal State
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [quoteInitialProduct, setQuoteInitialProduct] = useState<Product | null>(null);

  // Admin Inquiries Drawer State
  const [isAdminDrawerOpen, setIsAdminDrawerOpen] = useState(false);

  // Scroll to top on route change
  const handleRouteChange = (route: PageRoute) => {
    setCurrentRoute(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product);
    setCurrentRoute('product-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenQuoteModal = (product?: Product) => {
    setQuoteInitialProduct(product || selectedProduct || null);
    setIsQuoteModalOpen(true);
  };

  const handleCategorySelectFromFooter = (catId: string) => {
    setInitialCategory(catId as CategoryType);
    setCurrentRoute('products');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F5E9] text-[#1F2922] font-sans antialiased selection:bg-[#5FAE3B]/25 selection:text-[#174A25]">
      {/* Sticky Responsive Header */}
      <Navbar
        currentRoute={currentRoute}
        onRouteChange={handleRouteChange}
        onOpenQuoteModal={() => handleOpenQuoteModal()}
      />

      {/* Main Page View Router */}
      <main className="flex-1">
        {currentRoute === 'home' && (
          <HomePage
            onRouteChange={handleRouteChange}
            onSelectProduct={handleSelectProduct}
            onOpenQuoteModal={handleOpenQuoteModal}
          />
        )}

        {currentRoute === 'about' && (
          <AboutPage
            onRouteChange={handleRouteChange}
            onOpenQuoteModal={() => handleOpenQuoteModal()}
          />
        )}

        {currentRoute === 'products' && (
          <ProductsPage
            initialCategory={initialCategory}
            onSelectProduct={handleSelectProduct}
            onRequestQuote={handleOpenQuoteModal}
            onRouteChange={handleRouteChange}
          />
        )}

        {currentRoute === 'product-detail' && (
          <ProductDetailPage
            product={selectedProduct || PRODUCTS[0]}
            onBack={() => handleRouteChange('products')}
            onSelectProduct={handleSelectProduct}
            onRequestQuote={handleOpenQuoteModal}
            onRouteChange={handleRouteChange}
          />
        )}

        {currentRoute === 'process' && (
          <ProcessPage
            onRouteChange={handleRouteChange}
            onOpenQuoteModal={() => handleOpenQuoteModal()}
          />
        )}

        {currentRoute === 'custom-processing' && (
          <CustomProcessingPage
            onRouteChange={handleRouteChange}
          />
        )}

        {currentRoute === 'b2b' && (
          <B2BPage
            onRouteChange={handleRouteChange}
            onOpenQuoteModal={() => handleOpenQuoteModal()}
          />
        )}

        {currentRoute === 'contact' && (
          <ContactPage
            onRouteChange={handleRouteChange}
          />
        )}

        {currentRoute === 'faq' && (
          <FAQPage
            onRouteChange={handleRouteChange}
            onOpenQuoteModal={() => handleOpenQuoteModal()}
          />
        )}

        {currentRoute === 'privacy' && (
          <LegalPage
            type="privacy"
            onRouteChange={handleRouteChange}
          />
        )}

        {currentRoute === 'terms' && (
          <LegalPage
            type="terms"
            onRouteChange={handleRouteChange}
          />
        )}

        {currentRoute === 'admin' && (
          <AdminPage
            onRouteChange={handleRouteChange}
          />
        )}
      </main>

      {/* Universal Footer */}
      <Footer
        onRouteChange={handleRouteChange}
        onOpenQuoteModal={() => handleOpenQuoteModal()}
        onCategorySelect={handleCategorySelectFromFooter}
      />

      {/* Floating 24/7 WhatsApp Widget */}
      <WhatsAppFloatingButton />

      {/* Universal Quote Modal */}
      <QuoteModal
        isOpen={isQuoteModalOpen}
        onClose={() => setIsQuoteModalOpen(false)}
        initialProduct={quoteInitialProduct}
      />

      {/* Admin Leads Management Drawer (Accessible securely via Admin Portal) */}
      <AdminLeadsDrawer
        isOpen={isAdminDrawerOpen}
        onClose={() => setIsAdminDrawerOpen(false)}
      />
    </div>
  );
}
