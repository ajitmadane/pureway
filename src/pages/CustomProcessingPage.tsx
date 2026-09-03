import React, { useState } from 'react';
import { PageRoute } from '../types';
import { BUSINESS_INFO } from '../data/products';
import { saveInquiry } from '../utils/leadStorage';
import { getCustomProcessingWhatsAppUrl } from '../utils/whatsapp';
import { useLanguage } from '../context/LanguageContext';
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
} from 'lucide-react';

interface CustomProcessingPageProps {
  onRouteChange: (route: PageRoute) => void;
}

export const CustomProcessingPage: React.FC<CustomProcessingPageProps> = ({
}) => {
  const { language, t } = useLanguage();
  const isMr = language === 'mr';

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
      setErrorMessage(isMr ? 'कृपया आपले नाव प्रविष्ट करा' : 'Please enter your name');
      return;
    }
    if (!phone.trim()) {
      setErrorMessage(isMr ? 'कृपया आपला फोन नंबर प्रविष्ट करा' : 'Please enter your phone number');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setErrorMessage(isMr ? 'कृपया वैध ईमेल पत्ता प्रविष्ट करा' : 'Please enter a valid email address');
      return;
    }
    if (!rawMaterial.trim()) {
      setErrorMessage(isMr ? 'कृपया प्रक्रिया करावयाचा शेतमाल किंवा पीक नमूद करा' : 'Please specify the raw material or crop to be processed');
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
      setErrorMessage(isMr ? 'माहिती सबमिट करता आली नाही. कृपया थेट फोन किंवा व्हॉट्सअ‍ॅपवर संपर्क करा.' : 'Error submitting form. Please connect with us directly via WhatsApp.');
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
      title: isMr ? 'सानुकूल शेतमाल निवड' : 'Custom Product Selection',
      desc: isMr ? 'हंगामी फळे, विशेष भाज्या, औषधी वनस्पती, कंदमुळे किंवा थेट शेतातील मालावर प्रक्रिया.' : 'Process seasonal fruits, specialty vegetables, medicinal herbs, roots, or specific farm harvests.',
      icon: Sparkles
    },
    {
      title: isMr ? 'विशिष्ट काप व स्लाइस आकार' : 'Custom Slice & Cut Dimensions',
      desc: isMr ? 'पातळ चिप्स, ज्युलियन, बारीक तुकडे (Dices), फ्लेक्स किंवा हव्या त्या जाडीचे काप.' : 'Thin chips, julienne, dices, kibbled pieces, or diagonal cuts with uniform thickness.',
      icon: Scissors
    },
    {
      title: isMr ? 'अचूक पावडर व मेश ग्राइंडिंग' : 'Precision Powder & Mesh Milling',
      desc: isMr ? 'मसाल्यांसाठी जाडसर (२०-४० मेश) पासून ते अगदी बारीक पावडर (८०-१२० मेश) पर्यंत.' : 'From coarse culinary rubs (20-40 mesh) to ultra-fine pulverization (80-120 mesh).',
      icon: Layers
    },
    {
      title: isMr ? 'नियंत्रित डिहायड्रेशन प्रोफाईल' : 'Controlled Dehydration Profiles',
      desc: isMr ? 'तापमान आणि हवेचा प्रवाह नियंत्रित करून नैसर्गिक रंग व सुगंध टिकवणे.' : 'Adjust temperature and airflow to preserve delicate natural pigments, aromas, or moisture levels.',
      icon: Flame
    },
    {
      title: isMr ? 'जॉब वर्क व कॉन्ट्रॅक्ट प्रोसेसिंग' : 'Toll & Contract Processing',
      desc: isMr ? 'ग्राहकांनी पुरवलेल्या कच्च्या शेतमालावर पूर्ण पारदर्शकतेने डिहायड्रेशन प्रक्रिया.' : 'Convert client-supplied raw materials into shelf-stable dehydrated formats with full batch accountability.',
      icon: Sliders
    },
    {
      title: isMr ? 'सानुकूल पॅकेजिंग व लेबलिंग' : 'Custom Packaging & Labeling',
      desc: isMr ? 'घाऊक कार्टन्स, मॉइश्चर-प्रूफ पाऊचेस किंवा आपल्या ब्रँडनुसार पॅकिंग.' : 'Bulk food-grade master cartons, barrier pouches, or tailored packaging for private label brands.',
      icon: ShieldCheck
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-16">
      {/* Hero Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#174A25]/10 text-[#174A25] border border-[#174A25]/15">
          <Sliders className="w-3.5 h-3.5 text-[#286B35]" />
          {t('custom_sec_badge')}
        </div>
        <h1 className="text-3xl sm:text-5xl font-display font-bold text-[#174A25] tracking-tight">
          {isMr ? 'काही विशिष्ट आवश्यकता आहे?' : 'Need Something Specific?'} <br />
          <span className="text-[#5FAE3B]">{isMr ? 'आम्ही प्रक्रिया करू शकतो.' : 'We Can Process It.'}</span>
        </h1>
        <p className="text-base sm:text-lg text-[#1F2922]/80 leading-relaxed">
          {isMr 
            ? 'प्युअरवे बारामती, महाराष्ट्र येथे ग्राहकांच्या गरजेनुसार सानुकूल डिहायड्रेशन व प्रक्रिया सेवा पुरवते. विशिष्ट मेश आकार, विशेष काप किंवा मोठ्या बॅचची प्रक्रिया यासाठी आमचे युनिट सज्ज आहे.' 
            : 'PureWay offers custom dehydration and processing solutions based on customer requirements in Baramati, Maharashtra. Whether you require specific particle sizes, custom cuts, or bulk batch dehydration, our processing facility is equipped to deliver.'}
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
                {isMr ? 'थेट तांत्रिक चर्चा' : 'Direct Technical Discussion'}
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold font-display tracking-tight">
                {isMr ? 'आपली सानुकूल प्रक्रिया आवश्यकता नोंदवा' : 'Submit Your Custom Processing Requirement'}
              </h2>
              <p className="text-sm text-white/80 leading-relaxed">
                {isMr 
                  ? 'आपला कच्चा माल, अपेक्षित आकार, काप आणि प्रमाणाची माहिती द्या. आमची उत्पादन व गुणवत्ता टीम लवकरच आपल्याशी संपर्क करेल.' 
                  : 'Tell us about your raw material, target texture, cut dimensions, and volume. Our production and quality team will assess feasibility and revert promptly.'}
              </p>
            </div>

            <div className="space-y-4 pt-4 border-t border-white/15 text-xs text-white/85">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-4 h-4 text-[#5FAE3B] shrink-0" />
                <span>{isMr ? 'गोपनीय रेसिपी व कॉन्ट्रॅक्ट फॉर्म्युलेशन' : 'Confidential recipe & contract formulation'}</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-4 h-4 text-[#5FAE3B] shrink-0" />
                <span>{isMr ? 'चाचणीसाठी पायलट बॅच' : 'Trial pilot batches for testing & validation'}</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-4 h-4 text-[#5FAE3B] shrink-0" />
                <span>{isMr ? 'स्वच्छ प्रक्रिया व ओलावा-नियंत्रित पॅकिंग' : 'Hygienic processing & moisture-controlled packing'}</span>
              </div>
            </div>

            <div className="p-4 bg-white/10 rounded-2xl border border-white/10 text-xs space-y-1">
              <p className="font-semibold text-[#D5A928]">{isMr ? 'तातडीने संपर्क हवा आहे?' : 'Need urgent consultation?'}</p>
              <p>{isMr ? 'थेट फोन करा:' : 'Call directly:'} <a href={`tel:${BUSINESS_INFO.phone}`} className="underline font-bold text-white">{BUSINESS_INFO.phone}</a></p>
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
                    {isMr ? 'चौकशी यशस्वीरीत्या नोंदवली गेली!' : 'Requirement Submitted Successfully!'}
                  </h3>
                  <p className="text-sm text-[#1F2922]/80 leading-relaxed">
                    {isMr ? 'माहिती दिल्याबद्दल धन्यवाद. बारामती येथील आमची टीम लवकरच आपल्याशी संपर्क करेल.' : 'Thank you for sharing your custom processing details. Our production team in Baramati will get in touch with you shortly.'}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row justify-center gap-3 pt-4">
                  <button
                    type="button"
                    onClick={openWhatsApp}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#286B35] text-white font-bold text-sm hover:bg-[#174A25] transition-colors cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4" />
                    {t('quote_chat_whatsapp')}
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
                    className="px-6 py-3 rounded-xl border border-[#174A25]/20 text-[#174A25] font-bold text-sm hover:bg-[#F7F5E9] transition-colors cursor-pointer"
                  >
                    {isMr ? 'दुसरी चौकशी नोंदवा' : 'Submit Another Requirement'}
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
                      placeholder={isMr ? "आपले नाव" : "Your name"}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2CC] bg-[#F7F5E9] text-sm focus:outline-none focus:ring-2 focus:ring-[#286B35] text-[#1F2922]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#174A25] mb-1">
                      {t('quote_form_company')}
                    </label>
                    <input
                      type="text"
                      placeholder={isMr ? "कंपनी / ब्रँड नाव" : "Company name"}
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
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
                      {isMr ? 'कच्चा शेतमाल / पीक' : 'Raw Material / Crop'} <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder={isMr ? "उदा. मिरची, शेवगा/मोरिंगा, आले, भेंडी, पपई..." : "e.g. Green Chillies, Moringa, Ginger, Okra, Papaya..."}
                      value={rawMaterial}
                      onChange={(e) => setRawMaterial(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2CC] bg-[#F7F5E9] text-sm focus:outline-none focus:ring-2 focus:ring-[#286B35] text-[#1F2922]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#174A25] mb-1">
                      {isMr ? 'अपेक्षित प्रक्रिया प्रकार' : 'Required Processing Format'}
                    </label>
                    <select
                      value={requiredProcessing}
                      onChange={(e) => setRequiredProcessing(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2CC] bg-[#F7F5E9] text-sm focus:outline-none focus:ring-2 focus:ring-[#286B35] text-[#1F2922]"
                    >
                      <option value="Custom Slices / Flakes">{isMr ? 'सानुकूल काप / फ्लेक्स' : 'Custom Slices / Flakes'}</option>
                      <option value="Fine Powder / Micro-pulverization">{isMr ? 'बारीक पावडर (Fine Powder)' : 'Fine Powder / Micro-pulverization'}</option>
                      <option value="Coarse Cut / Kibbled">{isMr ? 'जाडसर तुकडे (Kibbled / Coarse)' : 'Coarse Cut / Kibbled'}</option>
                      <option value="Toll Dehydration (Client supplies raw crop)">{isMr ? 'जॉब वर्क (ग्राहक शेतमाल पुरवणार)' : 'Toll Dehydration (Client supplies raw crop)'}</option>
                      <option value="Full Sourcing + Dehydration + Packaging">{isMr ? 'शेतमाल खरेदी + प्रक्रिया + पॅकिंग' : 'Full Sourcing + Dehydration + Packaging'}</option>
                      <option value="Other Processing Specification">{isMr ? 'इतर विशिष्ट आवश्यकता' : 'Other Specification'}</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#174A25] mb-1">
                    {isMr ? 'अंदाजे बॅच प्रमाण (उदा. ५०० किलो, २ टन, ट्रायल बॅच)' : 'Approximate Batch Quantity (e.g. 500 kg, 2 Tons, Trial batch)'}
                  </label>
                  <input
                    type="text"
                    placeholder={isMr ? "उदा. ५०० किलो / २ टन" : "e.g. 500 KG / 2 Metric Tons"}
                    value={approxQuantity}
                    onChange={(e) => setApproxQuantity(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2CC] bg-[#F7F5E9] text-sm focus:outline-none focus:ring-2 focus:ring-[#286B35] text-[#1F2922]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#174A25] mb-1">
                    {isMr ? 'सविस्तर तपशील व सूचना' : 'Detailed Specifications & Instructions'}
                  </label>
                  <textarea
                    rows={3}
                    placeholder={isMr ? "ओलावा प्रमाण, मेश साईज, पॅकेजिंग किंवा अपेक्षित वेळ नमूद करा..." : "Describe specific moisture targets, mesh sizes, packaging needs, or timeline..."}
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
                    <span>{isSubmitting ? t('quote_form_submitting') : (isMr ? 'चौकशी पाठवा' : 'Discuss Your Requirement')}</span>
                  </button>

                  <button
                    type="button"
                    onClick={openWhatsApp}
                    className="w-full sm:w-auto py-3.5 px-5 rounded-xl border-2 border-[#286B35] text-[#174A25] hover:bg-[#5FAE3B]/10 font-bold text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4 text-[#286B35]" />
                    <span>{isMr ? 'व्हॉट्सअ‍ॅप' : 'WhatsApp Us'}</span>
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
