import React, { useRef, useState, useEffect } from 'react';
import { Lottie, type LottieHandle } from 'lottie-react';
import { motion } from 'framer-motion';
import { Play, Pause, RotateCcw, Sparkles } from 'lucide-react';
import { PROCESS_LOTTIE_MAP } from '../../data/lottieAnimations';

interface LottieProcessAnimationProps {
  stageIndex: number;
  className?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'hero';
  showControls?: boolean;
  interactiveHover?: boolean;
  stageName?: string;
}

export const LottieProcessAnimation: React.FC<LottieProcessAnimationProps> = ({
  stageIndex,
  className = '',
  size = 'md',
  showControls = false,
  interactiveHover = true,
  stageName,
}) => {
  const lottieRef = useRef<LottieHandle>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);
  const [isHovered, setIsHovered] = useState(false);

  // Safe fallback if stageIndex is out of bounds
  const safeIndex = Math.min(Math.max(0, stageIndex), 4);
  const animationData = PROCESS_LOTTIE_MAP[safeIndex] || PROCESS_LOTTIE_MAP[0];

  // Respect prefers-reduced-motion
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches && lottieRef.current) {
      lottieRef.current.pause();
      setIsPlaying(false);
    }
  }, []);

  const togglePlayPause = () => {
    if (!lottieRef.current) return;
    if (isPlaying) {
      lottieRef.current.pause();
      setIsPlaying(false);
    } else {
      lottieRef.current.play();
      setIsPlaying(true);
    }
  };

  const handleRestart = () => {
    if (!lottieRef.current) return;
    lottieRef.current.seek(0);
    lottieRef.current.play();
    setIsPlaying(true);
  };

  const handleSpeedToggle = () => {
    if (!lottieRef.current) return;
    const nextSpeed = playbackSpeed === 1 ? 1.5 : playbackSpeed === 1.5 ? 2 : 1;
    lottieRef.current.setSpeed(nextSpeed);
    setPlaybackSpeed(nextSpeed);
  };

  const sizeClasses = {
    xs: 'w-20 h-20 max-w-[80px]',
    sm: 'w-24 h-24 sm:w-28 sm:h-28 max-w-[112px]',
    md: 'w-48 h-48 sm:w-60 sm:h-60',
    lg: 'w-64 h-64 sm:w-80 sm:h-80',
    hero: 'w-72 h-72 sm:w-96 sm:h-96 lg:w-[420px] lg:h-[420px]',
  }[size];

  return (
    <div
      className={`relative flex flex-col items-center justify-center ${className}`}
      onMouseEnter={() => {
        setIsHovered(true);
        if (interactiveHover && lottieRef.current && isPlaying) {
          lottieRef.current.setSpeed(1.25);
        }
      }}
      onMouseLeave={() => {
        setIsHovered(false);
        if (interactiveHover && lottieRef.current && isPlaying) {
          lottieRef.current.setSpeed(playbackSpeed);
        }
      }}
    >
      {/* Cinematic Ambient Glow Behind Lottie */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
        <div
          className={`rounded-full transition-all duration-700 blur-3xl opacity-35 ${
            isHovered
              ? 'bg-[#38A8FF]/35 scale-110'
              : 'bg-[#48D8FF]/20 scale-95'
          }`}
          style={{ width: '80%', height: '80%' }}
        />
      </div>

      {/* Futuristic Orbit Ring Accents */}
      <div className="absolute inset-0 pointer-events-none rounded-3xl border border-[#38A8FF]/15 shadow-inner" />

      {/* Main Vector Lottie Animation Canvas */}
      <div className={`relative z-10 flex items-center justify-center ${sizeClasses}`}>
        <Lottie
          lottieRef={lottieRef}
          src={animationData}
          loop={true}
          autoplay={true}
          style={{ width: '100%', height: '100%' }}
        />
      </div>

      {/* Stage Badge & Controls */}
      {showControls && (
        <div className="relative z-20 mt-3 flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#061426]/90 border border-[#38A8FF]/30 backdrop-blur-md shadow-lg shadow-black/40 text-[11px] text-slate-300">
          {stageName && (
            <span className="font-mono text-[#48D8FF] font-semibold pr-2 border-r border-[#38A8FF]/20 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-[#38A8FF]" />
              <span>{stageName}</span>
            </span>
          )}

          <button
            type="button"
            onClick={togglePlayPause}
            className="p-1 rounded-md hover:bg-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer"
            title={isPlaying ? 'Pause Animation' : 'Play Animation'}
            aria-label={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? (
              <Pause className="w-3.5 h-3.5 text-[#48D8FF]" />
            ) : (
              <Play className="w-3.5 h-3.5 text-emerald-400" />
            )}
          </button>

          <button
            type="button"
            onClick={handleRestart}
            className="p-1 rounded-md hover:bg-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer"
            title="Restart Animation"
            aria-label="Restart"
          >
            <RotateCcw className="w-3 h-3 text-slate-400" />
          </button>

          <button
            type="button"
            onClick={handleSpeedToggle}
            className="px-1.5 py-0.5 rounded text-[10px] font-mono font-bold bg-[#0A1F3D] text-[#38A8FF] hover:bg-[#38A8FF]/20 transition-colors cursor-pointer"
            title="Toggle Playback Speed"
          >
            {playbackSpeed}x
          </button>
        </div>
      )}
    </div>
  );
};
