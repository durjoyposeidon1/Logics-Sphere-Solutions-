import React, { useState, useRef, useEffect } from 'react';
import { LogicSphereLogo } from './LogicSphereLogo';
import {
  ArrowRight,
  TrendingUp,
  Users,
  Target,
  CheckCircle2,
  ChevronRight,
  Activity,
  MessageCircle,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Sparkles
} from 'lucide-react';
import { useMedia } from '../contexts/MediaContext';
import { getLocalVideoBlob } from '../utils/videoStorage';
import { loadCloudVideoBlobUrl, PRESET_BACKGROUND_VIDEOS } from '../services/mediaSettingsService';
import { motion } from 'framer-motion';
import { TextRotator, AnimatedFadeUp, AnimatedWordReveal } from './AnimatedText';
import {
  TextRevealAnimation,
  TypingAnimation,
  AnimatedGradientText,
  StaggerContainer,
  StaggerCard,
  FloatingGradientOrbs,
} from './animations';
import { AnimationShowcaseModal } from './animations/AnimationShowcaseModal';

interface HeroSectionProps {
  onOpenConsultation: () => void;
  onExploreServices: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenConsultation,
  onExploreServices,
}) => {
  const [activeStage, setActiveStage] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [isShowcaseOpen, setIsShowcaseOpen] = useState<boolean>(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const { settings } = useMedia();
  const videoSettings = settings.videoBackground;
  const [activeVideoSrc, setActiveVideoSrc] = useState<string>(
    videoSettings.videoUrl || PRESET_BACKGROUND_VIDEOS[0].url
  );

  useEffect(() => {
    let isCancelled = false;

    if (videoSettings.videoUrl === 'cloud_chunked_video' && videoSettings.chunkCount) {
      loadCloudVideoBlobUrl(
        videoSettings.chunkCount,
        videoSettings.updatedAt || 0,
        videoSettings.mimeType || 'video/mp4'
      ).then((blobUrl) => {
        if (!isCancelled) {
          if (blobUrl) {
            setActiveVideoSrc(blobUrl);
          } else {
            setActiveVideoSrc(PRESET_BACKGROUND_VIDEOS[0].url);
          }
        }
      });
    } else if (videoSettings.videoUrl === 'local_indexeddb_video' || !videoSettings.videoUrl) {
      getLocalVideoBlob('custom_hero_video').then((blob) => {
        if (!isCancelled) {
          if (blob) {
            const blobUrl = URL.createObjectURL(blob);
            setActiveVideoSrc(blobUrl);
          } else {
            setActiveVideoSrc(PRESET_BACKGROUND_VIDEOS[0].url);
          }
        }
      });
    } else {
      setActiveVideoSrc(videoSettings.videoUrl || PRESET_BACKGROUND_VIDEOS[0].url);
    }

    return () => {
      isCancelled = true;
    };
  }, [videoSettings.videoUrl, videoSettings.chunkCount, videoSettings.updatedAt, videoSettings.mimeType]);

  useEffect(() => {
    const playAttempt = () => {
      if (videoRef.current) {
        videoRef.current.play().then(() => {
          setIsPlaying(true);
        }).catch(() => {
          // Mobile browser will allow playback on first touch/interaction
        });
      }
    };

    playAttempt();

    const onUserInteraction = () => {
      playAttempt();
    };

    window.addEventListener('touchstart', onUserInteraction, { once: true, passive: true });
    window.addEventListener('scroll', onUserInteraction, { once: true, passive: true });
    window.addEventListener('click', onUserInteraction, { once: true, passive: true });

    return () => {
      window.removeEventListener('touchstart', onUserInteraction);
      window.removeEventListener('scroll', onUserInteraction);
      window.removeEventListener('click', onUserInteraction);
    };
  }, [videoSettings.videoUrl]);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
      }
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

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
      className="relative pt-28 pb-20 md:pt-36 md:pb-28 bg-transparent text-white z-10 overflow-hidden"
    >
      {/* 5. Floating Gradient Orbs Ambient Aura in Hero Background */}
      <FloatingGradientOrbs count={3} opacity={0.38} blurAmount={95} />

      {/* Hero Content Container */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Messaging & CTAs */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left">
            
            {/* Small Trust Line Badge */}
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0D2A4A]/80 border border-[#2EA8FF]/30 text-xs sm:text-sm font-medium text-slate-200 w-fit mb-6 shadow-sm backdrop-blur-md"
            >
              <span className="w-2 h-2 rounded-full bg-[#2EA8FF] animate-pulse" />
              <span>Digital Marketing • Lead Generation • Web Development</span>
            </motion.div>

            {/* 3. Animated Gradient Text Brand Title */}
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
              className="mb-3"
            >
              <AnimatedGradientText
                preset="electricBlue"
                glow={true}
                as="h2"
                className="text-xs sm:text-sm uppercase tracking-[0.28em] font-bold"
              >
                LOGICSPHERE SOLUTIONS
              </AnimatedGradientText>
            </motion.div>

            {/* 2. Main Tagline with Fluid Typing Animation */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold tracking-tight text-white leading-[1.18] mb-6 drop-shadow-md"
              style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
            >
              Where Strategy Meets{' '}
              <TypingAnimation
                phrases={[
                  'Digital Growth.',
                  'Predictable Pipelines.',
                  'High-Intent Leads.',
                  'Scalable Ad ROI.',
                  'Compounding Revenue.',
                ]}
                typingSpeed={60}
                deletingSpeed={32}
                pauseDuration={2400}
                textClassName="text-transparent bg-clip-text bg-gradient-to-r from-[#2EA8FF] via-[#70C5FF] to-white font-extrabold"
              />
            </motion.h1>

            {/* 1. Paragraph copy with Text Reveal Animation */}
            <div className="mb-8">
              <TextRevealAnimation
                as="p"
                text="Data-driven digital marketing and technology solutions designed to help businesses attract the right audience, generate quality leads, and grow with confidence."
                className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl font-normal drop-shadow-sm"
                highlightWords={['quality', 'leads,', 'confidence.']}
                highlightClass="text-[#70C5FF] font-semibold"
                delay={0.25}
                stagger={0.03}
              />
            </div>

            {/* CTA Action Buttons + Animation Showcase Trigger */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45, ease: 'easeOut' }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 mb-10 flex-wrap"
            >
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
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-slate-200 bg-[#0D2A4A]/80 hover:bg-[#0D2A4A] border border-slate-700/80 hover:border-slate-500 hover:text-white transition-all duration-200 backdrop-blur-md cursor-pointer"
              >
                <span>Explore Services</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </button>

              <button
                type="button"
                onClick={() => setIsShowcaseOpen(true)}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-3.5 rounded-xl font-medium text-xs text-[#2EA8FF] bg-[#0D2A4A]/60 hover:bg-[#0D2A4A] border border-[#2EA8FF]/40 hover:border-[#2EA8FF]/80 transition-all duration-200 backdrop-blur-md cursor-pointer shadow-md hover:shadow-[#2EA8FF]/15"
                title="Open Interactive 5 Animations Playground"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#2EA8FF] animate-pulse" />
                <span>5 Animations Demo</span>
              </button>
            </motion.div>

            {/* Key Trust Signals */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.55, ease: 'easeOut' }}
              className="pt-6 border-t border-slate-800/80 grid grid-cols-3 gap-4 max-w-lg"
            >
              <div>
                <span className="block text-xl sm:text-2xl font-black text-[#2EA8FF]">100%</span>
                <span className="text-xs text-slate-400">Ad Transparency</span>
              </div>
              <div>
                <span className="block text-xl sm:text-2xl font-black text-white">Direct</span>
                <span className="text-xs text-slate-400">WhatsApp Inquiries</span>
              </div>
              <div>
                <span className="block text-xl sm:text-2xl font-black text-emerald-400">ROI-First</span>
                <span className="text-xs text-slate-400">Acquisition Pipeline</span>
              </div>
            </motion.div>

          </div>

          {/* Right Column: Interactive 4-Stage Acquisition Engine Visualizer */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-[#0B1E36]/90 border border-[#1A3D66] p-6 sm:p-7 shadow-2xl backdrop-blur-xl relative overflow-hidden">
              
              {/* Subtle visual accent */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-[#2EA8FF]/10 rounded-full blur-2xl pointer-events-none" />

              <div className="flex items-center justify-between mb-5 pb-4 border-b border-slate-800">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#2EA8FF]/10 flex items-center justify-center text-[#2EA8FF]">
                    <TrendingUp className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white tracking-wide">
                      Lead Acquisition Engine
                    </h3>
                    <p className="text-[11px] text-slate-400">
                      Predictable 4-Phase Funnel
                    </p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[11px] font-semibold text-emerald-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Live Funnel
                </span>
              </div>

              {/* 4. Staggered Card Animation: Interactive Stages Navigation */}
              <StaggerContainer stagger={0.08} delay={0.15} className="space-y-3">
                {stages.map((stage, idx) => {
                  const Icon = stage.icon;
                  const isActive = activeStage === idx;

                  return (
                    <StaggerCard
                      key={stage.id}
                      hoverLift={false}
                      onClick={() => setActiveStage(idx)}
                      className={`p-3 rounded-2xl border transition-all duration-200 cursor-pointer ${
                        isActive
                          ? 'bg-[#0D2A4A] border-[#2EA8FF]/60 shadow-lg shadow-[#0070F3]/10 translate-x-1'
                          : 'bg-white/5 border-white/5 hover:bg-white/10 text-slate-400'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-xs transition-colors ${
                              isActive
                                ? 'bg-[#2EA8FF] text-[#071A2F]'
                                : 'bg-slate-800 text-slate-400'
                            }`}
                          >
                            <Icon className="w-4 h-4" />
                          </div>

                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-mono text-slate-400">
                                {stage.step}
                              </span>
                              <span
                                className={`text-sm font-bold transition-colors ${
                                  isActive ? 'text-white' : 'text-slate-300'
                                }`}
                              >
                                {stage.title}
                              </span>
                            </div>
                          </div>
                        </div>

                        <span
                          className={`text-xs font-semibold px-2 py-0.5 rounded-md ${
                            isActive
                              ? 'bg-[#2EA8FF]/20 text-[#2EA8FF]'
                              : 'text-slate-500'
                          }`}
                        >
                          {stage.metric}
                        </span>
                      </div>
                    </StaggerCard>
                  );
                })}
              </StaggerContainer>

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

      {/* 4. Ambient Video Controls (Play/Pause & Mute indicator) */}
      {videoSettings.enabled && videoSettings.videoUrl && (
        <div className="mt-8 pt-4 flex items-center justify-between text-xs text-slate-400 border-t border-white/5">
          <div className="flex items-center gap-2 text-[11px]">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Background Atmosphere: <strong>{videoSettings.title || 'Cinematic Agency Office'}</strong></span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={togglePlay}
              className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer"
              title={isPlaying ? 'Pause Background Video' : 'Play Background Video'}
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            </button>

            <button
              type="button"
              onClick={toggleMute}
              className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer"
              title={isMuted ? 'Unmute Video' : 'Mute Video'}
            >
              {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>
      )}

      {/* Interactive 5 Animations Showcase Modal */}
      <AnimationShowcaseModal
        isOpen={isShowcaseOpen}
        onClose={() => setIsShowcaseOpen(false)}
      />

    </div>
  </section>
);
};



