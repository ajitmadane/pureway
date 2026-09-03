export type CategoryType = 
  | 'all' 
  | 'powders' 
  | 'flakes' 
  | 'slices' 
  | 'chips' 
  | 'vegetables' 
  | 'fruits' 
  | 'spices' 
  | 'custom';

export interface CategoryInfo {
  id: CategoryType;
  label: string;
  count?: number;
  description?: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: CategoryType;
  categoryLabel: string;
  shortDescription: string;
  description: string;
  image: string;
  rawIngredient: string;
  availableFormats: string[];
  applications: string[];
  packaging: string[];
  storageInfo: string;
  specificationsNote: string;
  featured?: boolean;
  popular?: boolean;
  tags?: string[];
  shelfLifeNote?: string;
}

export interface LeadInquiry {
  id: string;
  type: 'bulk_quote' | 'product_quote' | 'custom_processing' | 'contact_general';
  fullName: string;
  companyName?: string;
  phone: string;
  email: string;
  businessType?: string;
  product?: string;
  selectedProducts?: string[];
  quantity?: string;
  unit?: 'KG' | 'Ton' | 'Pieces' | 'Other' | string;
  packagingRequirement?: string;
  rawMaterial?: string;
  requiredProcessing?: string;
  approximateQuantity?: string;
  subject?: string;
  message: string;
  timestamp: string;
  status: 'new' | 'contacted' | 'quoted';
}

export type PageRoute = 
  | 'home' 
  | 'about' 
  | 'products' 
  | 'product-detail' 
  | 'process' 
  | 'custom-processing' 
  | 'b2b' 
  | 'contact' 
  | 'faq' 
  | 'privacy' 
  | 'terms'
  | 'admin';

export interface BusinessContact {
  brandName: string;
  tagline: string;
  location: string;
  addressSummary: string;
  phone: string;
  whatsappPhone: string;
  email: string;
  website: string;
  displayPhone: string;
}
