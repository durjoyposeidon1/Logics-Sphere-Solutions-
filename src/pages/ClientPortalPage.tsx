import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  User as UserIcon,
  LogOut,
  Calendar,
  CheckCircle2,
  Clock,
  Sparkles,
  ExternalLink,
  Trash2,
  Layers,
  ArrowRight,
  TrendingUp,
  ShieldCheck,
  ChevronRight,
  Plus
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import {
  subscribeUserConsultations,
  subscribeUserAudits,
  deleteUserAudit,
  ConsultationRecord,
  SavedAuditRecord,
} from '../services/dataService';

interface ClientPortalPageProps {
  onOpenConsultation: () => void;
}

export const ClientPortalPage: React.FC<ClientPortalPageProps> = ({ onOpenConsultation }) => {
  const { currentUser, userProfile, signInWithGoogle, logout, loading, error, clearError } = useAuth();
  const [consultations, setConsultations] = useState<ConsultationRecord[]>([]);
  const [audits, setAudits] = useState<SavedAuditRecord[]>([]);
  const [activeTab, setActiveTab] = useState<'consultations' | 'audits'>('consultations');
  const [isSigningIn, setIsSigningIn] = useState(false);

  useEffect(() => {
    if (!currentUser) {
      setConsultations([]);
      setAudits([]);
      return;
    }

    const unsubConsultations = subscribeUserConsultations(
      currentUser.uid,
      (data) => setConsultations(data),
      (err) => console.error('Consultations sub error:', err)
    );

    const unsubAudits = subscribeUserAudits(
      currentUser.uid,
      (data) => setAudits(data),
      (err) => console.error('Audits sub error:', err)
    );

    return () => {
      unsubConsultations();
      unsubAudits();
    };
  }, [currentUser]);

  const handleGoogleSignIn = async () => {
    setIsSigningIn(true);
    try {
      await signInWithGoogle();
    } catch (e) {
      console.error(e);
    } finally {
      setIsSigningIn(false);
    }
  };

  const getStatusBadge = (status: ConsultationRecord['status']) => {
    switch (status) {
      case 'completed':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Completed
          </span>
        );
      case 'contacted':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-100 text-blue-800">
            <Clock className="w-3.5 h-3.5" />
            In Review
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-800">
            <Clock className="w-3.5 h-3.5" />
            Scheduled
          </span>
        );
    }
  };

  return (
    <div className="pt-24 pb-20 bg-[#F7FAFC] text-[#0B1726]">
      
      {/* Header Banner */}
      <section className="bg-[#071A2F] text-white py-16 lg:py-20 border-b border-[#0D2A4A] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#2EA8FF]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <nav className="flex items-center gap-2 text-xs text-slate-400 mb-6 font-medium">
            <Link to="/" className="hover:text-[#2EA8FF] transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
            <span className="text-[#2EA8FF]">Client Hub & Portal</span>
          </nav>

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2EA8FF]/10 border border-[#2EA8FF]/30 text-xs font-bold text-[#2EA8FF] uppercase tracking-wider mb-4">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>LogicSphere Client Access</span>
            </div>

            <h1
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-5"
              style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
            >
              Client Dashboard & Inquiry Tracking.
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Track the progress of your scheduled consultations, saved growth audits, and active campaign requests synchronized with Firebase Cloud Firestore.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
        <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
          
          {/* User Status Bar */}
          <div className="p-6 bg-slate-50 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            {currentUser ? (
              <div className="flex items-center gap-4">
                {currentUser.photoURL ? (
                  <img
                    src={currentUser.photoURL}
                    alt={currentUser.displayName || 'User Avatar'}
                    referrerPolicy="no-referrer"
                    className="w-12 h-12 rounded-full border-2 border-[#0070F3] shadow-sm"
                  />
                ) : (
                  <div className="w-12 h-12 rounded-full bg-[#071A2F] text-white flex items-center justify-center font-bold">
                    {currentUser.displayName ? currentUser.displayName[0] : 'U'}
                  </div>
                )}
                <div>
                  <h3 className="text-base font-bold text-[#071A2F]">
                    {currentUser.displayName || 'Authenticated Client'}
                  </h3>
                  <p className="text-xs text-slate-500 font-mono">{currentUser.email}</p>
                </div>
              </div>
            ) : (
              <div>
                <h3 className="text-base font-bold text-[#071A2F]">Welcome to LogicSphere Client Hub</h3>
                <p className="text-xs text-slate-500">Sign in with your Google account to access your booking records and growth audit history.</p>
              </div>
            )}

            <div className="flex items-center gap-3">
              {currentUser ? (
                <>
                  <button
                    type="button"
                    onClick={onOpenConsultation}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0070F3] hover:bg-blue-600 text-white text-xs font-bold transition-all shadow-sm cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>New Consultation</span>
                  </button>
                  <button
                    type="button"
                    onClick={logout}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs font-bold transition-colors cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Sign Out</span>
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={handleGoogleSignIn}
                  disabled={isSigningIn}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#071A2F] hover:bg-[#0D2A4A] text-white font-bold text-xs sm:text-sm shadow-md transition-all cursor-pointer"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                    />
                  </svg>
                  <span>{isSigningIn ? 'Signing In...' : 'Sign In with Google'}</span>
                </button>
              )}
            </div>
          </div>

          {/* Sub Navigation Tabs */}
          {currentUser && (
            <div className="flex border-b border-slate-200 px-6 pt-4 gap-4 bg-white">
              <button
                type="button"
                onClick={() => setActiveTab('consultations')}
                className={`pb-3 text-xs sm:text-sm font-bold flex items-center gap-2 border-b-2 transition-all cursor-pointer ${
                  activeTab === 'consultations'
                    ? 'border-[#0070F3] text-[#0070F3]'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                <Calendar className="w-4 h-4" />
                <span>Consultation Bookings ({consultations.length})</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('audits')}
                className={`pb-3 text-xs sm:text-sm font-bold flex items-center gap-2 border-b-2 transition-all cursor-pointer ${
                  activeTab === 'audits'
                    ? 'border-[#0070F3] text-[#0070F3]'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                <Layers className="w-4 h-4" />
                <span>Saved Growth Audits ({audits.length})</span>
              </button>
            </div>
          )}

          {/* Tab Body */}
          <div className="p-6 sm:p-8">
            {!currentUser ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-16 h-16 rounded-full bg-blue-50 text-[#0070F3] flex items-center justify-center mx-auto">
                  <ShieldCheck className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-[#071A2F]">Sign In to View Your Portfolio Hub</h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  Clients use this portal to track consultations, view historical ad audit blueprints, and manage upcoming strategy sessions.
                </p>
                <button
                  type="button"
                  onClick={handleGoogleSignIn}
                  disabled={isSigningIn}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0070F3] hover:bg-blue-600 text-white font-bold text-sm shadow-md transition-all cursor-pointer"
                >
                  <span>Authorize with Google Account</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ) : activeTab === 'consultations' ? (
              consultations.length === 0 ? (
                <div className="text-center py-12 space-y-4">
                  <Calendar className="w-12 h-12 text-slate-300 mx-auto" />
                  <h4 className="text-base font-bold text-slate-700">No Consultations Scheduled Yet</h4>
                  <p className="text-xs sm:text-sm text-slate-500 max-w-sm mx-auto">
                    You haven’t booked a strategy session yet. Book your free 30-minute founder growth session today.
                  </p>
                  <button
                    type="button"
                    onClick={onOpenConsultation}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#071A2F] text-white text-xs font-bold shadow-sm"
                  >
                    <span>Book Strategy Call</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#2EA8FF]" />
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {consultations.map((item) => (
                    <div
                      key={item.id}
                      className="p-5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-bold text-[#0070F3] uppercase tracking-wider">{item.service}</span>
                          {getStatusBadge(item.status)}
                        </div>
                        <h4 className="text-base font-bold text-[#071A2F]">
                          {item.company ? `${item.company} — Strategy Session` : `${item.name}'s Consultation`}
                        </h4>
                        <div className="flex items-center gap-3 text-xs text-slate-500 mt-1">
                          <span>Created: {new Date(item.createdAt).toLocaleDateString()}</span>
                          {item.monthlyBudget && (
                            <>
                              <span>•</span>
                              <span>Budget: {item.monthlyBudget}</span>
                            </>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <a
                          href="https://wa.me/8801618921651"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3.5 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100 text-xs font-bold transition-colors"
                        >
                          Message Strategist
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              )
            ) : audits.length === 0 ? (
              <div className="text-center py-12 space-y-4">
                <Layers className="w-12 h-12 text-slate-300 mx-auto" />
                <h4 className="text-base font-bold text-slate-700">No Saved Growth Audits</h4>
                <p className="text-xs sm:text-sm text-slate-500 max-w-sm mx-auto">
                  When our team prepares your comprehensive growth blueprint, it will appear here for 24/7 review.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {audits.map((audit) => (
                  <div
                    key={audit.id}
                    className="p-5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-4"
                  >
                    <div>
                      <span className="text-xs font-bold text-[#0070F3] uppercase tracking-wider block mb-1">
                        Growth Blueprint
                      </span>
                      <h4 className="text-base font-bold text-[#071A2F]">{audit.title}</h4>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Target Leads: ~{audit.targetLeads} • Est. Spend: ${audit.estimatedSpend}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => currentUser?.uid && audit.id && deleteUserAudit(currentUser.uid, audit.id)}
                      className="p-2 text-slate-400 hover:text-red-600 transition-colors cursor-pointer"
                      title="Delete saved audit"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      </div>

    </div>
  );
};
