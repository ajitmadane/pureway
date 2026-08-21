import React from 'react';
import { PageRoute } from '../types';
import { BUSINESS_INFO } from '../data/products';
import { ShieldCheck, ArrowLeft } from 'lucide-react';

interface LegalPageProps {
  type: 'privacy' | 'terms';
  onRouteChange: (route: PageRoute) => void;
}

export const LegalPage: React.FC<LegalPageProps> = ({ type, onRouteChange }) => {
  const isPrivacy = type === 'privacy';

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-8">
      <button
        type="button"
        onClick={() => onRouteChange('home')}
        className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#174A25] hover:text-[#286B35]"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Home
      </button>

      <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#E8E2CC] shadow-sm space-y-6 text-sm text-[#1F2922]/80 leading-relaxed">
        <div className="border-b border-[#E8E2CC] pb-6 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#174A25]/10 text-[#174A25]">
            <ShieldCheck className="w-3.5 h-3.5 text-[#5FAE3B]" />
            Official Policy
          </div>
          <h1 className="text-3xl font-bold font-display text-[#174A25]">
            {isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
          </h1>
          <p className="text-xs text-[#1F2922]/60">
            Last Updated: 2026 • PureWay (Baramati, Pune, Maharashtra)
          </p>
        </div>

        {isPrivacy ? (
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-[#174A25]">1. Introduction</h2>
            <p>
              PureWay (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;) respects your privacy and is committed to protecting the personal information you share with us through our website www.pureway.in and associated communication channels.
            </p>

            <h2 className="text-lg font-bold text-[#174A25]">2. Information We Collect</h2>
            <p>
              When you submit a quote request, bulk inquiry, or contact form, we may collect your name, business name, phone number, email address, physical delivery address, and specific product requirements.
            </p>

            <h2 className="text-lg font-bold text-[#174A25]">3. Use of Information</h2>
            <p>
              The information collected is used solely to respond to commercial inquiries, prepare price quotations, coordinate product sampling, arrange shipments, and communicate regarding order status. We do not sell, rent, or lease your business details to third-party marketing entities.
            </p>

            <h2 className="text-lg font-bold text-[#174A25]">4. WhatsApp &amp; Direct Communications</h2>
            <p>
              By opting into WhatsApp communications, you consent to receive direct business updates, product catalogs, and quotation details from our authorized PureWay phone numbers (+91 7709863232).
            </p>

            <h2 className="text-lg font-bold text-[#174A25]">5. Contact Us</h2>
            <p>
              For privacy-related inquiries or data deletion requests, contact us at: <br />
              <strong>PureWay</strong><br />
              Baramati, Pune, Maharashtra, India<br />
              Email: {BUSINESS_INFO.email}<br />
              Phone: {BUSINESS_INFO.phone}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-[#174A25]">1. Business Agreement</h2>
            <p>
              These Terms &amp; Conditions govern the use of the PureWay website (www.pureway.in) and commercial purchase agreements for our dehydrated fruits, vegetables, powders, flakes, and processing services.
            </p>

            <h2 className="text-lg font-bold text-[#174A25]">2. Product Descriptions &amp; Pricing</h2>
            <p>
              Dehydrated produce pricing is subject to raw crop market fluctuations, ordered volumes, packaging specifications, and transportation costs. Quotations provided via email or WhatsApp are binding only upon formal proforma confirmation.
            </p>

            <h2 className="text-lg font-bold text-[#174A25]">3. Sampling &amp; Quality Parameters</h2>
            <p>
              Samples supplied for evaluation reflect standard production batches. Batch test parameters and moisture levels should be reviewed by commercial buyers prior to placing final bulk consignments.
            </p>

            <h2 className="text-lg font-bold text-[#174A25]">4. Custom Processing &amp; Toll Dehydration</h2>
            <p>
              Custom processing agreements specify batch yields, moisture tolerances, and delivery schedules negotiated between PureWay and the client.
            </p>

            <h2 className="text-lg font-bold text-[#174A25]">5. Jurisdiction</h2>
            <p>
              Any disputes arising from commercial contracts or online inquiries shall be subject to the exclusive jurisdiction of courts located in Baramati / Pune, Maharashtra, India.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
