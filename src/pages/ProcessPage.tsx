import React from 'react';
import { PageRoute } from '../types';
import { PROCESS_STEPS, BUSINESS_INFO } from '../data/products';
import { getGeneralWhatsAppUrl } from '../utils/whatsapp';
import { useLanguage } from '../context/LanguageContext';
import { 
  Sparkles, 
  Droplets, 
  Scissors, 
  Flame, 
  ShieldCheck, 
  Package, 
  Truck, 
  MessageCircle,
  Leaf,
  Layers,
  CheckCircle2,
} from 'lucide-react';

interface ProcessPageProps {
  onRouteChange: (route: PageRoute) => void;
  onOpenQuoteModal: () => void;
}

export const ProcessPage: React.FC<ProcessPageProps> = ({
  onOpenQuoteModal,
}) => {
  const { language, t } = useLanguage();
  const isMr = language === 'mr';
  const whatsappUrl = getGeneralWhatsAppUrl();

  const getStepIcon = (idx: number) => {
    switch (idx) {
      case 0: return Sparkles;
      case 1: return Droplets;
      case 2: return Scissors;
      case 3: return Flame;
      case 4: return ShieldCheck;
      case 5: return Package;
      case 6: return Truck;
      default: return Sparkles;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-16 sm:space-y-24">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#174A25]/10 text-[#174A25] border border-[#174A25]/15">
          <ShieldCheck className="w-3.5 h-3.5 text-[#5FAE3B]" />
          {t('proc_sec_badge')}
        </div>
        <h1 className="text-3xl sm:text-5xl font-display font-bold text-[#174A25] tracking-tight">
          {isMr ? 'आमची डिहायड्रेशन प्रक्रिया' : 'Our Dehydration Process'}
        </h1>
        <p className="text-base sm:text-lg text-[#1F2922]/80 leading-relaxed">
          {isMr 
            ? 'पुणे जिल्ह्यातील बारामती कृषी पट्ट्यातून शेतमालाची निवड करण्यापासून ते नियंत्रित डिहायड्रेशन चेंबरपर्यंत, प्रत्येक टप्पा नैसर्गिक चव आणि पोषण टिकवण्यासाठी डिझाइन केला आहे.'
            : 'From farm selection in the fertile Pune agricultural belt to controlled dehydration chambers, every step is designed to preserve natural quality, cleanliness, and culinary integrity.'}
        </p>
      </div>

      {/* 7-Step Timeline Section */}
      <div className="space-y-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-[#174A25]">
            {isMr ? 'प्युअरवे ७-टप्पे प्रक्रिया पद्धत' : 'The 7-Step PureWay Workflow'}
          </h2>
          <p className="text-xs sm:text-sm text-[#1F2922]/70 mt-1">
            {isMr ? 'उत्पादनाच्या प्रत्येक टप्प्यावर काळजीपूर्वक व स्वच्छ हाताळणी.' : 'Careful, hygienic handling at every milestone of production.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {PROCESS_STEPS.map((step, idx) => {
            const Icon = getStepIcon(idx);
            return (
              <div 
                key={idx}
                className="bg-white rounded-3xl p-6 border border-[#E8E2CC] flex flex-col justify-between relative overflow-hidden group hover:border-[#5FAE3B] hover:shadow-lg transition-all"
              >
                {/* Step Number Watermark */}
                <div className="absolute top-4 right-4 text-3xl font-display font-black text-[#174A25]/10 group-hover:text-[#5FAE3B]/20 transition-colors">
                  {step.step}
                </div>

                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#F7F5E9] text-[#174A25] flex items-center justify-center border border-[#E8E2CC]">
                    <Icon className="w-6 h-6 text-[#286B35]" />
                  </div>

                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#D5A928]">
                      {isMr ? `टप्पा ${step.step}` : `Step ${step.step}`}
                    </span>
                    <h3 className="text-xl font-bold font-display text-[#174A25] mt-0.5">
                      {step.title}
                    </h3>
                  </div>

                  <p className="text-xs sm:text-sm text-[#1F2922]/80 leading-relaxed font-medium">
                    {step.shortDesc}
                  </p>

                  <p className="text-xs text-[#1F2922]/65 leading-relaxed pt-2 border-t border-[#E8E2CC]/80">
                    {step.fullDesc}
                  </p>
                </div>
              </div>
            );
          })}

          {/* Bonus 8th Card: Continuous Quality Assurance */}
          <div className="bg-[#174A25] text-white rounded-3xl p-6 border border-[#174A25] flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6 text-[#D5A928]" />
              </div>
              <h3 className="text-xl font-bold font-display">{isMr ? 'बॅच गुणवत्ता चाचणी' : 'Batch Traceability'}</h3>
              <p className="text-xs text-white/80 leading-relaxed">
                {isMr 
                  ? 'प्रत्येक बॅचची ओलावा चाचणी, मेश साईज आणि दर्जाची बारकाईने नोंद ठेवली जाते.' 
                  : 'Every lot is documented with processing parameters, incoming raw material batches, and moisture testing notes for full accountability.'}
              </p>
            </div>

            <div className="pt-4">
              <button
                type="button"
                onClick={onOpenQuoteModal}
                className="w-full py-2.5 px-4 rounded-xl bg-[#5FAE3B] text-[#174A25] font-bold text-xs hover:bg-white transition-colors cursor-pointer"
              >
                {isMr ? 'दरपत्रक व स्पेसिफिकेशन्स मागा' : 'Inquire for Specs'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Quality You Can Trust Section */}
      <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#E8E2CC] space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#286B35]">
            {isMr ? 'आमचे प्रक्रिया तत्त्व' : 'Our Processing Philosophy'}
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold font-display text-[#174A25]">
            {isMr ? 'विश्वासार्ह गुणवत्ता' : 'Quality You Can Trust'}
          </h2>
          <p className="text-sm text-[#1F2922]/75">
            {isMr ? 'पारदर्शक, प्रामाणिक मानके व कसल्याही खोट्या दाव्यांशिवाय.' : 'Transparent, conservative standards with zero exaggerated claims.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          <div className="p-6 rounded-2xl bg-[#F7F5E9] border border-[#E8E2CC] space-y-3">
            <div className="w-10 h-10 rounded-xl bg-white text-[#174A25] flex items-center justify-center shadow-xs">
              <Leaf className="w-5 h-5 text-[#286B35]" />
            </div>
            <h3 className="text-lg font-bold font-display text-[#174A25]">{isMr ? 'निवडक कच्चा माल' : 'Carefully Selected'}</h3>
            <p className="text-xs sm:text-sm text-[#1F2922]/75 leading-relaxed">
              {isMr ? 'स्थानिक शेतकऱ्यांकडून थेट निवडलेला ताजा व उत्कृष्ट शेतमाल.' : 'Quality raw materials selected for processing from vetted regional farmers, prioritizing fresh arrivals and clean sound vegetables.'}
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#F7F5E9] border border-[#E8E2CC] space-y-3">
            <div className="w-10 h-10 rounded-xl bg-white text-[#174A25] flex items-center justify-center shadow-xs">
              <ShieldCheck className="w-5 h-5 text-[#286B35]" />
            </div>
            <h3 className="text-lg font-bold font-display text-[#174A25]">{isMr ? 'स्वच्छ व सुरक्षित प्रक्रिया' : 'Hygienic Processing'}</h3>
            <p className="text-xs sm:text-sm text-[#1F2922]/75 leading-relaxed">
              {isMr ? 'स्टेनलेस स्टील मशिन्स, सॅनिटाईझ्ड वॉश आणि स्वच्छतेचे कडक नियम.' : 'Careful handling throughout the processing workflow with food-grade equipment, stainless-steel preparation lines, and sanitized wash cycles.'}
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#F7F5E9] border border-[#E8E2CC] space-y-3">
            <div className="w-10 h-10 rounded-xl bg-white text-[#174A25] flex items-center justify-center shadow-xs">
              <Layers className="w-5 h-5 text-[#286B35]" />
            </div>
            <h3 className="text-lg font-bold font-display text-[#174A25]">{isMr ? 'एकसारखी गुणवत्ता' : 'Consistent Quality'}</h3>
            <p className="text-xs sm:text-sm text-[#1F2922]/75 leading-relaxed">
              {isMr ? 'नियंत्रित तापमानातील डिहायड्रेशनमुळे नैसर्गिक सुगंध, पोषण व रंग अबाधित राहतो.' : 'Continuous focus on consistency across batches, controlled temperature dehydrators to maintain aroma, and reliable dispatch turnaround.'}
            </p>
          </div>
        </div>

        {/* CTA: Talk to Our Team */}
        <div className="pt-6 border-t border-[#E8E2CC] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h4 className="text-base font-bold text-[#174A25]">
              {isMr ? 'आमच्या उत्पादन केंद्राला भेट देऊ इच्छिता किंवा गुणवत्ता निकषांवर चर्चा करू इच्छिता?' : 'Want to visit or discuss quality standards?'}
            </h4>
            <p className="text-xs text-[#1F2922]/70">
              {isMr ? 'बारामती येथील आमची ऑपरेशन्स टीम व्यावसायिक खरेदीदारांचे स्वागत करते.' : 'Our Baramati operations team welcomes inquiries from food processors and procurement leads.'}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onOpenQuoteModal}
              className="px-6 py-3 rounded-xl bg-[#174A25] hover:bg-[#286B35] text-white font-bold text-xs sm:text-sm transition-colors shadow-sm cursor-pointer"
            >
              {isMr ? 'आमच्याशी संपर्क करा' : 'Talk to Our Team'}
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-xl border border-[#286B35] text-[#174A25] hover:bg-[#5FAE3B]/10 font-bold text-xs sm:text-sm transition-colors flex items-center gap-1.5"
            >
              <MessageCircle className="w-4 h-4 text-[#286B35]" />
              {isMr ? 'व्हॉट्सअ‍ॅप' : 'WhatsApp'}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
