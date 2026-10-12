import React, { useState, useRef, useEffect } from 'react';
import { useMedia } from '../contexts/MediaContext';
import { useTheme } from '../contexts/ThemeContext';
import { getLocalVideoBlob } from '../utils/videoStorage';
import { loadCloudVideoBlobUrl, PRESET_BACKGROUND_VIDEOS } from '../services/mediaSettingsService';
import { Play, Pause, Volume2, VolumeX, Video } from 'lucide-react';

const FALLBACK_VIDEOS = [
  '/videos/agency-dark-office.mp4',
  '/videos/agency-analytics-screens.mp4',
  '/videos/agency-mac-preview.mp4',
  '/videos/agency-workspace.mp4',
];

export const FixedBackgroundVideo: React.FC = () => {
  const { settings } = useMedia();
  const videoSettings = settings.videoBackground;

  const themeContext = useTheme();
  const isDark = themeContext?.theme !== 'light';

  const [activeVideoSrc, setActiveVideoSrc] = useState<string>(
    videoSettings.videoUrl || FALLBACK_VIDEOS[0]
  );
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [hasError, setHasError] = useState<boolean>(false);
  const [fallbackIndex, setFallbackIndex] = useState<number>(0);

  const videoRef = useRef<HTMLVideoElement>(null);

  // 1. Resolve active video source (cloud chunked, IndexedDB, or URL)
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
            setHasError(false);
          } else {
            setActiveVideoSrc(FALLBACK_VIDEOS[0]);
          }
        }
      }).catch(() => {
        if (!isCancelled) setActiveVideoSrc(FALLBACK_VIDEOS[0]);
      });
    } else if (videoSettings.videoUrl === 'local_indexeddb_video' || !videoSettings.videoUrl) {
      getLocalVideoBlob('custom_hero_video').then((blob) => {
        if (!isCancelled) {
          if (blob) {
            const blobUrl = URL.createObjectURL(blob);
            setActiveVideoSrc(blobUrl);
            setHasError(false);
          } else {
            setActiveVideoSrc(FALLBACK_VIDEOS[0]);
          }
        }
      }).catch(() => {
        if (!isCancelled) setActiveVideoSrc(FALLBACK_VIDEOS[0]);
      });
    } else {
      setActiveVideoSrc(videoSettings.videoUrl);
      setHasError(false);
    }

    return () => {
      isCancelled = true;
    };
  }, [
    videoSettings.videoUrl,
    videoSettings.chunkCount,
    videoSettings.updatedAt,
    videoSettings.mimeType,
  ]);

  // 2. Autoplay & Interaction Triggers (handles mobile/iOS strict policies)
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Force muted on the native DOM element to bypass autoplay restrictions
    video.muted = isMuted;
    video.defaultMuted = true;

    const attemptPlay = () => {
      if (videoRef.current) {
        videoRef.current.muted = true;
        const playPromise = videoRef.current.play();
        if (playPromise !== undefined) {
          playPromise
            .then(() => setIsPlaying(true))
            .catch(() => {
              // Browser may restrict until first user interaction
            });
        }
      }
    };

    attemptPlay();

    const onUserInteraction = () => {
      attemptPlay();
    };

    window.addEventListener('touchstart', onUserInteraction, { once: true, passive: true });
    window.addEventListener('scroll', onUserInteraction, { once: true, passive: true });
    window.addEventListener('click', onUserInteraction, { once: true, passive: true });

    return () => {
      window.removeEventListener('touchstart', onUserInteraction);
      window.removeEventListener('scroll', onUserInteraction);
      window.removeEventListener('click', onUserInteraction);
    };
  }, [activeVideoSrc, isMuted]);

  // 3. Fallback handler if a video URL fails
  const handleVideoError = () => {
    console.warn(`Video failed to play: ${activeVideoSrc}. Switching to reliable local fallback.`);
    const nextIndex = (fallbackIndex + 1) % FALLBACK_VIDEOS.length;
    setFallbackIndex(nextIndex);
    setActiveVideoSrc(FALLBACK_VIDEOS[nextIndex]);
    setHasError(true);
  };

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
      const nextMuted = !isMuted;
      videoRef.current.muted = nextMuted;
      setIsMuted(nextMuted);
    }
  };

  if (!videoSettings.enabled) {
    return null;
  }

  const overlayOpacity = typeof videoSettings.overlayOpacity === 'number' 
    ? Math.min(Math.max(videoSettings.overlayOpacity, 0.4), 0.95)
    : 0.72;

  return (
    <>
      {/* FIXED BACKGROUND VIDEO CONTAINER (ALWAYS PINNED TO VIEWPORT) */}
      <div 
        id="fixed-viewport-background-video"
        className="fixed inset-0 w-full h-full pointer-events-none z-0 overflow-hidden select-none"
        aria-hidden="true"
      >
        <video
          ref={videoRef}
          key={activeVideoSrc}
          src={activeVideoSrc}
          autoPlay
          loop
          muted={isMuted}
          playsInline
          preload="auto"
          poster={videoSettings.posterUrl || 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1920&q=80'}
          onError={handleVideoError}
          onCanPlay={() => {
            if (videoRef.current && isPlaying) {
              videoRef.current.play().catch(() => {});
            }
          }}
          className={`w-full h-full object-cover object-center transform scale-105 filter ${
            isDark
              ? 'brightness-[0.8] contrast-[1.1]'
              : 'brightness-[0.95] contrast-[1.05]'
          }`}
          style={{
            filter: videoSettings.blur ? `blur(${videoSettings.blur}px)` : undefined,
          }}
        />

        {/* Ambient Tint Overlay (Midnight Navy in dark mode, Clean Crisp Glass in light mode) */}
        <div
          className="absolute inset-0 transition-all duration-500 pointer-events-none"
          style={{
            backgroundColor: isDark
              ? `rgba(6, 20, 38, ${overlayOpacity})`
              : `rgba(248, 250, 252, ${Math.max(overlayOpacity, 0.86)})`,
          }}
        />

        {/* Ambient Radial Vignette */}
        <div 
          className="absolute inset-0 pointer-events-none transition-all duration-500"
          style={{
            background: isDark
              ? 'radial-gradient(circle at 50% 35%, transparent 25%, rgba(6, 20, 38, 0.65) 75%, rgba(4, 14, 27, 0.98) 100%)'
              : 'radial-gradient(circle at 50% 35%, transparent 30%, rgba(248, 250, 252, 0.65) 80%, rgba(241, 245, 249, 0.95) 100%)',
          }}
        />

        {/* Subtle Ambient Grid */}
        <div
          className={`absolute inset-0 pointer-events-none transition-opacity duration-300 ${
            isDark ? 'opacity-[0.06]' : 'opacity-[0.03]'
          }`}
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, ${isDark ? '#38A8FF' : '#0070F3'} 1px, transparent 0)`,
            backgroundSize: '40px 40px',
          }}
        />

        {/* Soft Ambient Corner Glows */}
        <div
          className={`absolute -top-32 -left-32 w-96 h-96 rounded-full blur-3xl pointer-events-none transition-colors duration-500 ${
            isDark ? 'bg-[#38A8FF]/15' : 'bg-[#38A8FF]/10'
          }`}
        />
        <div
          className={`absolute top-1/2 -right-32 w-[32rem] h-[32rem] rounded-full blur-3xl pointer-events-none transition-colors duration-500 ${
            isDark ? 'bg-[#48D8FF]/15' : 'bg-[#0070F3]/10'
          }`}
        />
      </div>

      {/* FLOATING SUBTLE VIDEO CONTROLS (Bottom Left for user convenience) */}
      <div
        className={`fixed bottom-6 left-6 z-40 hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full backdrop-blur-md transition-colors duration-300 shadow-xl pointer-events-auto ${
          isDark
            ? 'bg-[#061426]/85 border border-[#38A8FF]/20 text-white shadow-black/40'
            : 'bg-white/90 border border-slate-200 text-slate-800 shadow-slate-300/40'
        }`}
      >
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        <span
          className={`text-[11px] font-medium max-w-[130px] truncate ${
            isDark ? 'text-slate-300' : 'text-slate-600'
          }`}
        >
          {videoSettings.title || 'Fixed Background Video'}
        </span>

        <div className={`h-3 w-px mx-0.5 ${isDark ? 'bg-white/15' : 'bg-slate-300'}`} />

        <button
          type="button"
          onClick={togglePlay}
          className={`p-1 rounded-md transition-colors cursor-pointer ${
            isDark
              ? 'text-slate-300 hover:text-white hover:bg-white/10'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
          }`}
          aria-label={isPlaying ? 'Pause background video' : 'Play background video'}
          title={isPlaying ? 'Pause background video' : 'Play background video'}
        >
          {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
        </button>

        <button
          type="button"
          onClick={toggleMute}
          className={`p-1 rounded-md transition-colors cursor-pointer ${
            isDark
              ? 'text-slate-300 hover:text-white hover:bg-white/10'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
          }`}
          aria-label={isMuted ? 'Unmute video audio' : 'Mute video audio'}
          title={isMuted ? 'Unmute audio' : 'Mute audio'}
        >
          {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5 text-emerald-400" />}
        </button>
      </div>
    </>
  );
};
