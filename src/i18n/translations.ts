export type TranslationKey = 
  // Navigation
  | 'nav_home'
  | 'nav_about'
  | 'nav_products'
  | 'nav_process'
  | 'nav_custom_processing'
  | 'nav_b2b'
  | 'nav_contact'
  | 'nav_quote_btn'
  | 'nav_whatsapp'
  | 'nav_admin'
  | 'lang_toggle'

  // Taglines & Hero
  | 'hero_badge'
  | 'hero_title_1'
  | 'hero_title_2'
  | 'hero_subtitle'
  | 'hero_cta_explore'
  | 'hero_cta_quote'
  | 'hero_cta_custom'
  | 'hero_stat_1_val'
  | 'hero_stat_1_lbl'
  | 'hero_stat_2_val'
  | 'hero_stat_2_lbl'
  | 'hero_stat_3_val'
  | 'hero_stat_3_lbl'
  | 'hero_stat_4_val'
  | 'hero_stat_4_lbl'

  // Trust Strip
  | 'trust_1_title'
  | 'trust_1_desc'
  | 'trust_2_title'
  | 'trust_2_desc'
  | 'trust_3_title'
  | 'trust_3_desc'
  | 'trust_4_title'
  | 'trust_4_desc'

  // Categories
  | 'cat_all'
  | 'cat_powders'
  | 'cat_chips'
  | 'cat_flakes'
  | 'cat_slices'
  | 'cat_vegetables'
  | 'cat_fruits'
  | 'cat_spices'
  | 'cat_custom'

  // Product Section
  | 'prod_sec_badge'
  | 'prod_sec_title'
  | 'prod_sec_subtitle'
  | 'prod_view_details'
  | 'prod_req_quote'
  | 'prod_view_all'
  | 'prod_available_formats'
  | 'prod_packaging'
  | 'prod_applications'
  | 'prod_shelf_life'
  | 'card_quote_btn'

  // About Section
  | 'about_sec_badge'

  // Custom Processing
  | 'custom_sec_badge'
  | 'custom_sec_title'
  | 'custom_sec_desc'
  | 'custom_feature_1'
  | 'custom_feature_2'
  | 'custom_feature_3'
  | 'custom_cta'

  // Process / Technology
  | 'proc_sec_badge'
  | 'proc_sec_title'
  | 'proc_sec_subtitle'
  | 'proc_step_1_title'
  | 'proc_step_1_desc'
  | 'proc_step_2_title'
  | 'proc_step_2_desc'
  | 'proc_step_3_title'
  | 'proc_step_3_desc'
  | 'proc_step_4_title'
  | 'proc_step_4_desc'
  | 'proc_step_5_title'
  | 'proc_step_5_desc'

  // B2B Section
  | 'b2b_sec_badge'
  | 'b2b_sec_title'
  | 'b2b_sec_subtitle'
  | 'b2b_benefit_1_title'
  | 'b2b_benefit_1_desc'
  | 'b2b_benefit_2_title'
  | 'b2b_benefit_2_desc'
  | 'b2b_benefit_3_title'
  | 'b2b_benefit_3_desc'
  | 'b2b_benefit_4_title'
  | 'b2b_benefit_4_desc'

  // Quote Modal & Form
  | 'quote_modal_title'
  | 'quote_modal_subtitle'
  | 'quote_form_name'
  | 'quote_form_company'
  | 'quote_form_phone'
  | 'quote_form_email'
  | 'quote_form_product'
  | 'quote_form_quantity'
  | 'quote_form_unit'
  | 'quote_form_packaging'
  | 'quote_form_message'
  | 'quote_form_submit'
  | 'quote_form_submitting'
  | 'quote_success_title'
  | 'quote_success_desc'
  | 'quote_chat_whatsapp'
  | 'quote_direct_call'

  // Contact Page
  | 'contact_title'
  | 'contact_subtitle'
  | 'contact_location_title'
  | 'contact_phone_title'
  | 'contact_whatsapp_title'
  | 'contact_email_title'
  | 'contact_form_heading'
  | 'contact_form_subheading'
  | 'contact_info_phone'
  | 'contact_info_email'
  | 'contact_info_location'
  | 'contact_info_plant'
  | 'contact_form_title'
  | 'contact_form_send'

  // FAQ Page
  | 'faq_title'
  | 'faq_subtitle'

  // Footer
  | 'footer_about_text'
  | 'footer_quick_links'
  | 'footer_products_col'
  | 'footer_processing_col'
  | 'footer_contact_col'
  | 'footer_rights'
  | 'footer_privacy'
  | 'footer_terms'
  | 'footer_faq'
  | 'footer_support'
  | 'footer_admin_link';

export const translations: Record<'en' | 'mr', Record<TranslationKey, string>> = {
  en: {
    // Navigation
    nav_home: 'Home',
    nav_about: 'About Us',
    nav_products: 'Products',
    nav_process: 'Our Process',
    nav_custom_processing: 'Custom Processing',
    nav_b2b: 'B2B / Bulk',
    nav_contact: 'Contact Us',
    nav_quote_btn: 'Get a Quote',
    nav_whatsapp: 'WhatsApp Us',
    nav_admin: 'Admin Portal',
    lang_toggle: 'मराठी',

    // Taglines & Hero
    hero_badge: '100% Natural • Farm Fresh • Baramati, Maharashtra',
    hero_title_1: 'Premium Dehydrated Vegetables,',
    hero_title_2: 'Fruits & Fine Powders',
    hero_subtitle: 'Naturally preserved farm produce with locked-in nutrition, vibrant color, and rich aroma. Supplying top FMCG brands, food processors, kitchens, and agricultural custom dehydration.',
    hero_cta_explore: 'Explore Products',
    hero_cta_quote: 'Request Bulk Quote',
    hero_cta_custom: 'Custom Dehydration Services',
    hero_stat_1_val: '100%',
    hero_stat_1_lbl: 'Natural & Preservative Free',
    hero_stat_2_val: '25+',
    hero_stat_2_lbl: 'Products & Cuts',
    hero_stat_3_val: '12-24 Mo',
    hero_stat_3_lbl: 'Extended Shelf Life',
    hero_stat_4_val: 'Baramati',
    hero_stat_4_lbl: 'Maharashtra Production Plant',

    // Trust Strip
    trust_1_title: 'Farm Sourced Freshness',
    trust_1_desc: 'Procured directly from local Maharashtra farmer networks at peak maturity.',
    trust_2_title: 'Nutrient-Lock Dehydration',
    trust_2_desc: 'Controlled temperature dehydration preserving vitamins, pigments, and authentic flavor.',
    trust_3_title: 'Zero Chemical Additives',
    trust_3_desc: 'No artificial colors, MSG, preservatives, or fillers added.',
    trust_4_title: 'Custom Cuts & Mesh Sizes',
    trust_4_desc: 'Tailored slices, flakes, and fine mesh powders according to your formulation.',

    // Categories
    cat_all: 'All Products',
    cat_powders: 'Powders',
    cat_chips: 'Chips & Slices',
    cat_flakes: 'Flakes',
    cat_slices: 'Slices',
    cat_vegetables: 'Dehydrated Vegetables',
    cat_fruits: 'Dehydrated Fruits',
    cat_spices: 'Spices',
    cat_custom: 'Custom Processing',

    // Product Section
    prod_sec_badge: 'Our Product Range',
    prod_sec_title: 'Pure Dehydrated Foods for Every Application',
    prod_sec_subtitle: 'From crisp dehydrated snacks to fine culinary powders for seasoning, seasoning blends, instant foods, and institutional kitchens.',
    prod_view_details: 'View Specifications',
    prod_req_quote: 'Request Quote',
    prod_view_all: 'View All Products',
    prod_available_formats: 'Available Formats',
    prod_packaging: 'Packaging Options',
    prod_applications: 'Commercial Applications',
    prod_shelf_life: 'Shelf Life',
    card_quote_btn: 'Request Quote',

    // About Section
    about_sec_badge: 'About PureWay',

    // Custom Processing
    custom_sec_badge: 'Toll Processing & Job Work',
    custom_sec_title: 'Custom Agricultural Dehydration Services',
    custom_sec_desc: 'Bring your harvest or specialized crops. We provide end-to-end washing, slicing, dehydration, milling, and moisture-barrier packaging tailored to your specifications.',
    custom_feature_1: 'Custom slicing thickness, dice sizes, and mesh milling (30 to 100 mesh)',
    custom_feature_2: 'Modern controlled hot air dehydrators maintaining hygienic standards',
    custom_feature_3: 'Batch Certificate of Analysis (COA) with moisture & microbiological parameters',
    custom_cta: 'Inquire for Custom Processing',

    // Process / Technology
    proc_sec_badge: 'Controlled Hygiene Workflow',
    proc_sec_title: 'From Fresh Harvest to Sealed Dehydration',
    proc_sec_subtitle: 'Our multi-stage dehydration line ensures the highest food hygiene and purity standards.',
    proc_step_1_title: '1. Sourcing & Sorting',
    proc_step_1_desc: 'Farm-fresh vegetables and crops sorted by maturity, removing blemishes.',
    proc_step_2_title: '2. Multi-Stage Washing & Peeling',
    proc_step_2_desc: 'Ozonated water washing to eliminate dirt, residues, and surface impurities.',
    proc_step_3_title: '3. Precision Slicing & Cutting',
    proc_step_3_desc: 'Uniform mechanical slicing and dicing for even dehydration.',
    proc_step_4_title: '4. Controlled Dehydration',
    proc_step_4_desc: 'Low-temperature moisture removal maintaining natural colors and enzymes.',
    proc_step_5_title: '5. Grinding & Food-Safe Packing',
    proc_step_5_desc: 'Milled to exact mesh or packed whole in moisture-proof barrier pouches and cartons.',

    // B2B Section
    b2b_sec_badge: 'Wholesale & B2B Solutions',
    b2b_sec_title: 'Reliable Supply for Food Manufacturers & Exporters',
    b2b_sec_subtitle: 'Supplying commercial kitchens, instant noodle & soup makers, spice blenders, snack manufacturers, and retail private label brands.',
    b2b_benefit_1_title: 'Bulk Pricing & Consistent Supply',
    b2b_benefit_1_desc: 'Direct manufacturer rates with year-round availability.',
    b2b_benefit_2_title: 'Custom Private Label Packaging',
    b2b_benefit_2_desc: 'Pouch packaging with custom branding from 50g to 25kg bulk bags.',
    b2b_benefit_3_title: 'FSSAI Compliant & Lab Tested',
    b2b_benefit_3_desc: 'Rigorous moisture control, zero adulteration, and batch traceability.',
    b2b_benefit_4_title: 'Fast Dispatch Across India',
    b2b_benefit_4_desc: 'Strategically located in Baramati, Pune for smooth logistics access.',

    // Quote Modal & Form
    quote_modal_title: 'Request a Commercial Quotation',
    quote_modal_subtitle: 'Get factory-direct pricing, custom cuts, or sample requests within 24 hours.',
    quote_form_name: 'Full Name *',
    quote_form_company: 'Company / Business Name',
    quote_form_phone: 'Phone / WhatsApp Number *',
    quote_form_email: 'Email Address *',
    quote_form_product: 'Product / Crop Required *',
    quote_form_quantity: 'Estimated Volume / Quantity',
    quote_form_unit: 'Unit',
    quote_form_packaging: 'Preferred Packaging',
    quote_form_message: 'Specific requirements or questions...',
    quote_form_submit: 'Submit Quotation Request',
    quote_form_submitting: 'Submitting Inquiry...',
    quote_success_title: 'Inquiry Submitted Successfully!',
    quote_success_desc: 'Thank you! Our commercial team from Baramati will review your requirement and share pricing shortly.',
    quote_chat_whatsapp: 'Chat Directly on WhatsApp',
    quote_direct_call: 'Call Directly: +91 7709863232',

    // Contact Page
    contact_title: 'Get in Touch with PureWay',
    contact_subtitle: 'Have a question about our dehydrated products, bulk ordering, or custom processing? We are here to help.',
    contact_location_title: 'Baramati Location',
    contact_phone_title: 'Direct Phone Calling',
    contact_whatsapp_title: 'WhatsApp Inquiries',
    contact_email_title: 'Email Correspondence',
    contact_form_heading: 'Send a Message or Technical Inquiry',
    contact_form_subheading: 'Our processing team responds promptly to all customer queries.',
    contact_info_phone: 'Direct Calling & WhatsApp',
    contact_info_email: 'Email Inquiries',
    contact_info_location: 'Plant Location & Head Office',
    contact_info_plant: 'Baramati, Pune, Maharashtra - 413102, India',
    contact_form_title: 'Send Us a Message',
    contact_form_send: 'Send Message',

    // FAQ Page
    faq_title: 'Frequently Asked Questions',
    faq_subtitle: 'Find answers to common questions about PureWay dehydrated products, bulk ordering, custom processing, and packaging options.',

    // Footer
    footer_about_text: 'PureWay specializes in 100% natural dehydrated vegetables, fruits, and premium food powders produced at our modern facility in Baramati, Maharashtra.',
    footer_quick_links: 'Quick Links',
    footer_products_col: 'Featured Products',
    footer_processing_col: 'Processing Services',
    footer_contact_col: 'Contact Details',
    footer_rights: 'PureWay. All Rights Reserved. Natural Goodness, Purely Preserved.',
    footer_privacy: 'Privacy Policy',
    footer_terms: 'Terms of Service',
    footer_faq: 'FAQ',
    footer_support: 'Support & Directions',
    footer_admin_link: 'Admin Portal',
  },

  mr: {
    // Navigation
    nav_home: 'मुख्यपृष्ठ',
    nav_about: 'आमच्याबद्दल',
    nav_products: 'उत्पादने',
    nav_process: 'प्रक्रिया',
    nav_custom_processing: 'सानुकूल प्रक्रिया',
    nav_b2b: 'घाऊक / B2B',
    nav_contact: 'संपर्क करा',
    nav_quote_btn: 'कोटेशन मिळवा',
    nav_whatsapp: 'व्हॉट्सअ‍ॅपवर बोला',
    nav_admin: 'अ‍ॅडमिन पोर्टल',
    lang_toggle: 'English',

    // Taglines & Hero
    hero_badge: '१००% नैसर्गिक • थेट शेतातून • बारामती, महाराष्ट्र',
    hero_title_1: 'उत्कृष्ट दर्जाच्या डिहायड्रेटेड भाज्या,',
    hero_title_2: 'फळे आणि शुद्ध पावडर',
    hero_subtitle: 'नैसर्गिक पोषण, मूळ रंग आणि ताजा स्वाद टिकवून ठेवलेली दर्जेदार उत्पादने. खाद्य उद्योग, हॉटेल्स, मसाले उत्पादक आणि शेतकरी बंधूंसाठी सानुकूल प्रक्रिया सेवा.',
    hero_cta_explore: 'उत्पादने पहा',
    hero_cta_quote: 'घाऊक कोटेशन मागा',
    hero_cta_custom: 'सानुकूल प्रक्रिया सेवा',
    hero_stat_1_val: '१००%',
    hero_stat_1_lbl: 'नैसर्गिक आणि केमिकल-मुक्त',
    hero_stat_2_val: '२५+',
    hero_stat_2_lbl: 'विविध उत्पादने आणि कट्स',
    hero_stat_3_val: '१२-२४ महिने',
    hero_stat_3_lbl: 'दीर्घकाळ टिकण्याची क्षमता',
    hero_stat_4_val: 'बारामती',
    hero_stat_4_lbl: 'महाराष्ट्र उत्पादन प्रकल्प',

    // Trust Strip
    trust_1_title: 'थेट शेतातून ताजी आवक',
    trust_1_desc: 'महाराष्ट्रातील स्थानिक शेतकऱ्यांकडून उत्तम दर्जाच्या पिकवलेल्या शेतीमालाची खरेदी.',
    trust_2_title: 'पोषण टिकवणारी डीहायड्रेशन प्रक्रिया',
    trust_2_desc: 'नियंत्रित तापमानात वाळवून जीवनसत्त्वे, नैसर्गिक रंग आणि मूळ चव पूर्णपणे टिकवून ठेवली जाते.',
    trust_3_title: 'शून्य रसायने व प्रिझर्व्हेटिव्ह्ज',
    trust_3_desc: 'कोणतेही कृत्रिम रंग, एमएसजी किंवा हानिकारक रसायने वापरली जात नाहीत.',
    trust_4_title: 'सानुकूल कट्स आणि पावडर मेश',
    trust_4_desc: 'तुमच्या गरजेनुसार काप, फ्लेक्स किंवा हव्या त्या मेश साईजची बारीक पावडर तयार केली जाते.',

    // Categories
    cat_all: 'सर्व उत्पादने',
    cat_powders: 'पावडर',
    cat_chips: 'चिप्स आणि काप',
    cat_flakes: 'फ्लेक्स',
    cat_slices: 'काप (स्लाइसेस)',
    cat_vegetables: 'डिहायड्रेटेड भाज्या',
    cat_fruits: 'डिहायड्रेटेड फळे',
    cat_spices: 'मसाले',
    cat_custom: 'सानुकूल प्रक्रिया',

    // Product Section
    prod_sec_badge: 'आमची उत्पादन श्रेणी',
    prod_sec_title: 'प्रत्येक गरजेसाठी शुद्ध डिहायड्रेटेड अन्न उत्पादने',
    prod_sec_subtitle: 'कुरकुरीत स्नॅक्सपासून ते मसाले, इन्स्टंट फूड्स आणि हॉटेल-कॅटरिंगसाठी लागणाऱ्या शुद्ध भाज्या व पावडरपर्यंत.',
    prod_view_details: 'तपशील पहा',
    prod_req_quote: 'कोटेशन मागा',
    prod_view_all: 'सर्व उत्पादने पहा',
    prod_available_formats: 'उपलब्ध स्वरूप',
    prod_packaging: 'पॅकिंग पर्याय',
    prod_applications: 'व्यावसायिक उपयोग',
    prod_shelf_life: 'टिकाऊ क्षमता',
    card_quote_btn: 'कोटेशन मागा',

    // About Section
    about_sec_badge: 'प्युअरवे बद्दल',

    // Custom Processing
    custom_sec_badge: 'जॉब वर्क आणि टोल प्रोसेसिंग',
    custom_sec_title: 'शेतमालासाठी सानुकूल डिहायड्रेशन सेवा',
    custom_sec_desc: 'तुमचा शेतमाल किंवा विशिष्ट पीक आमच्याकडे आणा. आम्ही अत्याधुनिक पद्धतीने धुणे, कटिंग, वाळवणे, दळणे आणि मॉइश्चर-प्रूफ पॅकिंग करून देतो.',
    custom_feature_1: 'हव्या त्या जाडीचे काप, बारीक तुकडे आणि ३० ते १०० मेश पावडर ग्राइंडिंग',
    custom_feature_2: 'अत्याधुनिक नियंत्रित हॉट-एअर ड्रायर्स व उच्च अन्न-सुरक्षा दर्जा',
    custom_feature_3: 'प्रत्येक बॅचसाठी लॅब टेस्ट आणि गुणवत्ता प्रमाणपत्र (COA) सुविधा',
    custom_cta: 'सानुकूल प्रक्रियेसाठी चौकशी करा',

    // Process / Technology
    proc_sec_badge: 'स्वच्छ आणि नियंत्रित प्रक्रिया',
    proc_sec_title: 'ताज्या शेतमालापासून ते पॅकबंद उत्पादनापर्यंत',
    proc_sec_subtitle: 'आमची बहुस्तरीय प्रक्रिया उत्पादनाची स्वच्छता आणि शुद्धता १००% सुनिश्चित करते.',
    proc_step_1_title: '१. शेतमाल निवड व वर्गीकरण',
    proc_step_1_desc: 'उत्तम प्रतीच्या ताज्या भाज्या आणि फळांचे योग्य वर्गीकरण केले जाते.',
    proc_step_2_title: '२. बहुस्तरीय स्वच्छता व साल काढणे',
    proc_step_2_desc: 'ओझोनेटेड पाण्याने धुवून धूळ आणि अशुद्धता पूर्णपणे नष्ट केली जाते.',
    proc_step_3_title: '३. एकसमान कटिंग व स्लाइसिंग',
    proc_step_3_desc: 'एकसारख्या प्रमाणात वाळण्यासाठी आधुनिक यंत्रांनी कटिंग केले जाते.',
    proc_step_4_title: '४. नियंत्रित डिहायड्रेशन',
    proc_step_4_desc: 'योग्य तापमानात हळुवारपणे ओलावा काढून नैसर्गिक गुणधर्म टिकवले जातात.',
    proc_step_5_title: '५. ग्राइंडिंग व हवाबंद पॅकिंग',
    proc_step_5_desc: 'मागणीनुसार मेश पावडर तयार करून मॉइश्चर-प्रूफ पाऊच व बॉक्समध्ये पॅक केले जाते.',

    // B2B Section
    b2b_sec_badge: 'घाऊक व औद्योगिक पुरवठा',
    b2b_sec_title: 'अन्न उत्पादक आणि निर्यातदारांसाठी विश्वासार्ह पुरवठा',
    b2b_sec_subtitle: 'हॉटेल उद्योग, इन्स्टंट फूड उत्पादक, मसाले ब्रँड्स, स्नॅक्स कंपन्या आणि रिटेल ब्रँड्सना सातत्यपूर्ण पुरवठा.',
    b2b_benefit_1_title: 'थेट कारखान्याचे भाव आणि नियमित पुरवठा',
    b2b_benefit_1_desc: 'थेट उत्पादक दरात वर्षभर अखंड शेतमाल व उत्पादनांचा पुरवठा.',
    b2b_benefit_2_title: 'प्रायव्हेट लेबल आणि ब्रँडेड पॅकिंग',
    b2b_benefit_2_desc: '५० ग्रॅमच्या रिटेल पाऊचपासून २५ किलोच्या मोठ्या बॅग्समध्ये पॅकिंग.',
    b2b_benefit_3_title: 'FSSAI मानके आणि प्रमाणित गुणवत्ता',
    b2b_benefit_3_desc: 'काटेकोर ओलावा नियंत्रण, शून्य भेसळ आणि संपूर्ण बॅच ट्रेसिबिलिटी.',
    b2b_benefit_4_title: 'संपूर्ण भारतात जलद वाहतूक',
    b2b_benefit_4_desc: 'बारामती (पुणे) येथील मध्यवर्ती ठिकाणामुळे सुलभ वाहतूक व जलद डिलिव्हरी.',

    // Quote Modal & Form
    quote_modal_title: 'व्यावसायिक कोटेशन मिळवा',
    quote_modal_subtitle: 'थेट फॅक्टरी दर, सानुकूल कट्स किंवा सॅम्पल्ससाठी माहिती भरा. २४ तासांत संपर्क केला जाईल.',
    quote_form_name: 'पूर्ण नाव *',
    quote_form_company: 'कंपनी / ब्रँडचे नाव',
    quote_form_phone: 'फोन / व्हॉट्सअ‍ॅप क्रमांक *',
    quote_form_email: 'ईमेल पत्ता *',
    quote_form_product: 'हवे असलेले उत्पादन / शेतमाल *',
    quote_form_quantity: 'अंदाजे प्रमाण (वजन)',
    quote_form_unit: 'एकक (Unit)',
    quote_form_packaging: 'पसंतीचे पॅकिंग',
    quote_form_message: 'काही विशेष सूचना किंवा प्रश्न...',
    quote_form_submit: 'कोटेशन मागणी पाठवा',
    quote_form_submitting: 'माहिती पाठवत आहे...',
    quote_success_title: 'मागणी यशस्वीपणे पाठवली गेली!',
    quote_success_desc: 'धन्यवाद! बारामती येथील आमची टीम तुमच्या गरजेनुसार लवकरात लवकर कोटेशन पाठवेल.',
    quote_chat_whatsapp: 'व्हॉट्सअ‍ॅपवर थेट बोला',
    quote_direct_call: 'थेट कॉल करा: +91 7709863232',

    // Contact Page
    contact_title: 'प्युअरवे (PureWay) शी संपर्क साधा',
    contact_subtitle: 'आमची उत्पादने, घाऊक खरेदी किंवा सानुकूल प्रक्रिया याबद्दल काही प्रश्न असल्यास आमच्याशी संपर्क करा.',
    contact_location_title: 'बारामती प्रकल्प ठिकाण',
    contact_phone_title: 'थेट फोन कॉलिंग',
    contact_whatsapp_title: 'व्हॉट्सअ‍ॅप विचारणा',
    contact_email_title: 'ईमेल संपर्क',
    contact_form_heading: 'संदेश किंवा तांत्रिक विचारणा पाठवा',
    contact_form_subheading: 'आमची उत्पादन व ऑपरेशन्स टीम ग्राहकांना त्वरित प्रतिसाद देते.',
    contact_info_phone: 'थेट कॉलिंग व व्हॉट्सअ‍ॅप',
    contact_info_email: 'ईमेल संपर्क',
    contact_info_location: 'कारखाना आणि मुख्य कार्यालय',
    contact_info_plant: 'बारामती, पुणे, महाराष्ट्र - ४१३१०२, भारत',
    contact_form_title: 'आम्हाला संदेश पाठवा',
    contact_form_send: 'संदेश पाठवा',

    // FAQ Page
    faq_title: 'वारंवार विचारले जाणारे प्रश्न (FAQ)',
    faq_subtitle: 'प्युअरवे डिहायड्रेटेड उत्पादने, घाऊक खरेदी, सानुकूल प्रक्रिया आणि पॅकेजिंगबद्दल वारंवार विचारले जाणारे प्रश्न.',

    // Footer
    footer_about_text: 'प्युअरवे (PureWay) बारामती, महाराष्ट्र येथील अत्याधुनिक प्रकल्पात १००% नैसर्गिक डिहायड्रेटेड भाज्या, फळे आणि शुद्ध अन्न पावडर तयार करते.',
    footer_quick_links: 'महत्त्वाच्या लिंक्स',
    footer_products_col: 'प्रमुख उत्पादने',
    footer_processing_col: 'प्रक्रिया सेवा',
    footer_contact_col: 'संपर्क माहिती',
    footer_rights: 'PureWay. सर्व हक्क राखीव. नैसर्गिक goodness, पूर्णपणे सुरक्षित.',
    footer_privacy: 'गोपनीयता धोरण',
    footer_terms: 'सेवा अटी',
    footer_faq: 'वारंवार विचारले जाणारे प्रश्न (FAQ)',
    footer_support: 'मदत आणि दिशा',
    footer_admin_link: 'अ‍ॅडमिन पोर्टल',
  }
};
