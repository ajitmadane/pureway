import React, { useState } from 'react';
import { BUSINESS_INFO } from '../data/products';
import { getGeneralWhatsAppUrl } from '../utils/whatsapp';
import { MessageCircle, X, Send, Sparkles, PhoneCall } from 'lucide-react';

export const WhatsAppFloatingButton: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');

  const quickPrompts = [
    'Hello PureWay, I would like a quote for bulk dehydrated vegetables.',
    'I want to inquire about garlic and onion powder availability.',
    'Can you provide custom dehydration processing for our raw materials?',
    'I am looking to test sample packs for my food business.'
  ];

  const handleSend = (textToSend?: string) => {
    const text = textToSend || message || "Hello PureWay, I am interested in your dehydrated products. I would like to know more about availability and pricing.";
    const url = getGeneralWhatsAppUrl(text);
    window.open(url, '_blank');
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end">
      {/* Quick Chat Popover */}
      {isOpen && (
        <div className="mb-3 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-[#E8E2CC] overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-200">
          {/* Header */}
          <div className="bg-[#174A25] p-4 text-white flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-[#286B35] flex items-center justify-center border border-white/20">
                  <MessageCircle className="w-5 h-5 text-white" />
                </div>
                <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-[#5FAE3B] ring-2 ring-[#174A25]" />
              </div>
              <div>
                <h4 className="text-sm font-bold font-display text-white">PureWay Support</h4>
                <p className="text-[11px] text-white/80">Baramati, Pune • Typically replies quickly</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Close WhatsApp chat"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Body */}
          <div className="p-4 bg-[#F7F5E9]/60 space-y-3 max-h-72 overflow-y-auto">
            <div className="bg-white p-3 rounded-2xl rounded-tl-xs shadow-xs border border-[#E8E2CC] text-xs text-[#1F2922] space-y-1">
              <p className="font-semibold text-[#174A25] flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-[#D5A928]" />
                Namaste &amp; Welcome to PureWay!
              </p>
              <p className="text-[#1F2922]/80 leading-relaxed">
                How can we assist you today? Choose a quick inquiry topic below or type your custom requirement:
              </p>
            </div>

            {/* Quick Prompts */}
            <div className="space-y-1.5 pt-1">
              {quickPrompts.map((prompt, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => handleSend(prompt)}
                  className="w-full text-left text-[11px] font-medium text-[#174A25] bg-white hover:bg-[#5FAE3B]/10 hover:border-[#5FAE3B] p-2.5 rounded-xl border border-[#E8E2CC] transition-colors leading-snug"
                >
                  &ldquo;{prompt}&rdquo;
                </button>
              ))}
            </div>
          </div>

          {/* Footer Input */}
          <div className="p-3 bg-white border-t border-[#E8E2CC]">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                placeholder="Type your message..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="flex-1 px-3 py-2 text-xs rounded-xl border border-[#E8E2CC] bg-[#F7F5E9] focus:outline-none focus:ring-1 focus:ring-[#286B35] text-[#1F2922]"
              />
              <button
                type="submit"
                className="p-2 rounded-xl bg-[#286B35] hover:bg-[#174A25] text-white transition-colors flex-shrink-0"
                aria-label="Send WhatsApp"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>

            <div className="flex items-center justify-between text-[10px] text-[#1F2922]/60 mt-2 px-1">
              <span>Direct WhatsApp: {BUSINESS_INFO.phone}</span>
              <a href={`tel:${BUSINESS_INFO.phone}`} className="flex items-center gap-0.5 text-[#174A25] font-semibold hover:underline">
                <PhoneCall className="w-2.5 h-2.5" /> Call
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Main Floating Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="group relative flex items-center gap-2.5 bg-[#286B35] hover:bg-[#174A25] text-white p-3 sm:px-4 sm:py-3.5 rounded-full shadow-2xl border-2 border-white transition-all duration-300 transform hover:scale-105"
        aria-label="Chat with PureWay on WhatsApp"
      >
        <div className="relative">
          <MessageCircle className="w-6 h-6 text-white" />
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-[#5FAE3B] rounded-full ring-2 ring-white animate-pulse" />
        </div>
        <span className="hidden sm:inline font-semibold text-xs tracking-wide">
          WhatsApp Us
        </span>
      </button>
    </div>
  );
};
