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
      className="relative pt-24 pb-16 md:pt-32 md:pb-24 bg-transparent text-white z-10 overflow-hidden"
    >
      {/* Cinematic Background System with Layered Gradients and Particles */}
      <CinematicBackgroundSystem variant="hero" showParticles={true} showTrails={true} />

      {/* Floating Gradient Orbs Ambient Aura in Hero Background */}
      <FloatingGradientOrbs count={3} opacity={0.32} blurAmount={95} />

      {/* Hero Content Container */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* Left Column: Messaging & CTAs */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left">
            
            {/* Quiet, Anti-Pill Strategic Kicker */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="flex items-center gap-2 text-xs font-mono tracking-widest uppercase text-[#38A8FF] font-bold mb-4"
            >
              <span className="w-2 h-2 rounded-full bg-[#48D8FF] shadow-[0_0_8px_#48D8FF] animate-pulse" />
              <span>Digital Marketing</span>
              <span className="text-[#8DA0BC]">·</span>
              <span>Lead Generation</span>
              <span className="text-[#8DA0BC]">·</span>
              <span>Web Development</span>
            </motion.div>

            {/* Brand Title */}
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
                className="text-xs sm:text-sm uppercase tracking-[0.25em] font-extrabold text-[#38A8FF]"
              >
                LOGICSPHERE SOLUTIONS
              </AnimatedGradientText>
            </motion.div>

            {/* Main Tagline with Refined Blue Gradient to Selected Words */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="text-3xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-white leading-[1.15] mb-6 drop-shadow-md"
              style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
            >
              Where Strategy Meets{' '}
              <span className="block sm:inline text-transparent bg-clip-text bg-gradient-to-r from-[#38A8FF] via-[#48D8FF] to-[#F5F8FF]">
                High-Intent Leads.
              </span>
            </motion.h1>

            {/* Paragraph copy with Text Reveal Animation */}
            <div className="mb-8 max-w-2xl">
              <TextRevealAnimation
                as="p"
                text="Data-driven digital marketing and technology solutions designed to help businesses attract the right audience, generate quality leads, and grow with confidence."
                className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal drop-shadow-sm"
                highlightWords={['quality', 'leads,', 'confidence.']}
                highlightClass="text-[#48D8FF] font-semibold"
                delay={0.25}
                stagger={0.03}
              />
            </div>

            {/* Primary Action Buttons + Inquiry CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45, ease: 'easeOut' }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-10 flex-wrap"
            >
              {/* Prominent WhatsApp Inquiry CTA */}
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

              {/* Consultation Modal Trigger */}
              <button
                type="button"
                onClick={onOpenConsultation}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-[#F5F8FF] bg-[#0A1F3D]/80 hover:bg-[#0A1F3D] border border-[#38A8FF]/30 hover:border-[#38A8FF]/70 transition-all duration-200 backdrop-blur-md cursor-pointer text-sm shadow-md"
              >
                <span>Free Growth Audit</span>
                <ChevronRight className="w-4 h-4 text-[#38A8FF]" />
              </button>

              {/* Explore Services */}
              <button
                id="hero-explore-services-btn"
                onClick={onExploreServices}
                className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl font-medium text-slate-300 hover:text-white hover:bg-white/5 border border-transparent hover:border-white/10 transition-all duration-200 cursor-pointer text-sm"
              >
                <span>Explore Services</span>
              </button>

              {/* 5 Animations Showcase Trigger */}
              <button
                type="button"
                onClick={() => setIsShowcaseOpen(true)}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-3 rounded-xl font-medium text-xs text-[#38A8FF] bg-[#0A1F3D]/40 hover:bg-[#0A1F3D] border border-[#38A8FF]/30 hover:border-[#38A8FF]/70 transition-all duration-200 backdrop-blur-md cursor-pointer shadow-sm ml-auto sm:ml-0"
                title="Open Interactive 5 Animations Playground"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#48D8FF] animate-pulse" />
                <span>Animations Demo</span>
              </button>
            </motion.div>

            {/* Key Trust Signals */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.55, ease: 'easeOut' }}
              className="pt-6 border-t border-[#38A8FF]/15 grid grid-cols-3 gap-4 max-w-lg"
            >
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
            </motion.div>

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
    </section>
  );
};



