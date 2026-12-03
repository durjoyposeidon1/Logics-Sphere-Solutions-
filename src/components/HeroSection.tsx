import React, { useState } from 'react';
import {
  ArrowRight,
  TrendingUp,
  Users,
  Target,
  ChevronRight,
  Activity,
  MessageCircle,
} from 'lucide-react';
import { AnimatedGradientText } from './animations/AnimatedGradientText';
import { FloatingGradientOrbs } from './animations/FloatingGradientOrbs';
import { HeroCinematic3DVisual } from './HeroCinematic3DVisual';
import { CinematicBackgroundSystem } from './CinematicBackgroundSystem';

interface HeroSectionProps {
  onOpenConsultation: () => void;
  onExploreServices: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenConsultation,
  onExploreServices,
}) => {
  const [activeStage, setActiveStage] = useState<number>(0);

  return (
    <section
      id="hero"
      className="relative pt-24 pb-16 md:pt-32 md:pb-24 bg-transparent text-white z-10 overflow-hidden"
    >
      {/* Cinematic Background System with Layered Gradients */}
      <CinematicBackgroundSystem variant="hero" showParticles={true} showTrails={true} />

      {/* Floating Gradient Orbs Ambient Aura in Hero Background */}
      <FloatingGradientOrbs count={2} opacity={0.28} blurAmount={95} />

      {/* Hero Content Container */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Messaging & CTAs (Zero opacity-0 delay for instant FCP & LCP) */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left">
            <div className="flex items-center gap-2 text-xs font-mono tracking-widest uppercase text-[#38A8FF] font-bold mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#48D8FF]" />
              <span>Digital Marketing</span>
              <span className="text-[#8DA0BC]">·</span>
              <span>Web Engineering</span>
              <span className="text-[#8DA0BC]">·</span>
              <span>Software &amp; ERP</span>
            </div>

            <div className="mb-3">
              <AnimatedGradientText
                preset="electricBlue"
                glow={true}
                as="h2"
                className="text-xs sm:text-sm uppercase tracking-[0.25em] font-extrabold text-[#38A8FF]"
              >
                LOGICSPHERE SOLUTIONS
              </AnimatedGradientText>
            </div>

            <h1
              className="text-3xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-white leading-[1.15] mb-6 drop-shadow-md"
              style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
            >
              Where Strategy Meets{' '}
              <span className="block sm:inline text-transparent bg-clip-text bg-gradient-to-r from-[#38A8FF] via-[#48D8FF] to-[#F5F8FF]">
                High-Intent Leads.
              </span>
            </h1>

            <p className="mb-8 max-w-2xl text-base sm:text-lg text-slate-300 leading-relaxed font-normal drop-shadow-sm">
              Data-driven digital marketing and technology solutions designed to help businesses
              attract the right audience, generate{' '}
              <span className="text-[#48D8FF] font-semibold">quality leads,</span> and grow with{' '}
              <span className="text-[#48D8FF] font-semibold">confidence.</span>
            </p>

            {/* Primary Action Buttons + Inquiry CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-10 flex-wrap">
              <a
                id="hero-book-consultation-btn"
                href="https://wa.me/8801618921651?text=Hi%20LogicSphere%20Solutions,%20I%20would%20like%20to%20discuss%20a%20strategy%20for%20high-intent%20lead%20acquisition."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-xl font-bold text-white bg-[#25D366] hover:bg-[#20ba59] shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer text-sm sm:text-base border border-emerald-400/40"
              >
                <MessageCircle className="w-5 h-5 fill-white text-[#25D366]" />
                <span>Inquire via WhatsApp</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={onOpenConsultation}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-white bg-transparent hover:bg-white/10 border border-white/25 hover:border-[#38A8FF] transition-all duration-200 cursor-pointer text-sm shadow-md"
              >
                <span>Free Growth Audit</span>
                <ChevronRight className="w-4 h-4 text-[#38A8FF]" />
              </button>

              <button
                id="hero-explore-services-btn"
                onClick={onExploreServices}
                className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl font-medium text-slate-200 hover:text-white hover:bg-white/10 border border-transparent hover:border-white/20 transition-all duration-200 cursor-pointer text-sm"
              >
                <span>Explore Services</span>
              </button>
            </div>

            {/* Key Trust Signals */}
            <div className="pt-6 border-t border-[#38A8FF]/15 grid grid-cols-3 gap-4 max-w-lg">
              <div>
                <span className="block text-xl sm:text-2xl font-black text-[#38A8FF]">100%</span>
                <span className="text-xs text-slate-400">Ad Transparency</span>
              </div>
              <div>
                <span className="block text-xl sm:text-2xl font-black text-white">Direct</span>
                <span className="text-xs text-slate-400">WhatsApp Inquiries</span>
              </div>
              <div>
                <span className="block text-xl sm:text-2xl font-black text-[#48D8FF]">ROI-First</span>
                <span className="text-xs text-slate-400">Acquisition Pipeline</span>
              </div>
            </div>
          </div>

          {/* Right Column: Custom Abstract 3D Visual with Interactive Pipeline Stages */}
          <div className="lg:col-span-5 flex justify-center">
            <HeroCinematic3DVisual
              activeStageIndex={activeStage}
              onSelectStage={(idx) => setActiveStage(idx)}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
