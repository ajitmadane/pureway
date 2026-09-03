import React, { useState, useEffect } from 'react';
import { Product } from '../types';
import { PRODUCTS, BUSINESS_INFO } from '../data/products';
import { saveInquiry } from '../utils/leadStorage';
import { getBulkQuoteWhatsAppUrl } from '../utils/whatsapp';
import { useLanguage } from '../context/LanguageContext';
import { X, CheckCircle2, Send, MessageCircle, Sparkles, Check, Layers, Plus } from 'lucide-react';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialProduct?: Product | null;
}

export const QuoteModal: React.FC<QuoteModalProps> = ({
  isOpen,
  onClose,
  initialProduct,
}) => {
  const { language, t } = useLanguage();
  const isMr = language === 'mr';

  const [fullName, setFullName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [businessType, setBusinessType] = useState('Food Manufacturer');
  const [selectedProductNames, setSelectedProductNames] = useState<string[]>([]);
  const [activeCategoryFilter, setActiveCategoryFilter] = useState('all');
  const [quantity, setQuantity] = useState('');
  const [unit, setUnit] = useState('KG');
  const [packagingRequirement, setPackagingRequirement] = useState('');
  const [message, setMessage] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedData, setSubmittedData] = useState<any>(null);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (initialProduct) {
      setSelectedProductNames((prev) => {
        if (prev.includes(initialProduct.name)) return prev;
        return [initialProduct.name, ...prev];
      });
    } else if (selectedProductNames.length === 0 && PRODUCTS.length > 0) {
      setSelectedProductNames([PRODUCTS[0].name]);
    }
  }, [initialProduct]);

  if (!isOpen) return null;

  const toggleProduct = (prodName: string) => {
    setSelectedProductNames((prev) => {
      if (prev.includes(prodName)) {
        return prev.filter((p) => p !== prodName);
      } else {
        return [...prev, prodName];
      }
    });
  };

  const handleSelectAll = () => {
    setSelectedProductNames(PRODUCTS.map((p) => p.name));
  };

  const handleClearAll = () => {
    setSelectedProductNames([]);
  };

  const filteredProducts = PRODUCTS.filter((p) => {
    if (activeCategoryFilter === 'all') return true;
    if (activeCategoryFilter === 'Powders') return p.category === 'powders';
    if (activeCategoryFilter === 'Chips & Slices') return p.category === 'chips' || p.category === 'slices';
    if (activeCategoryFilter === 'Spices') return p.category === 'spices' || p.name.includes('Garlic') || p.name.includes('Ginger');
    if (activeCategoryFilter === 'Flakes') return p.category === 'flakes';
    if (activeCategoryFilter === 'Fruits') return p.category === 'fruits';
    return true;
  });

  const customProcessingName = isMr 
    ? 'शेतमाल सानुकूल डिहायड्रेशन (Custom Job Work)' 
    : 'Custom Vegetable / Contract Job Work';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!fullName.trim()) {
      setErrorMessage(isMr ? 'कृपया आपले पूर्ण नाव प्रविष्ट करा' : 'Please enter your full name');
      return;
    }
    if (!phone.trim()) {
      setErrorMessage(isMr ? 'कृपया वैध फोन किंवा व्हॉट्सअ‍ॅप नंबर प्रविष्ट करा' : 'Please enter a valid phone or WhatsApp number');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setErrorMessage(isMr ? 'कृपया वैध ईमेल पत्ता प्रविष्ट करा' : 'Please enter a valid email address');
      return;
    }
    if (selectedProductNames.length === 0) {
      setErrorMessage(isMr ? 'कृपया किमान एक उत्पादन किंवा शेतमाल निवडा' : 'Please select at least one product for your quotation');
      return;
    }

    setIsSubmitting(true);

    try {
      const record = saveInquiry({
        type: 'bulk_quote',
        fullName: fullName.trim(),
        companyName: companyName.trim() || undefined,
        phone: phone.trim(),
        email: email.trim(),
        businessType,
        product: selectedProductNames.join(', '),
        selectedProducts: selectedProductNames,
        quantity: quantity.trim() || undefined,
        unit,
        packagingRequirement: packagingRequirement.trim() || undefined,
        message: message.trim(),
      });

      setSubmittedData(record);
      setIsSubmitting(false);
      setIsSubmitted(true);
    } catch (err) {
      setIsSubmitting(false);
      setErrorMessage(isMr ? 'माहिती सबमिट करता आली नाही. कृपया थेट फोन किंवा व्हॉट्सअ‍ॅपवर संपर्क करा.' : 'Could not process inquiry. Please contact us directly via WhatsApp or Phone.');
    }
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setSubmittedData(null);
    setFullName('');
    setCompanyName('');
    setPhone('');
    setEmail('');
    setQuantity('');
    setPackagingRequirement('');
    setMessage('');
    onClose();
  };

  const openWhatsAppDirect = () => {
    const waUrl = getBulkQuoteWhatsAppUrl({
      product: selectedProductNames.join(', '),
      quantity,
      unit,
      companyName,
      businessType
    });
    window.open(waUrl, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6">
      <div className="relative bg-[#F7F5E9] w-full max-w-2xl rounded-3xl shadow-2xl border border-[#E8E2CC] overflow-hidden my-8">
        {/* Header */}
        <div className="bg-[#174A25] text-white p-6 sm:p-8 relative">
          <button
            type="button"
            onClick={onClose}
            className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors text-white cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/10 text-[#D5A928] border border-white/10 mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            {isMr ? 'अधिकृत कोटेशन व घाऊक खरेदी' : 'Official Quotation & Bulk Procurement'}
          </div>
          <h3 className="text-2xl sm:text-3xl font-bold font-display tracking-tight text-white">
            {t('quote_modal_title')}
          </h3>
          <p className="text-sm text-white/80 mt-1.5">
            {t('quote_modal_subtitle')}
          </p>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8 max-h-[75vh] overflow-y-auto">
          {isSubmitted ? (
            <div className="py-8 text-center space-y-6">
              <div className="w-16 h-16 bg-[#5FAE3B]/20 text-[#174A25] rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10 text-[#286B35]" />
              </div>

              <div className="max-w-md mx-auto space-y-2">
                <h4 className="text-2xl font-bold font-display text-[#174A25]">
                  {t('quote_success_title')}
                </h4>
                <p className="text-sm text-[#1F2922]/80 leading-relaxed">
                  {t('quote_success_desc')}
                </p>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-[#E8E2CC] max-w-md mx-auto text-left text-xs text-[#1F2922]/80 space-y-2.5">
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <strong className="text-[#174A25]">{isMr ? 'निवडलेली उत्पादने:' : 'Requested Products:'}</strong>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#174A25]/10 text-[#174A25]">
                      {selectedProductNames.length} {selectedProductNames.length === 1 ? (isMr ? 'उत्पादन' : 'Item') : (isMr ? 'उत्पादने' : 'Items')}
                    </span>
                  </div>
                  <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
                    {selectedProductNames.map((name) => {
                      const pObj = PRODUCTS.find((p) => p.name === name);
                      return (
                        <div key={name} className="flex items-center gap-2 p-1.5 rounded-lg bg-[#F7F5E9] border border-[#E8E2CC]">
                          {pObj && (
                            <img
                              src={pObj.image}
                              alt={name}
                              className="w-7 h-7 rounded-md object-cover border border-[#E8E2CC] shrink-0"
                              referrerPolicy="no-referrer"
                            />
                          )}
                          <div className="min-w-0 flex-1">
                            <p className="text-xs font-bold text-[#174A25] truncate">{name}</p>
                            {pObj && <p className="text-[10px] text-[#286B35] truncate">{pObj.categoryLabel}</p>}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {submittedData?.quantity && (
                  <p><strong className="text-[#174A25]">{isMr ? 'प्रमाण / वॉल्यूम:' : 'Volume:'}</strong> {submittedData.quantity} {submittedData.unit}</p>
                )}
                {submittedData?.packagingRequirement && (
                  <p><strong className="text-[#174A25]">{isMr ? 'पॅकेजिंग:' : 'Packaging:'}</strong> {submittedData.packagingRequirement}</p>
                )}
                <p><strong className="text-[#174A25]">{isMr ? 'फोन नंबर:' : 'Contact Phone:'}</strong> {submittedData?.phone}</p>
                <p><strong className="text-[#174A25]">{isMr ? 'ईमेल:' : 'Email:'}</strong> {submittedData?.email}</p>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={openWhatsAppDirect}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#286B35] text-white font-semibold text-sm hover:bg-[#174A25] transition-colors shadow-sm cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  {t('quote_chat_whatsapp')}
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl border border-[#174A25]/20 text-[#174A25] font-semibold text-sm hover:bg-white transition-colors cursor-pointer"
                >
                  {isMr ? 'बंद करा' : 'Close Window'}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {errorMessage && (
                <div className="p-3.5 bg-red-50 text-red-700 rounded-xl border border-red-200 text-xs font-medium">
                  {errorMessage}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#174A25] mb-1">
                    {t('quote_form_name')}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder={isMr ? "उदा. रमेश पाटील" : "e.g. Ramesh Patil"}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2CC] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#286B35] text-[#1F2922]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#174A25] mb-1">
                    {t('quote_form_company')}
                  </label>
                  <input
                    type="text"
                    placeholder={isMr ? "उदा. ग्रीन फूड्स / शेतकरी गट" : "e.g. Green Foods Pvt Ltd"}
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2CC] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#286B35] text-[#1F2922]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#174A25] mb-1">
                    {t('quote_form_phone')}
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2CC] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#286B35] text-[#1F2922]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#174A25] mb-1">
                    {t('quote_form_email')}
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="name@business.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2CC] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#286B35] text-[#1F2922]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#174A25] mb-1">
                  {isMr ? 'व्यवसाय प्रकार' : 'Business Type'}
                </label>
                <select
                  value={businessType}
                  onChange={(e) => setBusinessType(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2CC] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#286B35] text-[#1F2922]"
                >
                  <option value="Food Manufacturer">{isMr ? 'अन्न उत्पादक (Food Manufacturer)' : 'Food Manufacturer'}</option>
                  <option value="Restaurant / Hotel">{isMr ? 'हॉटेल / रेस्टॉरंट / केटरर्स' : 'Restaurant / Hotel'}</option>
                  <option value="Cloud Kitchen / Caterer">{isMr ? 'क्लाउड किचन / मेस' : 'Cloud Kitchen / Caterer'}</option>
                  <option value="Distributor / Wholesaler">{isMr ? 'घाऊक व्यापारी / डिस्ट्रीब्यूटर' : 'Distributor / Wholesaler'}</option>
                  <option value="Retailer / Supermarket">{isMr ? 'किरकोळ विक्रेता / सुपरमार्केट' : 'Retailer / Supermarket'}</option>
                  <option value="Spice Brand / Masala Blender">{isMr ? 'मसाले उत्पादक ब्रँड' : 'Spice Brand / Masala Blender'}</option>
                  <option value="Exporter">{isMr ? 'निर्यातदार (Exporter)' : 'Exporter'}</option>
                  <option value="Farmer / Grower">{isMr ? 'शेतकरी / उत्पादक कंपनी (FPO)' : 'Farmer / FPO'}</option>
                  <option value="Other">{isMr ? 'इतर आवश्यकता' : 'Other Requirement'}</option>
                </select>
              </div>

              {/* Multi-Product Selection Area */}
              <div className="space-y-2.5 pt-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <label className="block text-xs font-bold text-[#174A25]">
                      {isMr ? 'उत्पादने निवडा (एक किंवा अनेक निवडा):' : 'Select Products for Quotation (Choose 1 or more):'}
                    </label>
                    <p className="text-[11px] text-[#1F2922]/70">
                      {isMr ? 'आपल्या आवश्यकतेनुसार हवे तितकी उत्पादने निवडा' : 'Pick all the products you need bulk pricing for'}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#174A25] text-white">
                      {selectedProductNames.length} {isMr ? 'निवडलेले' : 'Selected'}
                    </span>
                    <button
                      type="button"
                      onClick={handleSelectAll}
                      className="text-[11px] font-semibold text-[#286B35] hover:text-[#174A25] underline cursor-pointer"
                    >
                      {isMr ? 'सर्व निवडा' : 'Select All'}
                    </button>
                    {selectedProductNames.length > 0 && (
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

                {/* Selected Products Preview Chips */}
                {selectedProductNames.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 p-2 bg-white rounded-xl border border-[#E8E2CC] max-h-24 overflow-y-auto">
                    {selectedProductNames.map((name) => {
                      const prod = PRODUCTS.find((p) => p.name === name);
                      return (
                        <span
                          key={name}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#F7F5E9] border border-[#174A25]/20 text-xs font-medium text-[#174A25]"
                        >
                          {prod && (
                            <img
                              src={prod.image}
                              alt={name}
                              className="w-4 h-4 rounded-full object-cover shrink-0"
                              referrerPolicy="no-referrer"
                            />
                          )}
                          <span className="truncate max-w-[140px] sm:max-w-[200px]">{name}</span>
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

                {/* Category Quick Filter Pills */}
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
                  {[
                    { id: 'all', label: isMr ? 'सर्व (१४)' : 'All (14)' },
                    { id: 'Powders', label: isMr ? 'पावडर' : 'Powders' },
                    { id: 'Chips & Slices', label: isMr ? 'काप व चिप्स' : 'Chips & Slices' },
                    { id: 'Spices', label: isMr ? 'मसाले व आले-लसूण' : 'Spices' },
                    { id: 'Flakes', label: isMr ? 'फ्लेक्स' : 'Flakes' },
                    { id: 'Fruits', label: isMr ? 'फळे' : 'Fruits' },
                  ].map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setActiveCategoryFilter(cat.id)}
                      className={`px-2.5 py-1 rounded-lg font-medium whitespace-nowrap transition-colors cursor-pointer ${
                        activeCategoryFilter === cat.id
                          ? 'bg-[#174A25] text-white'
                          : 'bg-white text-[#1F2922]/70 hover:bg-[#E8E2CC]/50 border border-[#E8E2CC]'
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>

                {/* Products Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-56 overflow-y-auto pr-1 border border-[#E8E2CC] rounded-2xl p-2.5 bg-white">
                  {filteredProducts.map((prod) => {
                    const isSelected = selectedProductNames.includes(prod.name);
                    return (
                      <button
                        key={prod.id}
                        type="button"
                        onClick={() => toggleProduct(prod.name)}
                        className={`flex items-center gap-2.5 p-2 rounded-xl text-left border transition-all cursor-pointer ${
                          isSelected
                            ? 'border-[#174A25] bg-[#174A25]/5 ring-1 ring-[#174A25]'
                            : 'border-[#E8E2CC]/80 bg-white hover:border-[#5FAE3B] hover:bg-[#FAF8F2]'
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
                          src={prod.image}
                          alt={prod.name}
                          className="w-9 h-9 rounded-lg object-cover border border-[#E8E2CC] shrink-0"
                          referrerPolicy="no-referrer"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-bold text-[#174A25] truncate">{prod.name}</p>
                          <p className="text-[10px] text-[#286B35] truncate">{prod.categoryLabel}</p>
                        </div>
                      </button>
                    );
                  })}

                  {/* Custom processing option */}
                  <button
                    type="button"
                    onClick={() => toggleProduct(customProcessingName)}
                    className={`col-span-1 sm:col-span-2 flex items-center gap-2.5 p-2 rounded-xl text-left border transition-all cursor-pointer ${
                      selectedProductNames.includes(customProcessingName)
                        ? 'border-[#D5A928] bg-[#D5A928]/10 ring-1 ring-[#D5A928]'
                        : 'border-dashed border-[#E8E2CC] bg-[#FAF8F2] hover:border-[#D5A928]'
                    }`}
                  >
                    <div
                      className={`w-4 h-4 rounded flex items-center justify-center border shrink-0 transition-colors ${
                        selectedProductNames.includes(customProcessingName)
                          ? 'bg-[#174A25] border-[#174A25] text-white'
                          : 'border-gray-300 bg-white'
                      }`}
                    >
                      {selectedProductNames.includes(customProcessingName) && <Check className="w-3 h-3 stroke-[3]" />}
                    </div>
                    <div className="w-9 h-9 rounded-lg bg-[#D5A928]/20 flex items-center justify-center text-[#174A25] font-bold shrink-0">
                      <Layers className="w-4 h-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold text-[#174A25]">{customProcessingName}</p>
                      <p className="text-[10px] text-[#1F2922]/70">
                        {isMr ? 'आपल्या स्वतःच्या शेतमालाचे डिहायड्रेशन / जॉब वर्क' : 'Custom dehydration job-work for your own crop / harvest'}
                      </p>
                    </div>
                  </button>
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
                    placeholder="e.g. 50, 500, 2000"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2CC] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#286B35] text-[#1F2922]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#174A25] mb-1">
                    {t('quote_form_unit')}
                  </label>
                  <select
                    value={unit}
                    onChange={(e) => setUnit(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2CC] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#286B35] text-[#1F2922]"
                  >
                    <option value="KG">KG (किलो)</option>
                    <option value="Ton">Ton (टन)</option>
                    <option value="Pieces / Packets">Packets (पाकिटे)</option>
                    <option value="Sample Pack">Sample (नमुना)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#174A25] mb-1">
                  {t('quote_form_packaging')}
                </label>
                <input
                  type="text"
                  placeholder={isMr ? "उदा. १ किलो पाऊच / २५ किलो बल्क बॉक्स / प्रायव्हेट लेबल" : "e.g. 1kg foil pouches / 25kg bulk boxes / Private label"}
                  value={packagingRequirement}
                  onChange={(e) => setPackagingRequirement(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2CC] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#286B35] text-[#1F2922]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#174A25] mb-1">
                  {t('quote_form_message')}
                </label>
                <textarea
                  rows={2}
                  placeholder={isMr ? "काप जाडी, मेश पावडर, डिलिव्हरी ठिकाण किंवा इतर तपशील नमूद करा..." : "Mention any specific mesh size, slice cut, destination location or timeline..."}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-[#E8E2CC] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#286B35] text-[#1F2922]"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:flex-1 py-3 px-6 rounded-xl bg-[#174A25] text-white hover:bg-[#286B35] text-sm font-semibold transition-colors flex items-center justify-center gap-2 shadow-md disabled:opacity-50 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  {isSubmitting ? t('quote_form_submitting') : t('quote_form_submit')}
                </button>

                <button
                  type="button"
                  onClick={openWhatsAppDirect}
                  className="w-full sm:w-auto py-3 px-4 rounded-xl border border-[#286B35] text-[#174A25] hover:bg-[#5FAE3B]/10 text-sm font-semibold transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 text-[#286B35]" />
                  {isMr ? 'व्हॉट्सअ‍ॅप' : 'WhatsApp'}
                </button>
              </div>

              <p className="text-[11px] text-[#1F2922]/60 text-center pt-1">
                {isMr ? 'थेट फोन सहाय्य:' : 'Direct phone support:'} <a href={`tel:${BUSINESS_INFO.phone}`} className="font-semibold text-[#174A25] hover:underline">{BUSINESS_INFO.phone}</a> • Baramati, Maharashtra
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
