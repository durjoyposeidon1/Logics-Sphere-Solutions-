import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  X,
  Type,
  RotateCcw,
  Palette,
  Layers,
  CircleDot,
  CheckCircle2,
  Play,
  Sliders,
  ExternalLink,
} from 'lucide-react';
import { TextRevealAnimation } from './TextRevealAnimation';
import { TypingAnimation } from './TypingAnimation';
import { AnimatedGradientText, GradientPreset } from './AnimatedGradientText';
import { StaggerContainer, StaggerCard } from './StaggeredCardAnimation';
import { FloatingGradientOrbs } from './FloatingGradientOrbs';

interface AnimationShowcaseModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AnimationShowcaseModal: React.FC<AnimationShowcaseModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<'all' | 'reveal' | 'typing' | 'gradient' | 'cards' | 'orbs'>('all');
  const [revealKey, setRevealKey] = useState<number>(0);
  const [cardsKey, setCardsKey] = useState<number>(0);
  const [selectedGradient, setSelectedGradient] = useState<GradientPreset>('electricBlue');
  const [orbIntensity, setOrbIntensity] = useState<number>(0.45);
  const [customTypingSpeed, setCustomTypingSpeed] = useState<number>(65);

  const typingPhrases = [
    'High-ROAS Google Ads Architecture',
    'Full-Funnel Meta Social Systems',
    'Predictable Inbound Lead Pipelines',
    'High-Converting Web Development',
    'Compounding Revenue Acquisition',
  ];

  const sampleCards = [
    {
      title: 'Google Ads System',
      tag: 'Search Capture',
      desc: 'Pinpointing purchase-ready users with structured negative keyword filters and bidding strategies.',
      metric: '4.8x Avg ROAS',
    },
    {
      title: 'Meta Funnel Scaling',
      tag: 'Social Reach',
      desc: 'Dynamic video, carousel, and custom lookalike campaigns that scale qualified attention.',
      metric: '68% Lower CPA',
    },
    {
      title: 'Conversion Web Assets',
      tag: 'Technology',
      desc: 'Sub-second loading times, frictionless form funnels, and enterprise-grade UI designs.',
      metric: '+142% Inquiries',
    },
  ];

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#071A2F]/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-4xl max-h-[90vh] overflow-hidden rounded-3xl bg-[#0B1E36] border border-[#2EA8FF]/40 shadow-2xl flex flex-col text-white z-10"
        >
          {/* Header */}
          <div className="p-6 border-b border-slate-800 flex items-center justify-between bg-[#071A2F]/90">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#2EA8FF]/20 border border-[#2EA8FF]/40 flex items-center justify-center text-[#2EA8FF]">
                <Sparkles className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white flex items-center gap-2 font-heading">
                  5 Core Interactive Animations Showcase
                </h3>
                <p className="text-xs text-slate-300">
                  Live playground & diagnostics for Text Reveal, Typing, Gradient Text, Staggered Cards & Floating Orbs
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Tabs */}
          <div className="px-6 py-3 border-b border-slate-800/80 bg-[#071A2F]/50 flex items-center gap-2 overflow-x-auto text-xs font-semibold">
            {[
              { id: 'all', label: 'All 5 Combined' },
              { id: 'reveal', label: '1. Text Reveal' },
              { id: 'typing', label: '2. Typing Effect' },
              { id: 'gradient', label: '3. Gradient Text' },
              { id: 'cards', label: '4. Staggered Cards' },
              { id: 'orbs', label: '5. Floating Orbs' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-3.5 py-1.5 rounded-xl transition-all cursor-pointer whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-[#2EA8FF] text-[#071A2F] font-bold shadow-md shadow-[#2EA8FF]/20'
                    : 'bg-white/5 hover:bg-white/10 text-slate-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Body */}
          <div className="p-6 overflow-y-auto space-y-6 relative flex-1">
            
            {/* Background Floating Orbs Active in Modal */}
            <FloatingGradientOrbs count={3} opacity={orbIntensity} blurAmount={80} />

            {/* TAB: ALL or SPECIFIC SECTIONS */}

            {/* 1. Text Reveal Animation */}
            {(activeTab === 'all' || activeTab === 'reveal') && (
              <div className="relative p-5 rounded-2xl bg-[#071A2F]/80 border border-slate-700/80 backdrop-blur-md">
                <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-lg bg-[#2EA8FF]/20 text-[#2EA8FF] flex items-center justify-center text-xs font-bold font-mono">
                      1
                    </span>
                    <h4 className="text-sm font-bold text-white uppercase tracking-wider font-heading">
                      Text Reveal Animation
                    </h4>
                  </div>
                  <button
                    onClick={() => setRevealKey((k) => k + 1)}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-xs text-[#2EA8FF] font-medium transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Replay Reveal
                  </button>
                </div>

                <div key={revealKey} className="py-4 text-center sm:text-left">
                  <TextRevealAnimation
                    as="h3"
                    text="Precision Digital Engineering Built for Scalable Client Acquisition"
                    className="text-2xl sm:text-3xl font-extrabold text-white"
                    highlightWords={['Scalable', 'Client', 'Acquisition']}
                    highlightClass="text-transparent bg-clip-text bg-gradient-to-r from-[#2EA8FF] via-[#70C5FF] to-white"
                    stagger={0.05}
                  />
                  <p className="mt-3 text-xs text-slate-400">
                    Physics: masked overflow-hidden clipping with spring-loaded y-axis translation and subtle unblurring.
                  </p>
                </div>
              </div>
            )}

            {/* 2. Typing Animation */}
            {(activeTab === 'all' || activeTab === 'typing') && (
              <div className="relative p-5 rounded-2xl bg-[#071A2F]/80 border border-slate-700/80 backdrop-blur-md">
                <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-lg bg-[#2EA8FF]/20 text-[#2EA8FF] flex items-center justify-center text-xs font-bold font-mono">
                      2
                    </span>
                    <h4 className="text-sm font-bold text-white uppercase tracking-wider font-heading">
                      Typing Animation
                    </h4>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <span>Speed: {customTypingSpeed}ms</span>
                    <input
                      type="range"
                      min="30"
                      max="120"
                      value={customTypingSpeed}
                      onChange={(e) => setCustomTypingSpeed(Number(e.target.value))}
                      className="w-20 accent-[#2EA8FF] cursor-pointer"
                    />
                  </div>
                </div>

                <div className="py-4">
                  <div className="text-lg sm:text-2xl font-bold text-slate-200">
                    We specialize in{' '}
                    <TypingAnimation
                      phrases={typingPhrases}
                      typingSpeed={customTypingSpeed}
                      deletingSpeed={30}
                      pauseDuration={2000}
                      className="font-heading"
                    />
                  </div>
                  <p className="mt-3 text-xs text-slate-400">
                    Cycles smoothly through strategic propositions with natural cadence, pause timing, and blinking indicator.
                  </p>
                </div>
              </div>
            )}

            {/* 3. Animated Gradient Text */}
            {(activeTab === 'all' || activeTab === 'gradient') && (
              <div className="relative p-5 rounded-2xl bg-[#071A2F]/80 border border-slate-700/80 backdrop-blur-md">
                <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-800 flex-wrap gap-2">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-lg bg-[#2EA8FF]/20 text-[#2EA8FF] flex items-center justify-center text-xs font-bold font-mono">
                      3
                    </span>
                    <h4 className="text-sm font-bold text-white uppercase tracking-wider font-heading">
                      Animated Gradient Text
                    </h4>
                  </div>

                  {/* Gradient Presets */}
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {(['electricBlue', 'cyanIndigo', 'aurora', 'emeraldSky', 'sunsetGold', 'silverBlue'] as GradientPreset[]).map((preset) => (
                      <button
                        key={preset}
                        onClick={() => setSelectedGradient(preset)}
                        className={`text-[11px] px-2 py-0.5 rounded capitalize transition-all cursor-pointer ${
                          selectedGradient === preset
                            ? 'bg-[#2EA8FF]/20 text-[#2EA8FF] border border-[#2EA8FF]/50 font-bold'
                            : 'bg-white/5 text-slate-400 hover:text-white'
                        }`}
                      >
                        {preset.replace(/([A-Z])/g, ' $1')}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="py-4">
                  <AnimatedGradientText
                    preset={selectedGradient}
                    speed="normal"
                    glow={true}
                    as="h3"
                    className="text-2xl sm:text-4xl font-black font-heading"
                  >
                    Continuous Liquid Shimmer & High-Contrast Typography
                  </AnimatedGradientText>
                  <p className="mt-3 text-xs text-slate-400">
                    Liquid keyframe flow with 300% background-size sweep and optional ambient glow filter.
                  </p>
                </div>
              </div>
            )}

            {/* 4. Staggered Card Animation */}
            {(activeTab === 'all' || activeTab === 'cards') && (
              <div className="relative p-5 rounded-2xl bg-[#071A2F]/80 border border-slate-700/80 backdrop-blur-md">
                <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-lg bg-[#2EA8FF]/20 text-[#2EA8FF] flex items-center justify-center text-xs font-bold font-mono">
                      4
                    </span>
                    <h4 className="text-sm font-bold text-white uppercase tracking-wider font-heading">
                      Staggered Card Animation
                    </h4>
                  </div>
                  <button
                    onClick={() => setCardsKey((k) => k + 1)}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-xs text-[#2EA8FF] font-medium transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Replay Stagger
                  </button>
                </div>

                <div key={cardsKey} className="py-4">
                  <StaggerContainer
                    stagger={0.12}
                    delay={0.05}
                    className="grid grid-cols-1 sm:grid-cols-3 gap-4"
                  >
                    {sampleCards.map((card, idx) => (
                      <StaggerCard
                        key={idx}
                        hoverLift={true}
                        className="p-4 rounded-xl bg-[#0D2A4A] border border-white/10 hover:border-[#2EA8FF]/50 transition-colors shadow-lg"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-[10px] font-mono text-[#2EA8FF] bg-[#2EA8FF]/10 px-2 py-0.5 rounded">
                            {card.tag}
                          </span>
                          <span className="text-xs font-bold text-emerald-400">
                            {card.metric}
                          </span>
                        </div>
                        <h5 className="text-sm font-bold text-white mb-1">
                          {card.title}
                        </h5>
                        <p className="text-xs text-slate-300 leading-relaxed">
                          {card.desc}
                        </p>
                      </StaggerCard>
                    ))}
                  </StaggerContainer>
                  <p className="mt-3 text-xs text-slate-400">
                    Orchestrated cascade using Framer Motion staggerChildren with spring entrance and interactive hover lift.
                  </p>
                </div>
              </div>
            )}

            {/* 5. Floating Gradient Orbs */}
            {(activeTab === 'all' || activeTab === 'orbs') && (
              <div className="relative p-5 rounded-2xl bg-[#071A2F]/80 border border-slate-700/80 backdrop-blur-md overflow-hidden">
                <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-lg bg-[#2EA8FF]/20 text-[#2EA8FF] flex items-center justify-center text-xs font-bold font-mono">
                      5
                    </span>
                    <h4 className="text-sm font-bold text-white uppercase tracking-wider font-heading">
                      Floating Gradient Orbs
                    </h4>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <span>Intensity: {Math.round(orbIntensity * 100)}%</span>
                    <input
                      type="range"
                      min="0.1"
                      max="0.8"
                      step="0.05"
                      value={orbIntensity}
                      onChange={(e) => setOrbIntensity(Number(e.target.value))}
                      className="w-20 accent-[#2EA8FF] cursor-pointer"
                    />
                  </div>
                </div>

                <div className="relative py-8 px-4 rounded-xl bg-[#061527] border border-white/5 overflow-hidden text-center min-h-[140px] flex items-center justify-center">
                  <FloatingGradientOrbs count={3} opacity={orbIntensity} blurAmount={70} />
                  <div className="relative z-10">
                    <p className="text-sm font-bold text-white">
                      Organic 2D Ambient Space Atmosphere
                    </p>
                    <p className="text-xs text-slate-400 mt-1 max-w-md mx-auto">
                      Multi-phase sine trajectories, non-blocking pointer events, responsive Gaussian blur.
                    </p>
                  </div>
                </div>
              </div>
            )}

          </div>

          {/* Footer */}
          <div className="p-4 sm:p-5 border-t border-slate-800 bg-[#071A2F] flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>All 5 animations active across Hero & core sections</span>
            </div>
            <button
              onClick={onClose}
              className="px-5 py-2 rounded-xl bg-[#2EA8FF] text-[#071A2F] font-bold text-xs hover:bg-[#70C5FF] transition-colors cursor-pointer"
            >
              Close Showcase
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
