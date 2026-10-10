import React, { useState, useRef, useEffect } from 'react';
import { useMedia } from '../contexts/MediaContext';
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

    const attemptPlay = () => {
      if (videoRef.current) {
        videoRef.current.muted = true;
        const playPromise = videoRef.current.play();
        if (playPromise !== undefined) {
          playPromise
            .then(() => setIsPlaying(true))
            .catch(() => {
              // Browser may restrict until first interaction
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
          className="w-full h-full object-cover object-center transform scale-105 filter brightness-[0.8] contrast-[1.1]"
          style={{
            filter: videoSettings.blur ? `blur(${videoSettings.blur}px)` : undefined,
          }}
        />

        {/* Cinematic Translucent Dark Navy Tint Overlay */}
        <div
          className="absolute inset-0 transition-opacity duration-500 pointer-events-none"
          style={{
            backgroundColor: `rgba(7, 26, 47, ${overlayOpacity})`,
          }}
        />

        {/* Ambient Top & Bottom Radial Vignette */}
        <div 
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(circle at 50% 35%, transparent 30%, rgba(7, 26, 47, 0.6) 80%, rgba(4, 14, 27, 0.95) 100%)',
          }}
        />

        {/* Subtle Electric Blue Ambient Grid */}
        <div
          className="absolute inset-0 opacity-[0.06] pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, #2EA8FF 1px, transparent 0)`,
            backgroundSize: '40px 40px',
          }}
        />

        {/* Soft Ambient Corner Glows */}
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-[#2EA8FF]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 -right-32 w-[32rem] h-[32rem] bg-[#0070F3]/20 rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* FLOATING SUBTLE VIDEO CONTROLS (Bottom Left for user convenience) */}
      <div className="fixed bottom-6 left-6 z-40 hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#071A2F]/80 backdrop-blur-md border border-white/10 text-white shadow-xl shadow-black/30 pointer-events-auto">
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        <span className="text-[11px] font-medium text-slate-300 max-w-[130px] truncate">
          {videoSettings.title || 'Fixed Background Video'}
        </span>

        <div className="h-3 w-px bg-white/15 mx-0.5" />

        <button
          type="button"
          onClick={togglePlay}
          className="p-1 rounded-md text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          aria-label={isPlaying ? 'Pause background video' : 'Play background video'}
          title={isPlaying ? 'Pause background video' : 'Play background video'}
        >
          {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
        </button>

        <button
          type="button"
          onClick={toggleMute}
          className="p-1 rounded-md text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          aria-label={isMuted ? 'Unmute video audio' : 'Mute video audio'}
          title={isMuted ? 'Unmute audio' : 'Mute audio'}
        >
          {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5 text-emerald-400" />}
        </button>
      </div>
    </>
  );
};
