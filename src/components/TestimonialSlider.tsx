import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Star,
  Quote,
  ShieldCheck,
  TrendingUp,
  Building,
  Activity,
  Briefcase,
  ShoppingBag,
  Scale,
  Sparkles,
  Pause,
  Play,
  ArrowRight,
  CheckCircle2
} from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  industry: 'Real Estate' | 'Healthcare' | 'B2B SaaS' | 'E-Commerce' | 'Professional Services';
  industryIcon: React.ElementType;
  service: string;
  metric: string;
  metricLabel: string;
  quote: string;
  rating: number;
  highlight: string;
  initials: string;
  avatarBg: string;
  verifiedYear: string;
}

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: 'apex-horizon',
    name: 'Tanvir Ahmed',
    role: 'Managing Director & Head of Sales',
    company: 'Apex Horizon Properties (Dhaka & Dubai)',
    industry: 'Real Estate',
    industryIcon: Building,
    service: 'High-Intent Meta & Google Ads Funnel',
    metric: '$3.24M+',
    metricLabel: 'Verified Property Pipeline',
    highlight: '78 Qualified In-Person Showings in 60 Days',
    quote:
      'Before LogicSphere Solutions, our marketing budget was being burned on generic Facebook lead forms filled with non-responsive inquiries. Shantono and his team completely overhauled our funnel. They built a 4-step financial qualification survey and laser-focused Google Search campaigns. Within 60 days, we had 78 qualified site visits booked and closed 4 luxury apartments.',
    rating: 5,
    initials: 'TA',
    avatarBg: 'from-blue-600 to-indigo-700',
    verifiedYear: '2025–2026',
  },
  {
    id: 'novacare-dental',
    name: 'Dr. Nusrat Jahan',
    role: 'Chief Clinical Director & Co-Founder',
    company: 'NovaCare Aesthetics & Dental Institute',
    industry: 'Healthcare',
    industryIcon: Activity,
    service: 'Google Search Ads & WhatsApp Funnel',
    metric: '+310%',
    metricLabel: 'Inbound Patient Consultations',
    highlight: 'Cost Per Booking Reduced by 68%',
    quote:
      'Our previous agency gave us excuses while our cost per lead climbed above $110. LogicSphere restructured our ad groups around high-ticket cosmetic treatments and launched ultra-fast mobile landing pages with one-tap WhatsApp integration. Our patient bookings surged by 310% in the first quarter, while our CPL dropped to under $35. They treat our ad budget like their own.',
    rating: 5,
    initials: 'NJ',
    avatarBg: 'from-emerald-600 to-teal-700',
    verifiedYear: '2025–2026',
  },
  {
    id: 'strata-cloud',
    name: 'Rahim Chowdhury',
    role: 'VP of Enterprise Growth',
    company: 'Strata Cloud IT Solutions',
    industry: 'B2B SaaS',
    industryIcon: Briefcase,
    service: 'Enterprise B2B Lead Gen & Content Funnel',
    metric: '42 Demos',
    metricLabel: 'Qualified Enterprise Pipeline',
    highlight: '+$210K Added in Annual Recurring Revenue',
    quote:
      'Acquiring enterprise CTO leads was our biggest scaling bottleneck. LogicSphere built an authoritative cloud benchmark whitepaper funnel and paired it with precise executive search campaigns. We secured 42 qualified enterprise discovery calls and added over $210K in annual recurring revenue. The transparency and weekly performance videos are unmatched.',
    rating: 5,
    initials: 'RC',
    avatarBg: 'from-cyan-600 to-blue-700',
    verifiedYear: '2025–2026',
  },
  {
    id: 'aura-lifestyle',
    name: 'Sabrina Rahman',
    role: 'E-Commerce Director',
    company: 'Aura Lifestyle & Apparel',
    industry: 'E-Commerce',
    industryIcon: ShoppingBag,
    service: 'Meta CAPI & Creative Performance Sprints',
    metric: '4.2x ROAS',
    metricLabel: 'Blended Return on Ad Spend',
    highlight: '+185% Surge in Quarterly Revenue',
    quote:
      'When iOS tracking changes disrupted our Meta campaigns, our blended ROAS crashed below 1.8x. LogicSphere configured server-side Conversions API and instituted weekly creative sprint testing with dynamic UGC hooks. We finished Q4 with a 4.2x ROAS and an 185% revenue surge. Shantono’s strategic insight is a game changer for online brands.',
    rating: 5,
    initials: 'SR',
    avatarBg: 'from-pink-600 to-rose-700',
    verifiedYear: '2025–2026',
  },
  {
    id: 'lexis-partners',
    name: 'Mahmudul Hasan, Esq.',
    role: 'Senior Managing Partner',
    company: 'Lexis Legal & Corporate Advisory',
    industry: 'Professional Services',
    industryIcon: Scale,
    service: 'High-Intent Search Ads & Web Engineering',
    metric: '54 Retainers',
    metricLabel: 'Closed High-Value Corporate Clients',
    highlight: 'Airtight Client Qualification Gateway',
    quote:
      'In corporate law, trust and qualification are everything. LogicSphere engineered an airtight qualification gateway that screens out inquiries outside our practice areas. The corporate clients walking into our boardroom now are pre-qualified and ready for immediate retainers. Their data-first methodology is exactly what the legal industry needs.',
    rating: 5,
    initials: 'MH',
    avatarBg: 'from-amber-600 to-orange-700',
    verifiedYear: '2025–2026',
  },
  {
    id: 'zenith-fintech',
    name: 'Farhan Karim',
    role: 'Chief Product & Marketing Officer',
    company: 'Zenith FinTech Innovations',
    industry: 'B2B SaaS',
    industryIcon: Briefcase,
    service: 'Full-Funnel CRM & Growth Architecture',
    metric: '2.8x LTV:CAC',
    metricLabel: 'Unit Economics Ratio',
    highlight: 'Seamless HubSpot Pipeline Attribution',
    quote:
      'LogicSphere isn’t an agency that hands you vanity impressions; they understand unit economics, CAC, and LTV. Their team connected our ad campaigns directly into our CRM, giving us end-to-end attribution from initial click to funded account. Highly recommended for any serious founder seeking predictable enterprise scale.',
    rating: 5,
    initials: 'FK',
    avatarBg: 'from-violet-600 to-purple-800',
    verifiedYear: '2025–2026',
  },
];

interface TestimonialSliderProps {
  onOpenConsultation?: () => void;
  title?: string;
  subtitle?: string;
  className?: string;
}

export const TestimonialSlider: React.FC<TestimonialSliderProps> = ({
  onOpenConsultation,
  title = 'Verified Client Success Stories',
  subtitle = 'Discover how ambitious businesses partnered with LogicSphere Solutions to scale pipeline, lower acquisition costs, and unlock compounding revenue.',
  className = '',
}) => {
  const themeContext = useTheme();
  const isDark = themeContext?.theme !== 'light';

  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isAutoplay, setIsAutoplay] = useState(true);
  const [selectedIndustry, setSelectedIndustry] = useState<string>('all');
  const timerRef = useRef<number | null>(null);

  const filteredTestimonials =
    selectedIndustry === 'all'
      ? TESTIMONIALS_DATA
      : TESTIMONIALS_DATA.filter((t) => t.industry === selectedIndustry);

  // Keep index within bounds if filter changes
  useEffect(() => {
    if (currentIndex >= filteredTestimonials.length) {
      setCurrentIndex(0);
    }
  }, [selectedIndustry, filteredTestimonials.length, currentIndex]);

  // Autoplay timer
  useEffect(() => {
    if (!isAutoplay || filteredTestimonials.length <= 1) return;

    timerRef.current = window.setInterval(() => {
      setDirection(1);
      setCurrentIndex((prev) => (prev + 1) % filteredTestimonials.length);
    }, 6500);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isAutoplay, filteredTestimonials.length, currentIndex]);

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % filteredTestimonials.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + filteredTestimonials.length) % filteredTestimonials.length);
  };

  const handleDotClick = (index: number) => {
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  const activeTestimonial = filteredTestimonials[currentIndex] || TESTIMONIALS_DATA[0];

  // Slide Animation Variants
  const slideVariants: Variants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 80 : -80,
      opacity: 0,
      scale: 0.96,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        x: { type: 'spring' as const, stiffness: 320, damping: 32 },
        opacity: { duration: 0.3 },
        scale: { duration: 0.3 },
      },
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -80 : 80,
      opacity: 0,
      scale: 0.96,
      transition: {
        x: { type: 'spring' as const, stiffness: 320, damping: 32 },
        opacity: { duration: 0.25 },
        scale: { duration: 0.25 },
      },
    }),
  };

  const industries = [
    { id: 'all', label: 'All Industries' },
    { id: 'Real Estate', label: 'Real Estate' },
    { id: 'Healthcare', label: 'Healthcare' },
    { id: 'B2B SaaS', label: 'B2B SaaS' },
    { id: 'E-Commerce', label: 'E-Commerce' },
    { id: 'Professional Services', label: 'Legal & Pro Services' },
  ];

  return (
    <section
      aria-label="Client Testimonials and Social Proof"
      className={`py-16 sm:py-24 relative overflow-hidden ${className}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2EA8FF]/10 border border-[#2EA8FF]/30 text-xs font-bold text-[#2EA8FF] uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Proven Agency Track Record</span>
          </div>

          <h2
            className={`text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-4 ${
              isDark ? 'text-white' : 'text-[#071A2F]'
            }`}
            style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
          >
            {title}
          </h2>

          <p
            className={`text-sm sm:text-base max-w-2xl mx-auto leading-relaxed ${
              isDark ? 'text-slate-300' : 'text-slate-600'
            }`}
          >
            {subtitle}
          </p>

          {/* Industry Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-6 sm:mt-8">
            {industries.map((ind) => {
              const isSelected = selectedIndustry === ind.id;
              return (
                <button
                  key={ind.id}
                  onClick={() => {
                    setSelectedIndustry(ind.id);
                    setCurrentIndex(0);
                    setDirection(0);
                  }}
                  className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#2EA8FF] text-[#071A2F] shadow-md shadow-[#2EA8FF]/20 font-bold'
                      : isDark
                      ? 'bg-slate-800/80 text-slate-300 hover:bg-slate-700 hover:text-white border border-white/5'
                      : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                  }`}
                >
                  {ind.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Slider Carousel Card */}
        <div
          className="relative max-w-5xl mx-auto"
          onMouseEnter={() => setIsAutoplay(false)}
          onMouseLeave={() => setIsAutoplay(true)}
        >
          <div
            className={`relative rounded-3xl p-6 sm:p-10 lg:p-12 transition-all duration-300 border ${
              isDark
                ? 'bg-[#0A223E]/80 backdrop-blur-xl border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)]'
                : 'bg-white/95 backdrop-blur-xl border-slate-200/90 shadow-[0_20px_50px_rgba(15,23,42,0.08)]'
            }`}
          >
            {/* Ambient Background Glow */}
            <div className="absolute top-0 right-1/4 w-72 h-72 bg-[#2EA8FF]/10 rounded-full blur-3xl pointer-events-none -z-10" />
            <div className="absolute bottom-0 left-10 w-60 h-60 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none -z-10" />

            {/* Top Row: Industry Badge, Verified Status & Autoplay / Counter */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-6 border-b border-slate-700/30">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-bold uppercase tracking-wider bg-[#2EA8FF]/15 text-[#2EA8FF] border border-[#2EA8FF]/30">
                  <activeTestimonial.industryIcon className="w-3.5 h-3.5" />
                  <span>{activeTestimonial.industry}</span>
                </span>

                <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-md border border-emerald-500/20">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Verified Engagement ({activeTestimonial.verifiedYear})</span>
                </span>
              </div>

              <div className="flex items-center gap-3 text-xs font-medium">
                {/* Autoplay Play/Pause */}
                <button
                  onClick={() => setIsAutoplay(!isAutoplay)}
                  title={isAutoplay ? 'Pause automatic slideshow' : 'Resume automatic slideshow'}
                  className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                    isDark
                      ? 'text-slate-400 hover:text-white bg-white/5 hover:bg-white/10'
                      : 'text-slate-500 hover:text-slate-900 bg-slate-100 hover:bg-slate-200'
                  }`}
                >
                  {isAutoplay ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                </button>

                {/* Counter */}
                <span className={isDark ? 'text-slate-400 font-mono' : 'text-slate-500 font-mono'}>
                  <strong className={isDark ? 'text-white' : 'text-[#071A2F]'}>
                    {String(currentIndex + 1).padStart(2, '0')}
                  </strong>{' '}
                  / {String(filteredTestimonials.length).padStart(2, '0')}
                </span>
              </div>
            </div>

            {/* Animated Slider Content with Drag Gestures */}
            <div className="relative min-h-[300px] sm:min-h-[260px] flex items-center overflow-hidden">
              <AnimatePresence initial={false} custom={direction} mode="wait">
                <motion.div
                  key={activeTestimonial.id}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.2}
                  onDragEnd={(_e, { offset, velocity }) => {
                    const swipe = Math.abs(offset.x) * velocity.x;
                    if (swipe < -10000 || offset.x < -60) {
                      handleNext();
                    } else if (swipe > 10000 || offset.x > 60) {
                      handlePrev();
                    }
                  }}
                  className="w-full cursor-grab active:cursor-grabbing"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                    {/* Left Quote & Details (8 Cols) */}
                    <div className="lg:col-span-8 space-y-5">
                      {/* Rating Stars */}
                      <div className="flex items-center gap-1">
                        {[...Array(activeTestimonial.rating)].map((_, i) => (
                          <Star
                            key={i}
                            className="w-4 h-4 fill-amber-400 text-amber-400 drop-shadow-sm"
                          />
                        ))}
                        <span className="text-xs font-bold text-amber-400 ml-2">5.0 / 5.0 Rating</span>
                      </div>

                      {/* Quote Text with Quote Glyph */}
                      <div className="relative">
                        <Quote
                          className={`w-10 h-10 absolute -top-4 -left-2 opacity-15 pointer-events-none ${
                            isDark ? 'text-[#2EA8FF]' : 'text-[#0070F3]'
                          }`}
                        />
                        <p
                          className={`text-base sm:text-lg lg:text-xl font-medium leading-relaxed relative z-10 italic ${
                            isDark ? 'text-slate-100' : 'text-slate-800'
                          }`}
                        >
                          "{activeTestimonial.quote}"
                        </p>
                      </div>

                      {/* Client Bio & Company Info */}
                      <div className="flex items-center gap-4 pt-2">
                        {/* Avatar / Initials Circle */}
                        <div
                          className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-tr ${activeTestimonial.avatarBg} text-white font-extrabold text-base sm:text-lg flex items-center justify-center shrink-0 shadow-md ring-2 ring-white/20`}
                        >
                          {activeTestimonial.initials}
                        </div>

                        <div>
                          <div className="flex items-center gap-2">
                            <h4
                              className={`text-base sm:text-lg font-extrabold ${
                                isDark ? 'text-white' : 'text-[#071A2F]'
                              }`}
                            >
                              {activeTestimonial.name}
                            </h4>
                            <CheckCircle2 className="w-4 h-4 text-[#2EA8FF]" />
                          </div>

                          <p
                            className={`text-xs sm:text-sm font-medium ${
                              isDark ? 'text-slate-300' : 'text-slate-600'
                            }`}
                          >
                            {activeTestimonial.role}
                          </p>

                          <p className="text-xs text-[#2EA8FF] font-semibold mt-0.5">
                            {activeTestimonial.company}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Right Metric Highlight Card (4 Cols) */}
                    <div className="lg:col-span-4">
                      <div
                        className={`p-6 rounded-2xl border transition-all ${
                          isDark
                            ? 'bg-[#071A2F]/80 border-[#2EA8FF]/20 shadow-inner'
                            : 'bg-slate-50/90 border-slate-200 shadow-sm'
                        }`}
                      >
                        <div className="flex items-center gap-2 mb-3">
                          <TrendingUp className="w-4 h-4 text-emerald-400" />
                          <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                            Verified Business Outcome
                          </span>
                        </div>

                        <div className="space-y-1 mb-4">
                          <span
                            className={`text-3xl sm:text-4xl font-black block tracking-tight ${
                              isDark ? 'text-white' : 'text-[#071A2F]'
                            }`}
                            style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
                          >
                            {activeTestimonial.metric}
                          </span>
                          <span className={`text-xs font-semibold block ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                            {activeTestimonial.metricLabel}
                          </span>
                        </div>

                        <div
                          className={`p-3 rounded-xl text-xs font-medium border mb-4 ${
                            isDark
                              ? 'bg-white/5 border-white/10 text-slate-200'
                              : 'bg-white border-slate-200/80 text-slate-700'
                          }`}
                        >
                          <span className="font-bold text-[#2EA8FF] block mb-0.5">Focus Highlight:</span>
                          {activeTestimonial.highlight}
                        </div>

                        <div className="text-[11px] text-slate-400 flex items-center justify-between">
                          <span>Service Executed:</span>
                          <span className="font-semibold text-slate-300 text-right truncate max-w-[140px]">
                            {activeTestimonial.service}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom Slider Navigation Controls */}
            <div className="flex flex-wrap items-center justify-between gap-4 mt-8 pt-6 border-t border-slate-700/30">
              {/* Pagination Dots with Smooth Indicator */}
              <div className="flex items-center gap-2">
                {filteredTestimonials.map((_, idx) => {
                  const isActive = idx === currentIndex;
                  return (
                    <button
                      key={idx}
                      onClick={() => handleDotClick(idx)}
                      aria-label={`Jump to testimonial ${idx + 1}`}
                      className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                        isActive
                          ? 'w-8 bg-[#2EA8FF]'
                          : isDark
                          ? 'w-2.5 bg-slate-700 hover:bg-slate-500'
                          : 'w-2.5 bg-slate-300 hover:bg-slate-400'
                      }`}
                    />
                  );
                })}
              </div>

              {/* Prev / Next Buttons */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous testimonial"
                  className={`p-2.5 rounded-xl border transition-all cursor-pointer ${
                    isDark
                      ? 'bg-slate-800/80 hover:bg-slate-700 text-white border-white/10 hover:border-[#2EA8FF]/40'
                      : 'bg-white hover:bg-slate-100 text-slate-800 border-slate-200 hover:border-slate-300 shadow-sm'
                  }`}
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next testimonial"
                  className={`p-2.5 rounded-xl border transition-all cursor-pointer ${
                    isDark
                      ? 'bg-slate-800/80 hover:bg-slate-700 text-white border-white/10 hover:border-[#2EA8FF]/40'
                      : 'bg-white hover:bg-slate-100 text-slate-800 border-slate-200 hover:border-slate-300 shadow-sm'
                  }`}
                >
                  <ChevronRight className="w-5 h-5" />
                </button>

                {onOpenConsultation && (
                  <button
                    type="button"
                    onClick={onOpenConsultation}
                    className="ml-3 hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#2EA8FF] hover:bg-[#2595e6] text-[#071A2F] text-xs font-extrabold transition-all shadow-md cursor-pointer"
                  >
                    <span>Achieve Similar Results</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
