import React, { useState } from 'react';
import { PageRoute } from '../types';
import { FAQS, BUSINESS_INFO } from '../data/products';
import { SectionHeading } from '../components/SectionHeading';
import { HelpCircle, ChevronDown, ChevronUp, MessageCircle, PhoneCall, ArrowRight } from 'lucide-react';
import { getGeneralWhatsAppUrl } from '../utils/whatsapp';

interface FAQPageProps {
  onRouteChange: (route: PageRoute) => void;
  onOpenQuoteModal: () => void;
}

export const FAQPage: React.FC<FAQPageProps> = ({
  onRouteChange,
  onOpenQuoteModal,
}) => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const whatsappUrl = getGeneralWhatsAppUrl();

  const toggle = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-12">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#174A25]/10 text-[#174A25] border border-[#174A25]/15">
          <HelpCircle className="w-3.5 h-3.5 text-[#5FAE3B]" />
          Common Inquiries
        </div>
        <h1 className="text-3xl sm:text-5xl font-display font-bold text-[#174A25] tracking-tight">
          Frequently Asked Questions
        </h1>
        <p className="text-base sm:text-lg text-[#1F2922]/80 leading-relaxed">
          Find answers to common questions about PureWay dehydrated products, bulk ordering, custom processing, and packaging options.
        </p>
      </div>

      {/* Accordion FAQ items */}
      <div className="space-y-4">
        {FAQS.map((faq, idx) => {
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
        <h3 className="text-2xl font-bold font-display">Have a Question Not Listed Here?</h3>
        <p className="text-sm text-white/80 max-w-lg mx-auto">
          Our team is available on WhatsApp and phone to answer technical specifications, batch sizes, and logistics questions.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-xl bg-[#5FAE3B] text-[#174A25] font-bold text-sm hover:bg-white transition-colors flex items-center justify-center gap-2"
          >
            <MessageCircle className="w-4 h-4 text-[#174A25]" />
            Ask via WhatsApp
          </a>
          <button
            type="button"
            onClick={onOpenQuoteModal}
            className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold text-sm transition-colors"
          >
            Submit General Inquiry
          </button>
        </div>
      </div>
    </div>
  );
};
