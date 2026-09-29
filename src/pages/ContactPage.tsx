import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ContactSection } from '../components/ContactSection';
import { ServiceId } from '../types';
import {
  ChevronRight,
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  HelpCircle,
  ChevronDown,
  Sparkles,
  ShieldCheck,
  Calendar
} from 'lucide-react';

interface ContactPageProps {
  onOpenConsultation: () => void;
  onOpenClientPortal: () => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  onOpenConsultation,
  onOpenClientPortal,
}) => {
  const [searchParams] = useSearchParams();
  const serviceParam = (searchParams.get('service') as ServiceId) || 'lead-generation';
  const objectiveParam = searchParams.get('objective') || '';

  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: 'How quickly can our ad campaigns and lead funnels go live?',
      a: 'Typically, campaigns go live within 5 to 7 business days. This gives us adequate time to conduct a thorough competitor intelligence audit, write conversion-engineered ad copy, build dedicated landing pages, and set up server-side conversion tracking telemetry.',
    },
    {
      q: 'What is the recommended minimum monthly ad spend to see results?',
      a: 'We usually recommend a minimum ad spend of $1,000 to $1,500/month for local businesses or clinics, and $3,000+/month for regional real estate, e-commerce, or B2B campaigns. This ensures enough conversion data for algorithmic optimization in the first 14 days.',
    },
    {
      q: 'Do I own my ad accounts and landing pages, or does the agency?',
      a: 'You retain 100% full ownership of all ad accounts, custom domains, tracking pixels, and creative assets. We never hold your client data or ad accounts hostage.',
    },
    {
      q: 'How do you filter tire-kickers and ensure leads are qualified?',
      a: 'We don’t use generic single-click lead forms. We build multi-step qualification surveys that filter leads by budget, readiness to purchase, location, and decision timeline before routing them directly to your CRM, WhatsApp, or calendar.',
    },
    {
      q: 'What reporting and transparency do you provide?',
      a: 'You receive weekly video/performance summaries, 24/7 access to your live Looker Studio reporting dashboard, and real-time updates inside your LogicSphere Client Hub.',
    },
    {
      q: 'Can we schedule a 1-on-1 strategy call with Shantono Mitra before deciding?',
      a: 'Yes, absolutely. Every prospective engagement begins with a free 30-minute founder growth consultation with Shantono Mitra to review your current bottlenecks and verify if our system is the right fit.',
    },
  ];

  return (
    <div className="pt-24 pb-20 bg-[#F7FAFC] text-[#0B1726]">
      
      {/* 1. Header Banner */}
      <section className="bg-[#071A2F] text-white py-16 lg:py-20 border-b border-[#0D2A4A] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#2EA8FF]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <nav className="flex items-center gap-2 text-xs text-slate-400 mb-6 font-medium">
            <Link to="/" className="hover:text-[#2EA8FF] transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
            <span className="text-[#2EA8FF]">Contact & Consultation</span>
          </nav>

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2EA8FF]/10 border border-[#2EA8FF]/30 text-xs font-bold text-[#2EA8FF] uppercase tracking-wider mb-4">
              <Calendar className="w-3.5 h-3.5" />
              <span>Direct Strategy Engagement</span>
            </div>

            <h1
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-5"
              style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
            >
              Let's Discuss Your Growth Strategy.
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-6">
              Connect directly with our leadership team. Whether you need a full-funnel lead generation setup, an audit of underperforming Google Ads, or custom web engineering, we are ready to help.
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-300">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Response Time: Under 4 Business Hours</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#2EA8FF]" />
                <span>Zero Obligation Strategic Consultation</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. Embedded Real-Time Firestore Contact Section */}
      <ContactSection
        selectedServicePreset={serviceParam}
        objectivePreset={objectiveParam}
        onOpenClientPortal={onOpenClientPortal}
      />

      {/* 3. Direct Contact Channels Cards */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-blue-50 text-[#0070F3] flex items-center justify-center shrink-0">
              <Mail className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs text-slate-400 font-bold uppercase tracking-wider block">Official Inquiries</span>
              <a
                href="mailto:Shantonu.mitra9@gmail.com"
                className="text-base font-bold text-[#071A2F] hover:text-[#0070F3] transition-colors block mt-1"
              >
                Shantonu.mitra9@gmail.com
              </a>
              <span className="text-xs text-slate-500 mt-1 block">Monitored directly by Founder & CEO</span>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-[#25D366] flex items-center justify-center shrink-0">
              <MessageCircle className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs text-slate-400 font-bold uppercase tracking-wider block">WhatsApp & Calling</span>
              <a
                href="https://wa.me/8801618921651"
                target="_blank"
                rel="noopener noreferrer"
                className="text-base font-bold text-[#071A2F] hover:text-emerald-600 transition-colors block mt-1"
              >
                +880 1618-921651
              </a>
              <span className="text-xs text-slate-500 mt-1 block">Instant chat & priority support</span>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs text-slate-400 font-bold uppercase tracking-wider block">Operating Hours</span>
              <div className="text-base font-bold text-[#071A2F] mt-1">
                Mon – Sat: 9:00 AM – 8:00 PM
              </div>
              <span className="text-xs text-slate-500 mt-1 block">Client support across global timezones</span>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Frequently Asked Questions (FAQ) Accordion */}
      <section className="py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#071A2F]/5 border border-[#071A2F]/10 text-xs font-bold uppercase tracking-wider text-[#071A2F] mb-3">
            <HelpCircle className="w-3.5 h-3.5 text-[#0070F3]" />
            <span>Frequently Asked Questions</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#071A2F] tracking-tight">
            Common Inquiries Before Getting Started
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-[#071A2F] hover:text-[#0070F3] transition-colors cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 transition-transform duration-200 shrink-0 ${
                      isOpen ? 'transform rotate-180 text-[#0070F3]' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3 animate-in fade-in duration-200">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
};
