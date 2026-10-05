import React, { useState, useEffect } from 'react';
import { X, Calendar, ArrowRight, CheckCircle2, MessageSquare, MessageCircle, Phone, Sparkles } from 'lucide-react';
import { ServiceId } from '../types';
import { useAuth } from '../contexts/AuthContext';
import { createConsultation } from '../services/dataService';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccessSubmit: () => void;
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({
  isOpen,
  onClose,
  onSuccessSubmit,
}) => {
  const { currentUser, signInWithGoogle } = useAuth();

  const [formData, setFormData] = useState({
    name: '',
    businessName: '',
    email: '',
    phone: '',
    preferredChannel: 'WhatsApp' as 'WhatsApp' | 'Phone Call' | 'Google Meet',
    service: 'lead-generation' as ServiceId,
    primaryGoal: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [createdId, setCreatedId] = useState<string | null>(null);

  // Autofill name and email if user is authenticated
  useEffect(() => {
    if (currentUser) {
      setFormData((prev) => ({
        ...prev,
        name: prev.name || currentUser.displayName || '',
        email: prev.email || currentUser.email || '',
      }));
    }
  }, [currentUser]);

  if (!isOpen) return null;

  const getDirectWhatsAppUrl = () => {
    const text = encodeURIComponent(
      `*Free Consultation Request | LogicSphere Solutions*\n\n` +
      `👤 *Name:* ${formData.name || 'Business Leader'}\n` +
      `🏢 *Company:* ${formData.businessName || 'Business'}\n` +
      `📧 *Email:* ${formData.email || 'N/A'}\n` +
      `📞 *Phone:* ${formData.phone || 'N/A'}\n` +
      `🎯 *Focus / Goal:* ${formData.primaryGoal || 'Digital Marketing Strategy'}\n` +
      `📅 *Preferred Meeting:* ${formData.preferredChannel}\n\n` +
      `_Sent directly from LogicSphere Consultation Modal_`
    );
    return `https://wa.me/8801618921651?text=${text}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    const waUrl = getDirectWhatsAppUrl();

    try {
      const consultationId = await createConsultation(
        {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          company: formData.businessName,
          service: formData.service,
          businessGoal: formData.primaryGoal,
          notes: `Preferred Channel: ${formData.preferredChannel}`,
        },
        currentUser?.uid || null
      );
      setCreatedId(consultationId);
    } catch (err) {
      console.error('Failed to save consultation to Firestore:', err);
    } finally {
      setIsSubmitting(false);
      setSubmitted(true);
      onSuccessSubmit();
      // Automatically open WhatsApp chat with prefilled details
      try {
        window.open(waUrl, '_blank', 'noopener,noreferrer');
      } catch (err) {
        console.warn('Pop-up blocked:', err);
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 p-6 sm:p-8 max-h-[92vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
          aria-label="Close consultation modal"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <MessageCircle className="w-8 h-8 text-[#25D366] fill-[#25D366]" />
            </div>

            <h3
              className="text-2xl font-bold text-[#071A2F]"
              style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
            >
              Consultation Sent to WhatsApp!
            </h3>

            {createdId && (
              <div className="inline-block px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-xs font-mono text-slate-600">
                Tracking ID: <span className="font-bold text-[#071A2F]">{createdId}</span>
              </div>
            )}

            <p className="text-slate-600 text-sm max-w-sm mx-auto leading-relaxed">
              Your inquiry has been compiled and redirected to Shantono Mitra's WhatsApp (<strong>+8801618921651</strong>).
            </p>

            <div className="pt-4 flex flex-col gap-2.5">
              <a
                href={getDirectWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl font-bold text-white bg-[#25D366] hover:bg-[#20ba59] shadow-lg shadow-emerald-500/20 transition-colors"
              >
                <MessageCircle className="w-4 h-4 fill-white text-[#25D366]" />
                <span>Open WhatsApp Chat Now</span>
              </a>

              <button
                onClick={onClose}
                className="py-2.5 px-4 rounded-xl font-semibold text-slate-600 hover:bg-slate-100 transition-colors text-sm"
              >
                Close
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl bg-[#071A2F] text-[#2EA8FF] flex items-center justify-center">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-bold text-[#0070F3] uppercase tracking-wider">
                  Complimentary 30-Min Session
                </span>
                <h3
                  className="text-2xl font-bold text-[#071A2F]"
                  style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
                >
                  Book a Free Consultation
                </h3>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-500 mb-4">
              No commitment. We will analyze your current digital pipeline and suggest high-ROI strategic improvements.
            </p>

            {/* Quick Auth Info / Google Fill */}
            {currentUser ? (
              <div className="mb-4 p-2.5 rounded-xl bg-sky-50 border border-sky-100 flex items-center justify-between text-xs text-sky-900">
                <span className="flex items-center gap-1.5 truncate">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  Logged in as <strong className="font-semibold">{currentUser.email}</strong>
                </span>
                <span className="text-[11px] text-sky-600">Auto-saved to your Hub</span>
              </div>
            ) : (
              <div className="mb-4 p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                <span className="text-xs text-slate-600 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#2EA8FF]" />
                  Have a Google account?
                </span>
                <button
                  type="button"
                  onClick={() => signInWithGoogle()}
                  className="text-xs font-bold text-[#0070F3] hover:underline"
                >
                  Sign in with Google
                </button>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Your Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Robin Sharma"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-[#071A2F] text-sm focus:outline-none focus:ring-2 focus:ring-[#2EA8FF]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Business Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.businessName}
                  onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                  placeholder="e.g. Horizon Tech"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-[#071A2F] text-sm focus:outline-none focus:ring-2 focus:ring-[#2EA8FF]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@company.com"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-[#071A2F] text-sm focus:outline-none focus:ring-2 focus:ring-[#2EA8FF]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+880 1..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-[#071A2F] text-sm focus:outline-none focus:ring-2 focus:ring-[#2EA8FF]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Preferred Channel
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(['WhatsApp', 'Phone Call', 'Google Meet'] as const).map((channel) => (
                    <button
                      type="button"
                      key={channel}
                      onClick={() => setFormData({ ...formData, preferredChannel: channel })}
                      className={`py-2 px-2 rounded-xl text-xs font-semibold text-center transition-all ${
                        formData.preferredChannel === channel
                          ? 'bg-[#071A2F] text-white'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {channel}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Main Goal or Challenge
                </label>
                <textarea
                  rows={3}
                  value={formData.primaryGoal}
                  onChange={(e) => setFormData({ ...formData, primaryGoal: e.target.value })}
                  placeholder="e.g. Generate 25+ qualified customer inquiries monthly..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-[#071A2F] text-sm focus:outline-none focus:ring-2 focus:ring-[#2EA8FF]"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-bold text-white bg-[#25D366] hover:bg-[#20ba59] shadow-lg shadow-emerald-500/25 transition-all text-sm disabled:opacity-70 cursor-pointer"
                >
                  {isSubmitting ? (
                    <span>Opening WhatsApp...</span>
                  ) : (
                    <>
                      <MessageCircle className="w-4 h-4 fill-white text-[#25D366]" />
                      <span>Send Request to WhatsApp (+8801618921651)</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>

              <div className="text-center pt-1">
                <span className="text-xs text-slate-500 font-medium">
                  Instant direct message to Shantono Mitra
                </span>
              </div>
            </form>
          </div>
        )}

      </div>
    </div>
  );
};
