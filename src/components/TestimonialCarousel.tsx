import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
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
  Sparkles,
  Pause,
  Play,
  ArrowRight,
  CheckCircle2,
  Award,
  RefreshCw,
} from 'lucide-react';
import {
  ClientSuccessStory,
  subscribeClientSuccessStories,
  getCachedTestimonials,
} from '../services/testimonialService';
import { useTheme } from '../contexts/ThemeContext';
import { FloatingGradientOrbs } from './animations';
import { CinematicBackgroundSystem } from './CinematicBackgroundSystem';

interface TestimonialCarouselProps {
  onOpenConsultation?: () => void;
  title?: string;
  badge?: string;
}

export const TestimonialCarousel: React.FC<TestimonialCarouselProps> = ({
  onOpenConsultation,
  title = 'Real Clients. Measurable Outcomes.',
  badge = 'Verified Success Stories',
}) => {
  const [stories, setStories] = useState<ClientSuccessStory[]>(getCachedTestimonials);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [selectedIndustry, setSelectedIndustry] = useState<string>('All');
  const [isSyncing, setIsSyncing] = useState(false);
  const autoPlayTimerRef = useRef<NodeJS.Timeout | null>(null);

  const themeContext = useTheme();
  const isDark = themeContext?.theme !== 'light';

  // Fetch / subscribe to client success stories from Firestore
  useEffect(() => {
    const unsubscribe = subscribeClientSuccessStories((fetchedStories) => {
      if (fetchedStories && fetchedStories.length > 0) {
        setStories(fetchedStories);
      }
    });
    return () => unsubscribe();
  }, []);

  // Filter stories based on industry
  const filteredStories = stories.filter((story) => {
    if (selectedIndustry === 'All') return true;
    return story.industry.toLowerCase() === selectedIndustry.toLowerCase();
  });

  // Ensure current index is within bounds of filtered list
  const activeStories = filteredStories.length > 0 ? filteredStories : stories;
  const currentStory = activeStories[currentIndex % activeStories.length];

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % activeStories.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + activeStories.length) % activeStories.length);
  };

  // Autoplay management
  useEffect(() => {
    if (!isAutoPlaying) {
      if (autoPlayTimerRef.current) clearInterval(autoPlayTimerRef.current);
      return;
    }

    autoPlayTimerRef.current = setInterval(() => {
      handleNext();
    }, 6000);

    return () => {
      if (autoPlayTimerRef.current) clearInterval(autoPlayTimerRef.current);
    };
  }, [isAutoPlaying, activeStories.length]);

  // Keyboard navigation (ArrowLeft & ArrowRight)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        handlePrev();
      } else if (e.key === 'ArrowRight') {
        handleNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeStories.length]);

  const getIndustryIcon = (industry: string) => {
    switch (industry.toLowerCase()) {
      case 'real estate':
        return <Building className="w-4 h-4 text-[#2EA8FF]" />;
      case 'healthcare':
        return <Activity className="w-4 h-4 text-emerald-400" />;
      case 'b2b saas':
        return <Briefcase className="w-4 h-4 text-cyan-400" />;
      case 'e-commerce':
        return <ShoppingBag className="w-4 h-4 text-pink-400" />;
      default:
        return <Sparkles className="w-4 h-4 text-amber-400" />;
    }
  };

  const industriesList = ['All', 'Real Estate', 'Healthcare', 'B2B SaaS', 'E-Commerce'];

  // Slide animation variants
  const slideVariants = {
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
        x: { type: 'spring' as const, stiffness: 300, damping: 30 },
        opacity: { duration: 0.35 },
        scale: { duration: 0.35 },
      },
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -80 : 80,
      opacity: 0,
      scale: 0.96,
      transition: {
        x: { type: 'spring' as const, stiffness: 300, damping: 30 },
        opacity: { duration: 0.25 },
        scale: { duration: 0.25 },
      },
    }),
  };

  return (
    <section
      id="testimonials-carousel"
      className="relative py-24 bg-[#061426]/80 backdrop-blur-md border-b border-[#38A8FF]/15 text-white overflow-hidden z-10"
    >
      {/* Cinematic Ambient Background System */}
      <CinematicBackgroundSystem variant="section-a" showParticles={true} showTrails={false} />

      {/* Ambient background glow */}
      <FloatingGradientOrbs count={3} opacity={0.25} blurAmount={90} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#38A8FF]/15 border border-[#38A8FF]/30 text-xs font-bold uppercase tracking-wider text-[#38A8FF] mb-4 shadow-sm shadow-[#38A8FF]/10">
            <ShieldCheck className="w-4 h-4 text-[#48D8FF]" />
            <span>{badge}</span>
          </div>

          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight mb-4"
            style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
          >
            {title}
          </h2>

          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed font-normal">
            Verifiable results from founders, directors, and CMOs who trust LogicSphere Solutions
            to turn paid ad spend into compounding enterprise pipeline.
          </p>

          {/* Industry Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            {industriesList.map((ind) => {
              const isActive = selectedIndustry === ind;
              return (
                <button
                  key={ind}
                  onClick={() => {
                    setSelectedIndustry(ind);
                    setCurrentIndex(0);
                  }}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#38A8FF] text-[#061426] font-bold shadow-md shadow-[#38A8FF]/20 scale-105'
                      : 'bg-[#0A1F3D]/70 text-slate-300 hover:text-white hover:bg-[#0E2850] border border-[#38A8FF]/20'
                  }`}
                >
                  {ind}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Carousel Card Container */}
        <div className="max-w-4xl mx-auto relative">
          <div className="relative min-h-[460px] sm:min-h-[400px] flex items-center">
            <AnimatePresence mode="wait" custom={direction}>
              {currentStory && (
                <motion.div
                  key={currentStory.id}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="w-full bg-[#0A1F3D]/85 rounded-3xl border border-[#38A8FF]/25 p-6 sm:p-10 shadow-2xl shadow-black/50 relative overflow-hidden flex flex-col justify-between backdrop-blur-xl metallic-sheen"
                >
                  {/* Top Row: Industry Tag + 5 Star Rating + Verified Year */}
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-slate-800">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 rounded-lg bg-[#071A2F] border border-slate-700/80">
                        {getIndustryIcon(currentStory.industry)}
                      </div>
                      <span className="text-xs font-bold text-slate-200">
                        {currentStory.industry}
                      </span>
                      <span className="text-slate-500">•</span>
                      <span className="text-xs text-[#2EA8FF] font-medium hidden sm:inline">
                        {currentStory.service}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="flex text-amber-400">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                        ))}
                      </div>
                      <span className="text-[11px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>Verified {currentStory.verifiedYear}</span>
                      </span>
                    </div>
                  </div>

                  {/* PROMINENT PROJECT OUTCOME BANNER (Required by user request) */}
                  <div className="mb-6 p-4 rounded-2xl bg-gradient-to-r from-[#071A2F] via-[#0D2A4A] to-[#071A2F] border border-[#2EA8FF]/40 shadow-inner flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#2EA8FF]/20 border border-[#2EA8FF]/40 flex items-center justify-center text-[#2EA8FF] shrink-0">
                        <Award className="w-5 h-5 text-[#2EA8FF]" />
                      </div>
                      <div>
                        <span className="text-[10px] font-mono uppercase tracking-wider text-[#2EA8FF] font-bold block">
                          Verified Project Outcome
                        </span>
                        <h4 className="text-sm sm:text-base font-extrabold text-white">
                          {currentStory.projectOutcome}
                        </h4>
                      </div>
                    </div>

                    {/* Numeric Metric Badge */}
                    <div className="sm:text-right shrink-0 bg-[#071A2F]/80 px-3.5 py-1.5 rounded-xl border border-slate-700">
                      <span className="text-lg font-black text-emerald-400 block font-mono">
                        {currentStory.metric}
                      </span>
                      <span className="text-[10px] text-slate-400 block font-medium">
                        {currentStory.metricLabel}
                      </span>
                    </div>
                  </div>

                  {/* Quote Body */}
                  <div className="relative mb-8">
                    <Quote className="w-8 h-8 text-[#2EA8FF]/20 absolute -top-3 -left-2 -z-0 pointer-events-none" />
                    <p className="text-sm sm:text-base text-slate-200 leading-relaxed italic relative z-10 pl-4 sm:pl-6 border-l-2 border-[#2EA8FF]/50">
                      &ldquo;{currentStory.quote}&rdquo;
                    </p>
                  </div>

                  {/* Client Info Footer: Name, Role & Company */}
                  <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      {/* Avatar / Initials */}
                      <div
                        className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${currentStory.avatarBg} text-white font-bold flex items-center justify-center text-sm shadow-md border border-white/20 shrink-0`}
                      >
                        {currentStory.initials}
                      </div>

                      {/* Name & Company */}
                      <div>
                        <h4 className="text-base font-bold text-white leading-snug">
                          {currentStory.name}
                        </h4>
                        <p className="text-xs text-[#2EA8FF] font-medium">
                          {currentStory.role}
                        </p>
                        <p className="text-xs text-slate-400 font-semibold mt-0.5">
                          {currentStory.company}
                        </p>
                      </div>
                    </div>

                    {/* Book / Audit CTA */}
                    {onOpenConsultation && (
                      <button
                        onClick={onOpenConsultation}
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-[#2EA8FF] hover:bg-[#1f96eb] text-[#071A2F] text-xs font-bold transition-all shadow-md shadow-[#2EA8FF]/15 cursor-pointer self-start sm:self-center"
                      >
                        <span>Achieve Similar Results</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Carousel Navigation Bar (Arrows, Dots, Play/Pause) */}
          <div className="mt-8 flex items-center justify-between gap-4">
            {/* Left Button */}
            <button
              onClick={handlePrev}
              aria-label="Previous Success Story"
              className="p-3 rounded-2xl bg-[#0D2A4A] hover:bg-[#153e6b] text-white border border-slate-700/80 hover:border-[#2EA8FF]/50 transition-all shadow-lg active:scale-95 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5 text-[#2EA8FF]" />
            </button>

            {/* Middle: Pagination Indicator Dots & Auto-play toggle */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                {activeStories.map((s, idx) => (
                  <button
                    key={s.id}
                    onClick={() => {
                      setDirection(idx > currentIndex ? 1 : -1);
                      setCurrentIndex(idx);
                    }}
                    aria-label={`Go to slide ${idx + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      idx === currentIndex % activeStories.length
                        ? 'w-8 bg-[#2EA8FF]'
                        : 'w-2 bg-slate-700 hover:bg-slate-500'
                    }`}
                  />
                ))}
              </div>

              {/* Play / Pause Toggle Button */}
              <button
                onClick={() => setIsAutoPlaying(!isAutoPlaying)}
                aria-label={isAutoPlaying ? 'Pause Autoplay' : 'Resume Autoplay'}
                className="p-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors cursor-pointer text-xs"
                title={isAutoPlaying ? 'Pause rotation' : 'Play rotation'}
              >
                {isAutoPlaying ? (
                  <Pause className="w-3.5 h-3.5" />
                ) : (
                  <Play className="w-3.5 h-3.5 text-emerald-400" />
                )}
              </button>

              <span className="text-xs font-mono text-slate-400">
                {(currentIndex % activeStories.length) + 1} / {activeStories.length}
              </span>
            </div>

            {/* Right Button */}
            <button
              onClick={handleNext}
              aria-label="Next Success Story"
              className="p-3 rounded-2xl bg-[#0D2A4A] hover:bg-[#153e6b] text-white border border-slate-700/80 hover:border-[#2EA8FF]/50 transition-all shadow-lg active:scale-95 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5 text-[#2EA8FF]" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
