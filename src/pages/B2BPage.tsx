import React, { useState } from 'react';
import { PageRoute } from '../types';
import { PRODUCTS, BUSINESS_INFO } from '../data/products';
import { saveInquiry } from '../utils/leadStorage';
import { getBulkQuoteWhatsAppUrl } from '../utils/whatsapp';
import { useLanguage } from '../context/LanguageContext';
import { 
  Building2, 
  Send, 
  CheckCircle2, 
  MessageCircle, 
  PhoneCall, 
  Sparkles, 
  Layers, 
  Package, 
  ShieldCheck,
  TrendingDown,
  Check,
} from 'lucide-react';

interface B2BPageProps {
  onRouteChange: (route: PageRoute) => void;
  onOpenQuoteModal: () => void;
}

export const B2BPage: React.FC<B2BPageProps> = ({
}) => {
  const { language, t } = useLanguage();
  const isMr = language === 'mr';

  const [fullName, setFullName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [businessType, setBusinessType] = useState('Food Manufacturer');
  const [selectedProducts, setSelectedProducts] = useState<string[]>(['Onion Powder']);
  const [quantity, setQuantity] = useState('');
  const [unit, setUnit] = useState('KG');
  const [packagingRequirement, setPackagingRequirement] = useState('');
  const [message, setMessage] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const toggleProduct = (prodName: string) => {
    setSelectedProducts((prev) => {
      if (prev.includes(prodName)) {
        return prev.filter((p) => p !== prodName);
      } else {
        return [...prev, prodName];
      }
    });
  };

  const handleSelectAll = () => {
    setSelectedProducts(PRODUCTS.map((p) => p.name));
  };

  const handleClearAll = () => {
    setSelectedProducts([]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!fullName.trim()) {
      setErrorMessage(isMr ? 'कृपया आपले पूर्ण नाव प्रविष्ट करा' : 'Please enter your full name');
      return;
    }
    if (!phone.trim()) {
      setErrorMessage(isMr ? 'कृपया आपला संपर्क फोन किंवा व्हॉट्सअ‍ॅप नंबर प्रविष्ट करा' : 'Please enter your contact phone or WhatsApp number');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setErrorMessage(isMr ? 'कृपया वैध ईमेल पत्ता प्रविष्ट करा' : 'Please enter a valid business email');
      return;
    }
    if (selectedProducts.length === 0) {
      setErrorMessage(isMr ? 'कृपया किमान एक उत्पादन निवडा' : 'Please select at least one product');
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
        product: selectedProducts.join(', '),
        selectedProducts: selectedProducts,
        quantity: quantity.trim() || undefined,
        unit,
        packagingRequirement: packagingRequirement.trim() || undefined,
        message: message.trim(),
      });

      setIsSubmitting(false);
      setIsSubmitted(true);
    } catch (err) {
      setIsSubmitting(false);
      setErrorMessage(isMr ? 'माहिती सबमिट करता आली नाही. कृपया थेट फोन किंवा व्हॉट्सअ‍ॅपवर संपर्क करा.' : 'Submission failed. Please reach us directly via WhatsApp or Phone.');
    }
  };

  const openWhatsApp = () => {
    const url = getBulkQuoteWhatsAppUrl({
      product: selectedProducts.join(', '),
      quantity,
      unit,
      companyName,
      businessType
    });
    window.open(url, '_blank');
  };

  const b2bBenefits = [
    {
      title: isMr ? 'मोठ्या प्रमाणावर पुरवठा क्षमता' : 'Bulk Quantities & Lot Supply',
      desc: isMr ? '१०० किलोपासून ते अनेक टन क्षमतेपर्यंत सातत्यपूर्ण व्यापारी पुरवठा.' : 'Scalable supply lines capable of handling recurring commercial requirements from 100 kg to multiple metric tons.',
      icon: Layers
    },
    {
      title: isMr ? 'सातत्यपूर्ण प्रक्रिया व गुणवत्ता' : 'Consistent Processing',
      desc: isMr ? 'ओलावा नियंत्रण, एकसारखा आकार आणि उत्तम पावडर ग्राइंडिंग.' : 'Uniform moisture specifications, standard slice dimensions, and fine pulverization for predictable kitchen & factory formulations.',
      icon: ShieldCheck
    },
    {
      title: isMr ? 'सानुकूल गरजांनुसार उत्पादन' : 'Custom Requirements',
      desc: isMr ? 'आपल्या गरजेनुसार मेश साईज, विशेष काप आणि फॉर्म्युलेशन्स उपलब्ध.' : 'Adjustable mesh sizes, specialized cuts, and custom blend formulations suited to your product recipes.',
      icon: Sparkles
    },
    {
      title: isMr ? 'लवचिक औद्योगिक पॅकेजिंग' : 'Flexible Industrial Packaging',
      desc: isMr ? '१ किलो पाऊचपासून ते २५ किलो पॉली-लाइनर बॉक्सेस व बॅग्ज.' : 'From 1kg sealed pouches to 5kg, 10kg, 20kg poly-lined corrugated cartons and fiber drums.',
      icon: Package
    },
    {
      title: isMr ? 'कापणी व नासाडीचा खर्च शून्य' : 'Eliminate Prep & Spoilage Waste',
      desc: isMr ? 'कांदा, लसूण कापण्याचे कष्ट नाहीत आणि भाज्या खराब होण्याची चिंता नाही.' : 'Zero peeling labor, zero onion tears, and 100% usable yield that eliminates vegetable spoilage in high-volume kitchens.',
      icon: TrendingDown
    },
    {
      title: isMr ? 'थेट व्यावसायिक संवाद' : 'Direct Business Communication',
      desc: isMr ? 'पारदर्शक दर आणि बारामती, पुणे येथून थेट समन्वय.' : 'Transparent pricing, responsive sales support, and direct coordination from Baramati, Pune.',
      icon: PhoneCall
    }
  ];

  const targetIndustries = [
    { name: isMr ? 'हॉटेल्स व रेस्टॉरंट्स' : 'Restaurants & Hotels', desc: isMr ? 'ग्रेव्ही आणि मसाला बेससाठी सातत्यपूर्ण चव' : 'Consistent gravy and seasoning bases with reduced prep labor' },
    { name: isMr ? 'अन्न उत्पादक कंपन्या' : 'Food Manufacturers', desc: isMr ? 'इन्स्टंट नूडल्स, सूप मिक्स आणि स्नॅक्ससाठी' : 'Instant noodles, soup premixes, snack seasoning, and extruded snacks' },
    { name: isMr ? 'क्लाउड किचन व मेस' : 'Cloud Kitchens & Caterers', desc: isMr ? 'कमी जागेत साठवणूक आणि नियंत्रित खर्च' : 'Stable food costs and compact ingredient storage' },
    { name: isMr ? 'मसाले ब्रँड्स व ब्लेंडर्स' : 'Spice Blenders & Masala Brands', desc: isMr ? 'हळद, धने, आले आणि लसूण शुद्ध पावडर' : 'Pure single-origin Haldi, Dhaniya, Ginger, and Garlic powders' },
    { name: isMr ? 'स्नॅक्स व नमकीन उत्पादक' : 'Snack & Namkeen Brands', desc: isMr ? 'सिझनिंग पावडर आणि कुरकुरीत व्हेजी चिप्स' : 'Evenly adhering seasoning powders and crunchy dehydrated chips' },
    { name: isMr ? 'घाऊक व्यापारी व वितरक' : 'Distributors & Wholesalers', desc: isMr ? 'विश्वासार्ह पुरवठा आणि प्रायव्हेट लेबलिंग' : 'Reliable regional wholesale supply with private label options' },
    { name: isMr ? 'निर्यातदार' : 'Exporters & Trading Houses', desc: isMr ? 'आंतरराष्ट्रीय मानकांनुसार बॅच टेस्टेड माल' : 'Batch-tested dehydrated vegetables ready for export logistics' },
    { name: isMr ? 'शेतकरी उत्पादक कंपन्या (FPO)' : 'Farmer Producer Companies', desc: isMr ? 'शेतमालावर प्रक्रिया करून मूल्यवर्धन' : 'Custom processing of seasonal vegetable harvest' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-16 sm:space-y-24">
      {/* Hero Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#174A25]/10 text-[#174A25] border border-[#174A25]/15">
          <Building2 className="w-3.5 h-3.5 text-[#286B35]" />
          {t('b2b_sec_badge')}
        </div>
        <h1 className="text-3xl sm:text-5xl font-display font-bold text-[#174A25] tracking-tight">
          {isMr ? 'आपल्या व्यवसायासाठी विश्वासार्ह' : 'Reliable Dehydrated Ingredients'} <br />
          <span className="text-[#5FAE3B]">{isMr ? 'डिहायड्रेटेड उत्पादने' : 'for Your Business'}</span>
        </h1>
        <p className="text-base sm:text-lg text-[#1F2922]/80 leading-relaxed">
          {isMr 
            ? 'प्युअरवे बारामती, महाराष्ट्र येथून संपूर्ण भारतातील अन्न व्यवसायांना दर्जेदार भाजीपाला पावडर, फ्लेक्स, चिप्स आणि मसाले पुरवते.' 
            : 'PureWay supplies bulk dehydrated vegetable powders, flakes, slices, chips, and spices directly from Baramati, Maharashtra to food businesses across India.'}
        </p>
      </div>

      {/* Target Buyer Sectors */}
      <div className="space-y-8">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-[#174A25]">
            {isMr ? 'आम्ही विविध अन्न क्षेत्रांना सेवा पुरवतो' : 'Serving Diverse Food Sectors'}
          </h2>
          <p className="text-xs sm:text-sm text-[#1F2922]/70 mt-1">
            {isMr ? 'मोठ्या स्वयंपाकघरांसाठी आणि अन्न प्रक्रिया उद्योगांसाठी आदर्श.' : 'Optimized ingredient stability for high-volume kitchens and manufacturing plants.'}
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
            {isMr ? 'व्यवसाय प्युअरवेची निवड का करतात?' : 'Why Businesses Partner with PureWay'}
          </h2>
          <p className="text-xs sm:text-sm text-[#1F2922]/70 mt-1">
            {isMr ? 'शेतमालाच्या भावातील चढ-उतारांपासून मुक्ती आणि स्थिर दर्जा.' : 'Predictable raw material quality without agricultural price volatility.'}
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

      {/* Main Bulk Quote Form */}
      <div id="bulk-quote-form" className="bg-white rounded-3xl border border-[#E8E2CC] overflow-hidden shadow-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Summary Panel */}
          <div className="lg:col-span-5 bg-[#174A25] text-white p-8 sm:p-12 flex flex-col justify-between space-y-8">
            <div className="space-y-4">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-white/10 text-[#D5A928] border border-white/15">
                {isMr ? 'घाऊक व व्यापारी दर' : 'Wholesale & Commercial Pricing'}
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold font-display tracking-tight">
                {isMr ? 'घाऊक कोटेशनची मागणी करा' : 'Request a Bulk Commercial Quotation'}
              </h2>
              <p className="text-sm text-white/80 leading-relaxed">
                {isMr 
                  ? 'आपल्या आवश्यकतेचे प्रमाण नमूद करून फॉर्म भरा. आमची बारामती येथील टीम आपल्याला दरपत्रक व सॅम्पल माहिती पाठवेल.' 
                  : 'Fill out the procurement inquiry form with your target quantities. Our commercial desk in Baramati will respond with lot availability, specifications, and volume pricing.'}
              </p>
            </div>

            <div className="space-y-3 text-xs text-white/85 pt-4 border-t border-white/15">
              <p className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#5FAE3B] shrink-0" />
                <span>{isMr ? 'कामाच्या वेळेत तात्काळ प्रतिसाद' : 'Fast quote turnaround within business hours'}</span>
              </p>
              <p className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#5FAE3B] shrink-0" />
                <span>{isMr ? 'चाचणीसाठी सॅम्पल उपलब्ध' : 'Sample batches available for testing'}</span>
              </p>
              <p className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#5FAE3B] shrink-0" />
                <span>{isMr ? 'महाराष्ट्र व संपूर्ण भारतात वाहतूक सहाय्य' : 'Door delivery freight support across Maharashtra & India'}</span>
              </p>
            </div>

            <div className="p-4 bg-white/10 rounded-2xl border border-white/10 text-xs space-y-1">
              <p className="font-bold text-[#D5A928]">PureWay Commercial Desk</p>
              <p>Phone: <a href={`tel:${BUSINESS_INFO.phone}`} className="underline text-white font-bold">{BUSINESS_INFO.phone}</a></p>
              <p>Email: {BUSINESS_INFO.email}</p>
            </div>
          </div>

          {/* Right Form Panel */}
          <div className="lg:col-span-7 p-6 sm:p-10">
            {isSubmitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-16 h-16 bg-[#5FAE3B]/20 text-[#286B35] rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold font-display text-[#174A25]">
                  {t('quote_success_title')}
                </h3>
                <p className="text-sm text-[#1F2922]/80 max-w-md mx-auto">
                  {t('quote_success_desc')}
                </p>
                <div className="flex justify-center gap-3 pt-3">
                  <button
                    type="button"
                    onClick={openWhatsApp}
                    className="px-6 py-3 rounded-xl bg-[#286B35] text-white font-bold text-xs flex items-center gap-2 cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4" />
                    {t('quote_chat_whatsapp')}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsSubmitted(false);
                      setFullName('');
                      setCompanyName('');
                      setQuantity('');
                      setMessage('');
                    }}
                    className="px-6 py-3 rounded-xl border border-[#174A25] text-[#174A25] font-bold text-xs cursor-pointer"
                  >
                    {isMr ? 'दुसरी चौकशी नोंदवा' : 'New Quote Request'}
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
                      {t('quote_form_name')} <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder={isMr ? "उदा. विकास सावंत" : "e.g. Vikas Sawant"}
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2CC] bg-[#F7F5E9] text-sm focus:outline-none focus:ring-2 focus:ring-[#286B35] text-[#1F2922]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#174A25] mb-1">
                      {t('quote_form_company')}
                    </label>
                    <input
                      type="text"
                      placeholder={isMr ? "उदा. महालक्ष्मी केटरर्स" : "e.g. Mahalakshmi Foods Pvt Ltd"}
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2CC] bg-[#F7F5E9] text-sm focus:outline-none focus:ring-2 focus:ring-[#286B35] text-[#1F2922]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#174A25] mb-1">
                      {t('quote_form_phone')} <span className="text-red-500">*</span>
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
                      {t('quote_form_email')} <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="procurement@brand.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2CC] bg-[#F7F5E9] text-sm focus:outline-none focus:ring-2 focus:ring-[#286B35] text-[#1F2922]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#174A25] mb-1">
                      {isMr ? 'व्यवसाय प्रकार' : 'Business Sector'}
                    </label>
                    <select
                      value={businessType}
                      onChange={(e) => setBusinessType(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2CC] bg-[#F7F5E9] text-sm focus:outline-none focus:ring-2 focus:ring-[#286B35] text-[#1F2922]"
                    >
                      <option value="Food Manufacturer">{isMr ? 'अन्न उत्पादक (Manufacturer)' : 'Food Manufacturer'}</option>
                      <option value="Restaurant / Hotel">{isMr ? 'हॉटेल / रेस्टॉरंट' : 'Restaurant / Hotel'}</option>
                      <option value="Cloud Kitchen / Caterer">{isMr ? 'क्लाउड किचन / केटरर' : 'Cloud Kitchen / Caterer'}</option>
                      <option value="Spice Brand / Masala Blender">{isMr ? 'मसाले उत्पादक ब्रँड' : 'Spice Brand / Masala Blender'}</option>
                      <option value="Distributor / Wholesaler">{isMr ? 'घाऊक वितरक / डिस्ट्रीब्यूटर' : 'Distributor / Wholesaler'}</option>
                      <option value="Exporter">{isMr ? 'निर्यातदार' : 'Exporter'}</option>
                      <option value="Farmer / FPO">{isMr ? 'शेतकरी / उत्पादक कंपनी' : 'Farmer / FPO'}</option>
                      <option value="Other">{isMr ? 'इतर' : 'Other'}</option>
                    </select>
                  </div>
                </div>

                {/* Multi-Product Selection Area */}
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label className="block text-xs font-semibold text-[#174A25]">
                      {isMr ? 'उत्पादने निवडा (एक किंवा अनेक उत्पादने निवडा):' : 'Select Required Products (Choose 1 or more):'} <span className="text-red-500">*</span>
                    </label>
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#174A25] text-white">
                        {selectedProducts.length} {isMr ? 'निवडलेले' : 'Selected'}
                      </span>
                      <button
                        type="button"
                        onClick={handleSelectAll}
                        className="text-[11px] font-semibold text-[#286B35] hover:text-[#174A25] underline cursor-pointer"
                      >
                        {isMr ? 'सर्व निवडा' : 'Select All'}
                      </button>
                      {selectedProducts.length > 0 && (
                        <button
                          type="button"
                          onClick={handleClearAll}
                          className="text-[11px] font-semibold text-red-600 hover:text-red-700 underline cursor-pointer"
                        >
                          {isMr ? 'हटवा' : 'Clear'}
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Selected Chips */}
                  {selectedProducts.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 p-2 bg-[#F7F5E9] rounded-xl border border-[#E8E2CC] max-h-24 overflow-y-auto">
                      {selectedProducts.map((name) => {
                        const prod = PRODUCTS.find((p) => p.name === name);
                        return (
                          <span
                            key={name}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white border border-[#174A25]/20 text-xs font-medium text-[#174A25]"
                          >
                            {prod && (
                              <img
                                src={prod.image}
                                alt={name}
                                className="w-4 h-4 rounded-full object-cover shrink-0"
                                referrerPolicy="no-referrer"
                              />
                            )}
                            <span className="truncate max-w-[150px]">{name}</span>
                            <button
                              type="button"
                              onClick={() => toggleProduct(name)}
                              className="w-4 h-4 rounded-full hover:bg-black/10 flex items-center justify-center text-xs ml-0.5 cursor-pointer"
                              title="Remove"
                            >
                              ×
                            </button>
                          </span>
                        );
                      })}
                    </div>
                  )}

                  {/* Products Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-52 overflow-y-auto pr-1 border border-[#E8E2CC] rounded-2xl p-2.5 bg-[#FAF8F2]">
                    {PRODUCTS.map((p) => {
                      const isSelected = selectedProducts.includes(p.name);
                      return (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => toggleProduct(p.name)}
                          className={`flex items-center gap-2.5 p-2 rounded-xl text-left border transition-all cursor-pointer ${
                            isSelected
                              ? 'border-[#174A25] bg-[#174A25]/5 ring-1 ring-[#174A25]'
                              : 'border-[#E8E2CC] bg-white hover:border-[#5FAE3B]'
                          }`}
                        >
                          <div
                            className={`w-4 h-4 rounded flex items-center justify-center border shrink-0 transition-colors ${
                              isSelected ? 'bg-[#174A25] border-[#174A25] text-white' : 'border-gray-300 bg-white'
                            }`}
                          >
                            {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                          </div>
                          <img
                            src={p.image}
                            alt={p.name}
                            className="w-8 h-8 rounded-lg object-cover border border-[#E8E2CC] shrink-0"
                            referrerPolicy="no-referrer"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="text-xs font-bold text-[#174A25] truncate">{p.name}</p>
                            <p className="text-[10px] text-[#286B35] truncate">{p.categoryLabel}</p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div className="col-span-2">
                    <label className="block text-xs font-semibold text-[#174A25] mb-1">
                      {t('quote_form_quantity')}
                    </label>
                    <input
                      type="number"
                      min="1"
                      placeholder="e.g. 100, 500, 2000"
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2CC] bg-[#F7F5E9] text-sm focus:outline-none focus:ring-2 focus:ring-[#286B35] text-[#1F2922]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#174A25] mb-1">
                      {t('quote_form_unit')}
                    </label>
                    <select
                      value={unit}
                      onChange={(e) => setUnit(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2CC] bg-[#F7F5E9] text-sm focus:outline-none focus:ring-2 focus:ring-[#286B35] text-[#1F2922]"
                    >
                      <option value="KG">KG (किलो)</option>
                      <option value="Ton">Ton (टन)</option>
                      <option value="Cartons / Packs">Cartons</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#174A25] mb-1">
                    {t('quote_form_packaging')}
                  </label>
                  <input
                    type="text"
                    placeholder={isMr ? "उदा. १ किलो पाकीट / २५ किलो बल्क बॉक्स / प्रायव्हेट लेबल" : "e.g. 1kg pouches, 20kg bulk box, private label packaging..."}
                    value={packagingRequirement}
                    onChange={(e) => setPackagingRequirement(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2CC] bg-[#F7F5E9] text-sm focus:outline-none focus:ring-2 focus:ring-[#286B35] text-[#1F2922]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#174A25] mb-1">
                    {t('quote_form_message')}
                  </label>
                  <textarea
                    rows={2}
                    placeholder={isMr ? "डिलिव्हरी ठिकाण, मेश आकार किंवा विशेष अटी नमूद करा..." : "Mention destination pincode, specific mesh requirement, monthly recurring volume..."}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2CC] bg-[#F7F5E9] text-sm focus:outline-none focus:ring-2 focus:ring-[#286B35] text-[#1F2922]"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:flex-1 py-3.5 px-6 rounded-xl bg-[#174A25] hover:bg-[#286B35] text-white font-bold text-sm transition-colors flex items-center justify-center gap-2 shadow-md cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>{isSubmitting ? t('quote_form_submitting') : t('quote_form_submit')}</span>
                  </button>

                  <button
                    type="button"
                    onClick={openWhatsApp}
                    className="w-full sm:w-auto py-3.5 px-5 rounded-xl border-2 border-[#286B35] text-[#174A25] hover:bg-[#5FAE3B]/10 font-bold text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4 text-[#286B35]" />
                    <span>{isMr ? 'व्हॉट्सअ‍ॅप' : 'WhatsApp'}</span>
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
