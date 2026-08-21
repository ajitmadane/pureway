import React, { useState } from 'react';
import { PageRoute } from '../types';
import { PRODUCTS, BUSINESS_INFO } from '../data/products';
import { saveInquiry } from '../utils/leadStorage';
import { getBulkQuoteWhatsAppUrl, getGeneralWhatsAppUrl } from '../utils/whatsapp';
import { 
  Building2, 
  Send, 
  CheckCircle2, 
  MessageCircle, 
  PhoneCall, 
  Sparkles, 
  Truck, 
  Layers, 
  Package, 
  ShieldCheck,
  TrendingDown,
  Clock
} from 'lucide-react';

interface B2BPageProps {
  onRouteChange: (route: PageRoute) => void;
  onOpenQuoteModal: () => void;
}

export const B2BPage: React.FC<B2BPageProps> = ({
  onRouteChange,
  onOpenQuoteModal,
}) => {
  const [fullName, setFullName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [businessType, setBusinessType] = useState('Food Manufacturer');
  const [product, setProduct] = useState('Onion Powder');
  const [quantity, setQuantity] = useState('');
  const [unit, setUnit] = useState('KG');
  const [packagingRequirement, setPackagingRequirement] = useState('');
  const [message, setMessage] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!fullName.trim()) {
      setErrorMessage('Please enter your full name');
      return;
    }
    if (!phone.trim()) {
      setErrorMessage('Please enter your contact phone or WhatsApp number');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setErrorMessage('Please enter a valid business email');
      return;
    }

    setIsSubmitting(true);

    try {
      saveInquiry({
        type: 'bulk_quote',
        fullName: fullName.trim(),
        companyName: companyName.trim() || undefined,
        phone: phone.trim(),
        email: email.trim(),
        businessType,
        product,
        quantity: quantity.trim() || undefined,
        unit,
        packagingRequirement: packagingRequirement.trim() || undefined,
        message: message.trim(),
      });

      setIsSubmitting(false);
      setIsSubmitted(true);
    } catch (err) {
      setIsSubmitting(false);
      setErrorMessage('Submission failed. Please reach us directly via WhatsApp or Phone.');
    }
  };

  const openWhatsApp = () => {
    const url = getBulkQuoteWhatsAppUrl({
      product,
      quantity,
      unit,
      companyName,
      businessType
    });
    window.open(url, '_blank');
  };

  const b2bBenefits = [
    {
      title: 'Bulk Quantities & Lot Supply',
      desc: 'Scalable supply lines capable of handling recurring commercial requirements from 100 kg to multiple metric tons.',
      icon: Layers
    },
    {
      title: 'Consistent Processing',
      desc: 'Uniform moisture specifications, standard slice dimensions, and fine pulverization for predictable kitchen & factory formulations.',
      icon: ShieldCheck
    },
    {
      title: 'Custom Requirements',
      desc: 'Adjustable mesh sizes, specialized cuts, and custom blend formulations suited to your product recipes.',
      icon: Sparkles
    },
    {
      title: 'Flexible Industrial Packaging',
      desc: 'From 1kg sealed pouches to 5kg, 10kg, 20kg poly-lined corrugated cartons and fiber drums.',
      icon: Package
    },
    {
      title: 'Eliminate Prep & Spoilage Waste',
      desc: 'Zero peeling labor, zero onion tears, and 100% usable yield that eliminates vegetable spoilage in high-volume kitchens.',
      icon: TrendingDown
    },
    {
      title: 'Direct Business Communication',
      desc: 'Transparent pricing, responsive sales support, and direct coordination from Baramati, Pune.',
      icon: PhoneCall
    }
  ];

  const targetIndustries = [
    { name: 'Restaurants & Hotels', desc: 'Consistent gravy and seasoning bases with reduced prep labor' },
    { name: 'Food Manufacturers', desc: 'Instant noodles, soup premixes, snack seasoning, and extruded snacks' },
    { name: 'Cloud Kitchens & Caterers', desc: 'Stable food costs and compact ingredient storage' },
    { name: 'Spice Blenders & Masala Brands', desc: 'Pure single-origin Haldi, Dhaniya, Ginger, and Garlic powders' },
    { name: 'Snack & Namkeen Brands', desc: 'Evenly adhering seasoning powders and crunchy dehydrated chips' },
    { name: 'Distributors & Wholesalers', desc: 'Reliable regional wholesale supply with private label options' },
    { name: 'Exporters & Trading Houses', desc: 'Batch-tested dehydrated vegetables ready for export logistics' },
    { name: 'Ready-to-Cook (RTC) Brands', desc: 'Pre-portioned dehydrated vegetable cubes and flakes for meal kits' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-16 sm:space-y-24">
      {/* Hero Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#174A25]/10 text-[#174A25] border border-[#174A25]/15">
          <Building2 className="w-3.5 h-3.5 text-[#286B35]" />
          B2B &amp; Commercial Supply
        </div>
        <h1 className="text-3xl sm:text-5xl font-display font-bold text-[#174A25] tracking-tight">
          Reliable Dehydrated Ingredients <br />
          <span className="text-[#5FAE3B]">for Your Business</span>
        </h1>
        <p className="text-base sm:text-lg text-[#1F2922]/80 leading-relaxed">
          PureWay supplies bulk dehydrated vegetable powders, flakes, slices, chips, and spices directly from Baramati, Maharashtra to food businesses across India.
        </p>
      </div>

      {/* Target Buyer Sectors */}
      <div className="space-y-8">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-[#174A25]">
            Serving Diverse Food Sectors
          </h2>
          <p className="text-xs sm:text-sm text-[#1F2922]/70 mt-1">
            Optimized ingredient stability for high-volume kitchens and manufacturing plants.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {targetIndustries.map((ind, idx) => (
            <div key={idx} className="bg-white p-5 rounded-2xl border border-[#E8E2CC] space-y-1 hover:border-[#5FAE3B] transition-all">
              <h3 className="font-bold text-sm text-[#174A25] font-display flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#5FAE3B]" />
                {ind.name}
              </h3>
              <p className="text-xs text-[#1F2922]/70 leading-relaxed pl-4">
                {ind.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* B2B Benefits Grid */}
      <div className="bg-[#F7F5E9] rounded-3xl p-8 sm:p-12 border border-[#E8E2CC] space-y-8">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-[#174A25]">
            Why Businesses Partner with PureWay
          </h2>
          <p className="text-xs sm:text-sm text-[#1F2922]/70 mt-1">
            Predictable raw material quality without agricultural price volatility.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {b2bBenefits.map((ben, idx) => {
            const Icon = ben.icon;
            return (
              <div key={idx} className="bg-white p-6 rounded-2xl border border-[#E8E2CC] space-y-2.5">
                <div className="w-10 h-10 rounded-xl bg-[#F7F5E9] text-[#174A25] flex items-center justify-center">
                  <Icon className="w-5 h-5 text-[#286B35]" />
                </div>
                <h3 className="font-bold text-base text-[#174A25] font-display">
                  {ben.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#1F2922]/75 leading-relaxed">
                  {ben.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Bulk Quote Form (Section 12 of prompt) */}
      <div id="bulk-quote-form" className="bg-white rounded-3xl border border-[#E8E2CC] overflow-hidden shadow-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Summary Panel */}
          <div className="lg:col-span-5 bg-[#174A25] text-white p-8 sm:p-12 flex flex-col justify-between space-y-8">
            <div className="space-y-4">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-white/10 text-[#D5A928] border border-white/15">
                Wholesale &amp; Commercial Pricing
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold font-display tracking-tight">
                Request a Bulk Commercial Quotation
              </h2>
              <p className="text-sm text-white/80 leading-relaxed">
                Fill out the procurement inquiry form with your target quantities. Our commercial desk in Baramati will respond with lot availability, specifications, and volume pricing.
              </p>
            </div>

            <div className="space-y-3 text-xs text-white/85 pt-4 border-t border-white/15">
              <p className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#5FAE3B] shrink-0" />
                <span>Fast quote turnaround within business hours</span>
              </p>
              <p className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#5FAE3B] shrink-0" />
                <span>Sample batches available for testing</span>
              </p>
              <p className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#5FAE3B] shrink-0" />
                <span>Door delivery freight support across Maharashtra &amp; India</span>
              </p>
            </div>

            <div className="p-4 bg-white/10 rounded-2xl border border-white/10 text-xs space-y-1">
              <p className="font-bold text-[#D5A928]">PureWay Commercial Desk</p>
              <p>Phone: <a href={`tel:${BUSINESS_INFO.phone}`} className="underline text-white font-bold">{BUSINESS_INFO.phone}</a></p>
              <p>Email: <a href={`mailto:${BUSINESS_INFO.email}`} className="underline text-white">{BUSINESS_INFO.email}</a></p>
            </div>
          </div>

          {/* Right Form Panel */}
          <div className="lg:col-span-7 p-6 sm:p-12">
            {isSubmitted ? (
              <div className="py-12 text-center space-y-6">
                <div className="w-16 h-16 bg-[#5FAE3B]/20 text-[#174A25] rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10 text-[#286B35]" />
                </div>
                <div className="max-w-md mx-auto space-y-2">
                  <h3 className="text-2xl font-bold font-display text-[#174A25]">
                    Thank you! Your inquiry has been received.
                  </h3>
                  <p className="text-sm text-[#1F2922]/80 leading-relaxed">
                    Our commercial procurement team will review your specifications and contact you shortly with quotation and delivery schedules.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row justify-center gap-3 pt-4">
                  <button
                    type="button"
                    onClick={openWhatsApp}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#286B35] text-white font-bold text-sm hover:bg-[#174A25] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Open in WhatsApp
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsSubmitted(false);
                      setFullName('');
                      setCompanyName('');
                      setPhone('');
                      setEmail('');
                      setQuantity('');
                      setPackagingRequirement('');
                      setMessage('');
                    }}
                    className="px-6 py-3 rounded-xl border border-[#174A25]/20 text-[#174A25] font-bold text-sm hover:bg-[#F7F5E9] transition-colors"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {errorMessage && (
                  <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl font-medium">
                    {errorMessage}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#174A25] mb-1">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Anand Shinde"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2CC] bg-[#F7F5E9] text-sm focus:outline-none focus:ring-2 focus:ring-[#286B35] text-[#1F2922]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#174A25] mb-1">
                      Company Name
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Spice Route Foods"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2CC] bg-[#F7F5E9] text-sm focus:outline-none focus:ring-2 focus:ring-[#286B35] text-[#1F2922]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#174A25] mb-1">
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2CC] bg-[#F7F5E9] text-sm focus:outline-none focus:ring-2 focus:ring-[#286B35] text-[#1F2922]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#174A25] mb-1">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="procurement@company.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2CC] bg-[#F7F5E9] text-sm focus:outline-none focus:ring-2 focus:ring-[#286B35] text-[#1F2922]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#174A25] mb-1">
                      Business Type
                    </label>
                    <select
                      value={businessType}
                      onChange={(e) => setBusinessType(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2CC] bg-[#F7F5E9] text-sm focus:outline-none focus:ring-2 focus:ring-[#286B35] text-[#1F2922]"
                    >
                      <option value="Restaurant">Restaurant</option>
                      <option value="Hotel">Hotel</option>
                      <option value="Food Manufacturer">Food Manufacturer</option>
                      <option value="Distributor">Distributor</option>
                      <option value="Wholesaler">Wholesaler</option>
                      <option value="Retailer">Retailer</option>
                      <option value="Caterer">Caterer</option>
                      <option value="Exporter">Exporter</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#174A25] mb-1">
                      Product <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={product}
                      onChange={(e) => setProduct(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2CC] bg-[#F7F5E9] text-sm focus:outline-none focus:ring-2 focus:ring-[#286B35] text-[#1F2922]"
                    >
                      {PRODUCTS.map((p) => (
                        <option key={p.id} value={p.name}>
                          {p.name}
                        </option>
                      ))}
                      <option value="Multiple Products / Mix Lot">Multiple Products</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div className="col-span-2">
                    <label className="block text-xs font-semibold text-[#174A25] mb-1">
                      Quantity Required
                    </label>
                    <input
                      type="number"
                      placeholder="e.g. 100, 500, 2000"
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2CC] bg-[#F7F5E9] text-sm focus:outline-none focus:ring-2 focus:ring-[#286B35] text-[#1F2922]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#174A25] mb-1">
                      Unit
                    </label>
                    <select
                      value={unit}
                      onChange={(e) => setUnit(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2CC] bg-[#F7F5E9] text-sm focus:outline-none focus:ring-2 focus:ring-[#286B35] text-[#1F2922]"
                    >
                      <option value="KG">KG</option>
                      <option value="Ton">Ton</option>
                      <option value="Pieces">Pieces</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#174A25] mb-1">
                    Packaging Requirement
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 5kg poly bags, 25kg master cartons, custom branded"
                    value={packagingRequirement}
                    onChange={(e) => setPackagingRequirement(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2CC] bg-[#F7F5E9] text-sm focus:outline-none focus:ring-2 focus:ring-[#286B35] text-[#1F2922]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#174A25] mb-1">
                    Message / Delivery City
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Destination city, required delivery timeframe, sample requests..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border border-[#E8E2CC] bg-[#F7F5E9] text-sm focus:outline-none focus:ring-2 focus:ring-[#286B35] text-[#1F2922]"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:flex-1 py-3.5 px-6 rounded-xl bg-[#174A25] hover:bg-[#286B35] text-white font-bold text-sm transition-colors flex items-center justify-center gap-2 shadow-md cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>{isSubmitting ? 'Sending Request...' : 'Request a Quote'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={openWhatsApp}
                    className="w-full sm:w-auto py-3.5 px-5 rounded-xl border-2 border-[#286B35] text-[#174A25] hover:bg-[#5FAE3B]/10 font-bold text-sm transition-colors flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4 text-[#286B35]" />
                    <span>WhatsApp</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
