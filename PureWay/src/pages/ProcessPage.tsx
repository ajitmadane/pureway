import React from 'react';
import { PageRoute } from '../types';
import { PROCESS_STEPS, QUALITY_PILLARS, BUSINESS_INFO } from '../data/products';
import { SectionHeading } from '../components/SectionHeading';
import { getGeneralWhatsAppUrl } from '../utils/whatsapp';
import { 
  Sparkles, 
  Droplets, 
  Scissors, 
  Flame, 
  ShieldCheck, 
  Package, 
  Truck, 
  ArrowRight, 
  MessageCircle,
  Leaf,
  Layers,
  CheckCircle2,
  PhoneCall
} from 'lucide-react';

interface ProcessPageProps {
  onRouteChange: (route: PageRoute) => void;
  onOpenQuoteModal: () => void;
}

export const ProcessPage: React.FC<ProcessPageProps> = ({
  onRouteChange,
  onOpenQuoteModal,
}) => {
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
          Methodology &amp; Standards
        </div>
        <h1 className="text-3xl sm:text-5xl font-display font-bold text-[#174A25] tracking-tight">
          Our Dehydration Process
        </h1>
        <p className="text-base sm:text-lg text-[#1F2922]/80 leading-relaxed">
          From farm selection in the fertile Pune agricultural belt to controlled dehydration chambers, every step is designed to preserve natural quality, cleanliness, and culinary integrity.
        </p>
      </div>

      {/* 7-Step Timeline Section */}
      <div className="space-y-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-[#174A25]">
            The 7-Step PureWay Workflow
          </h2>
          <p className="text-xs sm:text-sm text-[#1F2922]/70 mt-1">
            Careful, hygienic handling at every milestone of production.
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
                      Step {step.step}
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
              <h3 className="text-xl font-bold font-display">Batch Traceability</h3>
              <p className="text-xs text-white/80 leading-relaxed">
                Every lot is documented with processing parameters, incoming raw material batches, and moisture testing notes for full accountability.
              </p>
            </div>

            <div className="pt-4">
              <button
                type="button"
                onClick={onOpenQuoteModal}
                className="w-full py-2.5 px-4 rounded-xl bg-[#5FAE3B] text-[#174A25] font-bold text-xs hover:bg-white transition-colors"
              >
                Inquire for Specs
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Quality You Can Trust Section */}
      <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#E8E2CC] space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#286B35]">
            Our Processing Philosophy
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold font-display text-[#174A25]">
            Quality You Can Trust
          </h2>
          <p className="text-sm text-[#1F2922]/75">
            Transparent, conservative standards with zero exaggerated claims.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          <div className="p-6 rounded-2xl bg-[#F7F5E9] border border-[#E8E2CC] space-y-3">
            <div className="w-10 h-10 rounded-xl bg-white text-[#174A25] flex items-center justify-center shadow-xs">
              <Leaf className="w-5 h-5 text-[#286B35]" />
            </div>
            <h3 className="text-lg font-bold font-display text-[#174A25]">Carefully Selected</h3>
            <p className="text-xs sm:text-sm text-[#1F2922]/75 leading-relaxed">
              Quality raw materials selected for processing from vetted regional farmers, prioritizing fresh arrivals and clean sound vegetables.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#F7F5E9] border border-[#E8E2CC] space-y-3">
            <div className="w-10 h-10 rounded-xl bg-white text-[#174A25] flex items-center justify-center shadow-xs">
              <ShieldCheck className="w-5 h-5 text-[#286B35]" />
            </div>
            <h3 className="text-lg font-bold font-display text-[#174A25]">Hygienic Processing</h3>
            <p className="text-xs sm:text-sm text-[#1F2922]/75 leading-relaxed">
              Careful handling throughout the processing workflow with food-grade equipment, stainless-steel preparation lines, and sanitized wash cycles.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#F7F5E9] border border-[#E8E2CC] space-y-3">
            <div className="w-10 h-10 rounded-xl bg-white text-[#174A25] flex items-center justify-center shadow-xs">
              <Layers className="w-5 h-5 text-[#286B35]" />
            </div>
            <h3 className="text-lg font-bold font-display text-[#174A25]">Consistent Quality</h3>
            <p className="text-xs sm:text-sm text-[#1F2922]/75 leading-relaxed">
              Continuous focus on consistency across batches, controlled temperature dehydrators to maintain aroma, and reliable dispatch turnaround.
            </p>
          </div>
        </div>

        {/* CTA: Talk to Our Team */}
        <div className="pt-6 border-t border-[#E8E2CC] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h4 className="text-base font-bold text-[#174A25]">
              Want to visit or discuss quality standards?
            </h4>
            <p className="text-xs text-[#1F2922]/70">
              Our Baramati operations team welcomes inquiries from food processors and procurement leads.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onOpenQuoteModal}
              className="px-6 py-3 rounded-xl bg-[#174A25] hover:bg-[#286B35] text-white font-bold text-xs sm:text-sm transition-colors shadow-sm"
            >
              Talk to Our Team
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-xl border border-[#286B35] text-[#174A25] hover:bg-[#5FAE3B]/10 font-bold text-xs sm:text-sm transition-colors flex items-center gap-1.5"
            >
              <MessageCircle className="w-4 h-4 text-[#286B35]" />
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
