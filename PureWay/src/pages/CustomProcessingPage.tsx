import React, { useState } from 'react';
import { PageRoute } from '../types';
import { BUSINESS_INFO } from '../data/products';
import { saveInquiry } from '../utils/leadStorage';
import { getCustomProcessingWhatsAppUrl } from '../utils/whatsapp';
import { 
  Sliders, 
  MessageCircle, 
  CheckCircle2, 
  Send, 
  Sparkles, 
  Layers, 
  Scissors, 
  Flame, 
  ShieldCheck,
  PhoneCall
} from 'lucide-react';

interface CustomProcessingPageProps {
  onRouteChange: (route: PageRoute) => void;
}

export const CustomProcessingPage: React.FC<CustomProcessingPageProps> = ({
  onRouteChange,
}) => {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [rawMaterial, setRawMaterial] = useState('');
  const [requiredProcessing, setRequiredProcessing] = useState('Custom Slices / Flakes');
  const [approxQuantity, setApproxQuantity] = useState('');
  const [message, setMessage] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!name.trim()) {
      setErrorMessage('Please enter your name');
      return;
    }
    if (!phone.trim()) {
      setErrorMessage('Please enter your phone number');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setErrorMessage('Please enter a valid email address');
      return;
    }
    if (!rawMaterial.trim()) {
      setErrorMessage('Please specify the raw material or crop to be processed');
      return;
    }

    setIsSubmitting(true);

    try {
      saveInquiry({
        type: 'custom_processing',
        fullName: name.trim(),
        companyName: company.trim() || undefined,
        phone: phone.trim(),
        email: email.trim(),
        rawMaterial: rawMaterial.trim(),
        requiredProcessing,
        approximateQuantity: approxQuantity.trim() || undefined,
        message: message.trim(),
      });

      setIsSubmitting(false);
      setIsSubmitted(true);
    } catch (err) {
      setIsSubmitting(false);
      setErrorMessage('Error submitting form. Please connect with us directly via WhatsApp.');
    }
  };

  const openWhatsApp = () => {
    const url = getCustomProcessingWhatsAppUrl({
      rawMaterial: rawMaterial || 'Custom Produce',
      requiredProcessing,
      approximateQuantity: approxQuantity
    });
    window.open(url, '_blank');
  };

  const capabilities = [
    {
      title: 'Custom Product Selection',
      desc: 'Process seasonal fruits, specialty vegetables, medicinal herbs, roots, or specific farm harvests.',
      icon: Sparkles
    },
    {
      title: 'Custom Slice & Cut Dimensions',
      desc: 'Thin chips, julienne, dices, kibbled pieces, or diagonal cuts with uniform thickness.',
      icon: Scissors
    },
    {
      title: 'Precision Powder & Mesh Milling',
      desc: 'From coarse culinary rubs (20-40 mesh) to ultra-fine pulverization (80-120 mesh).',
      icon: Layers
    },
    {
      title: 'Controlled Dehydration Profiles',
      desc: 'Adjust temperature and airflow to preserve delicate natural pigments, aromas, or moisture levels.',
      icon: Flame
    },
    {
      title: 'Toll & Contract Processing',
      desc: 'Convert client-supplied raw materials into shelf-stable dehydrated formats with full batch accountability.',
      icon: Sliders
    },
    {
      title: 'Custom Packaging & Labeling',
      desc: 'Bulk food-grade master cartons, barrier pouches, or tailored packaging for private label brands.',
      icon: ShieldCheck
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-16">
      {/* Hero Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#174A25]/10 text-[#174A25] border border-[#174A25]/15">
          <Sliders className="w-3.5 h-3.5 text-[#286B35]" />
          Contract &amp; Toll Dehydration Solutions
        </div>
        <h1 className="text-3xl sm:text-5xl font-display font-bold text-[#174A25] tracking-tight">
          Need Something Specific? <br />
          <span className="text-[#5FAE3B]">We Can Process It.</span>
        </h1>
        <p className="text-base sm:text-lg text-[#1F2922]/80 leading-relaxed">
          PureWay offers custom dehydration and processing solutions based on customer requirements in Baramati, Maharashtra. Whether you require specific particle sizes, custom cuts, or bulk batch dehydration, our processing facility is equipped to deliver.
        </p>
      </div>

      {/* Capabilities Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {capabilities.map((cap, idx) => {
          const Icon = cap.icon;
          return (
            <div key={idx} className="bg-white p-6 sm:p-8 rounded-3xl border border-[#E8E2CC] space-y-3 hover:border-[#5FAE3B] transition-all shadow-xs">
              <div className="w-12 h-12 rounded-2xl bg-[#F7F5E9] text-[#174A25] flex items-center justify-center">
                <Icon className="w-6 h-6 text-[#286B35]" />
              </div>
              <h3 className="text-lg font-bold font-display text-[#174A25]">
                {cap.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#1F2922]/75 leading-relaxed">
                {cap.desc}
              </p>
            </div>
          );
        })}
      </div>

      {/* Main Requirement Form Section */}
      <div className="bg-white rounded-3xl border border-[#E8E2CC] overflow-hidden shadow-lg">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Column: Form Briefing */}
          <div className="lg:col-span-5 bg-[#174A25] text-white p-8 sm:p-12 flex flex-col justify-between space-y-8">
            <div className="space-y-4">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-white/10 text-[#D5A928] border border-white/15">
                Direct Technical Discussion
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold font-display tracking-tight">
                Submit Your Custom Processing Requirement
              </h2>
              <p className="text-sm text-white/80 leading-relaxed">
                Tell us about your raw material, target texture, cut dimensions, and volume. Our production and quality team will assess feasibility and revert promptly.
              </p>
            </div>

            <div className="space-y-4 pt-4 border-t border-white/15 text-xs text-white/85">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-4 h-4 text-[#5FAE3B] shrink-0" />
                <span>Confidential recipe &amp; contract formulation</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-4 h-4 text-[#5FAE3B] shrink-0" />
                <span>Trial pilot batches for testing &amp; validation</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-4 h-4 text-[#5FAE3B] shrink-0" />
                <span>Hygienic processing &amp; moisture-controlled packing</span>
              </div>
            </div>

            <div className="p-4 bg-white/10 rounded-2xl border border-white/10 text-xs space-y-1">
              <p className="font-semibold text-[#D5A928]">Need urgent consultation?</p>
              <p>Call our processing lead directly: <a href={`tel:${BUSINESS_INFO.phone}`} className="underline font-bold text-white">{BUSINESS_INFO.phone}</a></p>
            </div>
          </div>

          {/* Right Column: Interactive Form */}
          <div className="lg:col-span-7 p-6 sm:p-12">
            {isSubmitted ? (
              <div className="py-12 text-center space-y-6">
                <div className="w-16 h-16 bg-[#5FAE3B]/20 text-[#174A25] rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10 text-[#286B35]" />
                </div>
                <div className="max-w-md mx-auto space-y-2">
                  <h3 className="text-2xl font-bold font-display text-[#174A25]">
                    Requirement Submitted Successfully!
                  </h3>
                  <p className="text-sm text-[#1F2922]/80 leading-relaxed">
                    Thank you for sharing your custom processing details. Our production team in Baramati will get in touch with you shortly.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row justify-center gap-3 pt-4">
                  <button
                    type="button"
                    onClick={openWhatsApp}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#286B35] text-white font-bold text-sm hover:bg-[#174A25] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Discuss via WhatsApp Now
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsSubmitted(false);
                      setName('');
                      setCompany('');
                      setPhone('');
                      setEmail('');
                      setRawMaterial('');
                      setApproxQuantity('');
                      setMessage('');
                    }}
                    className="px-6 py-3 rounded-xl border border-[#174A25]/20 text-[#174A25] font-bold text-sm hover:bg-[#F7F5E9] transition-colors"
                  >
                    Submit Another Requirement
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
                      placeholder="Your name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2CC] bg-[#F7F5E9] text-sm focus:outline-none focus:ring-2 focus:ring-[#286B35] text-[#1F2922]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#174A25] mb-1">
                      Company / Organization
                    </label>
                    <input
                      type="text"
                      placeholder="Company name"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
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
                      placeholder="email@domain.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2CC] bg-[#F7F5E9] text-sm focus:outline-none focus:ring-2 focus:ring-[#286B35] text-[#1F2922]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#174A25] mb-1">
                      Raw Material / Crop <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Green Chillies, Moringa, Ginger, Okra, Papaya..."
                      value={rawMaterial}
                      onChange={(e) => setRawMaterial(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2CC] bg-[#F7F5E9] text-sm focus:outline-none focus:ring-2 focus:ring-[#286B35] text-[#1F2922]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#174A25] mb-1">
                      Required Processing Format
                    </label>
                    <select
                      value={requiredProcessing}
                      onChange={(e) => setRequiredProcessing(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2CC] bg-[#F7F5E9] text-sm focus:outline-none focus:ring-2 focus:ring-[#286B35] text-[#1F2922]"
                    >
                      <option value="Custom Slices / Flakes">Custom Slices / Flakes</option>
                      <option value="Fine Powder / Micro-pulverization">Fine Powder / Micro-pulverization</option>
                      <option value="Coarse Cut / Kibbled">Coarse Cut / Kibbled</option>
                      <option value="Toll Dehydration (Client supplies raw crop)">Toll Dehydration (Client supplies raw crop)</option>
                      <option value="Full Sourcing + Dehydration + Packaging">Full Sourcing + Dehydration + Packaging</option>
                      <option value="Other Processing Specification">Other Specification</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#174A25] mb-1">
                    Approximate Batch Quantity (e.g. 500 kg, 2 Tons, Trial batch)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 500 KG / 2 Metric Tons"
                    value={approxQuantity}
                    onChange={(e) => setApproxQuantity(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2CC] bg-[#F7F5E9] text-sm focus:outline-none focus:ring-2 focus:ring-[#286B35] text-[#1F2922]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#174A25] mb-1">
                    Detailed Specifications &amp; Instructions
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Describe specific moisture targets, mesh sizes, packaging needs, or timeline..."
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
                    <span>{isSubmitting ? 'Submitting...' : 'Discuss Your Requirement'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={openWhatsApp}
                    className="w-full sm:w-auto py-3.5 px-5 rounded-xl border-2 border-[#286B35] text-[#174A25] hover:bg-[#5FAE3B]/10 font-bold text-sm transition-colors flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4 text-[#286B35]" />
                    <span>WhatsApp Us</span>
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
