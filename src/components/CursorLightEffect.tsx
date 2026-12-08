import React, { useEffect, useRef, useState } from 'react';
import { useTheme } from '../contexts/ThemeContext';

export const CursorLightEffect: React.FC = () => {
  const [isEnabled, setIsEnabled] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const auraRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const coreRef = useRef<HTMLDivElement>(null);

  const themeContext = useTheme();
  const isDark = themeContext?.theme !== 'light';

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
    if (prefersReducedMotion || isCoarsePointer) {
      return;
    }

    setIsEnabled(true);

    let targetX = -500;
    let targetY = -500;
    let auraX = -500;
    let auraY = -500;
    let ringX = -500;
    let ringY = -500;
    let rafId: number | null = null;
    let visible = false;

    const tick = () => {
      auraX += (targetX - auraX) * 0.16;
      auraY += (targetY - auraY) * 0.16;
      ringX += (targetX - ringX) * 0.28;
      ringY += (targetY - ringY) * 0.28;

      if (auraRef.current) {
        auraRef.current.style.transform = `translate3d(${auraX}px, ${auraY}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }
      if (coreRef.current) {
        coreRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`;
      }

      if (
        visible &&
        (Math.abs(targetX - auraX) > 0.3 || Math.abs(targetY - auraY) > 0.3)
      ) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visible) {
        visible = true;
        auraX = targetX;
        auraY = targetY;
        ringX = targetX;
        ringY = targetY;
        setIsVisible(true);
      }

      const target = e.target as HTMLElement | null;
      if (target) {
        const interactive = Boolean(
          target.closest('a, button, input, textarea, select, [role="button"], label, [data-interactive="true"]')
        );
        setIsHovered(interactive);
      }

      if (rafId === null) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const handleMouseLeave = () => {
      visible = false;
      setIsVisible(false);
    };

    const handleTouchStart = () => {
      visible = false;
      setIsVisible(false);
      setIsEnabled(false);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('touchstart', handleTouchStart, { passive: true, once: true });

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('touchstart', handleTouchStart);
    };
  }, []);

  if (!isEnabled) {
    return null;
  }

  return (
    <div
      id="custom-cursor-light-container"
      className="fixed inset-0 pointer-events-none z-50 overflow-hidden select-none transition-opacity duration-300"
      style={{ opacity: isVisible ? 1 : 0 }}
      aria-hidden="true"
    >
      <div
        ref={auraRef}
        className="absolute top-0 left-0 rounded-full w-[340px] h-[340px] will-change-transform"
        style={{
          background: isDark
            ? 'radial-gradient(circle, rgba(56, 168, 255, 0.14) 0%, rgba(72, 216, 255, 0.06) 45%, rgba(6, 20, 38, 0) 70%)'
            : 'radial-gradient(circle, rgba(0, 112, 243, 0.08) 0%, rgba(56, 168, 255, 0.04) 45%, rgba(248, 250, 252, 0) 70%)',
        }}
      />

      <div
        ref={ringRef}
        className="absolute top-0 left-0 rounded-full w-9 h-9 will-change-transform transition-transform duration-150"
        style={{
          backgroundColor: isDark
            ? isHovered
              ? 'rgba(56, 168, 255, 0.15)'
              : 'rgba(56, 168, 255, 0.04)'
            : isHovered
              ? 'rgba(0, 112, 243, 0.10)'
              : 'rgba(0, 112, 243, 0.02)',
          border: `1px solid ${
            isDark
              ? isHovered
                ? 'rgba(72, 216, 255, 0.9)'
                : 'rgba(56, 168, 255, 0.5)'
              : isHovered
                ? 'rgba(0, 112, 243, 0.85)'
                : 'rgba(0, 112, 243, 0.40)'
          }`,
        }}
      />

      <div
        ref={coreRef}
        className={`absolute top-0 left-0 rounded-full w-1.5 h-1.5 will-change-transform ${
          isDark ? 'bg-[#48D8FF] shadow-[0_0_8px_#38A8FF]' : 'bg-[#0070F3] shadow-[0_0_8px_#0070F3]'
        }`}
      />
    </div>
  );
};
