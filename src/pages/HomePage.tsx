import React, { useState, useMemo } from 'react';
import { PageRoute, Product } from '../types';
import { PRODUCTS, WHY_PUREWAY, APPLICATIONS, BUSINESS_INFO } from '../data/products';
import { TrustStrip } from '../components/TrustStrip';
import { SectionHeading } from '../components/SectionHeading';
import { ProductCard } from '../components/ProductCard';
import { getGeneralWhatsAppUrl } from '../utils/whatsapp';
import { useLanguage } from '../context/LanguageContext';
import { 
  ArrowRight, 
  MessageCircle, 
  Sparkles, 
  CheckCircle2, 
  Building2, 
  Leaf, 
  Boxes, 
  PhoneCall, 
  FileText
} from 'lucide-react';

interface HomePageProps {
  onRouteChange: (route: PageRoute) => void;
  onSelectProduct: (product: Product) => void;
  onOpenQuoteModal: (product?: Product) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onRouteChange,
  onSelectProduct,
  onOpenQuoteModal,
}) => {
  const { language, t } = useLanguage();
  const isMr = language === 'mr';

  const [selectedCat, setSelectedCat] = useState<string>('all');

  const categoriesList = [
    { id: 'all', label: isMr ? 'सर्व उत्पादने (१४)' : 'All Products (14)' },
    { id: 'powders', label: isMr ? 'पावडर्स (Powders)' : 'Powders' },
    { id: 'chips', label: isMr ? 'चिप्स व काप' : 'Chips & Slices' },
    { id: 'spices', label: isMr ? 'मसाले (Spices)' : 'Spices' },
    { id: 'flakes', label: isMr ? 'फ्लेक्स व लसूण' : 'Flakes & Garlic' },
    { id: 'fruits', label: isMr ? 'फळे व सानुकूल' : 'Fruits & Custom' },
  ];

  const displayedProducts = useMemo(() => {
    if (selectedCat === 'all') return PRODUCTS;
    return PRODUCTS.filter((p) => {
      if (selectedCat === 'powders') return p.category === 'powders';
      if (selectedCat === 'chips') return p.category === 'chips' || p.category === 'slices';
      if (selectedCat === 'spices') return p.category === 'spices';
      if (selectedCat === 'flakes') return p.category === 'flakes' || p.id === 'peeled-garlic';
      if (selectedCat === 'fruits') return p.category === 'fruits' || p.category === 'custom';
      return true;
    });
  }, [selectedCat]);

  const whatsappUrl = getGeneralWhatsAppUrl();

  const heroProduce = [
    { name: isMr ? 'भेंडी (Okra)' : 'Okra (Bhindi)', desc: isMr ? 'काप आणि अक्खी' : 'Whole & Slices' },
    { name: isMr ? 'बीटरूट (Beetroot)' : 'Beetroot', desc: isMr ? 'चिप्स व पावडर' : 'Ruby Chips & Powder' },
    { name: isMr ? 'रताळे (Sweet Potato)' : 'Sweet Potato', desc: isMr ? 'सोनेरी काप' : 'Golden Slices' },
    { name: isMr ? 'लसूण (Garlic)' : 'Garlic', desc: isMr ? 'पाकळ्या व पावडर' : 'Cloves & Powder' },
  ];

  return (
    <div className="space-y-16 sm:space-y-24 pb-16">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#174A25] via-[#1b532b] to-[#174A25] text-white pt-12 sm:pt-20 pb-24 sm:pb-32 px-4 sm:px-6 lg:px-8">
        {/* Background Subtle Organic Accents */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-10 left-10 w-96 h-96 rounded-full bg-[#5FAE3B] blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-[#D5A928] blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 sm:space-y-8 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold bg-white/10 text-[#D5A928] border border-white/15 backdrop-blur-sm">
                <Leaf className="w-4 h-4 text-[#5FAE3B]" />
                <span>{t('hero_badge')}</span>
              </div>

              <h1 className="text-3xl sm:text-5xl xl:text-6xl font-extrabold font-display tracking-tight leading-[1.15] text-white">
                {t('hero_title_1')} <br className="hidden sm:inline" />
                <span className="text-[#5FAE3B]">{t('hero_title_2')}</span>
              </h1>

              <p className="text-base sm:text-xl text-white/85 max-w-2xl leading-relaxed mx-auto lg:mx-0 font-normal">
                {t('hero_subtitle')}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onRouteChange('products')}
                  className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#5FAE3B] hover:bg-[#6ec247] text-[#174A25] text-sm sm:text-base font-bold transition-all duration-200 shadow-lg shadow-black/20 flex items-center justify-center gap-2 cursor-pointer group"
                >
                  <span>{t('hero_cta_explore')}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  type="button"
                  onClick={() => onOpenQuoteModal()}
                  className="w-full sm:w-auto px-7 py-4 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 text-sm sm:text-base font-bold transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <FileText className="w-4 h-4 text-[#D5A928]" />
                  <span>{t('hero_cta_quote')}</span>
                </button>

                <button
                  type="button"
                  onClick={() => onRouteChange('custom-processing')}
                  className="w-full sm:w-auto px-6 py-4 rounded-xl bg-[#286B35] hover:bg-[#1f592a] text-white border border-[#5FAE3B]/30 text-sm sm:text-base font-bold transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>{isMr ? 'सानुकूल प्रक्रिया' : 'Custom Job Work'}</span>
                </button>
              </div>

              {/* Quick Trust Highlights */}
              <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-y-2 gap-x-6 text-xs text-white/80">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#5FAE3B]" /> {isMr ? 'शून्य रासायनिक प्रिझर्व्हेटिव्ह्ज' : 'Zero Synthetic Preservatives'}
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#5FAE3B]" /> {isMr ? '१००% नैसर्गिक घटक' : '100% Natural Ingredients'}
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#5FAE3B]" /> {isMr ? 'घाऊक व व्यापारी पुरवठा' : 'B2B Commercial Supply'}
                </span>
              </div>
            </div>

            {/* Right Hero Visual: Real composition & product cards showcase */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white/20 bg-white/5 backdrop-blur-xs p-3">
                <img
                  src="https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=900&q=80"
                  alt="Pure fresh vegetables and dehydrated ingredients"
                  className="w-full h-80 sm:h-96 object-cover rounded-2xl"
                />

                {/* Floating Product Highlight Card */}
                <div className="absolute bottom-6 left-6 right-6 bg-[#F7F5E9]/95 backdrop-blur-md p-4 rounded-2xl border border-[#E8E2CC] shadow-xl text-[#174A25]">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-wider text-[#286B35] block">
                        {isMr ? 'उत्पादन केंद्र' : 'Processing Hub'}
                      </span>
                      <h4 className="text-base font-bold font-display">{isMr ? 'बारामती, पुणे, महाराष्ट्र' : 'Baramati, Pune, Maharashtra'}</h4>
                      <p className="text-xs text-[#1F2922]/75 mt-0.5">
                        {isMr ? 'काप • फ्लेक्स • शुद्ध पावडर • मसाले' : 'Vegetable Slices • Flakes • Powders • Spices'}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRouteChange('process')}
                      className="p-2.5 rounded-xl bg-[#174A25] text-white hover:bg-[#286B35] transition-colors cursor-pointer"
                      title="View Our Process"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Mini Produce Badges Strip */}
              <div className="grid grid-cols-4 gap-2 mt-3">
                {heroProduce.map((p, idx) => (
                  <div key={idx} className="bg-white/10 border border-white/15 rounded-xl p-2 text-center backdrop-blur-xs">
                    <p className="text-xs font-bold text-white leading-tight truncate">{p.name.split(' ')[0]}</p>
                    <p className="text-[10px] text-[#D5A928] truncate">{p.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUST STRIP */}
      <TrustStrip />

      {/* 3. PRODUCT SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#174A25]/10 text-[#174A25] border border-[#174A25]/15 mb-2">
              <Sparkles className="w-3.5 h-3.5 text-[#286B35]" />
              {t('prod_sec_badge')}
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#174A25] tracking-tight">
              {t('prod_sec_title')}
            </h2>
            <p className="text-sm sm:text-base text-[#1F2922]/75 mt-1 max-w-2xl">
              {t('prod_sec_subtitle')}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onRouteChange('products')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#174A25] hover:bg-[#286B35] text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
            >
              <span>{t('prod_view_all')}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Quick Category Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6 scrollbar-none">
          {categoriesList.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCat(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
                selectedCat === cat.id
                  ? 'bg-[#174A25] text-white shadow-sm'
                  : 'bg-white text-[#174A25] border border-[#E8E2CC] hover:border-[#5FAE3B] hover:bg-[#F7F5E9]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {displayedProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelect={onSelectProduct}
              onRequestQuote={onOpenQuoteModal}
            />
          ))}
        </div>

        {/* Custom Dehydration Banner Callout */}
        <div className="mt-12 bg-gradient-to-r from-[#174A25] to-[#286B35] rounded-3xl p-6 sm:p-10 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <span className="text-xs uppercase font-bold tracking-wider text-[#D5A928]">
              {t('custom_sec_badge')}
            </span>
            <h3 className="text-2xl sm:text-3xl font-display font-bold">
              {isMr ? 'विशिष्ट काप किंवा पावडर मेश साईज हवी आहे?' : 'Need Custom Slice, Flake, or Powder Mesh?'}
            </h3>
            <p className="text-white/80 text-sm max-w-xl">
              {t('custom_sec_desc')}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
            <button
              type="button"
              onClick={() => onRouteChange('custom-processing')}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-[#D5A928] hover:bg-[#c4981e] text-[#174A25] font-bold text-sm transition-colors shadow-sm text-center cursor-pointer"
            >
              {t('custom_cta')}
            </button>
            <button
              type="button"
              onClick={() => onOpenQuoteModal()}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold text-sm transition-colors text-center cursor-pointer"
            >
              {isMr ? 'मागणी नोंदवा' : 'Discuss Requirement'}
            </button>
          </div>
        </div>
      </section>

      {/* 4. B2B & BULK SUPPLY HIGHLIGHT */}
      <section className="bg-white py-16 sm:py-20 border-y border-[#E8E2CC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-[#286B35]/10 text-[#174A25]">
                <Building2 className="w-3.5 h-3.5 text-[#286B35]" />
                {t('b2b_sec_badge')}
              </div>

              <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#174A25] tracking-tight leading-tight">
                {t('b2b_sec_title')}
              </h2>

              <p className="text-sm sm:text-base text-[#1F2922]/80 leading-relaxed">
                {t('b2b_sec_subtitle')}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-xl bg-[#F7F5E9] border border-[#E8E2CC]">
                  <h4 className="font-bold text-sm text-[#174A25] mb-1">{t('b2b_benefit_1_title')}</h4>
                  <p className="text-xs text-[#1F2922]/70">{t('b2b_benefit_1_desc')}</p>
                </div>

                <div className="p-4 rounded-xl bg-[#F7F5E9] border border-[#E8E2CC]">
                  <h4 className="font-bold text-sm text-[#174A25] mb-1">{t('b2b_benefit_2_title')}</h4>
                  <p className="text-xs text-[#1F2922]/70">{t('b2b_benefit_2_desc')}</p>
                </div>

                <div className="p-4 rounded-xl bg-[#F7F5E9] border border-[#E8E2CC]">
                  <h4 className="font-bold text-sm text-[#174A25] mb-1">{t('b2b_benefit_3_title')}</h4>
                  <p className="text-xs text-[#1F2922]/70">{t('b2b_benefit_3_desc')}</p>
                </div>

                <div className="p-4 rounded-xl bg-[#F7F5E9] border border-[#E8E2CC]">
                  <h4 className="font-bold text-sm text-[#174A25] mb-1">{t('b2b_benefit_4_title')}</h4>
                  <p className="text-xs text-[#1F2922]/70">{t('b2b_benefit_4_desc')}</p>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => onRouteChange('b2b')}
                  className="px-6 py-3.5 rounded-xl bg-[#174A25] hover:bg-[#286B35] text-white text-sm font-bold transition-colors shadow-sm flex items-center gap-2 cursor-pointer"
                >
                  <span>{t('hero_cta_quote')}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 rounded-xl border border-[#286B35] text-[#174A25] hover:bg-[#5FAE3B]/10 text-sm font-bold transition-colors flex items-center gap-2"
                >
                  <MessageCircle className="w-4 h-4 text-[#286B35]" />
                  <span>{isMr ? 'B2B प्रतिनिधीशी बोला' : 'Chat with B2B Sales'}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="bg-[#F7F5E9] rounded-3xl p-6 sm:p-8 border border-[#E8E2CC]">
                <h3 className="text-lg font-bold font-display text-[#174A25] mb-4">
                  {isMr ? 'आम्ही सेवा पुरवत असलेले व्यवसाय:' : 'Target Industries & Buyers We Serve:'}
                </h3>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {[
                    isMr ? 'हॉटेल्स व रेस्टॉरंट्स' : 'Restaurants & Hotels',
                    isMr ? 'अन्न उत्पादक' : 'Food Manufacturers',
                    isMr ? 'क्लाउड किचन' : 'Cloud Kitchens',
                    isMr ? 'मसाले ब्रँड्स' : 'Spice Blenders',
                    isMr ? 'स्नॅक्स कंपन्या' : 'Snack Producers',
                    isMr ? 'कॅटरर्स' : 'Caterers',
                    isMr ? 'डिस्ट्रीब्यूटर्स' : 'Distributors',
                    isMr ? 'घाऊक व्यापारी' : 'Wholesalers',
                    isMr ? 'निर्यातदार' : 'Exporters',
                  ].map((item, idx) => (
                    <div 
                      key={idx} 
                      className="p-3 bg-white rounded-xl border border-[#E8E2CC] text-center text-xs font-semibold text-[#174A25] flex items-center justify-center min-h-[54px]"
                    >
                      {item}
                    </div>
                  ))}
                </div>

                <div className="mt-6 p-4 rounded-2xl bg-[#174A25] text-white flex items-center justify-between gap-4">
                  <div>
                    <h4 className="text-sm font-bold">{isMr ? 'काही विशिष्ट व्यावसायिक विचारणा आहे?' : 'Have a specific commercial requirement?'}</h4>
                    <p className="text-xs text-white/75 mt-0.5">{isMr ? 'थेट संपर्क साधा:' : 'Call our commercial team:'} {BUSINESS_INFO.phone}</p>
                  </div>
                  <a
                    href={`tel:${BUSINESS_INFO.phone}`}
                    className="p-2.5 bg-[#5FAE3B] text-[#174A25] rounded-xl hover:bg-[#D5A928] transition-colors shrink-0"
                    title="Call Now"
                  >
                    <PhoneCall className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. PROCESS & QUALITY PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge={t('proc_sec_badge')}
          title={t('proc_sec_title')}
          subtitle={t('proc_sec_subtitle')}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#E8E2CC] hover:border-[#5FAE3B] transition-all shadow-xs">
            <div className="w-12 h-12 rounded-xl bg-[#F7F5E9] text-[#174A25] flex items-center justify-center mb-4">
              <Leaf className="w-6 h-6 text-[#286B35]" />
            </div>
            <h3 className="text-xl font-bold font-display text-[#174A25] mb-2">
              {isMr ? 'निवडक शेतमाल' : 'Carefully Selected'}
            </h3>
            <p className="text-sm text-[#1F2922]/75 leading-relaxed">
              {isMr ? 'बारामती व महाराष्ट्रातील स्थानिक शेतकऱ्यांकडून उत्तम प्रतीचा शेतमाल निवडला जातो.' : 'Quality raw materials selected for processing from regional agricultural belts around Baramati and Maharashtra.'}
            </p>
          </div>

          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#E8E2CC] hover:border-[#5FAE3B] transition-all shadow-xs">
            <div className="w-12 h-12 rounded-xl bg-[#F7F5E9] text-[#174A25] flex items-center justify-center mb-4">
              <CheckCircle2 className="w-6 h-6 text-[#286B35]" />
            </div>
            <h3 className="text-xl font-bold font-display text-[#174A25] mb-2">
              {isMr ? 'स्वच्छ व नियंत्रित प्रक्रिया' : 'Hygienic Processing'}
            </h3>
            <p className="text-sm text-[#1F2922]/75 leading-relaxed">
              {isMr ? 'काटेकोर स्वच्छता, धुलाई व नियंत्रित तापमानात डिहायड्रेशन करून पोषण मूल्ये टिकवली जातात.' : 'Careful sorting, washing, peeling, and cutting under clean handling practices prior to controlled dehydration.'}
            </p>
          </div>

          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#E8E2CC] hover:border-[#5FAE3B] transition-all shadow-xs">
            <div className="w-12 h-12 rounded-xl bg-[#F7F5E9] text-[#174A25] flex items-center justify-center mb-4">
              <Boxes className="w-6 h-6 text-[#286B35]" />
            </div>
            <h3 className="text-xl font-bold font-display text-[#174A25] mb-2">
              {isMr ? 'सातत्यपूर्ण गुणवत्ता' : 'Consistent Quality'}
            </h3>
            <p className="text-sm text-[#1F2922]/75 leading-relaxed">
              {isMr ? 'प्रत्येक बॅचमध्ये एकसारखी चव, रंग, ओलावा संतुलन आणि वेळेत डिलिव्हरी.' : 'Continuous focus on consistency across batches, moisture equilibrium, and dependable delivery schedules.'}
            </p>
          </div>
        </div>

        <div className="text-center mt-10">
          <button
            type="button"
            onClick={() => onRouteChange('process')}
            className="inline-flex items-center gap-2 text-sm font-bold text-[#174A25] hover:text-[#286B35] group cursor-pointer"
          >
            <span>{isMr ? 'आमची ७-टप्प्यांची डिहायड्रेशन प्रक्रिया सविस्तर पहा' : 'Learn more about our 7-step dehydration process'}</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </section>

      {/* 6. APPLICATIONS SECTION */}
      <section className="bg-[#F7F5E9] py-16 sm:py-20 border-y border-[#E8E2CC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge={isMr ? 'अन्न व औद्योगिक उपयोग' : 'Culinary & Industrial Utility'}
            title={isMr ? 'डिहायड्रेटेड उत्पादनांचे विविध उपयोग' : 'Applications of Dehydrated Products'}
            subtitle={isMr ? 'घरगुती स्वयंपाकापासून ते मोठ्या अन्न प्रक्रिया उद्योगांपर्यंत, डिहायड्रेटेड उत्पादने देतात दीर्घायुष्य व सुलभ वापर.' : 'From everyday household gravies to commercial food processing lines, dehydrated ingredients offer unmatched convenience and stability.'}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {APPLICATIONS.map((app, idx) => (
              <div key={idx} className="bg-white rounded-2xl border border-[#E8E2CC] overflow-hidden group hover:shadow-lg transition-all">
                <div className="h-44 overflow-hidden relative">
                  <img
                    src={app.image}
                    alt={app.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  <h3 className="absolute bottom-3 left-4 right-4 text-white font-bold font-display text-lg">
                    {app.title}
                  </h3>
                </div>
                <div className="p-5">
                  <p className="text-xs sm:text-sm text-[#1F2922]/75 leading-relaxed">
                    {app.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. WHY CHOOSE PUREWAY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge={isMr ? 'प्युअरवे का?' : 'Why PureWay'}
          title={isMr ? 'प्युअरवे (PureWay) ची निवड का करावी?' : 'Why Choose PureWay?'}
          subtitle={isMr ? 'नैसर्गिक शुद्धता, शेतकऱ्यांशी थेट भागीदारी आणि विश्वासार्ह B2B पुरवठ्यासाठी आम्ही कटिबद्ध आहोत.' : 'Committed to natural purity, direct grower relationships, and responsive B2B collaboration.'}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_PUREWAY.map((item, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl border border-[#E8E2CC] flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-[#5FAE3B]/15 text-[#174A25] flex items-center justify-center shrink-0">
                <Leaf className="w-5 h-5 text-[#286B35]" />
              </div>
              <div>
                <h3 className="font-bold text-[#174A25] font-display text-base mb-1">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#1F2922]/75 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. FINAL HIGH-CONVERSION CTA BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#174A25] rounded-3xl p-8 sm:p-12 text-white text-center relative overflow-hidden shadow-2xl">
          <div className="relative z-10 max-w-3xl mx-auto space-y-6">
            <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold bg-white/10 text-[#D5A928] border border-white/15">
              {isMr ? 'डिहायड्रेटेड उत्पादने खरेदी करू इच्छिता?' : 'Ready to Source Dehydrated Ingredients?'}
            </span>

            <h2 className="text-2xl sm:text-4xl font-display font-bold tracking-tight">
              {isMr ? 'आपल्या व्यवसायासाठी शुद्ध नैसर्गिक उत्पादने मिळवा' : 'Get Natural Goodness, Purely Preserved for Your Business'}
            </h2>

            <p className="text-sm sm:text-base text-white/80 leading-relaxed">
              {isMr ? 'थेट फॅक्टरी दर, सॅम्पल्स आणि सानुकूल प्रक्रियेसाठी आजच बारामती येथील आमच्या टीमशी संपर्क करा.' : 'Connect with our team in Baramati today for direct factory pricing, sample availability, and custom processing options.'}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onOpenQuoteModal()}
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-[#5FAE3B] hover:bg-[#6ec247] text-[#174A25] font-bold text-sm shadow-md transition-colors cursor-pointer"
              >
                {t('quote_modal_title')}
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/25 font-bold text-sm transition-colors flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4 text-[#5FAE3B]" />
                WhatsApp: {BUSINESS_INFO.phone}
              </a>

              <a
                href={`tel:${BUSINESS_INFO.phone}`}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl border border-white/20 hover:bg-white/10 text-white font-bold text-sm transition-colors flex items-center justify-center gap-2"
              >
                <PhoneCall className="w-4 h-4" />
                {isMr ? 'कॉल करा' : 'Call Now'}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
