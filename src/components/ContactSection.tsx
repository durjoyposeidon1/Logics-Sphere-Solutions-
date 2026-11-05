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
    { id: 'web-development', label: 'Web Development' },
    { id: 'software-development', label: 'Software Development & ERP/POS' },
    { id: 'seo', label: 'SEO & Organic Growth' },
    { id: 'social-media', label: 'Social Media Marketing' },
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
    <section id="contact" className="py-24 bg-transparent border-b border-white/10 text-white relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#2EA8FF]/15 border border-[#2EA8FF]/30 text-xs font-bold uppercase tracking-wider text-[#2EA8FF] mb-4">
            <span>Contact Section</span>
          </div>

          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4 drop-shadow-md"
            style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
          >
            Let's Start a Conversation
          </h2>

          <p className="text-base sm:text-lg text-slate-200 max-w-xl mx-auto drop-shadow-sm">
            Have a project in mind? Tell us what you're trying to achieve and let's explore how LogicSphere Solutions can help.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Contact Info (Transparent over Video) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-8 rounded-3xl bg-transparent border border-white/15 text-white">
              <h3
                className="text-2xl font-bold text-white mb-2 drop-shadow-sm"
                style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
              >
                Direct Channels
              </h3>
              <p className="text-sm text-slate-200 mb-8 drop-shadow-sm">
                Reach out directly via WhatsApp, call, or email. We respond promptly within business hours.
              </p>

              <div className="space-y-5">
                
                {/* Phone / WhatsApp */}
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-[#2EA8FF]/50 transition-colors flex items-center justify-between group">
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-xl bg-[#25D366]/20 text-[#25D366] flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-slate-300">
                        Phone / WhatsApp
                      </div>
                      <a
                        href="https://wa.me/8801618921651"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-base font-bold text-white hover:text-[#2EA8FF] transition-colors"
                      >
                        +880 1618-921651
                      </a>
                    </div>
                  </div>

                  <button
                    onClick={() => copyToClipboard('+8801618921651', 'phone')}
                    className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-white/10 transition-colors"
                    title="Copy Phone Number"
                  >
                    {copiedInfo === 'phone' ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {/* Email */}
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-[#2EA8FF]/50 transition-colors flex items-center justify-between group">
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-xl bg-[#2EA8FF]/20 text-[#2EA8FF] flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        Email
                      </div>
                      <a
                        href="mailto:shantonomitra@gmail.com"
                        className="text-base font-bold text-white hover:text-[#2EA8FF] transition-colors break-all"
                      >
                        shantonomitra@gmail.com
                      </a>
                    </div>
                  </div>

                  <button
                    onClick={() => copyToClipboard('shantonomitra@gmail.com', 'email')}
                    className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-white/10 transition-colors"
                    title="Copy Email"
                  >
                    {copiedInfo === 'email' ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {/* WhatsApp Chat Button */}
                <div className="p-4 rounded-2xl bg-white/5 border border-[#25D366]/40 flex items-center justify-between group">
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-xl bg-[#25D366] text-white flex items-center justify-center shrink-0 shadow-md">
                      <MessageCircle className="w-6 h-6 fill-white" />
                    </div>
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                        Direct Fast Response
                      </div>
                      <div className="text-sm font-bold text-white">
                        Chat on WhatsApp
                      </div>
                    </div>
                  </div>

                  <a
                    href="https://wa.me/8801618921651?text=Hi%20LogicSphere%20Solutions,%20I%20have%20an%20inquiry%20regarding%20digital%20marketing%20services."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-xs transition-colors"
                  >
                    <span>Chat</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>

                {/* Messenger */}
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-[#2EA8FF]/50 transition-colors flex items-center justify-between group">
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center shrink-0">
                      <MessageSquare className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-slate-300">
                        Messenger
                      </div>
                      <a
                        href="https://m.me/logicspheresolutions"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-base font-bold text-white hover:text-indigo-400 transition-colors"
                      >
                        LogicSphere Solutions
                      </a>
                    </div>
                  </div>

                  <a
                    href="https://m.me/logicspheresolutions"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-white/10 transition-colors"
                    title="Open Messenger"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>

              </div>

              {/* Consultation Note */}
              <div className="mt-8 pt-6 border-t border-white/10">
                <div className="flex items-center gap-2 text-xs font-semibold text-emerald-300 bg-white/5 p-3 rounded-xl border border-emerald-500/30">
                  <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
                  <span>Free 30-minute discovery call • No sales pressure</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Inquiry Form (Transparent over Background Video) */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-3xl bg-transparent border border-white/15 relative text-white">
              
              {submitted ? (
                <div className="py-10 text-center space-y-5 animate-in zoom-in-95 duration-300">
                  <div className="w-20 h-20 rounded-full bg-emerald-500/20 border-2 border-emerald-400 text-emerald-400 flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/30">
                    <CheckCircle2 className="w-10 h-10 text-emerald-400" />
                  </div>

                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-xs font-bold text-emerald-300 uppercase tracking-wider">
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span>সফলভাবে জমা হয়েছে • Inquiry Submitted Successfully</span>
                  </div>

                  <h3
                    className="text-2xl sm:text-3xl font-bold text-white tracking-tight drop-shadow-sm"
                    style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
                  >
                    Inquiry Received & Directed to WhatsApp!
                  </h3>

                  {createdRefId && (
                    <div className="inline-block px-3.5 py-1.5 rounded-xl bg-white/10 border border-white/20 text-xs font-mono text-emerald-300">
                      Tracking Reference ID: <span className="font-bold text-white">{createdRefId}</span>
                    </div>
                  )}

                  <p className="text-slate-200 max-w-md mx-auto text-sm sm:text-base leading-relaxed drop-shadow-sm">
                    ধন্যবাদ, <strong>{formData.name || 'Partner'}</strong>! আপনার তথ্য ডেটাবেসে সংরক্ষিত হয়েছে এবং শান্তনু মিত্রের হোয়াটসঅ্যাপে (<strong>+8801618921651</strong>) পাঠানো হয়েছে।
                  </p>

                  <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <a
                      href={getWhatsAppDirectUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-white bg-[#25D366] hover:bg-[#20ba59] shadow-lg shadow-emerald-500/30 transition-all text-sm cursor-pointer"
                    >
                      <MessageCircle className="w-5 h-5 fill-white text-[#25D366]" />
                      <span>Open WhatsApp Chat (হোয়াটসঅ্যাপে চ্যাট খুলুন)</span>
                    </a>

                    <button
                      type="button"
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
                      className="w-full sm:w-auto px-6 py-3.5 rounded-xl font-semibold text-slate-200 bg-white/10 hover:bg-white/20 border border-white/20 transition-colors text-sm cursor-pointer"
                    >
                      Send Another Inquiry (আরেকটি বার্তা পাঠান)
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  
                  {/* Name & Business Name */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                        Your Name <span className="text-rose-400">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Alex Johnson"
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/20 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2EA8FF] focus:border-transparent text-sm transition-all"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-business" className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                        Business Name <span className="text-rose-400">*</span>
                      </label>
                      <input
                        id="contact-business"
                        type="text"
                        required
                        value={formData.businessName}
                        onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                        placeholder="e.g. Apex Health Clinic"
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/20 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2EA8FF] focus:border-transparent text-sm transition-all"
                      />
                    </div>
                  </div>

                  {/* Email & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                        Email Address <span className="text-rose-400">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="alex@business.com"
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/20 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2EA8FF] focus:border-transparent text-sm transition-all"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-phone" className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                        Phone / WhatsApp <span className="text-rose-400">*</span>
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+880 1..."
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/20 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2EA8FF] focus:border-transparent text-sm transition-all"
                      />
                    </div>
                  </div>

                  {/* Service Selection */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2.5">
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
                                ? 'bg-[#2EA8FF] text-[#071A2F] ring-2 ring-white shadow-sm'
                                : 'bg-white/5 border border-white/10 text-slate-200 hover:border-[#2EA8FF]/40'
                            }`}
                          >
                            <span>{opt.label}</span>
                            <span
                              className={`w-3.5 h-3.5 rounded-full flex items-center justify-center text-[9px] ${
                                isChecked ? 'bg-[#071A2F] text-white' : 'border border-slate-500'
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
                    <label htmlFor="contact-message" className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                      Tell us about your business / project <span className="text-rose-400">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Briefly describe what you're selling, your target audience, current marketing channels, or specific goals..."
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/20 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2EA8FF] focus:border-transparent text-sm transition-all resize-y"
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
