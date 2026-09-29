import React, { useState, useEffect, useRef } from 'react';
import { LogicSphereLogo } from './LogicSphereLogo';
import {
  ArrowRight,
  CheckCircle2,
  Lightbulb,
  Compass,
  Zap,
  BarChart2,
  TrendingUp,
  Mail,
  Phone,
  Linkedin,
  ShieldCheck,
  Maximize2,
  X,
  Download,
  Building2,
  Award,
  Upload,
  RotateCcw,
  Camera
} from 'lucide-react';

interface AboutSectionProps {
  onLearnMoreClick: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onLearnMoreClick }) => {
  const [showDetailedStory, setShowDetailedStory] = useState(false);
  const [isPhotoModalOpen, setIsPhotoModalOpen] = useState(false);
  const [currentPhoto, setCurrentPhoto] = useState<string>('/images/shantono_mitra_ceo.jpg');
  const [hasCustomPhoto, setHasCustomPhoto] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('founder_ceo_custom_photo');
      if (saved) {
        setCurrentPhoto(saved);
        setHasCustomPhoto(true);
      }
    } catch (e) {
      // localStorage might fail in restricted environments
    }
  }, []);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      if (dataUrl) {
        setCurrentPhoto(dataUrl);
        setHasCustomPhoto(true);
        try {
          localStorage.setItem('founder_ceo_custom_photo', dataUrl);
        } catch (err) {
          console.warn('Could not persist to localStorage', err);
        }
      }
    };
    reader.readAsDataURL(file);
  };

  const handleResetPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentPhoto('/images/shantono_mitra_ceo.jpg');
    setHasCustomPhoto(false);
    try {
      localStorage.removeItem('founder_ceo_custom_photo');
    } catch (err) {
      console.warn('Could not remove from localStorage', err);
    }
  };

  const approachPillars = [
    { label: 'Think', icon: Lightbulb, desc: 'Analyze market dynamics and root customer motivations' },
    { label: 'Strategize', icon: Compass, desc: 'Formulate an ROI-focused acquisition roadmap' },
    { label: 'Execute', icon: Zap, desc: 'Deploy high-converting landing pages and targeted ad funnels' },
    { label: 'Optimize', icon: BarChart2, desc: 'Audit performance metrics to minimize cost per lead' },
    { label: 'Grow', icon: TrendingUp, desc: 'Scale profitable channels into long-term compounding pipelines' },
  ];

  return (
    <section id="about" className="py-24 bg-[#F7FAFC] border-b border-slate-200/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#071A2F]/5 border border-[#071A2F]/10 text-xs font-bold uppercase tracking-wider text-[#071A2F] mb-4">
            <Building2 className="w-3.5 h-3.5 text-[#0070F3]" />
            <span>Leadership & Agency Profile</span>
          </div>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#071A2F] tracking-tight mb-4"
            style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
          >
            Built Around Strategy. Driven by Growth.
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            LogicSphere Solutions is a premier digital marketing and technology solutions agency engineered to help ambitious businesses capture high-intent leads and build scalable revenue engines.
          </p>
        </div>

        {/* 2-Column Grid: Left = Founder & CEO Executive Card, Right = Agency Narrative & Strategy */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start mb-16">
          
          {/* Left Column: Founder & CEO Corporate Portrait Card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-[#071A2F] text-white border border-[#0D2A4A] shadow-2xl overflow-hidden relative group">
              {/* Top ambient glow */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#2EA8FF]/15 rounded-full blur-3xl pointer-events-none" />

              {/* Portrait Container */}
              <div className="relative aspect-[4/5] sm:aspect-[3/4] w-full overflow-hidden bg-slate-900 cursor-pointer" onClick={() => setIsPhotoModalOpen(true)}>
                <img
                  src={currentPhoto}
                  alt="Shantono Mitra - Founder & CEO of LogicSphere Solutions"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />

                {/* Hidden input for local file selection */}
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleFileUpload}
                />

                {/* Subtle gradient overlay at bottom of image for readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#071A2F] via-[#071A2F]/20 to-transparent pointer-events-none" />

                {/* Top badges */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#071A2F]/80 backdrop-blur-md border border-white/10 text-[11px] font-semibold text-white shadow-sm">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#2EA8FF]" />
                    <span>Executive Leadership</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {hasCustomPhoto && (
                      <button
                        type="button"
                        onClick={handleResetPhoto}
                        className="p-2 rounded-full bg-red-500/80 hover:bg-red-500 text-white backdrop-blur-md border border-white/10 transition-all"
                        title="Reset to default official portrait"
                        aria-label="Reset photo"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        fileInputRef.current?.click();
                      }}
                      className="p-2 rounded-full bg-[#071A2F]/80 hover:bg-[#071A2F] text-white/90 hover:text-white backdrop-blur-md border border-white/10 transition-all"
                      title="Upload exact original photo from your device"
                      aria-label="Upload photo"
                    >
                      <Camera className="w-3.5 h-3.5 text-[#2EA8FF]" />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setIsPhotoModalOpen(true);
                      }}
                      className="p-2 rounded-full bg-[#071A2F]/80 backdrop-blur-md border border-white/10 text-white/80 hover:text-white hover:bg-[#071A2F] transition-all"
                      title="View Full Portrait"
                      aria-label="View Full Portrait"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Overlaid Title Badge at base of photo */}
                <div className="absolute bottom-4 left-4 right-4 z-10">
                  <div className="bg-[#071A2F]/90 backdrop-blur-md rounded-2xl p-4 border border-[#0D2A4A] shadow-xl">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-xl font-bold text-white tracking-tight flex items-center gap-1.5">
                          <span>Shantono Mitra</span>
                          <CheckCircle2 className="w-4 h-4 text-[#2EA8FF]" />
                        </h3>
                        <div className="text-xs font-semibold text-[#2EA8FF] tracking-wide mt-0.5">
                          Founder & CEO
                        </div>
                        <div className="text-[11px] text-slate-400 font-mono mt-0.5">
                          LogicSphere Solutions
                        </div>
                      </div>
                      <div className="shrink-0 pl-2">
                        <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                          <LogicSphereLogo variant="light" size="sm" showText={false} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Lower Card Details: Founder Message & Direct Contact */}
              <div className="p-6 sm:p-7 relative z-10 border-t border-slate-800">
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-2">
                  <Award className="w-3.5 h-3.5 text-[#2EA8FF]" />
                  <span>Founder's Commitment</span>
                </div>
                <blockquote className="text-sm text-slate-300 leading-relaxed italic mb-5 pl-3 border-l-2 border-[#2EA8FF]">
                  &ldquo;We don't sell generic traffic or vanity metrics. At LogicSphere Solutions, we engineer scalable client acquisition systems where every marketing dollar is tied directly to verified revenue and measurable business growth.&rdquo;
                </blockquote>

                {/* Founder Info Quick Tags */}
                <div className="grid grid-cols-2 gap-2 text-xs mb-5">
                  <div className="p-2.5 rounded-xl bg-white/5 border border-white/10">
                    <span className="text-[10px] text-slate-400 block uppercase">Focus</span>
                    <span className="font-semibold text-white">Full-Funnel Growth</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white/5 border border-white/10">
                    <span className="text-[10px] text-slate-400 block uppercase">Philosophy</span>
                    <span className="font-semibold text-emerald-400">ROI-First Execution</span>
                  </div>
                </div>

                {/* Contact and Social Links */}
                <div className="flex flex-wrap items-center gap-2.5 pt-3 border-t border-slate-800/80">
                  <a
                    href="mailto:Shantonu.mitra9@gmail.com"
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#0D2A4A] hover:bg-[#13375e] text-xs font-medium text-slate-200 hover:text-white border border-slate-700/60 transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#2EA8FF]" />
                    <span>Email Shantono</span>
                  </a>
                  <a
                    href="https://wa.me/8801618921651"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#0D2A4A] hover:bg-[#13375e] text-xs font-medium text-slate-200 hover:text-white border border-slate-700/60 transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Direct WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setIsPhotoModalOpen(true)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-medium text-slate-300 hover:text-white border border-white/10 transition-colors ml-auto cursor-pointer"
                  >
                    <Maximize2 className="w-3.5 h-3.5 text-[#2EA8FF]" />
                    <span>Press Portrait</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: About Narrative & Strategic Framework */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            
            <div className="mb-6">
              <h3 className="text-2xl sm:text-3xl font-bold text-[#071A2F] tracking-tight mb-3">
                Where Analytical Marketing Meets Modern Engineering
              </h3>
              <p className="text-base text-slate-600 leading-relaxed mb-4">
                Founded by Shantono Mitra, <strong>LogicSphere Solutions</strong> was established to eliminate disconnected marketing tactics and replace them with conversion-engineered digital ecosystems.
              </p>
              <p className="text-base text-slate-600 leading-relaxed">
                Too many companies invest heavily in websites that don't convert or run ad campaigns that drive unqualified clicks. We bridge that gap by aligning performance media buying (Google Ads & Meta Ads) with bespoke web engineering, CRM integration, and rigorous conversion rate optimization.
              </p>
            </div>

            {/* Approach Progression: Think → Strategize → Execute → Optimize → Grow */}
            <div className="mb-8 bg-white p-6 rounded-2xl border border-slate-200/90 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Our 5-Stage Growth Framework
                </h4>
                <span className="text-[11px] font-semibold text-[#0070F3] bg-blue-50 px-2 py-0.5 rounded-full">
                  Systematic Execution
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
                {approachPillars.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div
                      key={pillar.label}
                      className="p-3.5 rounded-xl bg-[#F7FAFC] border border-slate-200/80 flex flex-col justify-between hover:border-[#2EA8FF]/50 transition-colors"
                    >
                      <div className="w-8 h-8 rounded-lg bg-[#071A2F]/5 flex items-center justify-center text-[#071A2F] mb-2">
                        <Icon className="w-4 h-4 text-[#0070F3]" />
                      </div>
                      <div>
                        <span className="text-xs font-bold text-[#071A2F] block">
                          {pillar.label}
                        </span>
                        <span className="text-[10px] text-slate-500 leading-tight block mt-0.5">
                          {pillar.desc}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Key Agency Standards / Value Prop Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              <div className="flex items-start gap-2.5 p-3 rounded-xl bg-white border border-slate-200/80 text-xs text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-[#0070F3] shrink-0 mt-0.5" />
                <span><strong>No Black-Box Retainers:</strong> 100% transparent ad account ownership and live dashboards.</span>
              </div>
              <div className="flex items-start gap-2.5 p-3 rounded-xl bg-white border border-slate-200/80 text-xs text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-[#0070F3] shrink-0 mt-0.5" />
                <span><strong>Full-Stack Mastery:</strong> Seamless blend of paid acquisition, funnels, and tracking tags.</span>
              </div>
              <div className="flex items-start gap-2.5 p-3 rounded-xl bg-white border border-slate-200/80 text-xs text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-[#0070F3] shrink-0 mt-0.5" />
                <span><strong>Conversion Engineered:</strong> Fast-loading landing pages optimized for maximum lead capture.</span>
              </div>
              <div className="flex items-start gap-2.5 p-3 rounded-xl bg-white border border-slate-200/80 text-xs text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-[#0070F3] shrink-0 mt-0.5" />
                <span><strong>Founder Oversight:</strong> Direct strategic involvement in client roadmaps and campaigns.</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onLearnMoreClick}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-white bg-[#071A2F] hover:bg-[#0D2A4A] transition-all shadow-md active:scale-98 cursor-pointer"
              >
                <span>Book a Founder Consultation</span>
                <ArrowRight className="w-4 h-4 text-[#2EA8FF]" />
              </button>

              <button
                type="button"
                onClick={() => setShowDetailedStory(!showDetailedStory)}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-slate-700 bg-white hover:bg-slate-100 border border-slate-200 transition-colors cursor-pointer text-sm"
              >
                <span>{showDetailedStory ? 'Hide Detailed Background' : 'Read Agency Story'}</span>
              </button>
            </div>

            {/* Expandable Story Detail */}
            {showDetailedStory && (
              <div className="mt-6 p-6 rounded-2xl bg-white border border-slate-200 shadow-sm text-sm text-slate-600 space-y-3 animate-in fade-in duration-200">
                <p>
                  <strong>Why we exist:</strong> Many business owners spend money on fragmented ad campaigns that generate clicks without paying clients, or build expensive websites that don't convert traffic. LogicSphere bridges the gap between marketing science and technical execution.
                </p>
                <p>
                  <strong>Our standard:</strong> Whether setting up hyper-targeted Google search ads for emergency medical or real estate inquiries, running Meta retargeting campaigns, or engineering responsive landing pages, we treat your ad budget with the discipline of an investment portfolio.
                </p>
              </div>
            )}

          </div>

        </div>

      </div>

      {/* High-Resolution Portrait Modal with Professional Text Area */}
      {isPhotoModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setIsPhotoModalOpen(false)}
        >
          <div
            className="bg-[#071A2F] text-white border border-[#0D2A4A] rounded-3xl max-w-xl w-full overflow-hidden shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
                  <LogicSphereLogo variant="light" size="sm" showText={false} />
                </div>
                <div>
                  <h4 className="text-base font-bold text-white">Executive Portrait</h4>
                  <p className="text-xs text-slate-400">Official Company Profile & Press Headshot</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsPhotoModalOpen(false)}
                className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors cursor-pointer"
                aria-label="Close portrait view"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* High-Resolution Image Container */}
            <div className="relative aspect-[3/4] bg-slate-950 overflow-hidden">
              <img
                src={currentPhoto}
                alt="Shantono Mitra - Founder & CEO of LogicSphere Solutions"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top"
              />

              {/* Professional Text Area Overlay (Bottom) */}
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-[#071A2F] via-[#071A2F]/90 to-transparent">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#2EA8FF]/20 border border-[#2EA8FF]/30 text-xs font-semibold text-[#2EA8FF] mb-2">
                  <span>Founder & CEO</span>
                </div>
                <h3 className="text-2xl font-bold text-white tracking-tight">
                  Shantono Mitra
                </h3>
                <div className="text-sm font-semibold text-slate-300 mt-0.5">
                  LogicSphere Solutions
                </div>
                <div className="text-xs text-slate-400 font-mono mt-1">
                  Digital Marketing & Technology Solutions
                </div>
              </div>
            </div>

            {/* Modal Footer with Actions */}
            <div className="p-4 sm:p-5 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 bg-[#051425]">
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Verified Corporate Identity</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-medium text-slate-200 hover:text-white transition-all cursor-pointer"
                  title="Upload exact original photo directly from your device"
                >
                  <Upload className="w-3.5 h-3.5 text-[#2EA8FF]" />
                  <span>Upload from Device</span>
                </button>
                {hasCustomPhoto && (
                  <button
                    type="button"
                    onClick={handleResetPhoto}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-red-900/40 hover:bg-red-900/60 text-xs font-medium text-red-300 hover:text-white transition-all cursor-pointer"
                    title="Reset to default official portrait"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset</span>
                  </button>
                )}
                <a
                  href={currentPhoto}
                  download="Shantono_Mitra_CEO_LogicSphere_Solutions.jpg"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0D2A4A] hover:bg-[#153c69] text-xs font-bold text-white border border-slate-700/80 transition-all cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 text-[#2EA8FF]" />
                  <span>Download</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setIsPhotoModalOpen(false);
                    onLearnMoreClick();
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2EA8FF] hover:bg-[#2595e6] text-xs font-bold text-[#071A2F] transition-all cursor-pointer"
                >
                  <span>Book Consultation</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </section>
  );
};

