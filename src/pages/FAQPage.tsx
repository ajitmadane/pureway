import React, { useState } from 'react';
import { PageRoute } from '../types';
import { FAQS } from '../data/products';
import { HelpCircle, ChevronDown, ChevronUp, MessageCircle } from 'lucide-react';
import { getGeneralWhatsAppUrl } from '../utils/whatsapp';
import { useLanguage } from '../context/LanguageContext';

interface FAQPageProps {
  onRouteChange: (route: PageRoute) => void;
  onOpenQuoteModal: () => void;
}

export const FAQPage: React.FC<FAQPageProps> = ({
  onOpenQuoteModal,
}) => {
  const { language, t } = useLanguage();
  const isMr = language === 'mr';

  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const whatsappUrl = getGeneralWhatsAppUrl();

  const toggle = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  const marathiFaqs = [
    {
      q: 'डिहायड्रेटेड उत्पादने म्हणजे काय आणि ती कशी वापरली जातात?',
      a: 'डिहायड्रेटेड उत्पादने म्हणजे नियंत्रित उष्णतेद्वारे शेतमालातील ओलावा काढून तयार केलेले अन्नघटक. यामध्ये कोणत्याही रसायनांचा वापर न करता पदार्थांची मूळ चव, सुगंध व पोषण टिकवले जाते. ग्रेव्ही, मसाले, बेकरी, स्नॅक्स आणि दररोजच्या स्वयंपाकात ही उत्पादने थेट किंवा पाण्यात भिजवून वापरली जातात.'
    },
    {
      q: 'किमान ऑर्डर प्रमाण (MOQ) किती आहे?',
      a: 'आम्ही नमुन्यासाठी (Sample) लहान प्रमाण तसेच व्यावसायिक वापरासाठी ५० किलो, १०० किलो आणि अनेक टनांचे मोठे लॉट पुरवतो. आपल्या गरजेनुसार तपशीलवार चर्चा करू शकता.'
    },
    {
      q: 'सानुकूल प्रक्रिया (Custom Job Work) उपलब्ध आहे का?',
      a: 'होय, प्युअरवे ग्राहकांच्या मागणीनुसार विशिष्ट मेश साईज, स्लाइसेस किंवा ग्राहक पुरवठा करत असलेल्या शेतमालावर कॉन्ट्रॅक्ट डिहायड्रेशन सेवा पुरवते.'
    },
    {
      q: 'उत्पादनांचा शेल्फ लाईफ (टिकाऊपणा) किती असतो?',
      a: 'हवाबंद पॅकिंगमध्ये व कोरड्या, थंड जागी ठेवल्यास आमची बहुतांश उत्पादने ९ ते १२ महिन्यांपर्यंत उत्तम स्थितीत टिकून राहतात.'
    },
    {
      q: 'वितरण व वाहतूक सहाय्य कसे मिळते?',
      a: 'बारामती, पुणे येथून संपूर्ण महाराष्ट्र आणि भारतात ट्रान्सपोर्ट व कुरिअर सेवांद्वारे जलद वितरण केले जाते.'
    }
  ];

  const currentFaqs = isMr ? marathiFaqs : FAQS;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-12">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#174A25]/10 text-[#174A25] border border-[#174A25]/15">
          <HelpCircle className="w-3.5 h-3.5 text-[#5FAE3B]" />
          {isMr ? 'वारंवार विचारले जाणारे प्रश्न' : 'Common Inquiries'}
        </div>
        <h1 className="text-3xl sm:text-5xl font-display font-bold text-[#174A25] tracking-tight">
          {t('faq_title')}
        </h1>
        <p className="text-base sm:text-lg text-[#1F2922]/80 leading-relaxed">
          {t('faq_subtitle')}
        </p>
      </div>

      {/* Accordion FAQ items */}
      <div className="space-y-4">
        {currentFaqs.map((faq, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-[#E8E2CC] overflow-hidden transition-all duration-200"
            >
              <button
                type="button"
                onClick={() => toggle(idx)}
                className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 hover:bg-[#F7F5E9]/50 transition-colors cursor-pointer"
              >
                <span className="font-bold text-base sm:text-lg text-[#174A25] font-display">
                  {faq.q}
                </span>
                <span className="p-1 rounded-full bg-[#F7F5E9] text-[#174A25] shrink-0">
                  {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                </span>
              </button>

              {isOpen && (
                <div className="px-5 sm:px-6 pb-6 pt-1 text-sm text-[#1F2922]/80 leading-relaxed border-t border-[#E8E2CC]/60 bg-[#F7F5E9]/30">
                  <p>{faq.a}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Still have questions banner */}
      <div className="bg-[#174A25] rounded-3xl p-8 text-white text-center space-y-4">
        <h3 className="text-2xl font-bold font-display">{isMr ? 'येथे प्रश्न सापडला नाही का?' : 'Have a Question Not Listed Here?'}</h3>
        <p className="text-sm text-white/80 max-w-lg mx-auto">
          {isMr 
            ? 'आमची टीम व्हॉट्सअ‍ॅप आणि फोनवर थेट माहिती व दरपत्रक देण्यासाठी उपलब्ध आहे.' 
            : 'Our team is available on WhatsApp and phone to answer technical specifications, batch sizes, and logistics questions.'}
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-xl bg-[#5FAE3B] text-[#174A25] font-bold text-sm hover:bg-white transition-colors flex items-center justify-center gap-2"
          >
            <MessageCircle className="w-4 h-4 text-[#174A25]" />
            <span>{isMr ? 'व्हॉट्सअ‍ॅपवर विचारा' : 'Ask via WhatsApp'}</span>
          </a>
          <button
            type="button"
            onClick={onOpenQuoteModal}
            className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold text-sm transition-colors cursor-pointer"
          >
            {isMr ? 'चौकशी फॉर्म भरा' : 'Submit General Inquiry'}
          </button>
        </div>
      </div>
    </div>
  );
};
