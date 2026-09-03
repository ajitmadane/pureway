import { Product, CategoryInfo, BusinessContact } from '../types';

import okraChipsImg from '../assets/images/okra_chips_1788427153339.jpg';
import beetrootChipsImg from '../assets/images/beetroot_chips_1788427167419.jpg';
import sweetPotatoChipsImg from '../assets/images/sweet_potato_chips_1788427135846.jpg';
import onionPowderImg from '../assets/images/onion_powder_1788427183901.jpg';
import garlicPowderImg from '../assets/images/garlic_powder_1788427199377.jpg';
import gingerPowderImg from '../assets/images/ginger_powder_1788427213837.jpg';
import peeledGarlicImg from '../assets/images/peeled_garlic_1788427229684.jpg';
import turmericPowderImg from '../assets/images/turmeric_powder_1788427111747.jpg';
import dhaniyaPowderImg from '../assets/images/dhaniya_powder_1788427245010.jpg';
import redOnionFlakesImg from '../assets/images/red_onion_flakes_1788427260503.jpg';
import tomatoPowderImg from '../assets/images/tomato_powder_1788427275937.jpg';
import greenChilliFlakesImg from '../assets/images/green_chilli_flakes_1788427291910.jpg';
import dehydratedFruitsImg from '../assets/images/dehydrated_fruits_1788427312889.jpg';
import customDehydrationImg from '../assets/images/custom_dehydration_1788427328244.jpg';

export const BUSINESS_INFO: BusinessContact = {
  brandName: 'PureWay',
  tagline: 'Natural Goodness, Purely Preserved',
  location: 'Baramati, Pune, Maharashtra, India',
  addressSummary: 'Baramati, Pune, Maharashtra - 413102, India',
  phone: '+91 7709863232',
  whatsappPhone: '917709863232',
  displayPhone: '+91 7709863232',
  email: 'purewayorganics32@gmail.com',
  website: '',
};

export const CATEGORIES: CategoryInfo[] = [
  { id: 'all', label: 'All Products', description: 'Explore our complete dehydrated product range' },
  { id: 'powders', label: 'Powders', description: 'Fine & coarse dehydrated powders for seasonings & food manufacturing' },
  { id: 'chips', label: 'Chips & Slices', description: 'Crisp dehydrated vegetable slices and natural chips' },
  { id: 'flakes', label: 'Flakes', description: 'Kibbled, chopped, and flaked vegetables for instant rehydration' },
  { id: 'slices', label: 'Slices', description: 'Evenly cut dehydrated slices for cooking and processing' },
  { id: 'vegetables', label: 'Dehydrated Vegetables', description: 'Wholesome farm-fresh vegetables dehydrated with care' },
  { id: 'fruits', label: 'Dehydrated Fruits', description: 'Naturally dehydrated fruits with no added preservatives' },
  { id: 'spices', label: 'Spices', description: 'Pure ground spices, ginger, turmeric & coriander' },
  { id: 'custom', label: 'Custom Processing', description: 'Custom cuts, mesh sizes, and toll processing tailored to order' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'okra-chips',
    name: 'Okra Chips',
    slug: 'okra-chips',
    category: 'chips',
    categoryLabel: 'Dehydrated Vegetables',
    shortDescription: 'Naturally dehydrated whole and sliced okra with a distinct crisp texture and rich earthy flavor.',
    description: 'PureWay Okra Chips are produced from carefully selected fresh green ladyfinger / bhindi sourced from regional farms. The gentle, controlled dehydration process removes moisture while maintaining structure and natural characteristics. Ideal for healthy snack formulations, culinary blends, and dry vegetable premixes.',
    image: okraChipsImg,
    rawIngredient: 'Fresh Okra (Bhindi / Ladyfinger)',
    availableFormats: ['Whole Dehydrated Pods', 'Crisp Diagonal Slices', 'Custom Cut'],
    applications: [
      'Healthy snacking & savory trail mixes',
      'Seasoned snack packs & diet formulations',
      'Restaurant side-dish garnishes',
      'Ready-to-cook dehydrated vegetable packets'
    ],
    packaging: [
      'Food-grade vacuum sealed pouches (250g / 500g)',
      '1 kg & 5 kg bulk food-safe poly bags',
      '10 kg / 15 kg corrugated boxes with moisture-proof liner',
      'Custom B2B packaging on request'
    ],
    storageInfo: 'Store in a cool, dry place away from direct sunlight and humidity. Keep container tightly sealed after opening.',
    specificationsNote: 'Contact us for specifications, moisture parameters, and availability.',
    featured: true,
    popular: true,
    tags: ['vegetables', 'chips', 'okra', 'snack', 'natural']
  },
  {
    id: 'beetroot-chips',
    name: 'Beetroot Chips',
    slug: 'beetroot-chips',
    category: 'chips',
    categoryLabel: 'Dehydrated Vegetables',
    shortDescription: 'Deep ruby-red dehydrated beetroot slices featuring a crisp bite and concentrated natural sweetness.',
    description: 'Our Dehydrated Beetroot Chips are sliced from uniform, washed beetroots and slowly dehydrated under monitored temperatures. The resulting chips retain their vibrant natural color and clean vegetable profile, making them a standout choice for specialty snack blenders, bakery decors, and nutritional ingredient blends.',
    image: beetrootChipsImg,
    rawIngredient: 'Farm-Fresh Beetroot',
    availableFormats: ['Round Thin Slices', 'Shoestring / Julienne Cut', 'Coarse Flakes'],
    applications: [
      'Premium veggie chip mixes',
      'Salad toppings and restaurant garnishes',
      'Health food manufacturing & smoothie bar toppings',
      'Bakery and culinary plating'
    ],
    packaging: [
      'Food-grade sealed pouches (250g / 500g / 1kg)',
      '5 kg / 10 kg moisture barrier cartons',
      'Bulk wholesale packaging'
    ],
    storageInfo: 'Store in airtight containers in a cool, dark and dry environment to maintain crunch and pigment.',
    specificationsNote: 'Contact us for specifications and availability.',
    featured: true,
    popular: true,
    tags: ['vegetables', 'chips', 'beetroot', 'crisps']
  },
  {
    id: 'sweet-potato-chips',
    name: 'Sweet Potato Chips',
    slug: 'sweet-potato-chips',
    category: 'chips',
    categoryLabel: 'Dehydrated Vegetables',
    shortDescription: 'Golden-orange dehydrated sweet potato slices, naturally wholesome and full of wholesome earthy taste.',
    description: 'PureWay Sweet Potato Chips offer a clean, preservative-free dehydrated alternative for modern food brands and households. Sourced from high-quality sweet potatoes, washed, peeled, and sliced with precision before entering the dehydration line.',
    image: sweetPotatoChipsImg,
    rawIngredient: 'Mature Sweet Potatoes (Shakarkand)',
    availableFormats: ['Cross-cut Slices', 'Crinkle Cut', 'Coarse Pieces'],
    applications: [
      'Direct healthy snacking blends',
      'Extruded snack raw materials & seasoning bases',
      'Cloud kitchens & restaurant innovative sides',
      'Dehydrated meal kits'
    ],
    packaging: [
      '500g & 1kg barrier pouches',
      '5kg / 10kg master cartons with LDPE liner',
      'Custom bulk pallets for food manufacturers'
    ],
    storageInfo: 'Keep in an airtight, moisture-resistant pack in ambient dry conditions.',
    specificationsNote: 'Contact us for specifications and availability.',
    featured: true,
    popular: true,
    tags: ['vegetables', 'chips', 'sweet potato', 'snacking']
  },
  {
    id: 'onion-powder',
    name: 'Onion Powder',
    slug: 'onion-powder',
    category: 'powders',
    categoryLabel: 'Vegetable Powder',
    shortDescription: 'Pungent, aromatic, and free-flowing dehydrated onion powder ideal for seasoning and instant food bases.',
    description: 'Manufactured from selected Indian onions through strict hygienic peeling, slicing, controlled dehydration, and milling. PureWay Onion Powder disperses evenly, giving instant authentic onion aroma without the peeling, tears, or high spoilage rates of fresh onions.',
    image: onionPowderImg,
    rawIngredient: 'Fresh Indian Onions (Red / White)',
    availableFormats: ['Fine Powder (80-100 Mesh)', 'Medium Powder', 'Coarse Granules', 'Minced'],
    applications: [
      'Snack seasonings (potato chips, namkeen, popcorn)',
      'Instant noodle seasonings, soups, and ready-mix gravies',
      'Sauces, chutneys, mayonnaise, and dressings',
      'Commercial restaurant cooking & meat/veggie marinades'
    ],
    packaging: [
      '1 kg Food-grade Aluminum Foil Pouch',
      '5 kg / 10 kg Multi-layer Kraft bags',
      '20 kg / 25 kg Corrugated Drums / Boxes with poly-liner'
    ],
    storageInfo: 'Hygroscopic product. Always reseal tightly immediately after use. Store below 25°C in low humidity.',
    specificationsNote: 'Contact us for specifications, mesh sizes, and bulk availability.',
    featured: true,
    popular: true,
    tags: ['powders', 'onion', 'seasoning', 'spice', 'bulk']
  },
  {
    id: 'garlic-powder',
    name: 'Garlic Powder',
    slug: 'garlic-powder',
    category: 'powders',
    categoryLabel: 'Vegetable Powder',
    shortDescription: 'Robust and pungent dehydrated garlic powder delivering intense flavor and uniform blending.',
    description: 'PureWay Garlic Powder is created from cleaned, peeled, and dehydrated garlic cloves ground to a uniform consistency. It provides the deep, savory warmth of fresh garlic in a stable, ready-to-use powder form with zero peeling hassle.',
    image: garlicPowderImg,
    rawIngredient: 'Selected Indian Garlic Cloves (Lehsun)',
    availableFormats: ['Fine Powder', 'Granulated Garlic', 'Minced Garlic Bits'],
    applications: [
      'Spice blends, Garam Masala, and Curry Powders',
      'Bakery products (Garlic bread toppings, crackers, biscuits)',
      'Processed meats, canned foods, and ready-to-eat meals',
      'HORECA hotel & restaurant bulk base preparation'
    ],
    packaging: [
      '1 kg sealed moisture-barrier bags',
      '5 kg & 10 kg poly-lined bags',
      '25 kg export-grade fiber drums / corrugated boxes'
    ],
    storageInfo: 'Store in a cool, dry area. Protect from ambient moisture to prevent clumping.',
    specificationsNote: 'Contact us for specifications and availability.',
    featured: true,
    popular: true,
    tags: ['powders', 'garlic', 'seasoning', 'b2b']
  },
  {
    id: 'ginger-powder',
    name: 'Ginger Powder',
    slug: 'ginger-powder',
    category: 'powders',
    categoryLabel: 'Spice / Vegetable Powder',
    shortDescription: 'Zesty, warm, and aromatic dehydrated ginger powder ground from carefully cured ginger roots.',
    description: 'PureWay Ginger Powder (Sonth) is processed from washed, sorted, and dehydrated ginger rhizomes. It offers a sharp, fragrant kick with balanced heat, perfect for beverage mixes, traditional Indian spice formulations, and baking.',
    image: gingerPowderImg,
    rawIngredient: 'Fresh Farm Ginger (Adrak)',
    availableFormats: ['Fine Sifted Powder', 'Granular Cut', 'Coarse Crushed'],
    applications: [
      'Chai masala, herbal teas, and wellness beverage premixes',
      'Bakery (Gingerbread, cookies, cakes, biscuits)',
      'Pickles, chutneys, and curry pastes',
      'Ayurvedic formulations and institutional catering'
    ],
    packaging: [
      '1 kg sealed zip-lock pouches',
      '5 kg / 10 kg inner-poly kraft sacks',
      '25 kg bulk packaging'
    ],
    storageInfo: 'Keep in an airtight container in a dry place away from heat and steam.',
    specificationsNote: 'Contact us for specifications and availability.',
    featured: true,
    popular: true,
    tags: ['powders', 'ginger', 'spice', 'beverages']
  },
  {
    id: 'peeled-garlic',
    name: 'Peeled Garlic (Dehydrated)',
    slug: 'peeled-garlic',
    category: 'flakes',
    categoryLabel: 'Dehydrated Garlic',
    shortDescription: 'Whole and flaked dehydrated peeled garlic cloves designed for quick rehydration and cooking.',
    description: 'Prepared by sorting premium whole garlic bulbs, machine and hand peeling cloves, and gently dehydrating to preserve essential allicin precursor compounds and flavor profile. Rehydrates quickly in warm water or oil.',
    image: peeledGarlicImg,
    rawIngredient: 'Cleaned Garlic Cloves',
    availableFormats: ['Whole Dehydrated Cloves', 'Kibbled Garlic', 'Flaked Garlic', 'Coarse Minced'],
    applications: [
      'Commercial kitchens, industrial gravies, and restaurant tadka',
      'Pickle and chutney manufacturing',
      'Dehydrated soup mixes and noodle garnishes',
      'Food service and institutional canteens'
    ],
    packaging: [
      '1 kg & 2 kg food-grade poly bags',
      '5 kg / 10 kg carton boxes',
      '20 kg bulk bags'
    ],
    storageInfo: 'Store in dry, clean, well-ventilated warehouse or pantry conditions.',
    specificationsNote: 'Contact us for specifications and availability.',
    featured: false,
    popular: true,
    tags: ['garlic', 'flakes', 'vegetables', 'b2b']
  },
  {
    id: 'haldi-powder',
    name: 'Haldi Powder (Turmeric)',
    slug: 'haldi-powder',
    category: 'spices',
    categoryLabel: 'Spice Powder',
    shortDescription: 'Pure, golden-yellow turmeric powder ground from natural rhizomes with no artificial coloring.',
    description: 'PureWay Haldi Powder is ground from cleaned, cured, and dehydrated turmeric roots grown in rich Maharashtra soils. Vibrant color, earthy aroma, and authentic purity without any starch dilution or chemical fillers.',
    image: turmericPowderImg,
    rawIngredient: 'Maharashtra Turmeric Rhizomes (Haldi)',
    availableFormats: ['Micro-pulverized Fine Powder', 'Standard Culinary Grind'],
    applications: [
      'Daily culinary curries, dals, and gravies',
      'Commercial spice masala blending and packaging',
      'Golden milk and functional health drink mixes',
      'Food processing and natural colorant applications'
    ],
    packaging: [
      '500g, 1kg branded airtight pouches',
      '5kg / 10kg bulk bags',
      '25kg / 50kg industrial sacks'
    ],
    storageInfo: 'Store in a cool, dry place. Shield from direct light to prevent color fading.',
    specificationsNote: 'Contact us for specifications and availability.',
    featured: true,
    popular: true,
    tags: ['spices', 'turmeric', 'haldi', 'powders']
  },
  {
    id: 'dhaniya-powder',
    name: 'Dhaniya Powder (Coriander)',
    slug: 'dhaniya-powder',
    category: 'spices',
    categoryLabel: 'Spice Powder',
    shortDescription: 'Fragrant, fresh-milled coriander seed powder offering balanced citrusy and herbal notes.',
    description: 'Made from high-grade dry coriander seeds, gently roasted and pulverized under controlled temperature to preserve volatile essential oils. Imparts a sweet, woody, and refreshing aroma to traditional and modern dishes.',
    image: dhaniyaPowderImg,
    rawIngredient: 'Cleaned Coriander Seeds (Dhaniya)',
    availableFormats: ['Fine Culinary Powder', 'Coarsely Ground (Crushed)'],
    applications: [
      'Essential curry base and garam masala blenders',
      'Snack masala coatings and street food seasonings',
      'Commercial catering and cloud kitchens',
      'Packaged spice brand bulk sourcing'
    ],
    packaging: [
      '500g, 1kg pouches',
      '5kg / 10kg poly-lined bags',
      '25kg PP bags'
    ],
    storageInfo: 'Store sealed in airtight containers in ambient dry storage.',
    specificationsNote: 'Contact us for specifications and availability.',
    featured: false,
    popular: true,
    tags: ['spices', 'coriander', 'dhaniya', 'powders']
  },
  {
    id: 'red-onion-flakes',
    name: 'Red Onion Flakes & Slices',
    slug: 'red-onion-flakes',
    category: 'flakes',
    categoryLabel: 'Flakes & Slices',
    shortDescription: 'Uniformly dried red onion flakes that rehydrate quickly for cooking, topping, and industrial preparations.',
    description: 'PureWay Red Onion Flakes are produced from sorted red onions. Sliced to uniform thickness and dried under hygienic conditions. Provides the authentic crunch, sweetness, and pungent aroma of cooked onions upon rehydration.',
    image: redOnionFlakesImg,
    rawIngredient: 'Fresh Indian Red Onions',
    availableFormats: ['Kibbled Flakes', 'Sliced Onion Strips', 'Minced Cuts'],
    applications: [
      'Instant noodle seasoning packs & dehydrated meal cups',
      'Burger, pizza, and sandwich toppings',
      'Commercial gravy bases for catering and hotels',
      'Canned soup and stew manufacturing'
    ],
    packaging: [
      '1 kg & 5 kg vacuum/nitrogen packed bags',
      '10 kg / 14 kg export master cartons with poly-liner'
    ],
    storageInfo: 'Store in cool and dry warehouse conditions below 22°C for optimal shelf stability.',
    specificationsNote: 'Contact us for specifications and availability.',
    featured: false,
    popular: false,
    tags: ['onion', 'flakes', 'vegetables', 'slices']
  },
  {
    id: 'tomato-powder',
    name: 'Tomato Powder',
    slug: 'tomato-powder',
    category: 'powders',
    categoryLabel: 'Vegetable Powder',
    shortDescription: 'Rich, tangy, and naturally red dehydrated tomato powder with concentrated umami and tomato flavor.',
    description: 'Crafted from ripe red tomatoes that are washed, pureed, and dried with care. Provides natural acidity, vibrant color, and rich tomato flavor to seasonings, soups, and snack coatings.',
    image: tomatoPowderImg,
    rawIngredient: 'Ripe Field Tomatoes',
    availableFormats: ['Fine Spray/Drum Dehydrated Powder', 'Flakes'],
    applications: [
      'Tomato soup premixes and instant cup noodles',
      'Extruded snacks and potato wafer seasonings',
      'Pasta sauces, pizza bases, and ketchup premixes',
      'Spice rubs and marinade blends'
    ],
    packaging: [
      '1 kg moisture-proof foil pouch',
      '5 kg / 10 kg sealed bags',
      '20 kg bulk boxes'
    ],
    storageInfo: 'Store in low humidity conditions in airtight packaging. Seal immediately after opening.',
    specificationsNote: 'Contact us for specifications and availability.',
    featured: false,
    popular: false,
    tags: ['powders', 'tomato', 'seasoning']
  },
  {
    id: 'green-chilli-flakes',
    name: 'Green Chilli Flakes & Powder',
    slug: 'green-chilli-flakes',
    category: 'spices',
    categoryLabel: 'Spices & Seasonings',
    shortDescription: 'Spicy and vibrant dehydrated green chilli flakes capturing fresh pungent heat and green aroma.',
    description: 'Indian green chillies dried under controlled settings to retain their sharp heat, bright green tint, and natural capsaicin balance. Excellent for spice rubs, sauces, and instant food kits.',
    image: greenChilliFlakesImg,
    rawIngredient: 'Fresh Indian Green Chillies (Hari Mirch)',
    availableFormats: ['Crushed Chilli Flakes', 'Fine Green Chilli Powder', 'Cut Slices'],
    applications: [
      'Instant seasonings and sprinkle mixes',
      'Pizza, pasta, and sandwich condiments',
      'Snack industry spicy flavorings',
      'Commercial pickle and sauce processors'
    ],
    packaging: [
      '1 kg foil pouch',
      '5 kg / 10 kg poly bags',
      '20 kg master boxes'
    ],
    storageInfo: 'Store in dark, cool, and dry storage to preserve vivid green color and heat.',
    specificationsNote: 'Contact us for specifications and availability.',
    featured: false,
    popular: false,
    tags: ['spices', 'chilli', 'powders', 'flakes']
  },
  {
    id: 'dehydrated-fruits',
    name: 'Dehydrated Fruit Slices (Banana / Apple)',
    slug: 'dehydrated-fruits',
    category: 'fruits',
    categoryLabel: 'Dehydrated Fruits',
    shortDescription: 'Naturally dried seasonal fruit slices with chewy texture and concentrated natural sweetness.',
    description: 'PureWay Dehydrated Fruits are processed from ripe seasonal fruits without sulphur dioxide or artificial sweetening syrups. A wholesome ingredient for breakfast cereals, trail mixes, and confectionery.',
    image: dehydratedFruitsImg,
    rawIngredient: 'Ripe Seasonal Fruits (Banana, Apple, Papaya, Mango)',
    availableFormats: ['Cross Slices', 'Diced Cubes', 'Fruit Powders on request'],
    applications: [
      'Muesli, granola, and breakfast cereal inclusions',
      'Healthy snack packs and trail mixes',
      'Bakery and dessert decorations',
      'Tea blends and fruit infusions'
    ],
    packaging: [
      '500g / 1kg airtight barrier pouches',
      '5kg / 10kg bulk moisture-proof cartons'
    ],
    storageInfo: 'Store in temperature-controlled, dry room away from moisture.',
    specificationsNote: 'Contact us for seasonal availability and custom fruit dehydration batches.',
    featured: false,
    popular: false,
    tags: ['fruits', 'slices', 'snacks', 'sweet']
  },
  {
    id: 'custom-dehydration',
    name: 'Custom Dehydration & Processing',
    slug: 'custom-dehydration',
    category: 'custom',
    categoryLabel: 'Custom Processing',
    shortDescription: 'Tailored dehydration services for custom vegetables, herbs, roots, fruits, cut sizes, and bulk volumes.',
    description: 'Have a specific raw material or specialized cut specification? PureWay works with agricultural producers, food startups, and industrial brands to provide custom cleaning, slicing, dehydration, and milling services in Baramati, Maharashtra.',
    image: customDehydrationImg,
    rawIngredient: 'Client-Specified Raw Materials or PureWay Sourced',
    availableFormats: ['Custom Slice Thickness', 'Custom Flake Dimensions', 'Custom Powder Mesh (40 to 120 Mesh)', 'Custom Blends'],
    applications: [
      'Private label food packaging',
      'Specialty export crop dehydration',
      'Food startup pilot testing and trial batches',
      'Contract manufacturing and toll processing'
    ],
    packaging: [
      'Tailored to customer requirements (Retail pouches, bulk liners, drums)'
    ],
    storageInfo: 'Packaged per client specifications with tailored barrier properties.',
    specificationsNote: 'Contact our technical processing team to discuss your raw material and quantity.',
    featured: true,
    popular: true,
    tags: ['custom', 'processing', 'b2b', 'toll processing']
  }
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Selection',
    shortDesc: 'Carefully selected raw materials from regional growers.',
    fullDesc: 'We source fresh fruits, vegetables, garlic, ginger, and spices from vetted agricultural belts around Baramati and Maharashtra, selecting batches for freshness and cleanliness.',
    iconName: 'Sparkles'
  },
  {
    step: '02',
    title: 'Cleaning',
    shortDesc: 'Raw materials are properly prepared before processing.',
    fullDesc: 'Produce undergoes thorough washing, sorting, and peeling under strict hygiene protocols to remove field dust, surface impurities, and defective pieces.',
    iconName: 'Droplets'
  },
  {
    step: '03',
    title: 'Cutting / Preparation',
    shortDesc: 'Materials are prepared according to the required format.',
    fullDesc: 'Uniform slicing, dicing, flaking, or crushing is performed using calibrated food-grade cutters to ensure consistent drying surface area.',
    iconName: 'Scissors'
  },
  {
    step: '04',
    title: 'Dehydration',
    shortDesc: 'Controlled dehydration helps preserve the product for storage and use.',
    fullDesc: 'Products are transferred to temperature-regulated dehydration chambers. Regulated airflow gently draws out moisture while preserving natural aroma, color, and culinary attributes.',
    iconName: 'Flame'
  },
  {
    step: '05',
    title: 'Quality Check',
    shortDesc: 'Products are checked before packaging.',
    fullDesc: 'Every batch is inspected for moisture equilibrium, aroma, texture, color consistency, and visual purity before clearance.',
    iconName: 'ShieldCheck'
  },
  {
    step: '06',
    title: 'Packaging',
    shortDesc: 'Products are packed according to customer requirements.',
    fullDesc: 'Packed in food-grade moisture-barrier pouches, multi-layer poly bags, or bulk corrugated containers to prevent humidity ingress.',
    iconName: 'Package'
  },
  {
    step: '07',
    title: 'Dispatch',
    shortDesc: 'Orders are prepared for delivery.',
    fullDesc: 'Finished goods are securely staged, labeled with lot details, and dispatched reliably to domestic buyers, distributors, and logistics partners.',
    iconName: 'Truck'
  }
];

export const QUALITY_PILLARS = [
  {
    title: 'Carefully Selected',
    desc: 'Quality raw materials selected for processing directly from verified agricultural sources.',
    icon: 'CheckCircle2'
  },
  {
    title: 'Hygienic Processing',
    desc: 'Careful handling throughout the entire sorting, cleaning, cutting, and dehydration workflow.',
    icon: 'ShieldCheck'
  },
  {
    title: 'Consistent Quality',
    desc: 'Continuous focus on uniformity of slice cut, moisture control, and batch-to-batch reliability.',
    icon: 'Layers'
  }
];

export const WHY_PUREWAY = [
  {
    title: 'Natural Processing',
    desc: 'Focused on preserving the natural characteristics, aroma, and color of ingredients without artificial additives.',
    icon: 'Leaf'
  },
  {
    title: 'Wide Product Range',
    desc: 'Extensive catalogue spanning powders, flakes, slices, veggie chips, spices, and dried fruits.',
    icon: 'Boxes'
  },
  {
    title: 'B2B Friendly',
    desc: 'Optimized for commercial kitchens, food manufacturers, spice blenders, caterers, and bulk distributors.',
    icon: 'Building2'
  },
  {
    title: 'Custom Requirements',
    desc: 'Flexible processing options for custom cuts, specific mesh sizes, and batch volume requirements.',
    icon: 'Sliders'
  },
  {
    title: 'Direct Communication',
    desc: 'Responsive and transparent business discussions via Phone, Email, and direct WhatsApp support.',
    icon: 'MessageSquareText'
  }
];

export const APPLICATIONS = [
  {
    title: 'Home Cooking & Pantries',
    desc: 'Long-lasting, tear-free garlic and onion powders, veggie chips, and pure spices for effortless daily dishes.',
    image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=600&q=80'
  },
  {
    title: 'Restaurants & Hotels (HORECA)',
    desc: 'Cut prep time, eliminate vegetable spoilage, and achieve consistent taste across gravies, sauces, and curries.',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80'
  },
  {
    title: 'Food Manufacturers',
    desc: 'Uniform raw ingredients for ready-to-eat foods, instant soups, instant noodles, and seasoning blends.',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=600&q=80'
  },
  {
    title: 'Spice Blenders & Masala Brands',
    desc: 'Pure base powders including Haldi, Dhaniya, Ginger, and Garlic with zero adulteration or foreign matter.',
    image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=600&q=80'
  },
  {
    title: 'Extruded Snacks & Namkeens',
    desc: 'Dehydrated vegetable powders and fine flakes that adhere evenly to potato chips, puffs, and savory snacks.',
    image: 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&w=600&q=80'
  },
  {
    title: 'Cloud Kitchens & Caterers',
    desc: 'High-yield, shelf-stable ingredients that reduce storage footprint and stabilize food costs year-round.',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80'
  }
];

export const FAQS = [
  {
    q: 'What is the advantage of using dehydrated fruits and vegetables over fresh produce?',
    a: 'Dehydrated products offer significantly extended shelf life, stable pricing unaffected by market volatility, zero peeling or prep waste, reduced storage volume, and consistent flavor intensity year-round.'
  },
  {
    q: 'Are any preservatives, chemicals, or artificial colors added during processing?',
    a: 'No. PureWay emphasizes 100% natural processing. Our dehydrated vegetables, powders, and spices are processed without synthetic preservatives, artificial dyes, or chemical additives.'
  },
  {
    q: 'How does PureWay handle B2B and bulk order inquiries?',
    a: 'We work closely with food manufacturers, restaurants, cloud kitchens, and wholesalers. You can submit our Bulk Quote Form or message us directly on WhatsApp (+91 7709863232) with your required product, quantity, and packaging specs.'
  },
  {
    q: 'Can PureWay provide custom cuts, powder mesh sizes, or toll dehydration?',
    a: 'Yes! We offer custom dehydration and processing solutions. We can adjust slice thickness, flake size, or mill to specific mesh requirements based on your operational needs.'
  },
  {
    q: 'What packaging sizes are available?',
    a: 'We offer flexible packaging ranging from 250g/500g/1kg food-grade pouches to 5kg, 10kg, and 25kg bulk poly-lined master cartons and drums for commercial buyers.'
  },
  {
    q: 'Where are PureWay products processed and dispatched from?',
    a: 'Our operations and dehydration processing facility is located in Baramati, Pune district, Maharashtra, strategically connected to western India agricultural corridors and logistics hubs.'
  },
  {
    q: 'Can we request product samples for commercial evaluation?',
    a: 'Yes. Commercial buyers and food processing businesses can request evaluation samples by contacting our team via the quote form or WhatsApp with their company details.'
  }
];
