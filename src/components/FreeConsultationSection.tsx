import React from 'react';
import { ArrowRight, MessageCircle, Calendar, ShieldCheck, Sparkles } from 'lucide-react';

interface FreeConsultationSectionProps {
  onBookConsultation: () => void;
  onMessageUs: () => void;
}

export const FreeConsultationSection: React.FC<FreeConsultationSectionProps> = ({
  onBookConsultation,
  onMessageUs,
}) => {
  return (
    <section id="consultation" className="py-24 bg-transparent border-b border-white/10 text-white relative overflow-hidden z-10">
      {/* Decorative Light Rays & Subtle Grid */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute top-0 right-1/4 w-[32rem] h-[32rem] bg-[#2EA8FF]/15 rounded-full blur-[100px]" />
        <div className="absolute -bottom-10 left-1/4 w-[28rem] h-[28rem] bg-[#0070F3]/20 rounded-full blur-[100px]" />
      </div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#2EA8FF]/15 border border-[#2EA8FF]/30 text-xs sm:text-sm font-semibold text-[#2EA8FF] mb-6 shadow-sm">
          <Sparkles className="w-4 h-4" />
          <span>Complimentary Strategic Discovery Session</span>
        </div>

        {/* Headline */}
        <h2
          className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight mb-6 drop-shadow-md"
          style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
        >
          Ready to Take Your Digital Growth to the Next Level?
        </h2>

        {/* Copy */}
        <p className="text-base sm:text-xl text-slate-200 leading-relaxed max-w-3xl mx-auto mb-10 drop-shadow-sm">
          Tell us about your business, your current challenges and your goals. We'll discuss potential strategies during a free consultation.
        </p>

        {/* Primary and Secondary CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
          <button
            id="consultation-book-btn"
            onClick={onBookConsultation}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl font-bold text-white bg-gradient-to-r from-[#2EA8FF] to-[#0070F3] hover:from-[#2595e8] hover:to-[#0060d0] shadow-xl shadow-[#2EA8FF]/30 hover:shadow-[#2EA8FF]/50 transition-all text-base transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
          >
            <Calendar className="w-5 h-5" />
            <span>Book a Free Consultation</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <a
            id="consultation-message-us-btn"
            href="https://wa.me/8801618921651?text=Hi%20LogicSphere%20Solutions,%20I%20would%20like%20to%20discuss%20a%20digital%20growth%20strategy%20for%20my%20business."
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl font-bold text-white bg-transparent hover:bg-white/10 border border-white/20 hover:border-white/40 transition-all text-base"
          >
            <MessageCircle className="w-5 h-5 text-[#25D366]" />
            <span>Message Us on WhatsApp</span>
          </a>
        </div>

        {/* Exact Reassurance text */}
        <p className="text-xs sm:text-sm text-slate-400 flex items-center justify-center gap-1.5 font-medium">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>No commitment. Just a conversation about your business.</span>
        </p>

      </div>
    </section>
  );
};
