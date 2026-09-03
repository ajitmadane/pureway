import React, { useState, useEffect } from 'react';
import { LeadInquiry, PageRoute } from '../types';
import { PRODUCTS } from '../data/products';
import { exportLeadsToExcel } from '../utils/excelExport';
import { BrandLogo } from '../components/BrandLogo';
import { useLanguage } from '../context/LanguageContext';
import { 
  getStoredInquiries, 
  updateInquiryStatus, 
  deleteInquiry, 
  clearAllInquiries, 
  verifyAdminPin, 
  isAdminAuthenticated, 
  setAdminAuthenticated, 
  logoutAdmin, 
  setAdminPin,
  getAdminPin
} from '../utils/leadStorage';
import { 
  Lock, 
  Unlock, 
  ShieldCheck, 
  Download, 
  Trash2, 
  Mail, 
  Phone, 
  Calendar, 
  RefreshCw, 
  Search, 
  MessageSquare, 
  CheckCircle2, 
  Clock, 
  FileSpreadsheet, 
  Building2, 
  KeyRound, 
  ArrowLeft,
  Eye,
  EyeOff,
  AlertTriangle,
  X
} from 'lucide-react';

interface AdminPageProps {
  onRouteChange: (route: PageRoute) => void;
}

export const AdminPage: React.FC<AdminPageProps> = ({ onRouteChange }) => {
  const { language } = useLanguage();
  const isMr = language === 'mr';

  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [pinInput, setPinInput] = useState<string>('');
  const [pinError, setPinError] = useState<string>('');
  const [showPin, setShowPin] = useState<boolean>(false);
  
  // Data state
  const [inquiries, setInquiries] = useState<LeadInquiry[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  // Change PIN modal state
  const [isChangePinOpen, setIsChangePinOpen] = useState<boolean>(false);
  const [currentPinInput, setCurrentPinInput] = useState<string>('');
  const [newPinInput, setNewPinInput] = useState<string>('');
  const [confirmPinInput, setConfirmPinInput] = useState<string>('');
  const [changePinMsg, setChangePinMsg] = useState<{ type: 'error' | 'success'; text: string } | null>(null);

  // In-app Delete Confirmation Modal state (avoids blocked window.confirm in iframes)
  const [leadPendingDelete, setLeadPendingDelete] = useState<LeadInquiry | null>(null);
  const [isClearAllModalOpen, setIsClearAllModalOpen] = useState<boolean>(false);
  const [toastNotification, setToastNotification] = useState<{ text: string; type: 'success' | 'info' } | null>(null);

  const showToast = (text: string, type: 'success' | 'info' = 'success') => {
    setToastNotification({ text, type });
    setTimeout(() => {
      setToastNotification((curr) => (curr?.text === text ? null : curr));
    }, 4000);
  };

  useEffect(() => {
    const auth = isAdminAuthenticated();
    setIsAuthenticated(auth);
    if (auth) {
      loadData();
    }
  }, []);

  const loadData = () => {
    setInquiries(getStoredInquiries());
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pinInput.trim()) {
      setPinError('Please enter the admin PIN');
      return;
    }

    if (verifyAdminPin(pinInput)) {
      setAdminAuthenticated(true);
      setIsAuthenticated(true);
      setPinError('');
      setPinInput('');
      loadData();
    } else {
      setPinError('Invalid Admin Passcode. Please try again.');
    }
  };

  const handleLogout = () => {
    logoutAdmin();
    setIsAuthenticated(false);
    setPinInput('');
  };

  const handleStatusChange = (id: string, newStatus: LeadInquiry['status']) => {
    updateInquiryStatus(id, newStatus);
    loadData();
  };

  const confirmDeleteLead = () => {
    if (!leadPendingDelete) return;
    const targetName = leadPendingDelete.fullName;
    deleteInquiry(leadPendingDelete.id);
    loadData();
    setLeadPendingDelete(null);
    showToast(
      isMr
        ? `"${targetName}" यांची चौकशी यशस्वीरीत्या हटवली.`
        : `Inquiry for "${targetName}" deleted successfully.`
    );
  };

  const confirmClearAll = () => {
    clearAllInquiries();
    loadData();
    setIsClearAllModalOpen(false);
    showToast(
      isMr
        ? 'सर्व चौकशी नोंदी हटवण्यात आल्या आहेत.'
        : 'All inquiry records have been cleared.'
    );
  };

  const handleChangePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setChangePinMsg(null);

    if (!verifyAdminPin(currentPinInput)) {
      setChangePinMsg({ type: 'error', text: 'Current PIN is incorrect.' });
      return;
    }

    if (newPinInput.trim().length < 4) {
      setChangePinMsg({ type: 'error', text: 'New PIN must be at least 4 characters.' });
      return;
    }

    if (newPinInput !== confirmPinInput) {
      setChangePinMsg({ type: 'error', text: 'New PIN and Confirmation do not match.' });
      return;
    }

    const success = setAdminPin(newPinInput);
    if (success) {
      setChangePinMsg({ type: 'success', text: 'Admin PIN updated successfully!' });
      setTimeout(() => {
        setIsChangePinOpen(false);
        setCurrentPinInput('');
        setNewPinInput('');
        setConfirmPinInput('');
        setChangePinMsg(null);
      }, 1500);
    } else {
      setChangePinMsg({ type: 'error', text: 'Failed to update PIN.' });
    }
  };

  const handleExportExcel = () => {
    if (inquiries.length === 0) return;
    exportLeadsToExcel(filteredInquiries, 'PureWay_Commercial_Leads');
  };

  const openWhatsAppReply = (inq: LeadInquiry) => {
    const cleanPhone = inq.phone.replace(/[^0-9]/g, '');
    const targetPhone = cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone;
    const reqItem = inq.product || inq.rawMaterial || 'dehydrated products';
    const volume = inq.quantity || inq.approximateQuantity ? `for ${inq.quantity || inq.approximateQuantity} ${inq.unit || 'KG'}` : '';
    
    const text = encodeURIComponent(
      `Hello ${inq.fullName}, greetings from PureWay (Baramati, Maharashtra)!\n\n` +
      `Thank you for your commercial inquiry regarding *${reqItem}* ${volume}.\n\n` +
      `We are ready to share our product specifications, batch COA, and competitive pricing. Let us know the best time to connect!`
    );

    window.open(`https://wa.me/${targetPhone}?text=${text}`, '_blank');
  };

  // Filter logic
  const filteredInquiries = inquiries.filter(inq => {
    const matchesSearch = 
      inq.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (inq.companyName && inq.companyName.toLowerCase().includes(searchQuery.toLowerCase())) ||
      inq.phone.includes(searchQuery) ||
      inq.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (inq.product && inq.product.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (inq.rawMaterial && inq.rawMaterial.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesType = typeFilter === 'all' || inq.type === typeFilter;
    const matchesStatus = statusFilter === 'all' || inq.status === statusFilter;

    return matchesSearch && matchesType && matchesStatus;
  });

  const countNew = inquiries.filter(i => i.status === 'new').length;
  const countContacted = inquiries.filter(i => i.status === 'contacted').length;
  const countQuoted = inquiries.filter(i => i.status === 'quoted').length;

  return (
    <div className="min-h-screen bg-[#FAF8F2] text-[#1F2922] pt-24 pb-16 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Back Navigation */}
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => onRouteChange('home')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#174A25] hover:text-[#5FAE3B] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            {isMr ? 'मुख्य वेबसाइटवर परत जा' : 'Back to Public Website'}
          </button>

          {isAuthenticated && (
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setIsChangePinOpen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E8E2CC] bg-white text-xs font-semibold text-[#174A25] hover:bg-[#F7F5E9] transition-colors cursor-pointer"
              >
                <KeyRound className="w-3.5 h-3.5" />
                {isMr ? 'पिन बदला' : 'Change PIN'}
              </button>

              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-50 border border-red-200 text-xs font-semibold text-red-700 hover:bg-red-100 transition-colors cursor-pointer"
              >
                <Lock className="w-3.5 h-3.5" />
                {isMr ? 'लॉग आउट' : 'Log Out'}
              </button>
            </div>
          )}
        </div>

        {/* LOGIN VIEW IF NOT AUTHENTICATED */}
        {!isAuthenticated ? (
          <div className="max-w-md mx-auto my-12 bg-white rounded-3xl p-8 border border-[#E8E2CC] shadow-xl space-y-6 text-center">
            <div className="flex justify-center">
              <BrandLogo size="lg" showTagline={true} />
            </div>

            <div className="space-y-1">
              <h2 className="text-2xl font-bold font-display text-[#174A25]">
                {isMr ? 'अ‍ॅडमिन पोर्टल प्रवेश' : 'Admin Portal Access'}
              </h2>
              <p className="text-xs text-[#1F2922]/70">
                {isMr 
                  ? 'ग्राहक चौकशी, कोटेशन विनंत्या आणि B2B लीड्स पाहण्यासाठी अधिकृत कर्मचाऱ्यांसाठी सुरक्षित क्षेत्र.' 
                  : 'Protected area for authorized personnel to view client inquiries, quote requests, and B2B leads.'}
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4 text-left">
              <div>
                <label className="block text-xs font-bold text-[#174A25] uppercase tracking-wider mb-2">
                  {isMr ? 'अ‍ॅडमिन पासकोड / पिन' : 'Admin Passcode / PIN'}
                </label>
                <div className="relative">
                  <input
                    type={showPin ? 'text' : 'password'}
                    value={pinInput}
                    onChange={(e) => {
                      setPinInput(e.target.value);
                      if (pinError) setPinError('');
                    }}
                    placeholder={isMr ? 'अ‍ॅडमिन पासकोड टाका' : 'Enter admin passcode'}
                    className="w-full px-4 py-3 pr-10 rounded-xl border border-[#E8E2CC] bg-[#FAF8F2] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#174A25] text-sm font-mono"
                    autoFocus
                  />
                  <button
                    type="button"
                    onClick={() => setShowPin(!showPin)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 cursor-pointer"
                  >
                    {showPin ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {pinError && (
                  <p className="text-xs text-red-600 font-medium mt-1.5">{pinError}</p>
                )}
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-[#174A25] hover:bg-[#286B35] text-white font-bold text-sm transition-colors shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                <Unlock className="w-4 h-4" />
                {isMr ? 'प्रवेश करा आणि लीड्स पहा' : 'Authenticate & Access Leads'}
              </button>
            </form>
          </div>
        ) : (
          /* AUTHENTICATED ADMIN DASHBOARD */
          <div className="space-y-6">
            {/* Header Title */}
            <div className="bg-[#174A25] rounded-3xl p-6 sm:p-8 text-white flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-lg">
              <div>
                <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#5FAE3B] font-bold">
                  <ShieldCheck className="w-4 h-4" />
                  Commercial Inquiries Management
                </div>
                <h1 className="text-2xl sm:text-3xl font-bold font-display mt-1">
                  PureWay Leads &amp; Quotations
                </h1>
                <p className="text-sm text-white/80 mt-1 max-w-xl">
                  Real-time pipeline of incoming requests from B2B buyers, food processors, FMCG brands, and agricultural custom dehydration partners.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={loadData}
                  className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs transition-colors flex items-center gap-2 cursor-pointer"
                >
                  <RefreshCw className="w-4 h-4" />
                  Refresh
                </button>
                <button
                  type="button"
                  onClick={handleExportExcel}
                  disabled={inquiries.length === 0}
                  className="px-4 py-2.5 rounded-xl bg-[#174A25] hover:bg-[#286B35] text-white font-bold text-xs transition-colors flex items-center gap-2 shadow-sm border border-[#5FAE3B]/30 disabled:opacity-50 cursor-pointer"
                  title="Download complete leads database formatted for Microsoft Excel (.xlsx)"
                >
                  <FileSpreadsheet className="w-4 h-4 text-[#5FAE3B]" />
                  {isMr ? 'एक्सेल डाउनलोड (.xlsx)' : 'Download Excel (.xlsx)'}
                </button>
              </div>
            </div>

            {/* Metrics Overview Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white p-5 rounded-2xl border border-[#E8E2CC] shadow-xs">
                <p className="text-xs font-bold text-[#1F2922]/60 uppercase tracking-wider">Total Leads</p>
                <p className="text-3xl font-bold text-[#174A25] mt-1 font-display">{inquiries.length}</p>
                <p className="text-[11px] text-[#1F2922]/60 mt-1">All recorded inquiries</p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-[#E8E2CC] shadow-xs">
                <p className="text-xs font-bold text-amber-700 uppercase tracking-wider flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  New / Pending
                </p>
                <p className="text-3xl font-bold text-amber-800 mt-1 font-display">{countNew}</p>
                <p className="text-[11px] text-amber-700/70 mt-1">Needs initial follow-up</p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-[#E8E2CC] shadow-xs">
                <p className="text-xs font-bold text-blue-700 uppercase tracking-wider flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5" />
                  Contacted
                </p>
                <p className="text-3xl font-bold text-blue-800 mt-1 font-display">{countContacted}</p>
                <p className="text-[11px] text-blue-700/70 mt-1">Discussion in progress</p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-[#E8E2CC] shadow-xs">
                <p className="text-xs font-bold text-green-700 uppercase tracking-wider flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Quoted / Sent
                </p>
                <p className="text-3xl font-bold text-green-800 mt-1 font-display">{countQuoted}</p>
                <p className="text-[11px] text-green-700/70 mt-1">Commercial quotation provided</p>
              </div>
            </div>

            {/* Filter and Search Bar */}
            <div className="bg-white p-4 sm:p-5 rounded-2xl border border-[#E8E2CC] shadow-xs flex flex-col md:flex-row gap-4 items-center justify-between">
              <div className="relative w-full md:w-80">
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search name, phone, crop, email..."
                  className="w-full pl-9 pr-4 py-2 text-xs rounded-xl border border-[#E8E2CC] bg-[#FAF8F2] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#174A25]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
                <div className="flex items-center gap-2 text-xs">
                  <span className="font-bold text-[#174A25] whitespace-nowrap">Type:</span>
                  <select
                    value={typeFilter}
                    onChange={(e) => setTypeFilter(e.target.value)}
                    className="px-3 py-1.5 text-xs rounded-xl border border-[#E8E2CC] bg-[#FAF8F2] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#174A25]"
                  >
                    <option value="all">All Types</option>
                    <option value="bulk_quote">Bulk Quotes</option>
                    <option value="product_quote">Product Quotes</option>
                    <option value="custom_processing">Custom Processing</option>
                    <option value="contact_general">General Contact</option>
                  </select>
                </div>

                <div className="flex items-center gap-2 text-xs">
                  <span className="font-bold text-[#174A25] whitespace-nowrap">Status:</span>
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="px-3 py-1.5 text-xs rounded-xl border border-[#E8E2CC] bg-[#FAF8F2] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#174A25]"
                  >
                    <option value="all">All Statuses</option>
                    <option value="new">New</option>
                    <option value="contacted">Contacted</option>
                    <option value="quoted">Quoted</option>
                  </select>
                </div>

                {inquiries.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setIsClearAllModalOpen(true)}
                    className="px-3 py-1.5 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer ml-auto md:ml-0"
                    title={isMr ? "सर्व नोंदी हटवा" : "Clear all stored inquiries"}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    {isMr ? 'सर्व हटवा' : 'Clear All'}
                  </button>
                )}
              </div>
            </div>

            {/* Inquiries Listing */}
            <div className="space-y-4">
              {filteredInquiries.length === 0 ? (
                <div className="bg-white rounded-2xl p-12 text-center border border-[#E8E2CC] space-y-3">
                  <div className="w-12 h-12 rounded-full bg-[#174A25]/10 text-[#174A25] mx-auto flex items-center justify-center">
                    <MessageSquare className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-bold text-[#174A25]">No Inquiries Matching Filter</h3>
                  <p className="text-xs text-[#1F2922]/60 max-w-md mx-auto">
                    {inquiries.length === 0 
                      ? 'No quote requests or contact inquiries have been submitted yet. When visitors fill out any form on the site, their entries will appear here.' 
                      : 'Try adjusting your search query or status filter.'}
                  </p>
                </div>
              ) : (
                filteredInquiries.map((inq) => (
                  <div
                    key={inq.id}
                    className={`bg-white rounded-2xl border p-5 transition-all shadow-xs space-y-4 ${
                      inq.status === 'new'
                        ? 'border-amber-300 ring-2 ring-amber-200/50'
                        : inq.status === 'quoted'
                        ? 'border-green-300'
                        : 'border-[#E8E2CC]'
                    }`}
                  >
                    {/* Header line */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#E8E2CC]/70">
                      <div className="flex items-center gap-2.5">
                        <span className={`px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider ${
                          inq.type === 'bulk_quote' 
                            ? 'bg-[#174A25] text-white' 
                            : inq.type === 'custom_processing'
                            ? 'bg-[#D5A928] text-[#174A25]'
                            : inq.type === 'product_quote'
                            ? 'bg-[#5FAE3B] text-[#174A25]'
                            : 'bg-gray-700 text-white'
                        }`}>
                          {inq.type.replace('_', ' ')}
                        </span>

                        <span className="text-xs text-[#1F2922]/60 flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" />
                          {new Date(inq.timestamp).toLocaleDateString(undefined, { 
                            year: 'numeric', 
                            month: 'short', 
                            day: 'numeric' 
                          })} at {new Date(inq.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>

                      {/* Status Selector */}
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold text-[#1F2922]/70">Pipeline Status:</span>
                        <select
                          value={inq.status}
                          onChange={(e) => handleStatusChange(inq.id, e.target.value as LeadInquiry['status'])}
                          className={`px-3 py-1 rounded-lg text-xs font-bold border focus:outline-none transition-colors ${
                            inq.status === 'new' 
                              ? 'bg-amber-50 text-amber-800 border-amber-300' 
                              : inq.status === 'contacted'
                              ? 'bg-blue-50 text-blue-800 border-blue-300'
                              : 'bg-green-50 text-green-800 border-green-300'
                          }`}
                        >
                          <option value="new">🟡 New Request</option>
                          <option value="contacted">🔵 Contacted</option>
                          <option value="quoted">🟢 Quoted</option>
                        </select>

                        <button
                          type="button"
                          onClick={() => setLeadPendingDelete(inq)}
                          className="p-1.5 text-gray-400 hover:text-red-600 rounded-lg hover:bg-red-50 transition-colors cursor-pointer"
                          title={isMr ? "नोंद हटवा" : "Delete Lead"}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Customer & Inquiry Details Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                      {/* Customer Info */}
                      <div className="space-y-1.5 md:border-r border-[#E8E2CC]/70 pr-4">
                        <p className="text-[11px] font-bold text-[#1F2922]/50 uppercase tracking-wider">Client Details</p>
                        <p className="text-sm font-bold text-[#174A25]">{inq.fullName}</p>
                        {inq.companyName && (
                          <p className="text-xs font-semibold text-[#1F2922]/80 flex items-center gap-1">
                            <Building2 className="w-3.5 h-3.5 text-[#5FAE3B]" />
                            {inq.companyName}
                          </p>
                        )}
                        {inq.businessType && (
                          <p className="text-[11px] text-[#1F2922]/60">
                            Type: <span className="font-semibold text-[#174A25] capitalize">{inq.businessType}</span>
                          </p>
                        )}
                      </div>

                      {/* Requirement Info */}
                      <div className="space-y-1.5 md:border-r border-[#E8E2CC]/70 pr-4">
                        <p className="text-[11px] font-bold text-[#1F2922]/50 uppercase tracking-wider">Requirement Specs</p>
                        {(() => {
                          const prodList = (inq.selectedProducts && inq.selectedProducts.length > 0)
                            ? inq.selectedProducts
                            : (inq.product ? inq.product.split(',').map(s => s.trim()).filter(Boolean) : (inq.rawMaterial ? [inq.rawMaterial] : []));

                          if (prodList.length === 0) {
                            return <p className="text-xs text-[#1F2922]/70 italic">General Inquiry</p>;
                          }

                          return (
                            <>
                              <div className="space-y-1.5">
                                {prodList.length > 1 && (
                                  <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#174A25]/10 text-[#174A25] text-[10px] font-bold">
                                    <span>{prodList.length} Products Requested</span>
                                  </div>
                                )}
                                <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
                                  {prodList.map((pName) => {
                                    const matchedProduct = PRODUCTS.find(
                                      (p) => p.name.toLowerCase() === pName.toLowerCase()
                                    );
                                    return (
                                      <div key={pName} className="flex items-center gap-2 bg-[#F7F5E9]/60 p-1.5 rounded-xl border border-[#E8E2CC]/60">
                                        {matchedProduct && (
                                          <img
                                            src={matchedProduct.image}
                                            alt={matchedProduct.name}
                                            className="w-7 h-7 rounded-md object-cover border border-[#E8E2CC] shrink-0"
                                            referrerPolicy="no-referrer"
                                          />
                                        )}
                                        <div className="min-w-0 flex-1">
                                          <p className="text-xs font-bold text-[#174A25] truncate">{pName}</p>
                                          {matchedProduct && (
                                            <p className="text-[9px] text-[#286B35] truncate">{matchedProduct.categoryLabel}</p>
                                          )}
                                        </div>
                                      </div>
                                    );
                                  })}
                                </div>
                              </div>
                              {(inq.quantity || inq.approximateQuantity) && (
                                <p className="text-xs pt-1">
                                  Volume: <strong className="text-[#174A25]">{inq.quantity || inq.approximateQuantity} {inq.unit || 'KG'}</strong>
                                </p>
                              )}
                              {inq.packagingRequirement && (
                                <p className="text-[11px] text-[#1F2922]/75">
                                  Packaging: <span className="font-medium">{inq.packagingRequirement}</span>
                                </p>
                              )}
                            </>
                          );
                        })()}
                      </div>

                      {/* Quick Communication Actions */}
                      <div className="space-y-2 flex flex-col justify-center">
                        <p className="text-[11px] font-bold text-[#1F2922]/50 uppercase tracking-wider">Fast Follow-Up</p>
                        <div className="flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() => openWhatsAppReply(inq)}
                            className="px-3 py-1.5 rounded-xl bg-[#25D366] hover:bg-[#20b858] text-white font-bold text-xs flex items-center gap-1.5 transition-colors shadow-xs cursor-pointer"
                          >
                            <MessageSquare className="w-3.5 h-3.5" />
                            WhatsApp Reply
                          </button>

                          <a
                            href={`tel:${inq.phone}`}
                            className="px-3 py-1.5 rounded-xl bg-[#174A25] hover:bg-[#286B35] text-white font-semibold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
                          >
                            <Phone className="w-3.5 h-3.5" />
                            {inq.phone}
                          </a>

                          <a
                            href={`mailto:${inq.email}?subject=PureWay Quotation: ${encodeURIComponent(inq.product || inq.rawMaterial || 'Dehydrated Products')}`}
                            className="px-3 py-1.5 rounded-xl border border-[#E8E2CC] bg-[#FAF8F2] hover:bg-white text-[#174A25] font-semibold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
                          >
                            <Mail className="w-3.5 h-3.5" />
                            {inq.email}
                          </a>
                        </div>
                      </div>
                    </div>

                    {/* Message Details */}
                    {inq.message && (
                      <div className="bg-[#FAF8F2] p-3.5 rounded-xl border border-[#E8E2CC]/80 text-xs space-y-1">
                        <p className="text-[10px] font-bold text-[#1F2922]/50 uppercase tracking-wider">Customer Note / Message:</p>
                        <p className="text-[#1F2922]/90 italic leading-relaxed">
                          &ldquo;{inq.message}&rdquo;
                        </p>
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* Delete Single Lead Confirmation Modal */}
        {leadPendingDelete && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl p-6 max-w-md w-full border border-red-100 shadow-2xl space-y-4 animate-in fade-in zoom-in-95 duration-150">
              <div className="flex items-center justify-between pb-3 border-b border-[#E8E2CC]">
                <div className="flex items-center gap-2.5 text-red-600">
                  <div className="w-9 h-9 rounded-xl bg-red-100 flex items-center justify-center shrink-0">
                    <Trash2 className="w-5 h-5 text-red-600" />
                  </div>
                  <div>
                    <h3 className="font-bold font-display text-base text-[#1F2922]">
                      {isMr ? 'चौकशी नोंद हटवायची आहे का?' : 'Delete Inquiry Record?'}
                    </h3>
                    <p className="text-[11px] text-[#1F2922]/60">
                      {isMr ? 'कायमस्वरूपी काढण्यात येईल' : 'Permanent action'}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setLeadPendingDelete(null)}
                  className="text-gray-400 hover:text-gray-600 p-1 rounded-lg hover:bg-gray-100 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Lead Details preview */}
              <div className="p-3.5 bg-[#FAF8F2] rounded-2xl border border-[#E8E2CC] text-xs space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm text-[#174A25]">{leadPendingDelete.fullName}</span>
                  <span className="text-[10px] px-2 py-0.5 rounded-md bg-[#174A25]/10 text-[#174A25] font-semibold uppercase">
                    {leadPendingDelete.type.replace('_', ' ')}
                  </span>
                </div>
                {leadPendingDelete.companyName && (
                  <p className="text-[#1F2922]/80 flex items-center gap-1 font-medium">
                    <Building2 className="w-3.5 h-3.5 text-[#5FAE3B]" />
                    {leadPendingDelete.companyName}
                  </p>
                )}
                <div className="text-[11px] text-[#1F2922]/70 flex flex-wrap items-center gap-3">
                  <span>📞 {leadPendingDelete.phone}</span>
                  <span>✉️ {leadPendingDelete.email}</span>
                </div>
                <div className="pt-1 border-t border-[#E8E2CC]/80">
                  <p className="text-[11px] font-semibold text-[#174A25] truncate">
                    {isMr ? 'उत्पादन:' : 'Product:'} {leadPendingDelete.product || leadPendingDelete.rawMaterial || 'General Inquiry'}
                  </p>
                  {(leadPendingDelete.quantity || leadPendingDelete.approximateQuantity) && (
                    <p className="text-[11px] text-[#1F2922]/70">
                      {isMr ? 'प्रमाण:' : 'Volume:'} {leadPendingDelete.quantity || leadPendingDelete.approximateQuantity} {leadPendingDelete.unit || 'KG'}
                    </p>
                  )}
                </div>
              </div>

              <p className="text-xs text-[#1F2922]/80 leading-relaxed">
                {isMr
                  ? 'तुम्हाला खात्री आहे का की तुम्ही ही नोंद कायमची हटवू इच्छिता? हा डेटा पुन्हा मिळवता येणार नाही.'
                  : 'Are you sure you want to permanently delete this lead from your database? This action cannot be reversed.'}
              </p>

              <div className="pt-2 flex justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setLeadPendingDelete(null)}
                  className="px-4 py-2 rounded-xl border border-[#E8E2CC] text-xs font-semibold text-[#1F2922] hover:bg-gray-100 transition-colors cursor-pointer"
                >
                  {isMr ? 'रद्द करा' : 'Cancel'}
                </button>
                <button
                  type="button"
                  onClick={confirmDeleteLead}
                  className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold transition-colors flex items-center gap-1.5 shadow-sm cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  {isMr ? 'होय, नोंद हटवा' : 'Yes, Delete Record'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Clear All Inquiries Confirmation Modal */}
        {isClearAllModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl p-6 max-w-md w-full border border-red-100 shadow-2xl space-y-4 animate-in fade-in zoom-in-95 duration-150">
              <div className="flex items-center justify-between pb-3 border-b border-[#E8E2CC]">
                <div className="flex items-center gap-2.5 text-red-600">
                  <div className="w-9 h-9 rounded-xl bg-red-100 flex items-center justify-center shrink-0">
                    <AlertTriangle className="w-5 h-5 text-red-600" />
                  </div>
                  <div>
                    <h3 className="font-bold font-display text-base text-[#1F2922]">
                      {isMr ? 'सर्व नोंदी हटवायच्या आहेत का?' : 'Clear All Inquiry Records?'}
                    </h3>
                    <p className="text-[11px] text-[#1F2922]/60">
                      {isMr ? 'एकूण नोंदी:' : 'Total inquiries:'} {inquiries.length}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setIsClearAllModalOpen(false)}
                  className="text-gray-400 hover:text-gray-600 p-1 rounded-lg hover:bg-gray-100 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-3 bg-red-50 border border-red-200 rounded-2xl text-xs text-red-800 space-y-1">
                <p className="font-bold">
                  {isMr ? '⚠️ सावधान: ही क्रिया पूर्ववत केली जाऊ शकत नाही!' : '⚠️ Warning: Irreversible Action'}
                </p>
                <p className="text-[11px] leading-relaxed">
                  {isMr
                    ? `तुम्ही सर्व ${inquiries.length} ग्राहकांच्या चौकशी नोंदी कायमच्या हटवत आहात. हटवण्यापूर्वी आवश्यक असल्यास कृपया 'एक्सेल डाउनलोड' करून बॅकअप घ्या.`
                    : `You are about to delete all ${inquiries.length} recorded leads. Please make sure you have exported your Excel backup if needed.`}
                </p>
              </div>

              <div className="pt-2 flex justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setIsClearAllModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-[#E8E2CC] text-xs font-semibold text-[#1F2922] hover:bg-gray-100 transition-colors cursor-pointer"
                >
                  {isMr ? 'रद्द करा' : 'Cancel'}
                </button>
                <button
                  type="button"
                  onClick={confirmClearAll}
                  className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold transition-colors flex items-center gap-1.5 shadow-sm cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  {isMr ? 'होय, सर्व हटवा' : 'Yes, Delete All'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Toast Notification Banner */}
        {toastNotification && (
          <div className="fixed bottom-6 right-6 z-50 bg-[#174A25] text-white px-4 py-3 rounded-2xl shadow-xl border border-[#5FAE3B]/40 flex items-center gap-3 animate-in slide-in-from-bottom-5 duration-200 text-xs font-medium">
            <CheckCircle2 className="w-4 h-4 text-[#5FAE3B] shrink-0" />
            <span>{toastNotification.text}</span>
            <button
              type="button"
              onClick={() => setToastNotification(null)}
              className="text-white/60 hover:text-white ml-2 text-sm font-bold cursor-pointer"
            >
              ×
            </button>
          </div>
        )}

        {/* Change PIN Modal */}
        {isChangePinOpen && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl p-6 max-w-sm w-full border border-[#E8E2CC] shadow-2xl space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-[#E8E2CC]">
                <h3 className="font-bold font-display text-base text-[#174A25] flex items-center gap-2">
                  <KeyRound className="w-4 h-4" />
                  Change Admin PIN
                </h3>
                <button
                  type="button"
                  onClick={() => setIsChangePinOpen(false)}
                  className="text-gray-400 hover:text-gray-600 text-lg font-bold"
                >
                  ✕
                </button>
              </div>

              {changePinMsg && (
                <div className={`p-3 rounded-xl text-xs font-semibold ${
                  changePinMsg.type === 'error' ? 'bg-red-50 text-red-700 border border-red-200' : 'bg-green-50 text-green-700 border border-green-200'
                }`}>
                  {changePinMsg.text}
                </div>
              )}

              <form onSubmit={handleChangePinSubmit} className="space-y-3 text-xs">
                <div>
                  <label className="block font-bold text-[#174A25] mb-1">Current PIN</label>
                  <input
                    type="password"
                    value={currentPinInput}
                    onChange={(e) => setCurrentPinInput(e.target.value)}
                    required
                    placeholder="Enter current PIN"
                    className="w-full px-3 py-2 rounded-xl border border-[#E8E2CC] bg-[#FAF8F2] font-mono"
                  />
                </div>

                <div>
                  <label className="block font-bold text-[#174A25] mb-1">New PIN (min 4 chars)</label>
                  <input
                    type="password"
                    value={newPinInput}
                    onChange={(e) => setNewPinInput(e.target.value)}
                    required
                    placeholder="Enter new PIN"
                    className="w-full px-3 py-2 rounded-xl border border-[#E8E2CC] bg-[#FAF8F2] font-mono"
                  />
                </div>

                <div>
                  <label className="block font-bold text-[#174A25] mb-1">Confirm New PIN</label>
                  <input
                    type="password"
                    value={confirmPinInput}
                    onChange={(e) => setConfirmPinInput(e.target.value)}
                    required
                    placeholder="Confirm new PIN"
                    className="w-full px-3 py-2 rounded-xl border border-[#E8E2CC] bg-[#FAF8F2] font-mono"
                  />
                </div>

                <div className="pt-2 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setIsChangePinOpen(false)}
                    className="px-3 py-2 rounded-xl border border-[#E8E2CC] font-semibold hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-[#174A25] hover:bg-[#286B35] text-white font-bold transition-colors"
                  >
                    Save New PIN
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
