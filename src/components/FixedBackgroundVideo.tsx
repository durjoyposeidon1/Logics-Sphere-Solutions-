import React, { useState, useRef, useEffect } from 'react';
import { useMedia } from '../contexts/MediaContext';
import { useTheme } from '../contexts/ThemeContext';
import { getLocalVideoBlob } from '../utils/videoStorage';
import { loadCloudVideoBlobUrl, PRESET_BACKGROUND_VIDEOS } from '../services/mediaSettingsService';
import { Play, Pause, Volume2, VolumeX, Video } from 'lucide-react';

const FALLBACK_VIDEOS = [
  '/videos/neural-network.mp4',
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

  const defaultVideo = videoSettings.videoUrl && videoSettings.videoUrl !== '/videos/agency-dark-office.mp4'
    ? videoSettings.videoUrl
    : FALLBACK_VIDEOS[0];

  const [activeVideoSrc, setActiveVideoSrc] = useState<string>(defaultVideo);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [hasError, setHasError] = useState<boolean>(false);
  const [fallbackIndex, setFallbackIndex] = useState<number>(0);

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Interactive Neural Plexus Canvas Effect
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Particle nodes for neural network
    const nodeCount = Math.min(Math.floor((width * height) / 22000), 55);
    const nodes: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      baseAlpha: number;
      pulse: number;
    }> = [];

    for (let i = 0; i < nodeCount; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        radius: Math.random() * 2.2 + 1.4,
        baseAlpha: Math.random() * 0.4 + 0.35,
        pulse: Math.random() * Math.PI * 2,
      });
    }

    let mouseX = -1000;
    let mouseY = -1000;
    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    let lastTime = performance.now();

    const render = (time: number) => {
      const dt = Math.min((time - lastTime) / 1000, 0.1);
      lastTime = time;

      ctx.clearRect(0, 0, width, height);

      // Update and draw nodes
      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];
        node.x += node.vx;
        node.y += node.vy;
        node.pulse += dt * 1.5;

        // Bounce on boundaries
        if (node.x < 0) { node.x = 0; node.vx *= -1; }
        if (node.x > width) { node.x = width; node.vx *= -1; }
        if (node.y < 0) { node.y = 0; node.vy *= -1; }
        if (node.y > height) { node.y = height; node.vy *= -1; }

        // Connect with other nodes
        for (let j = i + 1; j < nodes.length; j++) {
          const node2 = nodes[j];
          const dx = node2.x - node.x;
          const dy = node2.y - node.y;
          const distSq = dx * dx + dy * dy;
          const maxDist = 140;

          if (distSq < maxDist * maxDist) {
            const dist = Math.sqrt(distSq);
            const alpha = (1 - dist / maxDist) * 0.28;
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(node2.x, node2.y);
            ctx.strokeStyle = isDark
              ? `rgba(56, 168, 255, ${alpha})`
              : `rgba(0, 102, 204, ${alpha * 0.7})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        // Mouse proximity connection
        const mdx = mouseX - node.x;
        const mdy = mouseY - node.y;
        const mDistSq = mdx * mdx + mdy * mdy;
        if (mDistSq < 180 * 180) {
          const mDist = Math.sqrt(mDistSq);
          const mAlpha = (1 - mDist / 180) * 0.45;
          ctx.beginPath();
          ctx.moveTo(node.x, node.y);
          ctx.lineTo(mouseX, mouseY);
          ctx.strokeStyle = isDark
            ? `rgba(72, 216, 255, ${mAlpha})`
            : `rgba(0, 112, 243, ${mAlpha})`;
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }

        // Draw node dot & subtle halo
        const currentAlpha = node.baseAlpha + Math.sin(node.pulse) * 0.15;
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fillStyle = isDark
          ? `rgba(72, 216, 255, ${currentAlpha})`
          : `rgba(0, 102, 204, ${currentAlpha * 0.8})`;
        ctx.fill();

        // Node glow
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius * 2.2, 0, Math.PI * 2);
        ctx.fillStyle = isDark
          ? `rgba(56, 168, 255, ${currentAlpha * 0.2})`
          : `rgba(0, 112, 243, ${currentAlpha * 0.15})`;
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, [isDark]);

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
      // Prioritize neural network if previous default was dark office
      const targetUrl = videoSettings.videoUrl === '/videos/agency-dark-office.mp4'
        ? '/videos/neural-network.mp4'
        : videoSettings.videoUrl;
      setActiveVideoSrc(targetUrl);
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
    ? Math.min(Math.max(videoSettings.overlayOpacity, 0.15), 0.85)
    : 0.32;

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
          poster={videoSettings.posterUrl || 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1920&q=80'}
          onError={handleVideoError}
          onCanPlay={() => {
            if (videoRef.current && isPlaying) {
              videoRef.current.play().catch(() => {});
            }
          }}
          className={`w-full h-full object-cover object-center transform scale-105 filter ${
            isDark
              ? 'brightness-[0.94] contrast-[1.08]'
              : 'brightness-[0.98] contrast-[1.02]'
          }`}
          style={{
            filter: videoSettings.blur ? `blur(${videoSettings.blur}px)` : undefined,
          }}
        />

        {/* Real-time Interactive Neural Network Plexus Canvas Layer */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full pointer-events-none"
          style={{ mixBlendMode: 'screen' }}
        />

        {/* Ambient Translucent Tint Overlay (Light enough so video is crystal clear) */}
        <div
          className="absolute inset-0 transition-all duration-500 pointer-events-none"
          style={{
            backgroundColor: isDark
              ? `rgba(6, 20, 38, ${overlayOpacity})`
              : `rgba(248, 250, 252, ${Math.max(overlayOpacity, 0.45)})`,
          }}
        />

        {/* Subtle Ambient Radial Vignette */}
        <div 
          className="absolute inset-0 pointer-events-none transition-all duration-500"
          style={{
            background: isDark
              ? 'radial-gradient(circle at 50% 40%, transparent 45%, rgba(6, 20, 38, 0.35) 85%, rgba(4, 14, 27, 0.55) 100%)'
              : 'radial-gradient(circle at 50% 40%, transparent 50%, rgba(248, 250, 252, 0.4) 85%, rgba(241, 245, 249, 0.6) 100%)',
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
