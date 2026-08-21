import React, { useState, useEffect } from 'react';
import { LeadInquiry } from '../types';
import { getStoredInquiries } from '../utils/leadStorage';
import { X, Download, Trash2, Mail, Phone, Calendar, RefreshCw } from 'lucide-react';

interface AdminLeadsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AdminLeadsDrawer: React.FC<AdminLeadsDrawerProps> = ({
  isOpen,
  onClose,
}) => {
  const [inquiries, setInquiries] = useState<LeadInquiry[]>([]);

  const loadInquiries = () => {
    setInquiries(getStoredInquiries());
  };

  useEffect(() => {
    if (isOpen) {
      loadInquiries();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const exportCSV = () => {
    if (inquiries.length === 0) return;
    const headers = ['ID', 'Date', 'Type', 'Name', 'Company', 'Phone', 'Email', 'Product/Crop', 'Quantity', 'Unit', 'Message'];
    const rows = inquiries.map(inq => [
      inq.id,
      new Date(inq.timestamp).toLocaleString(),
      inq.type,
      `"${inq.fullName.replace(/"/g, '""')}"`,
      `"${(inq.companyName || '').replace(/"/g, '""')}"`,
      inq.phone,
      inq.email,
      `"${(inq.product || inq.rawMaterial || '').replace(/"/g, '""')}"`,
      inq.quantity || inq.approximateQuantity || '',
      inq.unit || '',
      `"${(inq.message || '').replace(/"/g, '""')}"`
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `pureway_leads_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const clearAll = () => {
    if (window.confirm('Are you sure you want to clear stored lead logs?')) {
      localStorage.removeItem('pureway_inquiries_v1');
      setInquiries([]);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-xs flex justify-end">
      <div className="bg-[#F7F5E9] w-full max-w-xl h-full shadow-2xl flex flex-col border-l border-[#E8E2CC] animate-in slide-in-from-right duration-200">
        {/* Header */}
        <div className="bg-[#174A25] p-5 text-white flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold font-display">Lead Inquiries &amp; Quotes</h3>
            <p className="text-xs text-white/75">Logged submissions from website forms</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={loadInquiries}
              className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white"
              title="Refresh"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Toolbar */}
        <div className="p-4 bg-white border-b border-[#E8E2CC] flex items-center justify-between text-xs">
          <span className="font-semibold text-[#174A25]">
            Total Inquiries: {inquiries.length}
          </span>
          <div className="flex items-center gap-2">
            {inquiries.length > 0 && (
              <>
                <button
                  type="button"
                  onClick={exportCSV}
                  className="px-3 py-1.5 rounded-lg bg-[#5FAE3B] text-[#174A25] font-bold hover:bg-[#D5A928] transition-colors flex items-center gap-1"
                >
                  <Download className="w-3.5 h-3.5" />
                  Export CSV
                </button>
                <button
                  type="button"
                  onClick={clearAll}
                  className="p-1.5 rounded-lg text-red-600 hover:bg-red-50"
                  title="Clear records"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </>
            )}
          </div>
        </div>

        {/* Inquiries List */}
        <div className="flex-1 p-4 overflow-y-auto space-y-3">
          {inquiries.length === 0 ? (
            <div className="py-16 text-center text-xs text-[#1F2922]/60 space-y-2">
              <p className="text-base font-bold text-[#174A25]">No Inquiries Logged Yet</p>
              <p>When visitors submit a Quote Request, Custom Processing, or Contact Form, they appear here instantly.</p>
            </div>
          ) : (
            inquiries.map((inq) => (
              <div key={inq.id} className="bg-white p-4 rounded-2xl border border-[#E8E2CC] shadow-xs space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="px-2 py-0.5 rounded-md bg-[#174A25] text-white font-semibold text-[10px] uppercase">
                    {inq.type.replace('_', ' ')}
                  </span>
                  <span className="text-[11px] text-[#1F2922]/60 flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {new Date(inq.timestamp).toLocaleDateString()} {new Date(inq.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>

                <div className="space-y-1">
                  <p className="font-bold text-[#174A25] text-sm">
                    {inq.fullName} {inq.companyName && <span className="font-normal text-[#1F2922]/70">({inq.companyName})</span>}
                  </p>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-[#1F2922]/80">
                    <a href={`tel:${inq.phone}`} className="flex items-center gap-1 text-[#286B35] font-semibold hover:underline">
                      <Phone className="w-3 h-3" /> {inq.phone}
                    </a>
                    <a href={`mailto:${inq.email}`} className="flex items-center gap-1 text-[#286B35] hover:underline">
                      <Mail className="w-3 h-3" /> {inq.email}
                    </a>
                  </div>
                </div>

                {(inq.product || inq.rawMaterial) && (
                  <div className="p-2 bg-[#F7F5E9] rounded-xl text-[11px] space-y-0.5">
                    <p><strong className="text-[#174A25]">Requirement:</strong> {inq.product || inq.rawMaterial}</p>
                    {inq.quantity && <p><strong className="text-[#174A25]">Volume:</strong> {inq.quantity} {inq.unit}</p>}
                    {inq.packagingRequirement && <p><strong className="text-[#174A25]">Packaging:</strong> {inq.packagingRequirement}</p>}
                  </div>
                )}

                {inq.message && (
                  <p className="text-[#1F2922]/80 italic pt-1 border-t border-[#E8E2CC]/60">
                    &ldquo;{inq.message}&rdquo;
                  </p>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
