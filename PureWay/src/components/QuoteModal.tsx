import React, { useState, useEffect } from 'react';
import { Product } from '../types';
import { PRODUCTS, BUSINESS_INFO } from '../data/products';
import { saveInquiry } from '../utils/leadStorage';
import { getBulkQuoteWhatsAppUrl } from '../utils/whatsapp';
import { X, CheckCircle2, Send, MessageCircle, Phone, Sparkles } from 'lucide-react';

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
  const [fullName, setFullName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [businessType, setBusinessType] = useState('Food Manufacturer');
  const [selectedProductName, setSelectedProductName] = useState('');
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
      setSelectedProductName(initialProduct.name);
    } else if (!selectedProductName && PRODUCTS.length > 0) {
      setSelectedProductName(PRODUCTS[0].name);
    }
  }, [initialProduct]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!fullName.trim()) {
      setErrorMessage('Please enter your full name');
      return;
    }
    if (!phone.trim()) {
      setErrorMessage('Please enter a valid phone or WhatsApp number');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setErrorMessage('Please enter a valid email address');
      return;
    }
    if (!selectedProductName) {
      setErrorMessage('Please select a product or custom requirement');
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
        product: selectedProductName,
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
      setErrorMessage('Could not process inquiry. Please contact us directly via WhatsApp or Phone.');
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
      product: selectedProductName,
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
            className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors text-white"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/10 text-[#D5A928] border border-white/10 mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            Official Quotation &amp; Bulk Procurement
          </div>
          <h3 className="text-2xl sm:text-3xl font-bold font-display tracking-tight text-white">
            Request a Product Quotation
          </h3>
          <p className="text-sm text-white/80 mt-1.5">
            Direct pricing for dehydrated products, customized packaging, and bulk shipments.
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
                  Thank you! Your inquiry has been received.
                </h4>
                <p className="text-sm text-[#1F2922]/80 leading-relaxed">
                  Our PureWay commercial team in Baramati will review your requirements and get back to you shortly with specifications and quotation.
                </p>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-[#E8E2CC] max-w-md mx-auto text-left text-xs text-[#1F2922]/80 space-y-1.5">
                <p><strong className="text-[#174A25]">Product:</strong> {submittedData?.product || selectedProductName}</p>
                {submittedData?.quantity && <p><strong className="text-[#174A25]">Volume:</strong> {submittedData.quantity} {submittedData.unit}</p>}
                <p><strong className="text-[#174A25]">Contact Phone:</strong> {submittedData?.phone}</p>
                <p><strong className="text-[#174A25]">Email:</strong> {submittedData?.email}</p>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={openWhatsAppDirect}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#286B35] text-white font-semibold text-sm hover:bg-[#174A25] transition-colors shadow-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  Connect on WhatsApp Now
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl border border-[#174A25]/20 text-[#174A25] font-semibold text-sm hover:bg-white transition-colors"
                >
                  Close Window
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
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ramesh Patil"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2CC] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#286B35] text-[#1F2922]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#174A25] mb-1">
                    Company / Brand Name
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Green Foods Pvt Ltd"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2CC] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#286B35] text-[#1F2922]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#174A25] mb-1">
                    Phone / WhatsApp Number <span className="text-red-500">*</span>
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
                    Email Address <span className="text-red-500">*</span>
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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#174A25] mb-1">
                    Business Type
                  </label>
                  <select
                    value={businessType}
                    onChange={(e) => setBusinessType(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2CC] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#286B35] text-[#1F2922]"
                  >
                    <option value="Food Manufacturer">Food Manufacturer</option>
                    <option value="Restaurant / Hotel">Restaurant / Hotel</option>
                    <option value="Cloud Kitchen / Caterer">Cloud Kitchen / Caterer</option>
                    <option value="Distributor / Wholesaler">Distributor / Wholesaler</option>
                    <option value="Retailer / Supermarket">Retailer / Supermarket</option>
                    <option value="Spice Brand / Masala Blender">Spice Brand / Masala Blender</option>
                    <option value="Exporter">Exporter</option>
                    <option value="Home / Direct Consumer">Home / Direct Consumer</option>
                    <option value="Other">Other Requirement</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#174A25] mb-1">
                    Selected Product <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={selectedProductName}
                    onChange={(e) => setSelectedProductName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2CC] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#286B35] text-[#1F2922]"
                  >
                    {PRODUCTS.map((prod) => (
                      <option key={prod.id} value={prod.name}>
                        {prod.name} ({prod.categoryLabel})
                      </option>
                    ))}
                    <option value="Multiple Products / Mixed Lot">Multiple Products / Mixed Lot</option>
                    <option value="Custom Vegetable / Raw Material Processing">Custom Vegetable / Raw Material</option>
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
                    min="1"
                    placeholder="e.g. 50, 500, 2000"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2CC] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#286B35] text-[#1F2922]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#174A25] mb-1">
                    Unit
                  </label>
                  <select
                    value={unit}
                    onChange={(e) => setUnit(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2CC] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#286B35] text-[#1F2922]"
                  >
                    <option value="KG">KG</option>
                    <option value="Ton">Ton</option>
                    <option value="Pieces / Packets">Packets</option>
                    <option value="Sample Pack">Sample Pack</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#174A25] mb-1">
                  Packaging Requirement (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. 1kg foil pouches / 25kg bulk boxes / Private label"
                  value={packagingRequirement}
                  onChange={(e) => setPackagingRequirement(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2CC] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#286B35] text-[#1F2922]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#174A25] mb-1">
                  Specific Notes / Processing Requirements
                </label>
                <textarea
                  rows={2}
                  placeholder="Mention any specific mesh size, slice cut, destination location or timeline..."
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
                  {isSubmitting ? 'Submitting Quote Request...' : 'Submit Quote Request'}
                </button>

                <button
                  type="button"
                  onClick={openWhatsAppDirect}
                  className="w-full sm:w-auto py-3 px-4 rounded-xl border border-[#286B35] text-[#174A25] hover:bg-[#5FAE3B]/10 text-sm font-semibold transition-colors flex items-center justify-center gap-1.5"
                >
                  <MessageCircle className="w-4 h-4 text-[#286B35]" />
                  Chat on WhatsApp
                </button>
              </div>

              <p className="text-[11px] text-[#1F2922]/60 text-center pt-1">
                Direct phone support: <a href={`tel:${BUSINESS_INFO.phone}`} className="font-semibold text-[#174A25] hover:underline">{BUSINESS_INFO.phone}</a> • Location: Baramati, Maharashtra
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
