import React, { useState } from 'react';
import { LogicSphereLogo } from './LogicSphereLogo';
import { ArrowRight, Sparkles, TrendingUp, Users, Target, ShieldCheck, CheckCircle2, ChevronRight, Activity, MessageCircle } from 'lucide-react';

interface HeroSectionProps {
  onOpenConsultation: () => void;
  onExploreServices: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenConsultation,
  onExploreServices,
}) => {
  const [activeStage, setActiveStage] = useState<number>(0);

  const stages = [
    {
      id: 'audience',
      step: '01',
      title: 'Audience',
      icon: Users,
      metric: 'Targeted Intent',
      desc: 'Pinpointing high-intent buyers using demographic & behavioral intelligence',
      color: 'from-blue-500/20 to-blue-600/30',
      accent: '#2EA8FF',
    },
    {
      id: 'campaign',
      step: '02',
      title: 'Campaign',
      icon: Target,
      metric: 'Multi-Channel',
      desc: 'Precision ad delivery across Google, Meta, and conversion search funnels',
      color: 'from-cyan-500/20 to-blue-500/30',
      accent: '#38BDF8',
    },
    {
      id: 'leads',
      step: '03',
      title: 'Leads',
      icon: TrendingUp,
      metric: 'High Conversion',
      desc: 'Optimized landing pages and automated capture that filter real buyers',
      color: 'from-indigo-500/20 to-blue-600/30',
      accent: '#6366F1',
    },
    {
      id: 'growth',
      step: '04',
      title: 'Growth',
      icon: Activity,
      metric: 'Sustainable ROI',
      desc: 'Iterative performance analysis scaling revenues with confidence',
      color: 'from-emerald-500/20 to-teal-500/30',
      accent: '#10B981',
    },
  ];

  return (
    <section
      id="hero"
      className="relative pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden bg-gradient-to-b from-[#071A2F] via-[#0A223E] to-[#071A2F] text-white"
    >
      {/* Background Ambience & Grid Pattern */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Subtle geometric grid */}
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, #2EA8FF 1px, transparent 0)`,
            backgroundSize: '36px 36px',
          }}
        />
        {/* Soft Radial Ambient Glows */}
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-[#2EA8FF]/15 rounded-full blur-3xl" />
        <div className="absolute top-1/3 -right-32 w-[30rem] h-[30rem] bg-[#0070F3]/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-32 left-1/3 w-80 h-80 bg-[#0D2A4A]/60 rounded-full blur-2xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Messaging & CTAs */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left">
            
            {/* Small Trust Line Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0D2A4A]/80 border border-[#2EA8FF]/30 text-xs sm:text-sm font-medium text-slate-200 w-fit mb-6 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#2EA8FF] animate-pulse" />
              <span>Digital Marketing • Lead Generation • Web Development</span>
            </div>

            {/* Brand Title */}
            <h2
              className="text-xs sm:text-sm uppercase tracking-[0.28em] font-bold text-[#2EA8FF] mb-3"
              style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
            >
              LOGICSPHERE SOLUTIONS
            </h2>

            {/* Main Tagline */}
            <h1
              className="text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold tracking-tight text-white leading-[1.15] mb-6"
              style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
            >
              Where Strategy Meets{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2EA8FF] via-[#70C5FF] to-white">
                Digital Growth.
              </span>
            </h1>

            {/* Exact Paragraph copy */}
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mb-8 font-normal">
              Data-driven digital marketing and technology solutions designed to help businesses
              attract the right audience, generate quality leads, and grow with confidence.
            </p>

            {/* CTA Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-10">
              <button
                id="hero-book-consultation-btn"
                onClick={onOpenConsultation}
                className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-xl font-bold text-white bg-[#25D366] hover:bg-[#20ba59] shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
              >
                <MessageCircle className="w-5 h-5 fill-white text-[#25D366]" />
                <span>Send Inquiry via WhatsApp</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                id="hero-explore-services-btn"
                onClick={onExploreServices}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-slate-200 bg-[#0D2A4A]/70 hover:bg-[#0D2A4A] border border-slate-700/80 hover:border-slate-500 hover:text-white transition-all duration-200"
              >
                <span>Explore Our Services</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </button>
            </div>

            {/* Key Trust Signals */}
            <div className="pt-6 border-t border-slate-800/80 grid grid-cols-3 gap-4 max-w-lg">
              <div>
                <div className="text-xl sm:text-2xl font-bold text-white font-mono">100%</div>
                <div className="text-xs text-slate-400 mt-0.5">Custom Strategy</div>
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-bold text-[#2EA8FF] font-mono">0%</div>
                <div className="text-xs text-slate-400 mt-0.5">Vanity Metrics</div>
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-bold text-emerald-400 font-mono">ROI</div>
                <div className="text-xs text-slate-400 mt-0.5">Business-Driven</div>
              </div>
            </div>

          </div>

          {/* Right Column: Hero Visual Graphic */}
          {/* User Request: 
              "Existing LogicSphere logo"
              "Abstract digital growth graphic"
              "Subtle animated data/connection elements"
              "Clean dashboard/marketing visualization"
              "Audience → Campaign → Leads → Growth এর মধ্যে animated blue connection lines/data particles থাকবে।"
          */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md lg:max-w-none bg-[#0D2A4A]/50 border border-[#2EA8FF]/20 rounded-2xl p-6 sm:p-7 shadow-2xl backdrop-blur-md">
              
              {/* Top Bar of the Graphic Display */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-700/60 mb-6">
                <div className="flex items-center gap-2.5">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  <span className="text-xs font-mono text-slate-400 ml-2">Digital Growth Architecture</span>
                </div>
                <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-[#2EA8FF]/10 text-[11px] font-medium text-[#2EA8FF]">
                  <Activity className="w-3 h-3 animate-spin" style={{ animationDuration: '4s' }} />
                  <span>Live Pipeline</span>
                </div>
              </div>

              {/* Logo Emblem Centerpiece with Digital Circuit Accents */}
              <div className="relative flex flex-col items-center justify-center p-5 mb-6 rounded-xl bg-gradient-to-b from-[#071A2F]/90 to-[#0A223E]/90 border border-slate-700/60">
                {/* Circuit Grid Rings in background */}
                <div className="absolute inset-0 flex items-center justify-center opacity-30 pointer-events-none">
                  <div className="w-48 h-48 rounded-full border border-dashed border-[#2EA8FF] animate-spin" style={{ animationDuration: '40s' }} />
                  <div className="absolute w-36 h-36 rounded-full border border-[#2EA8FF]/40" />
                </div>

                {/* Exact LogicSphere Logo */}
                <div className="relative z-10 flex flex-col items-center">
                  <LogicSphereLogo variant="light" size="lg" align="vertical" />
                </div>
              </div>

              {/* Abstract Digital Growth Flow: Audience → Campaign → Leads → Growth */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs text-slate-400 font-mono px-1">
                  <span>SYSTEM PROGRESSION</span>
                  <span className="text-[#2EA8FF]">Step {activeStage + 1} of 4</span>
                </div>

                <div className="grid grid-cols-4 gap-2">
                  {stages.map((stage, idx) => {
                    const isSelected = activeStage === idx;
                    const Icon = stage.icon;
                    return (
                      <button
                        key={stage.id}
                        onClick={() => setActiveStage(idx)}
                        className={`relative p-2.5 rounded-lg text-left transition-all flex flex-col items-center text-center cursor-pointer ${
                          isSelected
                            ? 'bg-[#2EA8FF]/20 border border-[#2EA8FF] text-white shadow-md shadow-[#2EA8FF]/20'
                            : 'bg-[#071A2F]/80 border border-slate-700/60 text-slate-400 hover:text-slate-200 hover:border-slate-600'
                        }`}
                      >
                        <Icon
                          className={`w-4 h-4 mb-1 ${
                            isSelected ? 'text-[#2EA8FF]' : 'text-slate-400'
                          }`}
                        />
                        <span className="text-[11px] font-bold tracking-tight">{stage.title}</span>
                        {isSelected && (
                          <span className="absolute -bottom-1 w-2 h-2 bg-[#2EA8FF] rounded-full" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Dynamic Stage Details Card */}
                <div className="mt-3 p-3.5 rounded-xl bg-[#071A2F]/90 border border-slate-700/70">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-semibold text-white flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#2EA8FF]" />
                      {stages[activeStage].title} Phase
                    </span>
                    <span className="text-[11px] font-mono text-[#2EA8FF] bg-[#2EA8FF]/10 px-2 py-0.5 rounded">
                      {stages[activeStage].metric}
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {stages[activeStage].desc}
                  </p>
                </div>
              </div>

              {/* Live Flow Connection Visualizer */}
              <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                <span className="flex items-center gap-1 text-[11px]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  Strategy-first alignment
                </span>
                <span className="text-[11px] font-mono text-slate-500">
                  LogicSphere Engine
                </span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
