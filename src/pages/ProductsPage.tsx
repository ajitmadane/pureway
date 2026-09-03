import React, { useState, useMemo } from 'react';
import { CategoryType, Product, PageRoute } from '../types';
import { PRODUCTS, CATEGORIES } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { useLanguage } from '../context/LanguageContext';
import { Search, Filter, Sparkles, X } from 'lucide-react';

interface ProductsPageProps {
  initialCategory?: CategoryType;
  onSelectProduct: (product: Product) => void;
  onRequestQuote: (product: Product) => void;
  onRouteChange: (route: PageRoute) => void;
}

export const ProductsPage: React.FC<ProductsPageProps> = ({
  initialCategory = 'all',
  onSelectProduct,
  onRequestQuote,
  onRouteChange,
}) => {
  const { language, t } = useLanguage();
  const isMr = language === 'mr';

  const [selectedCategory, setSelectedCategory] = useState<CategoryType>(initialCategory);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFormat, setSelectedFormat] = useState<string>('all');

  // Filter products based on search, category, format
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      // Category filter
      if (selectedCategory !== 'all') {
        if (selectedCategory === 'vegetables' && product.category !== 'chips' && product.category !== 'vegetables' && product.category !== 'flakes' && product.category !== 'slices') {
          return false;
        } else if (selectedCategory === 'slices' && product.category !== 'slices' && product.category !== 'chips' && !product.name.toLowerCase().includes('slice') && !product.availableFormats.some(f => f.toLowerCase().includes('slice'))) {
          return false;
        } else if (selectedCategory === 'chips' && product.category !== 'chips' && !product.name.toLowerCase().includes('chip')) {
          return false;
        } else if (selectedCategory !== 'vegetables' && selectedCategory !== 'slices' && selectedCategory !== 'chips' && product.category !== selectedCategory) {
          return false;
        }
      }

      // Format filter
      if (selectedFormat !== 'all') {
        const hasFormat = product.availableFormats.some((fmt) =>
          fmt.toLowerCase().includes(selectedFormat.toLowerCase())
        );
        if (!hasFormat) return false;
      }

      // Search filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchName = product.name.toLowerCase().includes(q);
        const matchDesc = product.description.toLowerCase().includes(q);
        const matchIngredient = product.rawIngredient.toLowerCase().includes(q);
        const matchCat = product.categoryLabel.toLowerCase().includes(q);
        const matchTag = product.tags?.some((t) => t.toLowerCase().includes(q));
        if (!matchName && !matchDesc && !matchIngredient && !matchCat && !matchTag) {
          return false;
        }
      }

      return true;
    });
  }, [selectedCategory, selectedFormat, searchQuery]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-10">
      {/* Header Banner */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#174A25]/10 text-[#174A25] border border-[#174A25]/15">
          <Sparkles className="w-3.5 h-3.5 text-[#5FAE3B]" />
          {t('hero_badge')}
        </div>
        <h1 className="text-3xl sm:text-5xl font-display font-bold text-[#174A25] tracking-tight">
          {t('prod_sec_title')}
        </h1>
        <p className="text-sm sm:text-base text-[#1F2922]/75 leading-relaxed">
          {isMr 
            ? 'आमच्या नैसर्गिक डिहायड्रेटेड भाजीपाला पावडर, फ्लेक्स, स्लाइस, व्हेजी चिप्स आणि शुद्ध मसाल्यांचे संपूर्ण कॅटलॉग पहा.' 
            : 'Explore our range of naturally dehydrated vegetable powders, flakes, slices, veggie chips, and pure spices. Custom processing available upon request.'}
        </p>
      </div>

      {/* Search & Filter Controls Bar */}
      <div className="bg-white p-4 sm:p-6 rounded-3xl border border-[#E8E2CC] shadow-sm space-y-4">
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#1F2922]/50" />
          <input
            type="text"
            placeholder={isMr ? "उत्पादने, पावडर, चिप्स किंवा शेतमाल शोधा (उदा. कांदा, लसूण, भेंडी)..." : "Search products, powders, chips, ingredients (e.g. onion, garlic, beetroot)..."}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-10 py-3.5 rounded-2xl bg-[#F7F5E9] border border-[#E8E2CC] text-sm text-[#1F2922] focus:outline-none focus:ring-2 focus:ring-[#286B35]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-[#1F2922]/50 hover:text-[#174A25] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Category Tabs Bar */}
        <div>
          <div className="flex items-center gap-2 mb-2 text-xs font-semibold text-[#174A25] uppercase tracking-wider">
            <Filter className="w-3.5 h-3.5 text-[#286B35]" />
            <span>{isMr ? 'श्रेणी (कॅटेगरी):' : 'Categories:'}</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat.id;
              let label = cat.label;
              if (isMr) {
                if (cat.id === 'all') label = 'सर्व उत्पादने';
                if (cat.id === 'powders') label = 'भाजीपाला पावडर';
                if (cat.id === 'flakes') label = 'कांदा व लसूण फ्लेक्स';
                if (cat.id === 'chips') label = 'व्हेजी चिप्स / काप';
                if (cat.id === 'spices') label = 'शुद्ध मसाले';
                if (cat.id === 'custom') label = 'सानुकूल प्रक्रिया';
              }
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat.id);
                    if (cat.id === 'custom') {
                      onRouteChange('custom-processing');
                    }
                  }}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-[#174A25] text-white shadow-sm'
                      : 'bg-[#F7F5E9] text-[#1F2922]/80 hover:bg-[#E8E2CC] hover:text-[#174A25] border border-[#E8E2CC]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Filters Summary & Reset */}
        {(selectedCategory !== 'all' || searchQuery || selectedFormat !== 'all') && (
          <div className="pt-2 border-t border-[#E8E2CC] flex items-center justify-between text-xs text-[#1F2922]/70">
            <span>
              {isMr ? 'एकूण उपलब्ध उत्पादने:' : 'Showing'} <strong>{filteredProducts.length}</strong> {isMr ? '' : 'matching products'}
            </span>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
                setSelectedFormat('all');
              }}
              className="text-[#286B35] font-semibold hover:underline flex items-center gap-1 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              {isMr ? 'सर्व फिल्टर्स रीसेट करा' : 'Reset all filters'}
            </button>
          </div>
        )}
      </div>

      {/* Products Grid */}
      {filteredProducts.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-[#E8E2CC] space-y-4">
          <div className="w-16 h-16 rounded-full bg-[#F7F5E9] text-[#174A25] flex items-center justify-center mx-auto">
            <Search className="w-8 h-8 text-[#286B35]" />
          </div>
          <h3 className="text-xl font-bold font-display text-[#174A25]">
            {isMr ? 'उत्पादन सापडले नाही' : 'No matching products found'}
          </h3>
          <p className="text-sm text-[#1F2922]/70 max-w-md mx-auto">
            {isMr ? 'आम्ही आपल्या शेतमालाची सानुकूल प्रक्रिया करू शकतो. आमच्या बारामती केंद्राशी संपर्क करा.' : 'We might still be able to process your required raw materials. Contact our Baramati team for custom dehydration options.'}
          </p>
          <div className="flex justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
                setSelectedFormat('all');
              }}
              className="px-5 py-2.5 rounded-xl bg-[#174A25] text-white text-xs font-bold cursor-pointer"
            >
              {isMr ? 'सर्व उत्पादने पहा' : 'View All Products'}
            </button>
            <button
              type="button"
              onClick={() => onRouteChange('custom-processing')}
              className="px-5 py-2.5 rounded-xl border border-[#286B35] text-[#174A25] text-xs font-bold cursor-pointer"
            >
              {isMr ? 'सानुकूल प्रक्रियेबाबत बोला' : 'Discuss Custom Processing'}
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelect={onSelectProduct}
              onRequestQuote={onRequestQuote}
            />
          ))}
        </div>
      )}

      {/* Commercial Inquiry Footer Strip */}
      <div className="bg-[#F7F5E9] rounded-3xl p-6 sm:p-8 border border-[#E8E2CC] flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h4 className="text-lg font-bold font-display text-[#174A25]">
            {isMr ? 'मोठ्या प्रमाणावर किंवा व्यापारी खरेदी हवी आहे का?' : 'Looking for Institutional or Commercial Quantities?'}
          </h4>
          <p className="text-xs sm:text-sm text-[#1F2922]/75 mt-0.5">
            {isMr ? 'आम्ही लॉट-नुसार पॅकेजिंग, सानुकूल मेश आकार आणि संपूर्ण भारतात घाऊक वाहतूक सहाय्य पुरवतो.' : 'We provide lot-wise packaging, customized mesh sizes, and wholesale freight support across India.'}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onRequestQuote(PRODUCTS[0])}
          className="px-6 py-3 rounded-xl bg-[#174A25] hover:bg-[#286B35] text-white text-xs sm:text-sm font-bold transition-colors shrink-0 cursor-pointer"
        >
          {t('quote_modal_title')}
        </button>
      </div>
    </div>
  );
};
