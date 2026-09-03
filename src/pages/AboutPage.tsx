import React from 'react';
import { PageRoute } from '../types';
import { BUSINESS_INFO } from '../data/products';
import { useLanguage } from '../context/LanguageContext';
import { 
  Leaf, 
  MapPin, 
  Target, 
  Eye, 
  ShieldCheck, 
  PhoneCall,
  UserCheck
} from 'lucide-react';

interface AboutPageProps {
  onRouteChange: (route: PageRoute) => void;
  onOpenQuoteModal: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  onRouteChange,
  onOpenQuoteModal,
}) => {
  const { language, t } = useLanguage();
  const isMr = language === 'mr';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-16 sm:space-y-24">
      {/* Hero Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#174A25]/10 text-[#174A25] border border-[#174A25]/15">
          <Leaf className="w-3.5 h-3.5 text-[#5FAE3B]" />
          {t('about_sec_badge')}
        </div>
        <h1 className="text-3xl sm:text-5xl font-display font-bold text-[#174A25] tracking-tight">
          {isMr ? 'शुद्ध शेतमाल घटक.' : 'Pure Ingredients.'} <br />
          <span className="text-[#5FAE3B]">{isMr ? 'उत्तम व्यावसायिक संधी.' : 'Better Possibilities.'}</span>
        </h1>
        <p className="text-base sm:text-lg text-[#1F2922]/80 leading-relaxed">
          {isMr 
            ? 'प्युअरवे हा बारामती, पुणे, महाराष्ट्र येथील एक अग्रगण्य अन्न प्रक्रिया उपक्रम आहे, जो नैसर्गिकरित्या डिहायड्रेट केलेल्या फळे व भाज्यांच्या उत्पादनात विशेष प्राविण्य राखतो.' 
            : 'PureWay is a growing food processing business based in Baramati, Pune, Maharashtra, focused on naturally dehydrated fruits and vegetables.'}
        </p>
      </div>

      {/* Main Narrative & Location Story */}
      <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#E8E2CC] shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-[#174A25]">
              {isMr ? 'नैसर्गिक समृद्धता, बारामतीमध्ये सुरक्षित प्रक्रिया' : 'Natural Goodness, Purely Preserved in Baramati'}
            </h2>
            <p className="text-sm sm:text-base text-[#1F2922]/80 leading-relaxed">
              {isMr 
                ? 'प्युअरवेची स्थापना एका स्पष्ट उद्देशाने झाली: घरे, केटरर्स आणि व्यावसायिक अन्न उत्पादकांना पौष्टिक, टिकाऊ आणि नैसर्गिक डिहायड्रेटेड कच्चा माल सहज उपलब्ध करून देणे.' 
                : 'PureWay was founded with a clear objective: to make wholesome, shelf-stable, and natural dehydrated ingredients accessible to households, catering establishments, and commercial food manufacturers.'}
            </p>
            <p className="text-sm sm:text-base text-[#1F2922]/80 leading-relaxed">
              {isMr 
                ? 'पुणे जिल्ह्यातील बारामती या समृद्ध कृषी पट्ट्यात असल्याने आम्हाला कांदा, लसूण, आले, हळद, भेंडी, रताळे व बीट यांसारखा दर्जेदार शेतमाल थेट शेतकऱ्यांकडून वेळेवर मिळतो.' 
                : 'Located in the agricultural heartland of Baramati, Pune district, we benefit from direct proximity to some of Maharashtra\'s most fertile vegetable and spice growing belts. This enables us to source fresh arrivals of onions, garlic, ginger, turmeric, okra, sweet potatoes, and beetroots at the peak of their natural quality.'}
            </p>
            <p className="text-sm sm:text-base text-[#1F2922]/80 leading-relaxed">
              {isMr 
                ? 'आमची नियंत्रित डिहायड्रेशन पद्धत कोणत्याही रासायनिक प्रिजर्व्हेटिव्ह किंवा कृत्रिम घटकांशिवाय ओलावा काढून घेते, ज्यामुळे पदार्थांचा नैसर्गिक स्वाद आणि सुगंध दीर्घकाळ टिकतो.' 
                : 'Our controlled dehydration methods remove moisture without relying on synthetic chemicals, artificial preservatives, or excessive temperatures, locking in natural flavors and aroma for extended shelf life.'}
            </p>

            <div className="pt-2 flex items-center gap-3 text-xs font-semibold text-[#174A25]">
              <span className="flex items-center gap-1.5 bg-[#F7F5E9] px-3 py-1.5 rounded-xl border border-[#E8E2CC]">
                <MapPin className="w-4 h-4 text-[#286B35]" />
                {isMr ? 'बारामती, पुणे, महाराष्ट्र' : 'Baramati, Pune, Maharashtra'}
              </span>
              <span className="flex items-center gap-1.5 bg-[#F7F5E9] px-3 py-1.5 rounded-xl border border-[#E8E2CC]">
                <ShieldCheck className="w-4 h-4 text-[#286B35]" />
                {isMr ? 'प्रिजर्व्हेटिव्ह मुक्त प्रक्रिया' : 'Preservative Free Processing'}
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="aspect-4/3 rounded-2xl overflow-hidden bg-[#F7F5E9] border border-[#E8E2CC] shadow-inner">
              <img
                src="https://images.unsplash.com/photo-1595974482597-4b8da8879bc5?auto=format&fit=crop&w=800&q=80"
                alt="Agricultural fields and produce sorting"
                className="w-full h-full object-cover"
              />
            </div>
            <p className="text-[11px] text-[#1F2922]/60 text-center italic">
              {isMr ? 'बारामती, महाराष्ट्र जवळील कृषी पट्टा — ताजा शेतमाल संकलन क्षेत्र.' : 'Agricultural belt near Baramati, Maharashtra — fresh produce sourcing region.'}
            </p>
          </div>
        </div>
      </div>

      {/* Mission & Vision Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-[#174A25] text-white p-8 sm:p-10 rounded-3xl space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center">
            <Target className="w-6 h-6 text-[#D5A928]" />
          </div>
          <h3 className="text-2xl font-bold font-display text-white">{isMr ? 'आमचे ध्येय (Mission)' : 'Our Mission'}</h3>
          <p className="text-sm text-white/80 leading-relaxed">
            {isMr 
              ? 'अन्न उत्पादक व्यवसाय आणि घरांना शुद्ध, आरोग्यदायी आणि प्रिजर्व्हेटिव्ह-मुक्त डिहायड्रेटेड उत्पादने प्रामाणिक शेतमाल संकलन आणि सुरक्षित प्रक्रियेद्वारे पुरवणे.' 
              : 'To provide homes and food businesses with high-purity, preservative-free dehydrated fruits, vegetables, and spice powders through disciplined hygienic processing, honest sourcing, and dependable B2B service.'}
          </p>
        </div>

        <div className="bg-[#F7F5E9] p-8 sm:p-10 rounded-3xl border border-[#E8E2CC] space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center border border-[#E8E2CC]">
            <Eye className="w-6 h-6 text-[#286B35]" />
          </div>
          <h3 className="text-2xl font-bold font-display text-[#174A25]">{isMr ? 'आमची दृष्टी (Vision)' : 'Our Vision'}</h3>
          <p className="text-sm text-抒1F2922]/80 leading-relaxed text-[#1F2922]">
            {isMr 
              ? 'शेतमालाची नासाडी कमी करून, शेतकऱ्यांना थेट फायदा मिळवून देणारा आणि ग्राहकांना उत्कृष्ट दर्जा देणारा महाराष्ट्रातील सर्वात विश्वासार्ह डिहायड्रेशन ब्रँड बनणे.' 
              : 'To establish PureWay as a trusted Maharashtra food processing brand recognized for natural purity, reducing agricultural post-harvest wastage, and providing food processors with consistent, reliable raw ingredients.'}
          </p>
        </div>
      </div>

      {/* Facility & Operations */}
      <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#E8E2CC] space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#286B35]">
            {isMr ? 'व्यावसायिक माहिती' : 'Business Information'}
          </span>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-[#174A25]">
            {isMr ? 'आमचे कामकाज व सुविधा' : 'Our Operations & Team'}
          </h2>
          <p className="text-sm text-[#1F2922]/70">
            {isMr ? 'स्वच्छता, शेतकरी संबंध आणि प्रक्रिया गुणवत्तेसाठी कटिबद्ध.' : 'Managed with dedication to hygiene, farm relationships, and processing excellence.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-6 rounded-2xl bg-[#F7F5E9] border border-[#E8E2CC] space-y-3">
            <div className="aspect-16/9 rounded-xl overflow-hidden bg-stone-200 border border-[#E8E2CC]">
              <img
                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=700&q=80"
                alt="Dehydration and food processing facility"
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="font-bold text-base text-[#174A25] font-display">
              {isMr ? 'बारामती डिहायड्रेशन युनिट' : 'Baramati Dehydration Unit'}
            </h3>
            <p className="text-xs sm:text-sm text-[#1F2922]/75 leading-relaxed">
              {isMr 
                ? 'फूड-ग्रेड सॉर्टिंग टेबल्स, स्वयंचलित कटिंग व स्लाइसिंग मशिन्स आणि तापमान-नियंत्रित डिहायड्रेशन चेंबरने सुसज्ज युनिट.' 
                : 'Equipped with food-grade sorting tables, automated slicing and chipping equipment, and monitored hot-air dehydration tunnels.'}
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#F7F5E9] border border-[#E8E2CC] flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-white text-[#174A25] flex items-center justify-center border border-[#E8E2CC]">
                <UserCheck className="w-6 h-6 text-[#286B35]" />
              </div>
              <h3 className="font-bold text-base text-[#174A25] font-display">
                {isMr ? 'व्यवस्थापन व व्यापारी संपर्क' : 'Founder & Management Profile'}
              </h3>
              <p className="text-xs sm:text-sm text-[#1F2922]/75 leading-relaxed">
                {isMr 
                  ? 'प्युअरवे कृषी व अन्न उद्योग क्षेत्रातील तज्ज्ञ मार्गदर्शनाखाली कार्य करते, ज्यांचा उद्देश शाश्वत कृषी साखळी निर्माण करणे आहे.' 
                  : 'PureWay is guided by agricultural and food-industry entrepreneurs passionate about natural preservation and sustainable farm linkages in Maharashtra.'}
              </p>
              <div className="p-3 bg-white rounded-xl border border-[#E8E2CC] text-xs text-[#1F2922]/70">
                <span className="font-semibold text-[#174A25]">{isMr ? 'व्यापारी विभाग:' : 'Commercial Desk:'}</span> {isMr ? 'भागीदारी आणि थेट व्यापारासाठी उपलब्ध.' : 'Available for partnership discussions and direct trade inquiries.'}
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={onOpenQuoteModal}
                className="w-full py-2.5 px-4 rounded-xl bg-[#174A25] text-white text-xs font-bold hover:bg-[#286B35] transition-colors cursor-pointer"
              >
                {isMr ? 'व्यवस्थापनाशी संपर्क करा' : 'Contact Commercial Management'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Direct Contact Banner */}
      <div className="bg-[#174A25] rounded-3xl p-8 sm:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left">
          <h3 className="text-2xl font-bold font-display">{isMr ? 'प्युअरवेबद्दल अधिक जाणून घ्यायचे आहे का?' : 'Want to Know More About PureWay?'}</h3>
          <p className="text-sm text-white/80 max-w-xl">
            {isMr 
              ? 'उत्पादन सॅम्पल्स, घाऊक पुरवठा किंवा सानुकूल डिहायड्रेशन संदर्भात बारामती येथील आमच्या टीमशी बोला.' 
              : 'Get in touch with our team in Baramati to discuss product samples, wholesale requirements, or contract dehydration.'}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onRouteChange('contact')}
            className="px-6 py-3.5 rounded-xl bg-[#5FAE3B] text-[#174A25] font-bold text-sm hover:bg-[#D5A928] transition-colors cursor-pointer"
          >
            {isMr ? 'संपर्क विभाग पहा' : 'Visit Contact Page'}
          </button>
          <a
            href={`tel:${BUSINESS_INFO.phone}`}
            className="p-3.5 bg-white/10 rounded-xl hover:bg-white/20 transition-colors text-white"
            title="Call PureWay"
          >
            <PhoneCall className="w-5 h-5" />
          </a>
        </div>
      </div>
    </div>
  );
};
