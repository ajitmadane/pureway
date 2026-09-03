import * as XLSX from 'xlsx';
import { LeadInquiry } from '../types';

/**
 * Generates and downloads a beautifully formatted, professionally labeled
 * Microsoft Excel (.xlsx) workbook containing commercial leads, customer quotes,
 * and pipeline analytics for PureWay administration.
 */
export function exportLeadsToExcel(
  inquiries: LeadInquiry[],
  filenamePrefix = 'PureWay_Commercial_Leads'
): void {
  if (!inquiries || inquiries.length === 0) {
    console.warn('No inquiries available to export.');
    return;
  }

  const now = new Date();
  const dateFormatted = now.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
  const timeFormatted = now.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });

  // ==========================================
  // SHEET 1: All Commercial Leads Master Table
  // ==========================================
  const sheet1Data: (string | number)[][] = [
    // Header Title Banner
    ['PureWay Organics & Agro Processing - Commercial Leads Register'],
    [
      `Generated on: ${dateFormatted} at ${timeFormatted} | Total Records Exported: ${inquiries.length}`,
    ],
    [], // Blank separation line
    // Column Headers (Neat, clean, labeled)
    [
      'Lead ID',
      'Inquiry Date & Time',
      'Status',
      'Inquiry Type',
      'Customer Name',
      'Company / Firm Name',
      'Contact Phone',
      'Email Address',
      'Business Sector',
      'Selected Products / Requirements',
      'Number of Items',
      'Volume / Quantity',
      'Unit of Measure',
      'Packaging Requirement',
      'Customer Requirements & Message',
    ],
  ];

  // Populate data rows
  inquiries.forEach((inq) => {
    const inqDate = new Date(inq.timestamp);
    const dateStr = !isNaN(inqDate.getTime())
      ? `${inqDate.toLocaleDateString('en-IN', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        })} ${inqDate.toLocaleTimeString('en-IN', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        })}`
      : inq.timestamp;

    // Labeled Status
    let statusLabel = 'NEW (PENDING)';
    if (inq.status === 'contacted') statusLabel = 'CONTACTED';
    if (inq.status === 'quoted') statusLabel = 'QUOTED / COMPLETED';

    // Labeled Type
    let typeLabel = 'Bulk Quotation';
    if (inq.type === 'product_quote') typeLabel = 'Product Inquiry';
    if (inq.type === 'custom_processing') typeLabel = 'Custom Processing';
    if (inq.type === 'contact_general') typeLabel = 'General Contact';

    // Products / Requirements String
    let productsList = '';
    let itemCount = 0;
    if (inq.selectedProducts && inq.selectedProducts.length > 0) {
      productsList = inq.selectedProducts.join(', ');
      itemCount = inq.selectedProducts.length;
    } else if (inq.product) {
      productsList = inq.product;
      itemCount = 1;
    } else if (inq.rawMaterial) {
      productsList = `${inq.rawMaterial} (${inq.requiredProcessing || 'Dehydration'})`;
      itemCount = 1;
    } else {
      productsList = 'General Portfolio Inquiry';
      itemCount = 0;
    }

    const qty = inq.quantity || inq.approximateQuantity || 'Not Specified';
    const unit = inq.unit || 'KG';
    const packaging = inq.packagingRequirement || 'Standard Bulk';
    const company = inq.companyName ? inq.companyName : 'Direct Buyer / Individual';
    const businessSector = inq.businessType || 'Commercial Buyer';
    const notes = inq.message || 'No additional notes';

    sheet1Data.push([
      inq.id,
      dateStr,
      statusLabel,
      typeLabel,
      inq.fullName,
      company,
      inq.phone,
      inq.email,
      businessSector,
      productsList,
      itemCount,
      qty,
      unit,
      packaging,
      notes,
    ]);
  });

  const ws1 = XLSX.utils.aoa_to_sheet(sheet1Data);

  // Set explicit column widths for neat readability in Excel
  ws1['!cols'] = [
    { wch: 15 }, // Lead ID
    { wch: 22 }, // Date & Time
    { wch: 20 }, // Status
    { wch: 20 }, // Inquiry Type
    { wch: 25 }, // Customer Name
    { wch: 28 }, // Company Name
    { wch: 18 }, // Contact Phone
    { wch: 28 }, // Email Address
    { wch: 24 }, // Business Sector
    { wch: 45 }, // Selected Products / Requirements
    { wch: 16 }, // Number of Items
    { wch: 18 }, // Volume / Quantity
    { wch: 14 }, // Unit of Measure
    { wch: 28 }, // Packaging Requirement
    { wch: 45 }, // Customer Notes
  ];

  // ==========================================
  // SHEET 2: Pipeline Summary & Analytics
  // ==========================================
  const total = inquiries.length;
  const countNew = inquiries.filter((i) => i.status === 'new').length;
  const countContacted = inquiries.filter((i) => i.status === 'contacted').length;
  const countQuoted = inquiries.filter((i) => i.status === 'quoted').length;

  // Sector breakdown
  const sectorCounts: Record<string, number> = {};
  inquiries.forEach((i) => {
    const sec = i.businessType || 'Other';
    sectorCounts[sec] = (sectorCounts[sec] || 0) + 1;
  });

  // Product breakdown
  const productCounts: Record<string, number> = {};
  inquiries.forEach((i) => {
    if (i.selectedProducts && i.selectedProducts.length > 0) {
      i.selectedProducts.forEach((p) => {
        productCounts[p] = (productCounts[p] || 0) + 1;
      });
    } else if (i.product) {
      productCounts[i.product] = (productCounts[i.product] || 0) + 1;
    } else if (i.rawMaterial) {
      productCounts[i.rawMaterial] = (productCounts[i.rawMaterial] || 0) + 1;
    }
  });

  const sheet2Data: (string | number)[][] = [
    ['PureWay Lead Pipeline Analytics & Summary Report'],
    [`Generated on: ${dateFormatted} at ${timeFormatted}`],
    [],
    ['KEY PERFORMANCE METRICS', 'COUNT', 'PERCENTAGE OF TOTAL'],
    ['Total Registered Leads', total, '100%'],
    [
      'New & Pending Follow-up',
      countNew,
      total > 0 ? `${Math.round((countNew / total) * 100)}%` : '0%',
    ],
    [
      'Under Discussion / Contacted',
      countContacted,
      total > 0 ? `${Math.round((countContacted / total) * 100)}%` : '0%',
    ],
    [
      'Quotation Sent / Completed',
      countQuoted,
      total > 0 ? `${Math.round((countQuoted / total) * 100)}%` : '0%',
    ],
    [],
    ['BREAKDOWN BY BUSINESS SECTOR', 'INQUIRIES COUNT'],
    ...Object.entries(sectorCounts).map(([sec, cnt]) => [sec, cnt]),
    [],
    ['MOST REQUESTED PRODUCTS & COMMODITIES', 'REQUEST FREQUENCY'],
    ...Object.entries(productCounts)
      .sort((a, b) => b[1] - a[1])
      .map(([p, cnt]) => [p, cnt]),
  ];

  const ws2 = XLSX.utils.aoa_to_sheet(sheet2Data);
  ws2['!cols'] = [
    { wch: 38 }, // Metric / Label
    { wch: 18 }, // Count
    { wch: 24 }, // Percentage
  ];

  // Build workbook with both worksheets
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws1, 'Commercial_Leads');
  XLSX.utils.book_append_sheet(wb, ws2, 'Pipeline_Summary');

  // Trigger browser download as .xlsx
  const fileDate = now.toISOString().split('T')[0];
  const filename = `${filenamePrefix}_${fileDate}.xlsx`;
  XLSX.writeFile(wb, filename);
}
