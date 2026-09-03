import React, { useState, useEffect } from 'react';
import { LeadInquiry } from '../types';
import { 
  getStoredInquiries, 
  updateInquiryStatus, 
  deleteInquiry, 
  clearAllInquiries,
  verifyAdminPin,
  isAdminAuthenticated,
  setAdminAuthenticated,
  logoutAdmin
} from '../utils/leadStorage';
import { X, Download, Trash2, Mail, Phone, Calendar, RefreshCw, Lock, Unlock, ShieldCheck, MessageSquare } from 'lucide-react';

interface AdminLeadsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AdminLeadsDrawer: React.FC<AdminLeadsDrawerProps> = ({
  isOpen,
  onClose,
}) => {
  const [inquiries, setInquiries] = useState<LeadInquiry[]>([]);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [pinInput, setPinInput] = useState<string>('');
  const [pinError, setPinError] = useState<string>('');
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [showClearConfirm, setShowClearConfirm] = useState<boolean>(false);

  const loadInquiries = () => {
    setInquiries(getStoredInquiries());
  };

  useEffect(() => {
    if (isOpen) {
      const auth = isAdminAuthenticated();
      setIsAuthenticated(auth);
      if (auth) {
        loadInquiries();
      }
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pinInput.trim()) {
      setPinError('Please enter admin PIN');
      return;
    }

    if (verifyAdminPin(pinInput)) {
      setAdminAuthenticated(true);
      setIsAuthenticated(true);
      setPinError('');
      setPinInput('');
      loadInquiries();
    } else {
      setPinError('Invalid Admin Passcode');
    }
  };

  const handleLogout = () => {
    logoutAdmin();
    setIsAuthenticated(false);
  };

  const exportCSV = () => {
    if (inquiries.length === 0) return;
    const headers = ['ID', 'Date', 'Status', 'Type', 'Name', 'Company', 'Phone', 'Email', 'Product/Crop', 'Quantity', 'Unit', 'Packaging', 'Message'];
    const rows = inquiries.map(inq => [
      inq.id,
      new Date(inq.timestamp).toLocaleString(),
      inq.status,
      inq.type,
      `"${inq.fullName.replace(/"/g, '""')}"`,
      `"${(inq.companyName || '').replace(/"/g, '""')}"`,
      `"${inq.phone}"`,
      `"${inq.email}"`,
      `"${(inq.product || inq.rawMaterial || '').replace(/"/g, '""')}"`,
      `"${inq.quantity || inq.approximateQuantity || ''}"`,
      `"${inq.unit || ''}"`,
      `"${(inq.packagingRequirement || '').replace(/"/g, '""')}"`,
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

  const executeClearAll = () => {
    clearAllInquiries();
    setInquiries([]);
    setShowClearConfirm(false);
  };

  const openWhatsAppReply = (inq: LeadInquiry) => {
    const cleanPhone = inq.phone.replace(/[^0-9]/g, '');
    const targetPhone = cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone;
    const reqItem = inq.product || inq.rawMaterial || 'dehydrated products';
    const volume = inq.quantity || inq.approximateQuantity ? `for ${inq.quantity || inq.approximateQuantity} ${inq.unit || 'KG'}` : '';
    
    const text = encodeURIComponent(
      `Hello ${inq.fullName}, greetings from PureWay (Baramati)!\n\n` +
      `Thank you for your commercial inquiry regarding *${reqItem}* ${volume}.\n\n` +
      `We would be glad to provide product specifications and commercial quotation.`
    );

    window.open(`https://wa.me/${targetPhone}?text=${text}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-xs flex justify-end">
      <div className="bg-[#FAF8F2] w-full max-w-xl h-full shadow-2xl flex flex-col border-l border-[#E8E2CC] animate-in slide-in-from-right duration-200">
        {/* Header */}
        <div className="bg-[#174A25] p-5 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#5FAE3B]" />
            <div>
              <h3 className="text-base font-bold font-display">PureWay Admin Leads</h3>
              <p className="text-[11px] text-white/75">Confidential client quotes &amp; inquiries</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {isAuthenticated && (
              <>
                <button
                  type="button"
                  onClick={loadInquiries}
                  className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                  title="Refresh"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="p-1.5 rounded-lg bg-red-900/40 hover:bg-red-800 text-white text-xs cursor-pointer"
                  title="Log Out"
                >
                  <Lock className="w-4 h-4" />
                </button>
              </>
            )}
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content */}
        {!isAuthenticated ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
            <div className="w-14 h-14 rounded-2xl bg-[#174A25]/10 text-[#174A25] flex items-center justify-center mb-4">
              <Lock className="w-7 h-7" />
            </div>
            <h4 className="text-lg font-bold font-display text-[#174A25] mb-1">
              Admin Authentication Required
            </h4>
            <p className="text-xs text-[#1F2922]/70 max-w-xs mb-6">
              Enter your admin passcode to access customer leads and quotations.
            </p>

            <form onSubmit={handleLogin} className="w-full max-w-xs space-y-3 text-left">
              <input
                type="password"
                value={pinInput}
                onChange={(e) => {
                  setPinInput(e.target.value);
                  if (pinError) setPinError('');
                }}
                placeholder="Enter Admin PIN"
                className="w-full px-4 py-2.5 rounded-xl border border-[#E8E2CC] bg-white text-xs font-mono focus:outline-none focus:ring-2 focus:ring-[#174A25]"
                autoFocus
              />
              {pinError && (
                <p className="text-[11px] text-red-600 font-semibold">{pinError}</p>
              )}
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-[#174A25] hover:bg-[#286B35] text-white font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
              >
                <Unlock className="w-3.5 h-3.5" />
                Unlock Lead Portal
              </button>
            </form>
            <p className="text-[11px] text-gray-500 mt-4">
              Default PIN: <code className="font-mono font-bold text-[#174A25]">pureway2026</code>
            </p>
          </div>
        ) : (
          <>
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
                      className="px-3 py-1.5 rounded-lg bg-[#5FAE3B] text-[#174A25] font-bold hover:bg-[#D5A928] transition-colors flex items-center gap-1 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Export CSV
                    </button>
                    {showClearConfirm ? (
                      <div className="flex items-center gap-1 bg-red-50 p-1 rounded-lg border border-red-200 text-xs text-red-800">
                        <span className="text-[10px] font-bold">Clear all?</span>
                        <button
                          type="button"
                          onClick={() => setShowClearConfirm(false)}
                          className="px-1.5 py-0.5 rounded text-[10px] hover:bg-white font-semibold cursor-pointer"
                        >
                          No
                        </button>
                        <button
                          type="button"
                          onClick={executeClearAll}
                          className="px-2 py-0.5 rounded bg-red-600 text-white text-[10px] font-bold hover:bg-red-700 cursor-pointer"
                        >
                          Yes
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setShowClearConfirm(true)}
                        className="p-1.5 rounded-lg text-red-600 hover:bg-red-50 cursor-pointer"
                        title="Clear records"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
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
                  <div key={inq.id} className="bg-white p-4 rounded-2xl border border-[#E8E2CC] shadow-xs space-y-3 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="px-2 py-0.5 rounded-md bg-[#174A25] text-white font-semibold text-[10px] uppercase">
                        {inq.type.replace('_', ' ')}
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] text-[#1F2922]/60 flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {new Date(inq.timestamp).toLocaleDateString()} {new Date(inq.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                        <button
                          type="button"
                          onClick={() => setDeletingId(inq.id)}
                          className="text-gray-400 hover:text-red-600 p-1 rounded hover:bg-red-50 cursor-pointer"
                          title="Delete inquiry"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {deletingId === inq.id && (
                      <div className="p-2.5 bg-red-50 border border-red-200 rounded-xl flex items-center justify-between gap-2 text-xs text-red-800">
                        <span className="font-semibold text-[11px]">Delete this record?</span>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => setDeletingId(null)}
                            className="px-2 py-0.5 rounded-md border border-red-300 text-[10px] font-semibold hover:bg-white cursor-pointer"
                          >
                            Cancel
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              deleteInquiry(inq.id);
                              setInquiries(getStoredInquiries());
                              setDeletingId(null);
                            }}
                            className="px-2.5 py-0.5 rounded-md bg-red-600 text-white text-[10px] font-bold hover:bg-red-700 cursor-pointer"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    )}

                    <div className="space-y-1">
                      <p className="font-bold text-[#174A25] text-sm">
                        {inq.fullName} {inq.companyName && <span className="font-normal text-[#1F2922]/70">({inq.companyName})</span>}
                      </p>
                      
                      <div className="flex flex-wrap gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => openWhatsAppReply(inq)}
                          className="px-2.5 py-1 rounded-lg bg-[#25D366] text-white font-bold text-[11px] flex items-center gap-1"
                        >
                          <MessageSquare className="w-3 h-3" /> WhatsApp
                        </button>
                        <a href={`tel:${inq.phone}`} className="px-2.5 py-1 rounded-lg bg-[#FAF8F2] border border-[#E8E2CC] text-[#174A25] font-semibold text-[11px] flex items-center gap-1 hover:bg-[#174A25] hover:text-white transition-colors">
                          <Phone className="w-3 h-3" /> {inq.phone}
                        </a>
                        <a href={`mailto:${inq.email}`} className="px-2.5 py-1 rounded-lg bg-[#FAF8F2] border border-[#E8E2CC] text-[#174A25] font-semibold text-[11px] flex items-center gap-1 hover:bg-[#174A25] hover:text-white transition-colors">
                          <Mail className="w-3 h-3" /> {inq.email}
                        </a>
                      </div>
                    </div>

                    {(inq.product || inq.rawMaterial) && (
                      <div className="p-2.5 bg-[#FAF8F2] rounded-xl text-[11px] space-y-0.5 border border-[#E8E2CC]/60">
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
          </>
        )}
      </div>
    </div>
  );
};
