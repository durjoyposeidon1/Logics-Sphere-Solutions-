import React, { useState, useEffect } from 'react';
import {
  X,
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
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import {
  subscribeUserConsultations,
  subscribeUserAudits,
  deleteUserAudit,
  ConsultationRecord,
  SavedAuditRecord,
} from '../services/dataService';

interface ClientPortalModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBookConsultation: () => void;
}

export const ClientPortalModal: React.FC<ClientPortalModalProps> = ({
  isOpen,
  onClose,
  onBookConsultation,
}) => {
  const { currentUser, userProfile, signInWithGoogle, logout, loading, error, clearError } =
    useAuth();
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

  if (!isOpen) return null;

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
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-sky-100 text-sky-800">
            <Sparkles className="w-3.5 h-3.5" />
            Contacted / In Progress
          </span>
        );
      case 'reviewed':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-800">
            <Clock className="w-3.5 h-3.5" />
            Under Review
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-700">
            <Clock className="w-3.5 h-3.5" />
            Pending Review
          </span>
        );
    }
  };

  const handleDeleteAudit = async (auditId: string) => {
    if (!currentUser) return;
    try {
      await deleteUserAudit(currentUser.uid, auditId);
    } catch (e) {
      console.error('Failed to delete audit:', e);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 p-6 sm:p-8 max-h-[92vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
          aria-label="Close Client Hub"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3.5 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-[#071A2F] text-[#2EA8FF] flex items-center justify-center shadow-md">
            <Layers className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-mono uppercase tracking-[0.15em] text-[#0070F3] font-bold">
              LogicSphere Client Hub
            </div>
            <h3
              className="text-2xl font-bold text-[#071A2F]"
              style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
            >
              Account & Growth Activity
            </h3>
          </div>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-xl flex items-center justify-between">
            <span>{error}</span>
            <button onClick={clearError} className="font-bold underline text-xs">
              Dismiss
            </button>
          </div>
        )}

        {/* Authentication State */}
        {!currentUser ? (
          /* Unauthenticated State */
          <div className="py-6 px-5 rounded-2xl bg-slate-50 border border-slate-200 text-center space-y-5">
            <div className="w-14 h-14 rounded-full bg-[#071A2F]/5 text-[#071A2F] flex items-center justify-center mx-auto">
              <UserIcon className="w-7 h-7" />
            </div>

            <div className="max-w-md mx-auto space-y-1.5">
              <h4 className="text-lg font-bold text-[#071A2F]">
                Sign In to Access Your Client Portal
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Connect securely with your Google account to track consultation requests, review
                custom marketing recommendations, and access persistent digital audits.
              </p>
            </div>

            <div className="flex justify-center pt-2">
              <button
                type="button"
                onClick={handleGoogleSignIn}
                disabled={isSigningIn || loading}
                className="inline-flex items-center gap-3 py-3 px-6 rounded-xl font-bold text-sm text-[#071A2F] bg-white border border-slate-300 shadow-sm hover:shadow-md hover:bg-slate-50 transition-all cursor-pointer"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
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
                <span>{isSigningIn ? 'Connecting to Google...' : 'Continue with Google'}</span>
              </button>
            </div>

            <div className="text-[11px] text-slate-400">
              Secured by Firebase Authentication & Firestore Encrypted Cloud Storage
            </div>
          </div>
        ) : (
          /* Authenticated User Dashboard */
          <div className="space-y-6">
            {/* User Profile Card */}
            <div className="p-4 rounded-2xl bg-gradient-to-r from-[#071A2F] to-[#0D2A4A] text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                {currentUser.photoURL ? (
                  <img
                    src={currentUser.photoURL}
                    alt={currentUser.displayName || 'Client'}
                    className="w-12 h-12 rounded-full border-2 border-[#2EA8FF] object-cover"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="w-12 h-12 rounded-full bg-[#2EA8FF] text-white flex items-center justify-center font-bold text-lg">
                    {currentUser.displayName?.charAt(0) || 'U'}
                  </div>
                )}
                <div>
                  <div className="font-bold text-base text-white flex items-center gap-2">
                    <span>{currentUser.displayName || 'LogicSphere Client'}</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#2EA8FF]/20 text-[#2EA8FF] font-normal">
                      Verified Client
                    </span>
                  </div>
                  <div className="text-xs text-slate-300">{currentUser.email}</div>
                </div>
              </div>

              <button
                type="button"
                onClick={logout}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-slate-200 text-xs font-semibold transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            </div>

            {/* Navigation Tabs */}
            <div className="flex items-center border-b border-slate-200">
              <button
                onClick={() => setActiveTab('consultations')}
                className={`py-2.5 px-4 font-bold text-xs uppercase tracking-wider transition-colors relative cursor-pointer ${
                  activeTab === 'consultations'
                    ? 'text-[#071A2F] border-b-2 border-[#2EA8FF]'
                    : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                Consultation Requests ({consultations.length})
              </button>
              <button
                onClick={() => setActiveTab('audits')}
                className={`py-2.5 px-4 font-bold text-xs uppercase tracking-wider transition-colors relative cursor-pointer ${
                  activeTab === 'audits'
                    ? 'text-[#071A2F] border-b-2 border-[#2EA8FF]'
                    : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                Saved Forecasts ({audits.length})
              </button>
            </div>

            {/* Content: Consultations */}
            {activeTab === 'consultations' && (
              <div className="space-y-3">
                {consultations.length === 0 ? (
                  <div className="py-10 text-center space-y-3 bg-slate-50 rounded-2xl border border-slate-100">
                    <Calendar className="w-8 h-8 text-slate-300 mx-auto" />
                    <div className="text-sm font-semibold text-slate-700">
                      No consultation requests yet
                    </div>
                    <p className="text-xs text-slate-500 max-w-xs mx-auto">
                      Schedule a complimentary 30-minute strategic session to review your digital
                      pipeline.
                    </p>
                    <button
                      onClick={() => {
                        onClose();
                        onBookConsultation();
                      }}
                      className="inline-flex items-center gap-1.5 py-2 px-4 rounded-xl bg-[#071A2F] text-[#2EA8FF] hover:bg-[#0D2A4A] text-xs font-bold transition-colors cursor-pointer"
                    >
                      <span>Book Free Consultation</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  consultations.map((item) => (
                    <div
                      key={item.id}
                      className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-slate-300 transition-all space-y-2.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono text-slate-400">ID: {item.id}</span>
                        {getStatusBadge(item.status)}
                      </div>

                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                        <div>
                          <div className="font-bold text-sm text-[#071A2F]">
                            {item.company || 'Business Consultation'}
                          </div>
                          <div className="text-xs text-slate-500">
                            Service: <span className="font-semibold text-slate-700">{item.service}</span>
                          </div>
                        </div>
                        <div className="text-[11px] text-slate-400">
                          {new Date(item.createdAt).toLocaleDateString(undefined, {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric',
                          })}
                        </div>
                      </div>

                      {item.businessGoal && (
                        <div className="p-2.5 rounded-xl bg-white border border-slate-200 text-xs text-slate-600">
                          <span className="font-semibold text-[#071A2F]">Goal: </span>
                          {item.businessGoal}
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
            )}

            {/* Content: Saved Audits & Forecasts */}
            {activeTab === 'audits' && (
              <div className="space-y-3">
                {audits.length === 0 ? (
                  <div className="py-10 text-center space-y-3 bg-slate-50 rounded-2xl border border-slate-100">
                    <TrendingUp className="w-8 h-8 text-slate-300 mx-auto" />
                    <div className="text-sm font-semibold text-slate-700">No saved forecasts</div>
                    <p className="text-xs text-slate-500 max-w-xs mx-auto">
                      Use the Growth Forecast Calculator on the homepage to generate and save your
                      marketing ROI roadmap.
                    </p>
                  </div>
                ) : (
                  audits.map((audit) => (
                    <div
                      key={audit.id}
                      className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-slate-300 transition-all space-y-2.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-sm text-[#071A2F]">{audit.title}</span>
                        <button
                          onClick={() => handleDeleteAudit(audit.id)}
                          className="p-1 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                          title="Delete saved forecast"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="grid grid-cols-3 gap-2 p-2.5 rounded-xl bg-white border border-slate-200 text-center">
                        <div>
                          <div className="text-[10px] text-slate-400 uppercase">Target Leads</div>
                          <div className="text-sm font-bold text-[#071A2F]">{audit.targetLeads}/mo</div>
                        </div>
                        <div>
                          <div className="text-[10px] text-slate-400 uppercase">Ad Spend</div>
                          <div className="text-sm font-bold text-[#071A2F]">
                            ${audit.estimatedSpend.toLocaleString()}
                          </div>
                        </div>
                        <div>
                          <div className="text-[10px] text-slate-400 uppercase">Est. Revenue</div>
                          <div className="text-sm font-bold text-emerald-600">
                            ${audit.estimatedRevenue.toLocaleString()}
                          </div>
                        </div>
                      </div>

                      <div className="text-[11px] text-slate-500">
                        Channels: <span className="font-medium text-slate-700">{audit.recommendedChannels}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
