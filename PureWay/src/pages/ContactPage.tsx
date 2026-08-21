import React, { useState } from 'react';
import { PageRoute } from '../types';
import { BUSINESS_INFO } from '../data/products';
import { saveInquiry } from '../utils/leadStorage';
import { getGeneralWhatsAppUrl } from '../utils/whatsapp';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Globe, 
  MessageCircle, 
  Send, 
  CheckCircle2, 
  Clock, 
  PhoneCall,
  ExternalLink,
  ShieldCheck
} from 'lucide-react';

interface ContactPageProps {
  onRouteChange: (route: PageRoute) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  onRouteChange,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Product Inquiry / Quote');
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
      setErrorMessage('Please enter your contact phone number');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setErrorMessage('Please enter a valid email address');
      return;
    }
    if (!message.trim()) {
      setErrorMessage('Please enter your message');
      return;
    }

    setIsSubmitting(true);

    try {
      saveInquiry({
        type: 'contact_general',
        fullName: name.trim(),
        phone: phone.trim(),
        email: email.trim(),
        subject,
        message: message.trim(),
      });

      setIsSubmitting(false);
      setIsSubmitted(true);
    } catch (err) {
      setIsSubmitting(false);
      setErrorMessage('Submission failed. Please connect with us directly via phone or WhatsApp.');
    }
  };

  const whatsappUrl = getGeneralWhatsAppUrl(
    name ? `Hello PureWay, this is ${name}. I would like to inquire about: ${subject}` : undefined
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-16 sm:space-y-24">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#174A25]/10 text-[#174A25] border border-[#174A25]/15">
          <PhoneCall className="w-3.5 h-3.5 text-[#286B35]" />
          Direct Business Contact
        </div>
        <h1 className="text-3xl sm:text-5xl font-display font-bold text-[#174A25] tracking-tight">
          Get in Touch with PureWay
        </h1>
        <p className="text-base sm:text-lg text-[#1F2922]/80 leading-relaxed">
          We welcome inquiries from wholesalers, restaurants, food manufacturers, caterers, and consumers. Reach out for quotes, sample requests, or custom processing inquiries.
        </p>
      </div>

      {/* Main 4 Action Contact Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Card 1: Location */}
        <div className="bg-white p-6 rounded-3xl border border-[#E8E2CC] flex flex-col justify-between space-y-4 hover:border-[#5FAE3B] transition-all shadow-xs">
          <div className="space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-[#F7F5E9] text-[#174A25] flex items-center justify-center">
              <MapPin className="w-6 h-6 text-[#286B35]" />
            </div>
            <h3 className="text-lg font-bold font-display text-[#174A25]">Location</h3>
            <p className="text-xs sm:text-sm text-[#1F2922]/75 leading-relaxed">
              <strong>PureWay</strong><br />
              Baramati, Pune, Maharashtra, India
            </p>
          </div>
          <a
            href="https://maps.google.com/?q=Baramati,+Maharashtra"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-bold text-[#286B35] hover:underline pt-2 border-t border-[#E8E2CC]"
          >
            <span>View on Google Maps</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>

        {/* Card 2: Phone */}
        <div className="bg-white p-6 rounded-3xl border border-[#E8E2CC] flex flex-col justify-between space-y-4 hover:border-[#5FAE3B] transition-all shadow-xs">
          <div className="space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-[#F7F5E9] text-[#174A25] flex items-center justify-center">
              <Phone className="w-6 h-6 text-[#286B35]" />
            </div>
            <h3 className="text-lg font-bold font-display text-[#174A25]">Phone Number</h3>
            <p className="text-sm font-bold text-[#174A25]">
              {BUSINESS_INFO.phone}
            </p>
            <p className="text-xs text-[#1F2922]/65">
              Mon – Sat: 9:00 AM – 7:00 PM IST
            </p>
          </div>
          <a
            href={`tel:${BUSINESS_INFO.phone}`}
            className="w-full py-2 px-3 rounded-xl bg-[#174A25] text-white hover:bg-[#286B35] text-xs font-bold text-center transition-colors shadow-xs"
          >
            Call Now
          </a>
        </div>

        {/* Card 3: WhatsApp */}
        <div className="bg-white p-6 rounded-3xl border border-[#E8E2CC] flex flex-col justify-between space-y-4 hover:border-[#5FAE3B] transition-all shadow-xs">
          <div className="space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-[#5FAE3B]/15 text-[#174A25] flex items-center justify-center">
              <MessageCircle className="w-6 h-6 text-[#286B35]" />
            </div>
            <h3 className="text-lg font-bold font-display text-[#174A25]">WhatsApp Chat</h3>
            <p className="text-sm font-bold text-[#174A25]">
              {BUSINESS_INFO.phone}
            </p>
            <p className="text-xs text-[#1F2922]/65">
              Quick replies for quotes and specs
            </p>
          </div>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-2 px-3 rounded-xl bg-[#286B35] text-white hover:bg-[#174A25] text-xs font-bold text-center transition-colors shadow-xs"
          >
            WhatsApp Us
          </a>
        </div>

        {/* Card 4: Email & Web */}
        <div className="bg-white p-6 rounded-3xl border border-[#E8E2CC] flex flex-col justify-between space-y-4 hover:border-[#5FAE3B] transition-all shadow-xs">
          <div className="space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-[#F7F5E9] text-[#174A25] flex items-center justify-center">
              <Mail className="w-6 h-6 text-[#286B35]" />
            </div>
            <h3 className="text-lg font-bold font-display text-[#174A25]">Email &amp; Website</h3>
            <p className="text-xs font-semibold text-[#174A25] break-all">
              {BUSINESS_INFO.email}
            </p>
            <p className="text-xs text-[#1F2922]/65">
              {BUSINESS_INFO.website}
            </p>
          </div>
          <a
            href={`mailto:${BUSINESS_INFO.email}`}
            className="w-full py-2 px-3 rounded-xl border border-[#174A25]/30 text-[#174A25] hover:bg-[#F7F5E9] text-xs font-bold text-center transition-colors"
          >
            Send Email
          </a>
        </div>
      </div>

      {/* Main Contact Form & Location Map Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Contact Form */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-10 border border-[#E8E2CC] shadow-sm">
          <div className="mb-6">
            <h2 className="text-2xl font-bold font-display text-[#174A25]">
              Send Us an Inquiry
            </h2>
            <p className="text-xs sm:text-sm text-[#1F2922]/75 mt-1">
              Fill out the details below and our team will get in touch with you.
            </p>
          </div>

          {isSubmitted ? (
            <div className="py-10 text-center space-y-4">
              <div className="w-16 h-16 bg-[#5FAE3B]/20 rounded-full flex items-center justify-center mx-auto text-[#286B35]">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-bold font-display text-[#174A25]">
                Thank you! Your message has been sent.
              </h3>
              <p className="text-sm text-[#1F2922]/80 max-w-md mx-auto">
                We have received your message and will respond to your email or phone shortly.
              </p>
              <div className="pt-3">
                <button
                  type="button"
                  onClick={() => {
                    setIsSubmitted(false);
                    setName('');
                    setPhone('');
                    setEmail('');
                    setMessage('');
                  }}
                  className="px-6 py-2.5 rounded-xl bg-[#174A25] text-white font-bold text-xs hover:bg-[#286B35]"
                >
                  Send Another Message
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
                    Your Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rahul Deshmukh"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2CC] bg-[#F7F5E9] text-sm focus:outline-none focus:ring-2 focus:ring-[#286B35] text-[#1F2922]"
                  />
                </div>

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
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#174A25] mb-1">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="yourname@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2CC] bg-[#F7F5E9] text-sm focus:outline-none focus:ring-2 focus:ring-[#286B35] text-[#1F2922]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#174A25] mb-1">
                    Subject / Topic
                  </label>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2CC] bg-[#F7F5E9] text-sm focus:outline-none focus:ring-2 focus:ring-[#286B35] text-[#1F2922]"
                  >
                    <option value="Product Inquiry / Quote">Product Inquiry / Quote</option>
                    <option value="Bulk Order / B2B Supply">Bulk Order / B2B Supply</option>
                    <option value="Custom Dehydration Processing">Custom Dehydration Processing</option>
                    <option value="Distributor / Wholesale Partnership">Distributor Partnership</option>
                    <option value="Sample Request">Sample Request</option>
                    <option value="General Query">General Query</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#174A25] mb-1">
                  Message <span className="text-red-500">*</span>
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Please write your product requirement, quantity or inquiry details..."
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
                  <span>{isSubmitting ? 'Sending Inquiry...' : 'Send Inquiry'}</span>
                </button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto py-3.5 px-5 rounded-xl border-2 border-[#286B35] text-[#174A25] hover:bg-[#5FAE3B]/10 font-bold text-sm transition-colors flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4 text-[#286B35]" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </form>
          )}
        </div>

        {/* Right Column: Google Maps & Operational Details */}
        <div className="lg:col-span-5 space-y-6">
          {/* Map Card (Section 21 of prompt: Baramati, Pune, Maharashtra, India) */}
          <div className="bg-white rounded-3xl p-6 border border-[#E8E2CC] shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold font-display text-[#174A25]">
                  Location Map
                </h3>
                <p className="text-xs text-[#1F2922]/65">
                  Baramati, Pune District, Maharashtra, India
                </p>
              </div>
              <a
                href="https://maps.google.com/?q=Baramati,+Maharashtra"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold text-[#286B35] hover:underline flex items-center gap-1"
              >
                Directions <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            {/* Embedded Google Map */}
            <div className="aspect-4/3 rounded-2xl overflow-hidden border border-[#E8E2CC] relative bg-[#F7F5E9]">
              <iframe
                title="PureWay Location Map Baramati Pune"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d60677.8732128795!2d74.54228965!3d18.1578351!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc3758b9075775f%3A0x6739665f8db2c918!2sBaramati%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="p-3 bg-[#F7F5E9] rounded-xl text-xs text-[#1F2922]/80 space-y-1">
              <p className="font-semibold text-[#174A25] flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#286B35]" />
                Baramati Regional Agricultural Hub
              </p>
              <p>Strategically situated within Maharashtra&apos;s rich agricultural corridors with road connectivity to Pune, Mumbai, and pan-India transport lines.</p>
            </div>
          </div>

          {/* Quick Business Details Card */}
          <div className="bg-[#174A25] text-white rounded-3xl p-6 space-y-4">
            <h4 className="text-base font-bold font-display text-white flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#D5A928]" />
              Business Hours &amp; Communication
            </h4>
            <div className="space-y-2 text-xs text-white/85">
              <p className="flex justify-between py-1 border-b border-white/10">
                <span>Monday – Saturday:</span>
                <span className="font-semibold text-white">9:00 AM – 7:00 PM IST</span>
              </p>
              <p className="flex justify-between py-1 border-b border-white/10">
                <span>Sunday:</span>
                <span className="text-[#D5A928]">Emergency / WhatsApp Inquiries Only</span>
              </p>
              <p className="flex justify-between py-1">
                <span>WhatsApp Response:</span>
                <span className="font-semibold text-[#5FAE3B]">Typically within 1–2 hours</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
