import React from 'react';
import { Product, PageRoute } from '../types';
import { PRODUCTS, BUSINESS_INFO } from '../data/products';
import { getProductWhatsAppUrl } from '../utils/whatsapp';
import { ProductCard } from '../components/ProductCard';
import { useLanguage } from '../context/LanguageContext';
import { 
  ArrowLeft, 
  MessageCircle, 
  FileText, 
  Sparkles, 
  CheckCircle2, 
  ShieldCheck, 
  Package, 
  Thermometer, 
  Info,
} from 'lucide-react';

interface ProductDetailPageProps {
  product: Product;
  onBack: () => void;
  onSelectProduct: (product: Product) => void;
  onRequestQuote: (product: Product) => void;
  onRouteChange: (route: PageRoute) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  product,
  onBack,
  onSelectProduct,
  onRequestQuote,
  onRouteChange,
}) => {
  const { language, t } = useLanguage();
  const isMr = language === 'mr';
  const whatsappUrl = getProductWhatsAppUrl(product.name);

  // Related products from same category or featured
  const relatedProducts = PRODUCTS.filter(
    (p) => p.id !== product.id && (p.category === product.category || p.featured)
  ).slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12">
      {/* Breadcrumb & Back Navigation */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#174A25] hover:text-[#286B35] transition-colors cursor-pointer group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span>{isMr ? 'उत्पादने कॅटलॉगकडे परत जा' : 'Back to Products Catalogue'}</span>
        </button>

        <div className="text-xs text-[#1F2922]/60 hidden sm:block">
          PureWay / {t('nav_products')} / <span className="text-[#174A25] font-semibold">{product.name}</span>
        </div>
      </div>

      {/* Main Product Hero / Overview Section */}
      <div className="bg-white rounded-3xl border border-[#E8E2CC] overflow-hidden shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-10">
          {/* Left Column: Product Image */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative aspect-4/3 sm:aspect-1/1 rounded-2xl overflow-hidden bg-[#F7F5E9] border border-[#E8E2CC]">
              <img
                src={product.image}
                alt={product.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />

              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#174A25] text-white shadow-md">
                  {product.categoryLabel}
                </span>
              </div>

              {product.featured && (
                <div className="absolute top-4 right-4">
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#D5A928] text-[#174A25] shadow-md flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    {isMr ? 'प्रमुख उत्पादन' : 'Featured Product'}
                  </span>
                </div>
              )}
            </div>

            {/* Quick Farm & Processing Badge */}
            <div className="bg-[#F7F5E9] p-3.5 rounded-xl border border-[#E8E2CC] flex items-center justify-between text-xs text-[#174A25]">
              <span className="font-semibold flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#5FAE3B]" />
                {isMr ? '१००% शुद्ध व नैसर्गिक • प्रिजर्व्हेटिव्ह मुक्त' : '100% Natural • No Preservatives'}
              </span>
              <span className="text-[#1F2922]/60">{isMr ? 'बारामती प्रक्रिया' : 'Baramati Processing'}</span>
            </div>
          </div>

          {/* Right Column: Specifications & Inquiries */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#286B35]">
                  {isMr ? `कच्चा माल: ${product.rawIngredient}` : `Raw Material: ${product.rawIngredient}`}
                </span>
                <h1 className="text-3xl sm:text-4xl font-display font-bold text-[#174A25] tracking-tight mt-1">
                  {product.name}
                </h1>
              </div>

              <p className="text-sm sm:text-base text-[#1F2922]/80 leading-relaxed">
                {product.description}
              </p>

              {/* Formats */}
              <div className="pt-2">
                <h3 className="text-xs font-bold text-[#174A25] uppercase tracking-wider mb-2">
                  {isMr ? 'उपलब्ध प्रकार व काप:' : 'Available Formats & Cuts:'}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {product.availableFormats.map((fmt, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 rounded-xl bg-[#F7F5E9] border border-[#E8E2CC] text-xs font-semibold text-[#174A25]"
                    >
                      {fmt}
                    </span>
                  ))}
                </div>
              </div>

              {/* Packaging Options */}
              <div className="pt-2">
                <h3 className="text-xs font-bold text-[#174A25] uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Package className="w-4 h-4 text-[#286B35]" />
                  {isMr ? 'पॅकेजिंग पर्याय:' : 'Packaging Options:'}
                </h3>
                <ul className="space-y-1.5 text-xs text-[#1F2922]/80">
                  {product.packaging.map((pack, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#5FAE3B] mt-1.5 shrink-0" />
                      <span>{pack}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Storage & Specifications Note */}
              <div className="bg-[#F7F5E9] p-4 rounded-2xl border border-[#E8E2CC] space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-[#174A25]">
                  <Thermometer className="w-4 h-4 text-[#286B35]" />
                  <span>{isMr ? 'साठवणूक व हाताळणी' : 'Storage & Handling'}</span>
                </div>
                <p className="text-xs text-[#1F2922]/75 leading-relaxed">
                  {product.storageInfo}
                </p>
                <div className="pt-1 flex items-start gap-1.5 text-[11px] text-[#1F2922]/70">
                  <Info className="w-3.5 h-3.5 text-[#D5A928] mt-0.5 shrink-0" />
                  <span>{product.specificationsNote}</span>
                </div>
              </div>
            </div>

            {/* CTA Box */}
            <div className="pt-4 border-t border-[#E8E2CC] space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs text-[#1F2922]/60 uppercase tracking-wider block">
                    {isMr ? 'व्यापारी दर' : 'Commercial Pricing'}
                  </span>
                  <span className="text-base font-bold text-[#174A25]">
                    {isMr ? 'दरपत्रक व स्पेसिफिकेशन्स मिळवा' : 'Request Price & Specification'}
                  </span>
                </div>

                <span className="text-xs bg-[#5FAE3B]/20 text-[#174A25] px-2.5 py-1 rounded-full font-semibold">
                  {isMr ? 'बल्क व सॅम्पल सज्ज' : 'Bulk & Sample Ready'}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => onRequestQuote(product)}
                  className="w-full py-3.5 px-4 rounded-xl bg-[#174A25] hover:bg-[#286B35] text-white font-bold text-sm transition-colors shadow-md flex items-center justify-center gap-2 cursor-pointer"
                >
                  <FileText className="w-4 h-4" />
                  <span>{t('card_quote_btn')}</span>
                </button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-4 rounded-xl border-2 border-[#286B35] text-[#174A25] hover:bg-[#5FAE3B]/10 font-bold text-sm transition-colors flex items-center justify-center gap-2 text-center"
                >
                  <MessageCircle className="w-4 h-4 text-[#286B35]" />
                  <span>{isMr ? 'व्हॉट्सअ‍ॅपवर विचारणा करा' : 'Inquire on WhatsApp'}</span>
                </a>
              </div>

              <p className="text-[11px] text-[#1F2922]/60 text-center">
                {isMr ? 'थेट फोनवर बोलण्यासाठी कॉल करा:' : 'Need immediate phone consultation? Call'}{' '}
                <a href={`tel:${BUSINESS_INFO.phone}`} className="font-bold text-[#174A25] hover:underline">{BUSINESS_INFO.phone}</a>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Product Applications Detailed Grid */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#E8E2CC] space-y-6">
        <div>
          <h2 className="text-2xl font-bold font-display text-[#174A25]">
            {isMr ? `${product.name} चे व्यावसायिक व पाककृती उपयोग` : `Culinary & Industrial Applications for ${product.name}`}
          </h2>
          <p className="text-sm text-[#1F2922]/75 mt-1">
            {isMr ? 'अन्न प्रक्रिया उद्योग व व्यावसायिक स्वयंपाकघरांमध्ये याचा वापर कसा केला जातो.' : 'How businesses and culinary teams incorporate this ingredient into daily operations.'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {product.applications.map((app, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-[#F7F5E9] border border-[#E8E2CC] flex items-start gap-3"
            >
              <CheckCircle2 className="w-5 h-5 text-[#5FAE3B] shrink-0 mt-0.5" />
              <span className="text-xs sm:text-sm font-semibold text-[#174A25] leading-snug">
                {app}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-bold font-display text-[#174A25]">
              {isMr ? 'संबंधित डिहायड्रेटेड उत्पादने' : 'Related Dehydrated Products'}
            </h3>
            <button
              type="button"
              onClick={() => onRouteChange('products')}
              className="text-xs sm:text-sm font-bold text-[#286B35] hover:underline cursor-pointer"
            >
              {isMr ? 'सर्व उत्पादने पहा →' : 'View all products →'}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {relatedProducts.map((rel) => (
              <ProductCard
                key={rel.id}
                product={rel}
                onSelect={onSelectProduct}
                onRequestQuote={onRequestQuote}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
