import React, { useState, useEffect } from 'react';
import { ServiceId } from '../types';
import { 
  Phone, 
  Mail, 
  MessageSquare, 
  MessageCircle,
  Send, 
  CheckCircle2, 
  ArrowRight, 
  ExternalLink,
  Sparkles,
  Copy,
  Check
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { createConsultation } from '../services/dataService';

interface ContactSectionProps {
  selectedServicePreset?: ServiceId;
  objectivePreset?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  selectedServicePreset,
  objectivePreset,
}) => {
  const { currentUser } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    businessName: '',
    email: '',
    phone: '',
    service: 'lead-generation' as ServiceId,
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [createdRefId, setCreatedRefId] = useState<string | null>(null);
  const [copiedInfo, setCopiedInfo] = useState<string | null>(null);

  // Auto-fill if user logs in
  useEffect(() => {
    if (currentUser) {
      setFormData((prev) => ({
        ...prev,
        name: prev.name || currentUser.displayName || '',
        email: prev.email || currentUser.email || '',
      }));
    }
  }, [currentUser]);

  // Sync preset if passed from other sections
  useEffect(() => {
    if (selectedServicePreset) {
      setFormData((prev) => ({ ...prev, service: selectedServicePreset }));
    }
  }, [selectedServicePreset]);

  useEffect(() => {
    if (objectivePreset) {
      setFormData((prev) => ({
        ...prev,
        message: prev.message ? prev.message : `Our primary objective is to: ${objectivePreset}.`,
      }));
    }
  }, [objectivePreset]);

  const serviceOptions: { id: ServiceId; label: string }[] = [
    { id: 'google-ads', label: 'Google Ads' },
    { id: 'meta-ads', label: 'Meta Ads' },
    { id: 'lead-generation', label: 'Lead Generation' },
    { id: 'social-media', label: 'Social Media Marketing' },
    { id: 'web-development', label: 'Web Development' },
    { id: 'other', label: 'Other' },
  ];

  // Pre-formatted WhatsApp Message generator
  const getWhatsAppDirectUrl = () => {
    const serviceLabel = serviceOptions.find((s) => s.id === formData.service)?.label || 'Digital Strategy';
    const text = encodeURIComponent(
      `*New Inquiry | LogicSphere Solutions*\n\n` +
      `👤 *Name:* ${formData.name || 'N/A'}\n` +
      `🏢 *Company:* ${formData.businessName || 'N/A'}\n` +
      `📧 *Email:* ${formData.email || 'N/A'}\n` +
      `📞 *Phone:* ${formData.phone || 'N/A'}\n` +
      `🎯 *Service:* ${serviceLabel}\n` +
      `💬 *Message:* ${formData.message || 'I would like to discuss a digital strategy.'}\n\n` +
      `_Sent directly from LogicSphere Website Form_`
    );
    return `https://wa.me/8801618921651?text=${text}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    const waUrl = getWhatsAppDirectUrl();

    // 1. Immediately synchronously trigger window.open on click (bypasses browser pop-up blocker)
    try {
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    } catch (err) {
      console.warn('Sync open error:', err);
    }

    // 2. Persist to Firestore database in background
    createConsultation(
      {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        company: formData.businessName,
        service: formData.service,
        notes: formData.message,
      },
      currentUser?.uid || null
    )
      .then((refId) => {
        if (refId) setCreatedRefId(refId);
      })
      .catch((err) => {
        console.error('Contact inquiry save error:', err);
      })
      .finally(() => {
        setIsSubmitting(false);
        setSubmitted(true);
      });
  };

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopiedInfo(type);
    setTimeout(() => setCopiedInfo(null), 2000);
  };

  return (
    <section id="contact" className="py-24 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#071A2F]/5 border border-[#071A2F]/10 text-xs font-bold uppercase tracking-wider text-[#071A2F] mb-4">
            <span>Contact Section</span>
          </div>

          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#071A2F] tracking-tight mb-4"
            style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
          >
            Let's Start a Conversation
          </h2>

          <p className="text-base sm:text-lg text-slate-600 max-w-xl mx-auto">
            Have a project in mind? Tell us what you're trying to achieve and let's explore how LogicSphere Solutions can help.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Contact Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-8 rounded-3xl bg-[#F7FAFC] border border-slate-200/90 shadow-sm">
              <h3
                className="text-2xl font-bold text-[#071A2F] mb-2"
                style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
              >
                Direct Channels
              </h3>
              <p className="text-sm text-slate-600 mb-8">
                Reach out directly via WhatsApp, call, or email. We respond promptly within business hours.
              </p>

              <div className="space-y-5">
                
                {/* Phone / WhatsApp */}
                <div className="p-4 rounded-2xl bg-white border border-slate-200/80 hover:border-[#2EA8FF]/50 transition-colors flex items-center justify-between group">
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-xl bg-[#25D366]/10 text-[#25D366] flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        Phone / WhatsApp
                      </div>
                      <a
                        href="https://wa.me/8801618921651"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-base font-bold text-[#071A2F] hover:text-[#0070F3] transition-colors"
                      >
                        +880 1618-921651
                      </a>
                    </div>
                  </div>

                  <button
                    onClick={() => copyToClipboard('+8801618921651', 'phone')}
                    className="p-2 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition-colors"
                    title="Copy Phone Number"
                  >
                    {copiedInfo === 'phone' ? (
                      <Check className="w-4 h-4 text-emerald-500" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {/* Email */}
                <div className="p-4 rounded-2xl bg-white border border-slate-200/80 hover:border-[#2EA8FF]/50 transition-colors flex items-center justify-between group">
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-xl bg-blue-50 text-[#0070F3] flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        Email
                      </div>
                      <a
                        href="mailto:shantonomitra@gmail.com"
                        className="text-base font-bold text-[#071A2F] hover:text-[#0070F3] transition-colors break-all"
                      >
                        shantonomitra@gmail.com
                      </a>
                    </div>
                  </div>

                  <button
                    onClick={() => copyToClipboard('shantonomitra@gmail.com', 'email')}
                    className="p-2 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition-colors"
                    title="Copy Email"
                  >
                    {copiedInfo === 'email' ? (
                      <Check className="w-4 h-4 text-emerald-500" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {/* Messenger */}
                <div className="p-4 rounded-2xl bg-white border border-slate-200/80 hover:border-[#2EA8FF]/50 transition-colors flex items-center justify-between group">
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                      <MessageSquare className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        Messenger
                      </div>
                      <a
                        href="https://m.me/logicspheresolutions"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-base font-bold text-[#071A2F] hover:text-indigo-600 transition-colors"
                      >
                        LogicSphere Solutions
                      </a>
                    </div>
                  </div>

                  <a
                    href="https://m.me/logicspheresolutions"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition-colors"
                    title="Open Messenger"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>

              </div>

              {/* Consultation Note */}
              <div className="mt-8 pt-6 border-t border-slate-200/80">
                <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 bg-emerald-50 p-3 rounded-xl border border-emerald-200/60">
                  <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
                  <span>Free 30-minute discovery call • No sales pressure</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-3xl bg-[#F7FAFC] border border-slate-200/90 shadow-sm relative">
              
              {submitted ? (
                <div className="py-12 text-center space-y-5 animate-in zoom-in-95 duration-300">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                    <MessageCircle className="w-8 h-8 text-[#25D366] fill-[#25D366]" />
                  </div>

                  <h3
                    className="text-2xl sm:text-3xl font-bold text-[#071A2F]"
                    style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
                  >
                    Inquiry Directed to WhatsApp!
                  </h3>

                  <p className="text-slate-600 max-w-md mx-auto text-base">
                    Thank you, <strong>{formData.name || 'Partner'}</strong>! Your inquiry details have been formatted and directed straight to Shantono Mitra's WhatsApp (<strong>+8801618921651</strong>).
                  </p>

                  <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <a
                      href={getWhatsAppDirectUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-white bg-[#25D366] hover:bg-[#20ba59] shadow-lg shadow-emerald-500/30 transition-all text-sm"
                    >
                      <MessageCircle className="w-5 h-5 fill-white text-[#25D366]" />
                      <span>Open WhatsApp Chat Now</span>
                    </a>

                    <button
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({
                          name: '',
                          businessName: '',
                          email: '',
                          phone: '',
                          service: 'lead-generation',
                          message: '',
                        });
                      }}
                      className="w-full sm:w-auto px-6 py-3.5 rounded-xl font-semibold text-slate-700 bg-white hover:bg-slate-100 border border-slate-200 transition-colors text-sm"
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  
                  {/* Name & Business Name */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                        Your Name <span className="text-rose-500">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Alex Johnson"
                        className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-[#071A2F] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2EA8FF] focus:border-transparent text-sm transition-all"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-business" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                        Business Name <span className="text-rose-500">*</span>
                      </label>
                      <input
                        id="contact-business"
                        type="text"
                        required
                        value={formData.businessName}
                        onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                        placeholder="e.g. Apex Health Clinic"
                        className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-[#071A2F] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2EA8FF] focus:border-transparent text-sm transition-all"
                      />
                    </div>
                  </div>

                  {/* Email & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                        Email Address <span className="text-rose-500">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="alex@business.com"
                        className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-[#071A2F] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2EA8FF] focus:border-transparent text-sm transition-all"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-phone" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                        Phone / WhatsApp <span className="text-rose-500">*</span>
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+880 1..."
                        className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-[#071A2F] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2EA8FF] focus:border-transparent text-sm transition-all"
                      />
                    </div>
                  </div>

                  {/* Service Selection */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2.5">
                      What service are you interested in?
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                      {serviceOptions.map((opt) => {
                        const isChecked = formData.service === opt.id;
                        return (
                          <button
                            type="button"
                            key={opt.id}
                            onClick={() => setFormData({ ...formData, service: opt.id })}
                            className={`p-3 rounded-xl text-xs font-bold text-left transition-all flex items-center justify-between cursor-pointer ${
                              isChecked
                                ? 'bg-[#071A2F] text-white ring-2 ring-[#2EA8FF] shadow-sm'
                                : 'bg-white border border-slate-200 text-slate-700 hover:border-slate-300'
                            }`}
                          >
                            <span>{opt.label}</span>
                            <span
                              className={`w-3.5 h-3.5 rounded-full flex items-center justify-center text-[9px] ${
                                isChecked ? 'bg-[#2EA8FF] text-[#071A2F]' : 'border border-slate-300'
                              }`}
                            >
                              {isChecked ? '✓' : ''}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Tell us about your business / project */}
                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                      Tell us about your business / project <span className="text-rose-500">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Briefly describe what you're selling, your target audience, current marketing channels, or specific goals..."
                      className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-[#071A2F] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2EA8FF] focus:border-transparent text-sm transition-all resize-y"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      id="submit-inquiry-btn"
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full inline-flex items-center justify-center gap-2.5 py-4 px-6 rounded-xl font-bold text-white bg-[#25D366] hover:bg-[#20ba59] shadow-lg shadow-emerald-600/25 hover:shadow-emerald-600/40 transition-all text-base disabled:opacity-70 cursor-pointer"
                    >
                      {isSubmitting ? (
                        <span>Redirecting to WhatsApp...</span>
                      ) : (
                        <>
                          <MessageCircle className="w-5 h-5 fill-white text-[#25D366]" />
                          <span>Send Inquiry to WhatsApp (+8801618921651)</span>
                          <ArrowRight className="w-5 h-5" />
                        </>
                      )}
                    </button>
                  </div>

                  <div className="text-center">
                    <span className="text-xs text-slate-500 font-medium">
                      Instant response &bull; Direct conversation with Shantono Mitra
                    </span>
                  </div>

                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
