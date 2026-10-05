import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import {
  subscribeAllConsultations,
  updateConsultationStatus,
  deleteConsultation,
  ConsultationRecord
} from '../services/dataService';
import {
  Database,
  ShieldCheck,
  Search,
  Filter,
  Download,
  Trash2,
  ExternalLink,
  MessageCircle,
  Phone,
  Mail,
  Clock,
  CheckCircle2,
  AlertCircle,
  Building,
  UserCheck,
  RefreshCw,
  LogOut,
  ChevronDown,
  Copy,
  Check,
  Lock,
  Eye,
  EyeOff,
  KeyRound,
  LayoutDashboard
} from 'lucide-react';

const ADMIN_EMAIL = 'shantonu.mitra9@gmail.com';
const ADMIN_PASS = '@SabitaSukhendu';

export const AdminPage: React.FC = () => {
  const { currentUser, signInWithGoogle, logout } = useAuth();
  const [inquiries, setInquiries] = useState<ConsultationRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'reviewed' | 'contacted' | 'completed'>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // Email & Password Login States
  const [inputEmail, setInputEmail] = useState('shantonu.mitra9@gmail.com');
  const [inputPassword, setInputPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);
  const [isPasswordAuthed, setIsPasswordAuthed] = useState<boolean>(() => {
    return localStorage.getItem('logicsphere_admin_auth') === 'true';
  });

  const isGoogleAuthed = !!(
    currentUser &&
    currentUser.email &&
    currentUser.email.toLowerCase() === ADMIN_EMAIL
  );

  const isAuthorized = isPasswordAuthed || isGoogleAuthed;

  useEffect(() => {
    if (!isAuthorized) {
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    const unsubscribe = subscribeAllConsultations(
      (data) => {
        setInquiries(data);
        setLoading(false);
      },
      (err) => {
        console.error('Failed to load inquiries:', err);
        setError('Error synchronizing with Firestore database. Please verify network connection.');
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [isAuthorized]);

  const handlePasswordLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);

    const emailClean = inputEmail.trim().toLowerCase();
    const passClean = inputPassword.trim();

    if (emailClean === ADMIN_EMAIL && passClean === ADMIN_PASS) {
      setIsPasswordAuthed(true);
      localStorage.setItem('logicsphere_admin_auth', 'true');
      localStorage.setItem('logicsphere_admin_email', ADMIN_EMAIL);
    } else {
      setLoginError('Invalid email or password. Please verify your credentials.');
    }
  };

  const handleLogout = async () => {
    setIsPasswordAuthed(false);
    localStorage.removeItem('logicsphere_admin_auth');
    localStorage.removeItem('logicsphere_admin_email');
    if (currentUser) {
      try {
        await logout();
      } catch (err) {
        console.error(err);
      }
    }
  };

  const handleStatusChange = async (id: string, newStatus: ConsultationRecord['status']) => {
    try {
      await updateConsultationStatus(id, newStatus);
    } catch (err) {
      console.error('Failed to update status:', err);
    }
  };

  const handleConfirmDelete = async (id: string) => {
    // Optimistically remove from state immediately
    setInquiries((prev) => prev.filter((i) => i.id !== id));
    setConfirmDeleteId(null);

    try {
      await deleteConsultation(id);
    } catch (err) {
      console.error('Failed to delete inquiry:', err);
    }
  };

  const handleCopyId = (id: string) => {
    navigator.clipboard.writeText(id);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const exportToCSV = () => {
    if (inquiries.length === 0) return;

    const headers = ['Inquiry ID', 'Name', 'Company', 'Email', 'Phone', 'Service', 'Status', 'Date', 'Message'];
    const rows = inquiries.map((inq) => [
      inq.id,
      `"${inq.name.replace(/"/g, '""')}"`,
      `"${(inq.company || '').replace(/"/g, '""')}"`,
      inq.email,
      inq.phone || '',
      inq.service,
      inq.status,
      inq.createdAt,
      `"${(inq.businessGoal || inq.notes || '').replace(/"/g, '""')}"`,
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `logicsphere_leads_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Filtered inquiries
  const filtered = inquiries.filter((inq) => {
    const matchesStatus = statusFilter === 'all' || inq.status === statusFilter;
    const query = searchQuery.toLowerCase();
    const matchesSearch =
      inq.id.toLowerCase().includes(query) ||
      inq.name.toLowerCase().includes(query) ||
      (inq.company && inq.company.toLowerCase().includes(query)) ||
      (inq.email && inq.email.toLowerCase().includes(query)) ||
      (inq.phone && inq.phone.includes(query)) ||
      inq.service.toLowerCase().includes(query);

    return matchesStatus && matchesSearch;
  });

  // If NOT authorized, render the Admin Login Screen
  if (!isAuthorized) {
    return (
      <div className="pt-32 pb-24 min-h-screen bg-[#F7FAFC] flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white rounded-3xl border border-slate-200 shadow-2xl p-7 sm:p-9 space-y-6">
          <div className="text-center space-y-2">
            <div className="w-14 h-14 rounded-2xl bg-[#071A2F] text-[#2EA8FF] flex items-center justify-center mx-auto shadow-lg shadow-blue-500/20">
              <LayoutDashboard className="w-7 h-7" />
            </div>

            <h1
              className="text-2xl font-black text-[#071A2F] pt-2"
              style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
            >
              Leads Dashboard Login
            </h1>
            <p className="text-xs sm:text-sm text-slate-500">
              Access the private inquiries database & client pipeline.
            </p>
          </div>

          {loginError && (
            <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2.5">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
              <span>{loginError}</span>
            </div>
          )}

          {/* Email & Password Form */}
          <form onSubmit={handlePasswordLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Admin Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={inputEmail}
                  onChange={(e) => setInputEmail(e.target.value)}
                  placeholder="shantonu.mitra9@gmail.com"
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-[#071A2F] text-sm focus:outline-none focus:ring-2 focus:ring-[#2EA8FF]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Password
              </label>
              <div className="relative">
                <KeyRound className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={inputPassword}
                  onChange={(e) => setInputPassword(e.target.value)}
                  placeholder="Enter admin password"
                  className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-[#071A2F] text-sm focus:outline-none focus:ring-2 focus:ring-[#2EA8FF]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                  tabIndex={-1}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-bold text-white bg-[#071A2F] hover:bg-[#0D2A4A] shadow-lg shadow-[#071A2F]/20 hover:shadow-[#071A2F]/30 transition-all cursor-pointer text-sm"
            >
              <Lock className="w-4 h-4 text-[#2EA8FF]" />
              <span>Log In to Dashboard</span>
            </button>
          </form>

          {/* Divider */}
          <div className="relative flex items-center justify-center">
            <div className="border-t border-slate-200 w-full" />
            <span className="bg-white px-3 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
              Or
            </span>
            <div className="border-t border-slate-200 w-full" />
          </div>

          {/* Alternative Google Sign-In */}
          <div>
            <button
              type="button"
              onClick={() => signInWithGoogle()}
              className="w-full inline-flex items-center justify-center gap-2.5 py-3 px-4 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold transition-colors cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4 text-[#2EA8FF]" />
              <span>Sign In with Google (Shantonu.mitra9@gmail.com)</span>
            </button>
          </div>

        </div>
      </div>
    );
  }

  const counts = {
    total: inquiries.length,
    pending: inquiries.filter((i) => i.status === 'pending').length,
    contacted: inquiries.filter((i) => i.status === 'contacted' || i.status === 'reviewed').length,
    completed: inquiries.filter((i) => i.status === 'completed').length,
  };

  return (
    <div className="pt-24 pb-20 min-h-screen bg-[#F7FAFC]">
      {/* Top Banner */}
      <section className="bg-[#071A2F] text-white py-10 border-b border-[#0D2A4A] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2EA8FF]/15 border border-[#2EA8FF]/30 text-xs font-bold text-[#2EA8FF] uppercase tracking-wider mb-2">
                <Database className="w-3.5 h-3.5" />
                <span>Google Cloud Firestore Live Database</span>
              </div>
              <h1
                className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight"
                style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
              >
                Leads & Inquiries Dashboard
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 mt-1">
                Active Admin Session: <strong className="text-[#2EA8FF]">{ADMIN_EMAIL}</strong> &bull; Collection: <code className="bg-white/10 px-2 py-0.5 rounded text-white font-mono">consultations</code>
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={exportToCSV}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white text-xs font-bold transition-all cursor-pointer"
              >
                <Download className="w-4 h-4 text-[#2EA8FF]" />
                <span>Export CSV</span>
              </button>

              <button
                onClick={handleLogout}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/30 text-rose-300 text-xs font-bold transition-all cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>Log Out</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Database Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6">
        
        {/* KPI Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <span className="text-xs text-slate-500 font-bold uppercase tracking-wider block">Total Inquiries</span>
            <div className="text-3xl font-black text-[#071A2F] mt-1">{counts.total}</div>
            <span className="text-[11px] text-slate-400 mt-0.5 block">Stored in Cloud Database</span>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-amber-200/80 shadow-sm bg-amber-50/20">
            <span className="text-xs text-amber-600 font-bold uppercase tracking-wider block">New / Pending</span>
            <div className="text-3xl font-black text-amber-600 mt-1">{counts.pending}</div>
            <span className="text-[11px] text-slate-400 mt-0.5 block">Awaiting response</span>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-blue-200/80 shadow-sm bg-blue-50/20">
            <span className="text-xs text-[#0070F3] font-bold uppercase tracking-wider block">Contacted</span>
            <div className="text-3xl font-black text-[#0070F3] mt-1">{counts.contacted}</div>
            <span className="text-[11px] text-slate-400 mt-0.5 block">In communication</span>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-emerald-200/80 shadow-sm bg-emerald-50/20">
            <span className="text-xs text-emerald-600 font-bold uppercase tracking-wider block">Completed</span>
            <div className="text-3xl font-black text-emerald-600 mt-1">{counts.completed}</div>
            <span className="text-[11px] text-slate-400 mt-0.5 block">Converted / Closed</span>
          </div>
        </div>

        {/* Database Search & Status Filter Controls */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 sm:p-5 mb-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="relative w-full md:w-96">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by ID, Name, Phone, Email..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-[#071A2F] focus:outline-none focus:ring-2 focus:ring-[#2EA8FF]"
            />
          </div>

          <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto">
            {(['all', 'pending', 'contacted', 'completed'] as const).map((status) => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold capitalize transition-all cursor-pointer whitespace-nowrap ${
                  statusFilter === status
                    ? 'bg-[#071A2F] text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {status === 'all' ? 'All Leads' : status}
              </button>
            ))}
          </div>
        </div>

        {/* Inquiries Table / Cards */}
        {loading ? (
          <div className="py-20 text-center bg-white rounded-2xl border border-slate-200 shadow-sm">
            <RefreshCw className="w-8 h-8 text-[#0070F3] animate-spin mx-auto mb-3" />
            <p className="text-sm text-slate-600">Connecting to Cloud Firestore database...</p>
          </div>
        ) : error ? (
          <div className="p-6 bg-rose-50 border border-rose-200 rounded-2xl text-rose-800 text-sm">
            {error}
          </div>
        ) : filtered.length === 0 ? (
          <div className="py-16 text-center bg-white rounded-2xl border border-slate-200 shadow-sm">
            <Database className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="text-base font-bold text-slate-700">No Inquiries Found</h3>
            <p className="text-xs text-slate-400 mt-1">
              {searchQuery ? 'Try adjusting your search criteria.' : 'Client inquiries submitted via the website will appear here in real-time.'}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map((inq) => {
              const formattedDate = new Date(inq.createdAt).toLocaleString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              });

              const phoneClean = inq.phone ? inq.phone.replace(/[^0-9]/g, '') : '';
              const whatsappUrl = phoneClean
                ? `https://wa.me/${phoneClean}?text=Hello%20${encodeURIComponent(inq.name)},%20this%20is%20Shantono%20Mitra%20from%20LogicSphere%20Solutions%20regarding%20your%20inquiry.`
                : null;

              return (
                <div
                  key={inq.id}
                  className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm hover:shadow-md transition-shadow relative"
                >
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                    {/* Left: Lead Identity */}
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-base sm:text-lg font-bold text-[#071A2F]">
                          {inq.name}
                        </span>

                        {inq.company && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-slate-100 text-xs font-semibold text-slate-700">
                            <Building className="w-3 h-3 text-slate-400" />
                            <span>{inq.company}</span>
                          </span>
                        )}

                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#0070F3]/10 text-xs font-bold text-[#0070F3]">
                          {inq.service}
                        </span>
                      </div>

                      {/* Contact Channels */}
                      <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600">
                        {inq.phone && (
                          <div className="flex items-center gap-1.5">
                            <Phone className="w-3.5 h-3.5 text-slate-400" />
                            <span className="font-mono">{inq.phone}</span>
                            {whatsappUrl && (
                              <a
                                href={whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-[#25D366] hover:underline font-bold ml-1"
                              >
                                <MessageCircle className="w-3.5 h-3.5 fill-[#25D366] text-white" />
                                <span>Reply on WhatsApp</span>
                              </a>
                            )}
                          </div>
                        )}

                        {inq.email && (
                          <div className="flex items-center gap-1.5">
                            <Mail className="w-3.5 h-3.5 text-slate-400" />
                            <a href={`mailto:${inq.email}`} className="text-[#0070F3] hover:underline">
                              {inq.email}
                            </a>
                          </div>
                        )}

                        <div className="flex items-center gap-1.5 text-slate-400">
                          <Clock className="w-3.5 h-3.5" />
                          <span>{formattedDate}</span>
                        </div>
                      </div>

                      {/* Message / Requirements */}
                      {(inq.businessGoal || inq.notes) && (
                        <div className="mt-3 p-3.5 rounded-xl bg-slate-50 border border-slate-100 text-xs sm:text-sm text-slate-700 leading-relaxed">
                          <strong className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                            Inquiry Message / Business Goals:
                          </strong>
                          {inq.businessGoal || inq.notes}
                        </div>
                      )}
                    </div>

                    {/* Right: Status and Quick Actions */}
                    <div className="flex flex-row lg:flex-col items-center lg:items-end justify-between gap-3 pt-3 lg:pt-0 border-t lg:border-t-0 border-slate-100">
                      {/* ID Copy Pill */}
                      <button
                        type="button"
                        onClick={() => handleCopyId(inq.id)}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-[11px] font-mono text-slate-600 transition-colors cursor-pointer"
                        title="Click to copy Inquiry ID"
                      >
                        {copiedId === inq.id ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-600" />
                            <span className="text-emerald-700 font-bold">Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3 text-slate-400" />
                            <span>{inq.id}</span>
                          </>
                        )}
                      </button>

                      {/* Status Selector */}
                      <div className="flex items-center gap-2">
                        <select
                          value={inq.status}
                          onChange={(e) => handleStatusChange(inq.id, e.target.value as ConsultationRecord['status'])}
                          className={`text-xs font-bold rounded-xl px-3 py-1.5 border focus:outline-none cursor-pointer ${
                            inq.status === 'completed'
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                              : inq.status === 'contacted'
                              ? 'bg-blue-50 text-blue-700 border-blue-200'
                              : 'bg-amber-50 text-amber-700 border-amber-200'
                          }`}
                        >
                          <option value="pending">🟡 Pending</option>
                          <option value="contacted">🔵 Contacted</option>
                          <option value="completed">🟢 Completed</option>
                        </select>

                        {confirmDeleteId === inq.id ? (
                          <div className="flex items-center gap-1.5 bg-rose-50 border border-rose-200 px-2 py-1 rounded-xl animate-in fade-in duration-150">
                            <span className="text-[11px] font-bold text-rose-700">Delete?</span>
                            <button
                              type="button"
                              onClick={() => handleConfirmDelete(inq.id)}
                              className="px-2 py-0.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-[11px] font-bold transition-colors cursor-pointer"
                            >
                              Yes
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(null)}
                              className="px-2 py-0.5 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-700 text-[11px] font-semibold transition-colors cursor-pointer"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(inq.id)}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                            title="Delete inquiry"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </div>
  );
};
