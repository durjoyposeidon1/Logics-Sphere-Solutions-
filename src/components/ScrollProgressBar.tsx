import React, { useEffect, useRef } from 'react';
import { useTheme } from '../contexts/ThemeContext';

export const ScrollProgressBar: React.FC = () => {
  const barRef = useRef<HTMLDivElement>(null);
  const themeContext = useTheme();
  const isDark = themeContext?.theme !== 'light';

  useEffect(() => {
    if (typeof window === 'undefined') return;
    let rafId: number | null = null;

    const updateProgress = () => {
      rafId = null;
      const el = barRef.current;
      if (!el) return;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(Math.max(window.scrollY / docHeight, 0), 1) : 0;
      el.style.transform = `scaleX(${progress})`;
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(updateProgress);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      id="scroll-progress-indicator-container"
      className="fixed top-0 left-0 right-0 h-[3px] z-[100] pointer-events-none select-none overflow-hidden"
      aria-hidden="true"
    >
      <div
        ref={barRef}
        className={`h-full w-full origin-left ${
          isDark
            ? 'bg-gradient-to-r from-[#0A1F3D] via-[#38A8FF] to-[#48D8FF] shadow-[0_0_12px_rgba(56,168,255,0.85)]'
            : 'bg-gradient-to-r from-[#0052CC] via-[#0070F3] to-[#38A8FF] shadow-[0_0_8px_rgba(0,112,243,0.6)]'
        }`}
        style={{ transform: 'scaleX(0)' }}
      />
    </div>
  );
};
