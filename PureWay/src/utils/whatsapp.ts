import { BUSINESS_INFO } from '../data/products';

export function getGeneralWhatsAppUrl(customText?: string): string {
  const defaultMsg = "Hello PureWay, I am interested in your dehydrated products. I would like to know more about availability and pricing.";
  const msg = customText?.trim() || defaultMsg;
  return `https://wa.me/${BUSINESS_INFO.whatsappPhone}?text=${encodeURIComponent(msg)}`;
}

export function getProductWhatsAppUrl(productName: string): string {
  const msg = `Hello PureWay, I am interested in ${productName}. Please share the product details, availability, and quotation.`;
  return `https://wa.me/${BUSINESS_INFO.whatsappPhone}?text=${encodeURIComponent(msg)}`;
}

export function getBulkQuoteWhatsAppUrl(data: {
  product?: string;
  quantity?: string;
  unit?: string;
  companyName?: string;
  businessType?: string;
}): string {
  const parts = [
    `Hello PureWay, I would like a bulk quotation:`,
    data.product ? `• Product: ${data.product}` : undefined,
    data.quantity ? `• Quantity: ${data.quantity} ${data.unit || 'KG'}` : undefined,
    data.businessType ? `• Business Type: ${data.businessType}` : undefined,
    data.companyName ? `• Company: ${data.companyName}` : undefined,
    `Please share pricing and delivery schedule.`
  ].filter(Boolean);

  return `https://wa.me/${BUSINESS_INFO.whatsappPhone}?text=${encodeURIComponent(parts.join('\n'))}`;
}

export function getCustomProcessingWhatsAppUrl(data: {
  rawMaterial?: string;
  requiredProcessing?: string;
  approximateQuantity?: string;
}): string {
  const parts = [
    `Hello PureWay, I have a custom dehydration / processing inquiry:`,
    data.rawMaterial ? `• Raw Material: ${data.rawMaterial}` : undefined,
    data.requiredProcessing ? `• Required Processing: ${data.requiredProcessing}` : undefined,
    data.approximateQuantity ? `• Approx Quantity: ${data.approximateQuantity}` : undefined,
    `Let us discuss feasibility and turnaround time.`
  ].filter(Boolean);

  return `https://wa.me/${BUSINESS_INFO.whatsappPhone}?text=${encodeURIComponent(parts.join('\n'))}`;
}
