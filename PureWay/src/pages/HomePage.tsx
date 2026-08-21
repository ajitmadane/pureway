import React from 'react';
import { PageRoute, Product } from '../types';
import { PRODUCTS, WHY_PUREWAY, APPLICATIONS, BUSINESS_INFO } from '../data/products';
import { TrustStrip } from '../components/TrustStrip';
import { SectionHeading } from '../components/SectionHeading';
import { ProductCard } from '../components/ProductCard';
import { getGeneralWhatsAppUrl } from '../utils/whatsapp';
import { 
  ArrowRight, 
  MessageCircle, 
  Sparkles, 
  CheckCircle2, 
  Building2, 
  Sliders, 
  Leaf, 
  Boxes, 
  PhoneCall, 
  FileText,
  ShieldAlert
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
  const featuredProducts = PRODUCTS.filter(p => p.featured).slice(0, 6);
  const whatsappUrl = getGeneralWhatsAppUrl();

  const heroProduce = [
    { name: 'Okra (Bhindi)', desc: 'Whole & Slices', color: 'bg-emerald-800' },
    { name: 'Beetroot', desc: 'Ruby Chips & Powder', color: 'bg-rose-900' },
    { name: 'Sweet Potato', desc: 'Golden Slices', color: 'bg-amber-700' },
    { name: 'Garlic', desc: 'Cloves, Flakes & Powder', color: 'bg-stone-700' },
    { name: 'Onion', desc: 'Red/White Flakes & Powder', color: 'bg-orange-800' },
    { name: 'Ginger', desc: 'Zesty Sonth Powder', color: 'bg-yellow-800' },
    { name: 'Turmeric (Haldi)', desc: 'Pure Curcumin Grind', color: 'bg-amber-600' },
    { name: 'Coriander (Dhaniya)', desc: 'Aromatic Powder', color: 'bg-lime-800' },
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
                <span>Baramati, Pune • Natural Dehydration Specialists</span>
              </div>

              <h1 className="text-3xl sm:text-5xl xl:text-6xl font-extrabold font-display tracking-tight leading-[1.15] text-white">
                Naturally Dehydrated. <br className="hidden sm:inline" />
                <span className="text-[#5FAE3B]">Purely Preserved.</span>
              </h1>

              <p className="text-base sm:text-xl text-white/85 max-w-2xl leading-relaxed mx-auto lg:mx-0 font-normal">
                Premium dehydrated fruits and vegetables processed with care for homes, restaurants, food businesses and bulk buyers.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onRouteChange('products')}
                  className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#5FAE3B] hover:bg-[#6ec247] text-[#174A25] text-sm sm:text-base font-bold transition-all duration-200 shadow-lg shadow-black/20 flex items-center justify-center gap-2 cursor-pointer group"
                >
                  <span>Explore Products</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  type="button"
                  onClick={() => onOpenQuoteModal()}
                  className="w-full sm:w-auto px-7 py-4 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 text-sm sm:text-base font-bold transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <FileText className="w-4 h-4 text-[#D5A928]" />
                  <span>Get a Bulk Quote</span>
                </button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-6 py-4 rounded-xl bg-[#286B35] hover:bg-[#1f592a] text-white border border-[#5FAE3B]/30 text-sm sm:text-base font-bold transition-all duration-200 flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4 text-[#5FAE3B]" />
                  <span>WhatsApp Us</span>
                </a>
              </div>

              {/* Quick Trust Highlights */}
              <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-y-2 gap-x-6 text-xs text-white/80">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#5FAE3B]" /> Zero Synthetic Preservatives
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#5FAE3B]" /> 100% Natural Ingredients
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#5FAE3B]" /> B2B Commercial Supply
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
                        Processing Hub
                      </span>
                      <h4 className="text-base font-bold font-display">Baramati, Pune, Maharashtra</h4>
                      <p className="text-xs text-[#1F2922]/75 mt-0.5">Vegetable Slices • Flakes • Powders • Spices</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRouteChange('process')}
                      className="p-2.5 rounded-xl bg-[#174A25] text-white hover:bg-[#286B35] transition-colors"
                      title="View Our Process"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Mini Produce Badges Strip */}
              <div className="grid grid-cols-4 gap-2 mt-3">
                {heroProduce.slice(0, 4).map((p, idx) => (
                  <div key={idx} className="bg-white/10 border border-white/15 rounded-xl p-2 text-center backdrop-blur-xs">
                    <p className="text-xs font-bold text-white leading-tight truncate">{p.name.split(' ')[0]}</p>
                    <p className="text-[10px] text-[#D5A928] truncate">{p.desc.split(' ')[0]}</p>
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
              Natural &bull; Hygienic &bull; Preservative Free
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#174A25] tracking-tight">
              Our Dehydrated Products
            </h2>
            <p className="text-sm sm:text-base text-[#1F2922]/75 mt-1 max-w-2xl">
              Pure ingredients. Carefully dehydrated. Ready for everyday use and industrial applications.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onRouteChange('products')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#174A25] hover:bg-[#286B35] text-white text-xs sm:text-sm font-bold transition-colors"
            >
              <span>View Full Catalogue</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {featuredProducts.map((product) => (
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
              Specialized Processing Capability
            </span>
            <h3 className="text-2xl sm:text-3xl font-display font-bold">
              Need Custom Slice, Flake, or Powder Mesh?
            </h3>
            <p className="text-white/80 text-sm max-w-xl">
              We process custom raw materials, adjust particle sizes, and handle bulk contract dehydration for food businesses and distributors.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
            <button
              type="button"
              onClick={() => onRouteChange('custom-processing')}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-[#D5A928] hover:bg-[#c4981e] text-[#174A25] font-bold text-sm transition-colors shadow-sm text-center"
            >
              Explore Custom Processing
            </button>
            <button
              type="button"
              onClick={() => onOpenQuoteModal()}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold text-sm transition-colors text-center"
            >
              Discuss Requirement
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
                B2B &amp; Commercial Supply
              </div>

              <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#174A25] tracking-tight leading-tight">
                Reliable Dehydrated Ingredients for Your Business
              </h2>

              <p className="text-sm sm:text-base text-[#1F2922]/80 leading-relaxed">
                Whether you run a restaurant kitchen, food manufacturing plant, cloud kitchen chain, or spice brand, PureWay delivers stable, hygienic, moisture-controlled dehydrated raw ingredients in commercial quantities.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-xl bg-[#F7F5E9] border border-[#E8E2CC]">
                  <h4 className="font-bold text-sm text-[#174A25] mb-1">Bulk Quantities &amp; Lots</h4>
                  <p className="text-xs text-[#1F2922]/70">Supply capability from small trial batches to multi-ton consignments.</p>
                </div>

                <div className="p-4 rounded-xl bg-[#F7F5E9] border border-[#E8E2CC]">
                  <h4 className="font-bold text-sm text-[#174A25] mb-1">Flexible Packaging</h4>
                  <p className="text-xs text-[#1F2922]/70">Food-grade poly bags, master cartons with liners, and custom bulk packing.</p>
                </div>

                <div className="p-4 rounded-xl bg-[#F7F5E9] border border-[#E8E2CC]">
                  <h4 className="font-bold text-sm text-[#174A25] mb-1">Consistent Processing</h4>
                  <p className="text-xs text-[#1F2922]/70">Uniform moisture control and calibrated slicing across batches.</p>
                </div>

                <div className="p-4 rounded-xl bg-[#F7F5E9] border border-[#E8E2CC]">
                  <h4 className="font-bold text-sm text-[#174A25] mb-1">Direct Communication</h4>
                  <p className="text-xs text-[#1F2922]/70">Direct contact with our operations desk in Baramati, Maharashtra.</p>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => onRouteChange('b2b')}
                  className="px-6 py-3.5 rounded-xl bg-[#174A25] hover:bg-[#286B35] text-white text-sm font-bold transition-colors shadow-sm flex items-center gap-2"
                >
                  <span>Request Bulk Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 rounded-xl border border-[#286B35] text-[#174A25] hover:bg-[#5FAE3B]/10 text-sm font-bold transition-colors flex items-center gap-2"
                >
                  <MessageCircle className="w-4 h-4 text-[#286B35]" />
                  <span>Chat with B2B Sales</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="bg-[#F7F5E9] rounded-3xl p-6 sm:p-8 border border-[#E8E2CC]">
                <h3 className="text-lg font-bold font-display text-[#174A25] mb-4">
                  Target Industries &amp; Buyers We Serve:
                </h3>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {[
                    'Restaurants & Hotels',
                    'Food Manufacturers',
                    'Cloud Kitchens',
                    'Spice Blenders',
                    'Snack Producers',
                    'Caterers',
                    'Distributors',
                    'Wholesalers',
                    'Exporters',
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
                    <h4 className="text-sm font-bold">Have a specific commercial requirement?</h4>
                    <p className="text-xs text-white/75 mt-0.5">Call our commercial team: {BUSINESS_INFO.phone}</p>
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
          badge="Hygienic Workflow"
          title="Quality You Can Trust"
          subtitle="Careful handling and disciplined dehydration from raw harvest selection to final dispatched packaging."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#E8E2CC] hover:border-[#5FAE3B] transition-all shadow-xs">
            <div className="w-12 h-12 rounded-xl bg-[#F7F5E9] text-[#174A25] flex items-center justify-center mb-4">
              <Leaf className="w-6 h-6 text-[#286B35]" />
            </div>
            <h3 className="text-xl font-bold font-display text-[#174A25] mb-2">Carefully Selected</h3>
            <p className="text-sm text-[#1F2922]/75 leading-relaxed">
              Quality raw materials selected for processing from regional agricultural belts around Baramati and Maharashtra.
            </p>
          </div>

          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#E8E2CC] hover:border-[#5FAE3B] transition-all shadow-xs">
            <div className="w-12 h-12 rounded-xl bg-[#F7F5E9] text-[#174A25] flex items-center justify-center mb-4">
              <CheckCircle2 className="w-6 h-6 text-[#286B35]" />
            </div>
            <h3 className="text-xl font-bold font-display text-[#174A25] mb-2">Hygienic Processing</h3>
            <p className="text-sm text-[#1F2922]/75 leading-relaxed">
              Careful sorting, washing, peeling, and cutting under clean handling practices prior to controlled dehydration.
            </p>
          </div>

          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#E8E2CC] hover:border-[#5FAE3B] transition-all shadow-xs">
            <div className="w-12 h-12 rounded-xl bg-[#F7F5E9] text-[#174A25] flex items-center justify-center mb-4">
              <Boxes className="w-6 h-6 text-[#286B35]" />
            </div>
            <h3 className="text-xl font-bold font-display text-[#174A25] mb-2">Consistent Quality</h3>
            <p className="text-sm text-[#1F2922]/75 leading-relaxed">
              Continuous focus on consistency across batches, moisture equilibrium, and dependable delivery schedules.
            </p>
          </div>
        </div>

        <div className="text-center mt-10">
          <button
            type="button"
            onClick={() => onRouteChange('process')}
            className="inline-flex items-center gap-2 text-sm font-bold text-[#174A25] hover:text-[#286B35] group"
          >
            <span>Learn more about our 7-step dehydration process</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </section>

      {/* 6. APPLICATIONS SECTION */}
      <section className="bg-[#F7F5E9] py-16 sm:py-20 border-y border-[#E8E2CC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Culinary &amp; Industrial Utility"
            title="Applications of Dehydrated Products"
            subtitle="From everyday household gravies to commercial food processing lines, dehydrated ingredients offer unmatched convenience and stability."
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
          badge="Why PureWay"
          title="Why Choose PureWay?"
          subtitle="Committed to natural purity, direct grower relationships, and responsive B2B collaboration."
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

      {/* 8. TESTIMONIALS & CERTIFICATIONS PLACEHOLDERS (Strict compliance with rules 34 & 35) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Customer Reviews Placeholder (Rule 34: No fake testimonials) */}
          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#E8E2CC] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-bold font-display text-[#174A25]">
                  What Our Customers Say
                </h3>
                <span className="text-xs font-medium text-[#1F2922]/50 bg-[#F7F5E9] px-2.5 py-1 rounded-md border border-[#E8E2CC]">
                  Feedback
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#1F2922]/70 leading-relaxed">
                Customer reviews and verified commercial feedback will appear here as client partnerships are formalized.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-[#E8E2CC] flex items-center justify-between">
              <span className="text-xs font-semibold text-[#174A25]">
                Partnering with PureWay?
              </span>
              <a
                href={`mailto:${BUSINESS_INFO.email}?subject=Customer Review / Feedback for PureWay`}
                className="text-xs font-bold text-[#286B35] hover:underline"
              >
                Submit Feedback &rarr;
              </a>
            </div>
          </div>

          {/* Certifications & Compliances Placeholder (Rule 35: No invented certifications) */}
          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#E8E2CC] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-bold font-display text-[#174A25]">
                  Compliance &amp; Quality Documentation
                </h3>
                <span className="text-xs font-medium text-[#1F2922]/50 bg-[#F7F5E9] px-2.5 py-1 rounded-md border border-[#E8E2CC]">
                  Verification
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#1F2922]/70 leading-relaxed">
                Official regulatory documentation, batch test reports, and laboratory parameters are available for commercial procurement upon direct request.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-[#E8E2CC] flex items-center justify-between">
              <span className="text-xs font-semibold text-[#174A25]">
                Need documentation for procurement?
              </span>
              <button
                type="button"
                onClick={() => onOpenQuoteModal()}
                className="text-xs font-bold text-[#286B35] hover:underline"
              >
                Request Specs &rarr;
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 9. FINAL HIGH-CONVERSION CTA BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#174A25] rounded-3xl p-8 sm:p-12 text-white text-center relative overflow-hidden shadow-2xl">
          <div className="relative z-10 max-w-3xl mx-auto space-y-6">
            <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold bg-white/10 text-[#D5A928] border border-white/15">
              Ready to Source Dehydrated Ingredients?
            </span>

            <h2 className="text-2xl sm:text-4xl font-display font-bold tracking-tight">
              Get Natural Goodness, Purely Preserved for Your Business
            </h2>

            <p className="text-sm sm:text-base text-white/80 leading-relaxed">
              Connect with our team in Baramati today for direct factory pricing, sample availability, and custom processing options.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onOpenQuoteModal()}
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-[#5FAE3B] hover:bg-[#6ec247] text-[#174A25] font-bold text-sm shadow-md transition-colors"
              >
                Get a Bulk Quote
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
                Call Now
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
