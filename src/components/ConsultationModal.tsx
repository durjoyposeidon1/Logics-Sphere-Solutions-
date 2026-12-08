import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import { X, ArrowRight, MessageCircle, Sparkles, CheckCircle2, Check } from 'lucide-react';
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
  const { currentUser, signInWithGoogle, ensureAuth } = useAuth();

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

  // Reset submitted state when reopened & initialize auth for optional Google auto-fill
  useEffect(() => {
    if (isOpen) {
      ensureAuth();
      setSubmitted(false);
      setCreatedId(null);
    }
  }, [isOpen, ensureAuth]);

  const serviceOptions: { id: ServiceId; label: string }[] = [
    { id: 'google-ads', label: 'Google Ads' },
    { id: 'meta-ads', label: 'Meta Ads' },
    { id: 'lead-generation', label: 'Lead Generation' },
    { id: 'web-development', label: 'Web Development' },
    { id: 'software-development', label: 'Software Development & ERP/POS' },
    { id: 'seo', label: 'SEO & Organic Search' },
    { id: 'social-media', label: 'Social Media' },
    { id: 'other', label: 'Full Custom Strategy' },
  ];

  const getDirectWhatsAppUrl = () => {
    const serviceName = serviceOptions.find((s) => s.id === formData.service)?.label || 'Digital Strategy';
    const text = encodeURIComponent(
      `*New Inquiry | LogicSphere Solutions*\n\n` +
      `👤 *Name:* ${formData.name || 'N/A'}\n` +
      `🏢 *Company:* ${formData.businessName || 'N/A'}\n` +
      `📞 *Phone / WhatsApp:* ${formData.phone || 'N/A'}\n` +
      `📧 *Email:* ${formData.email || 'N/A'}\n` +
      `🎯 *Service Interested:* ${serviceName}\n` +
      `💬 *Inquiry Details:* ${formData.primaryGoal || 'I would like to discuss digital growth solutions.'}\n\n` +
      `_Sent directly from LogicSphere Website WhatsApp Inquiry Form_`
    );
    return `https://wa.me/8801618921651?text=${text}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    const waUrl = getDirectWhatsAppUrl();

    // 1. Immediately open WhatsApp in direct click handler
    try {
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    } catch (err) {
      console.warn('Sync open error:', err);
    }

    // 2. Persist to Firestore in the background
    createConsultation(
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
    )
      .then((consultationId) => {
        if (consultationId) setCreatedId(consultationId);
      })
      .catch((err) => {
        console.error('Failed to save consultation to Firestore:', err);
      })
      .finally(() => {
        setIsSubmitting(false);
        setSubmitted(true);
        onSuccessSubmit();
      });
  };

  // Framer Motion Animation Variants
  const backdropVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.25 } },
    exit: { opacity: 0, transition: { duration: 0.2 } },
  };

  const modalVariants: Variants = {
    hidden: { opacity: 0, scale: 0.94, y: 16 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        type: 'spring',
        damping: 26,
        stiffness: 320,
      },
    },
    exit: {
      opacity: 0,
      scale: 0.95,
      y: 12,
      transition: { duration: 0.2 },
    },
  };

  const formContainerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.08,
      },
    },
  };

  const fieldItemVariants: Variants = {
    hidden: { opacity: 0, y: 12 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.32,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="consultation-modal-backdrop"
          variants={backdropVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            key="consultation-modal-card"
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 p-6 sm:p-8 max-h-[92vh] overflow-y-auto"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
              aria-label="Close inquiry modal"
            >
              <X className="w-5 h-5" />
            </button>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ type: 'spring', damping: 20, stiffness: 280 }}
                className="py-6 text-center space-y-4"
              >
                <div className="w-16 h-16 rounded-full bg-emerald-100 border-2 border-emerald-400 text-emerald-600 flex items-center justify-center mx-auto shadow-md shadow-emerald-500/20">
                  <CheckCircle2 className="w-9 h-9 text-emerald-600" />
                </div>

                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-700 uppercase tracking-wider">
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Successfully Submitted</span>
                </div>

                <h3
                  className="text-2xl font-bold text-[#071A2F]"
                  style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
                >
                  Inquiry Received &amp; Forwarded!
                </h3>

                {createdId && (
                  <div className="inline-block px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-xs font-mono text-slate-700">
                    Inquiry Ref: <span className="font-bold text-[#071A2F]">{createdId}</span>
                  </div>
                )}

                <p className="text-slate-600 text-sm max-w-sm mx-auto leading-relaxed">
                  Thank you! Your project details have been saved and routed directly to Shantono Mitra on WhatsApp (<strong>+880 1618-921651</strong>).
                </p>

                <div className="pt-3 flex flex-col gap-2.5">
                  <a
                    href={getDirectWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 py-3.5 px-6 rounded-xl font-bold text-white bg-[#25D366] hover:bg-[#20ba59] shadow-xl shadow-emerald-500/25 transition-all text-base cursor-pointer"
                  >
                    <MessageCircle className="w-5 h-5 fill-white text-[#25D366]" />
                    <span>Open WhatsApp Chat</span>
                  </a>

                  <button
                    onClick={onClose}
                    className="py-2.5 px-4 rounded-xl font-semibold text-slate-600 hover:bg-slate-100 transition-colors text-sm cursor-pointer"
                  >
                    Close Window
                  </button>
                </div>
              </motion.div>
            ) : (
              <div>
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className="flex items-center gap-3 mb-2"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#25D366] text-white flex items-center justify-center shadow-md shadow-emerald-500/20">
                    <MessageCircle className="w-6 h-6 fill-white text-[#25D366]" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider">
                      Direct WhatsApp Inquiry
                    </span>
                    <h3
                      className="text-2xl font-bold text-[#071A2F]"
                      style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
                    >
                      Send Inquiry via WhatsApp
                    </h3>
                  </div>
                </motion.div>

                <p className="text-xs sm:text-sm text-slate-500 mb-4">
                  Submit your project details below to chat directly with Shantono Mitra (+880 1618-921651).
                </p>

                {/* Quick Auth Info / Google Fill */}
                {currentUser ? (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25, delay: 0.05 }}
                    className="mb-4 p-2.5 rounded-xl bg-sky-50 border border-sky-100 flex items-center justify-between text-xs text-sky-900"
                  >
                    <span className="flex items-center gap-1.5 truncate">
                      <span className="w-2 h-2 rounded-full bg-emerald-500" />
                      Logged in as <strong className="font-semibold">{currentUser.email}</strong>
                    </span>
                    <span className="text-[11px] text-sky-600">Auto-filled</span>
                  </motion.div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25, delay: 0.05 }}
                    className="mb-4 p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between"
                  >
                    <span className="text-xs text-slate-600 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-[#2EA8FF]" />
                      Have a Google account?
                    </span>
                    <button
                      type="button"
                      onClick={() => signInWithGoogle()}
                      className="text-xs font-bold text-[#0070F3] hover:underline cursor-pointer"
                    >
                      Auto-fill with Google
                    </button>
                  </motion.div>
                )}

                {/* Form with Staggered Field Entrance Animations */}
                <motion.form
                  variants={formContainerVariants}
                  initial="hidden"
                  animate="visible"
                  onSubmit={handleSubmit}
                  className="space-y-4"
                >
                  {/* Field 1: Full Name */}
                  <motion.div variants={fieldItemVariants}>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Your Full Name <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Alex Johnson"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-[#071A2F] text-sm focus:outline-none focus:ring-2 focus:ring-[#2EA8FF] transition-all"
                    />
                  </motion.div>

                  {/* Field 2: Business / Company Name */}
                  <motion.div variants={fieldItemVariants}>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Business / Company Name <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.businessName}
                      onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                      placeholder="e.g. Apex Health Clinic"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-[#071A2F] text-sm focus:outline-none focus:ring-2 focus:ring-[#2EA8FF] transition-all"
                    />
                  </motion.div>

                  {/* Field 3: Phone & Email Grid */}
                  <motion.div variants={fieldItemVariants} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                        Phone / WhatsApp <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+880 1..."
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-[#071A2F] text-sm focus:outline-none focus:ring-2 focus:ring-[#2EA8FF] transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                        Email Address <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="name@company.com"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-[#071A2F] text-sm focus:outline-none focus:ring-2 focus:ring-[#2EA8FF] transition-all"
                      />
                    </div>
                  </motion.div>

                  {/* Field 4: Service of Interest */}
                  <motion.div variants={fieldItemVariants}>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Service Interested In
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {serviceOptions.map((opt) => (
                        <button
                          type="button"
                          key={opt.id}
                          onClick={() => setFormData({ ...formData, service: opt.id })}
                          className={`p-2.5 rounded-xl text-xs font-semibold text-center transition-all cursor-pointer ${
                            formData.service === opt.id
                              ? 'bg-[#071A2F] text-white shadow-sm ring-2 ring-[#2EA8FF]'
                              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </motion.div>

                  {/* Field 5: Message / Inquiry Details */}
                  <motion.div variants={fieldItemVariants}>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Tell us about your project / inquiry <span className="text-rose-500">*</span>
                    </label>
                    <textarea
                      rows={3}
                      required
                      value={formData.primaryGoal}
                      onChange={(e) => setFormData({ ...formData, primaryGoal: e.target.value })}
                      placeholder="Describe your business goals, target audience, or specific requirements..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-[#071A2F] text-sm focus:outline-none focus:ring-2 focus:ring-[#2EA8FF] transition-all"
                    />
                  </motion.div>

                  {/* Field 6: Submit Button */}
                  <motion.div variants={fieldItemVariants} className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full inline-flex items-center justify-center gap-2.5 py-4 px-6 rounded-xl font-bold text-white bg-[#25D366] hover:bg-[#20ba59] shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 transition-all text-base disabled:opacity-70 cursor-pointer active:scale-[0.99]"
                    >
                      <MessageCircle className="w-5 h-5 fill-white text-[#25D366]" />
                      <span>Send Inquiry to WhatsApp (+8801618921651)</span>
                      <ArrowRight className="w-5 h-5" />
                    </button>
                  </motion.div>

                  {/* Field 7: Footer Note */}
                  <motion.div variants={fieldItemVariants} className="text-center pt-1">
                    <span className="text-xs text-slate-500 font-medium">
                      Direct WhatsApp conversation &bull; Fast response from Shantono Mitra
                    </span>
                  </motion.div>
                </motion.form>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
