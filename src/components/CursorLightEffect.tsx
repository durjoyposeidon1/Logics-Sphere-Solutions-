import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext';

export const CursorLightEffect: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isMouseDown, setIsMouseDown] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  // Retrieve current theme mode for dynamic aura coloration
  const themeContext = useTheme();
  const isDark = themeContext?.theme !== 'light';

  // Exact mouse coordinates
  const mouseX = useMotionValue(-500);
  const mouseY = useMotionValue(-500);

  // Smooth trailing spring physics for ambient illumination aura
  const smoothAuraX = useSpring(mouseX, { damping: 28, stiffness: 180, mass: 0.6 });
  const smoothAuraY = useSpring(mouseY, { damping: 28, stiffness: 180, mass: 0.6 });

  // Faster responsive spring physics for the cursor ring
  const smoothRingX = useSpring(mouseX, { damping: 22, stiffness: 320, mass: 0.2 });
  const smoothRingY = useSpring(mouseY, { damping: 22, stiffness: 320, mass: 0.2 });

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
    if (prefersReducedMotion || isCoarsePointer) {
      setIsTouchDevice(true);
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      // Whenever mouse moves, we know it's a mouse pointer
      setIsTouchDevice(false);
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);

      // Inspect target to determine if hovering over interactive elements
      const target = e.target as HTMLElement | null;
      if (target) {
        const isInteractive = Boolean(
          target.closest('a, button, input, textarea, select, [role="button"], label, [data-interactive="true"]')
        );
        setIsHovered(isInteractive);
      }
    };

    const handleTouchStart = () => {
      // Pure touch event: hide cursor aura so it doesn't stay stuck on screen
      setIsVisible(false);
      setIsTouchDevice(true);
    };

    const handleMouseEnter = () => setIsVisible(true);
    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseDown = () => setIsMouseDown(true);
    const handleMouseUp = () => setIsMouseDown(false);

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('mouseenter', handleMouseEnter);
    window.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('mouseenter', handleMouseEnter);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isVisible, mouseX, mouseY]);

  // Do not render on pure touch devices without mouse
  if (isTouchDevice) {
    return null;
  }

  return (
    <div
      id="custom-cursor-light-container"
      className="fixed inset-0 pointer-events-none z-50 overflow-hidden select-none transition-opacity duration-300"
      style={{ opacity: isVisible ? 1 : 0 }}
      aria-hidden="true"
    >
      {/* 
        1. AMBIENT FLASHLIGHT / SPOTLIGHT AURA
        Illuminates the background and content smoothly as the user sweeps across the page.
      */}
      <motion.div
        className="absolute rounded-full"
        style={{
          x: smoothAuraX,
          y: smoothAuraY,
          translateX: '-50%',
          translateY: '-50%',
          width: isHovered ? 420 : 340,
          height: isHovered ? 420 : 340,
          background: isDark
            ? isHovered
              ? 'radial-gradient(circle, rgba(56, 168, 255, 0.22) 0%, rgba(72, 216, 255, 0.10) 40%, rgba(6, 20, 38, 0) 70%)'
              : 'radial-gradient(circle, rgba(56, 168, 255, 0.14) 0%, rgba(72, 216, 255, 0.06) 45%, rgba(6, 20, 38, 0) 70%)'
            : isHovered
              ? 'radial-gradient(circle, rgba(0, 112, 243, 0.14) 0%, rgba(56, 168, 255, 0.07) 40%, rgba(248, 250, 252, 0) 70%)'
              : 'radial-gradient(circle, rgba(0, 112, 243, 0.08) 0%, rgba(56, 168, 255, 0.04) 45%, rgba(248, 250, 252, 0) 70%)',
          transition: 'width 0.3s cubic-bezier(0.16, 1, 0.3, 1), height 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      />

      {/* 
        2. TACTILE INTERACTIVE CURSOR RING
        Smoothly enlarges when hovering over buttons, links, or inputs.
      */}
      <motion.div
        className="absolute rounded-full"
        style={{
          x: smoothRingX,
          y: smoothRingY,
          translateX: '-50%',
          translateY: '-50%',
          width: isMouseDown ? 28 : isHovered ? 48 : 34,
          height: isMouseDown ? 28 : isHovered ? 48 : 34,
          backgroundColor: isDark
            ? isHovered ? 'rgba(56, 168, 255, 0.15)' : 'rgba(56, 168, 255, 0.04)'
            : isHovered ? 'rgba(0, 112, 243, 0.10)' : 'rgba(0, 112, 243, 0.02)',
          borderColor: isDark
            ? isHovered ? 'rgba(72, 216, 255, 0.9)' : 'rgba(56, 168, 255, 0.5)'
            : isHovered ? 'rgba(0, 112, 243, 0.85)' : 'rgba(0, 112, 243, 0.40)',
          borderWidth: 1,
          borderStyle: 'solid',
          boxShadow: isDark
            ? isHovered
              ? '0 0 20px rgba(56, 168, 255, 0.45), inset 0 0 10px rgba(72, 216, 255, 0.25)'
              : '0 0 10px rgba(56, 168, 255, 0.25)'
            : isHovered
              ? '0 0 18px rgba(0, 112, 243, 0.3), inset 0 0 8px rgba(0, 112, 243, 0.15)'
              : '0 0 8px rgba(0, 112, 243, 0.15)',
          transition: 'width 0.22s cubic-bezier(0.16, 1, 0.3, 1), height 0.22s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease',
        }}
      />

      {/* 
        3. HIGH-PRECISION MICRO CORE
        Pinned directly to cursor position with zero spring lag for instant visual tracking.
      */}
      <motion.div
        className={`absolute rounded-full ${
          isDark
            ? 'bg-[#48D8FF] shadow-[0_0_8px_#38A8FF]'
            : 'bg-[#0070F3] shadow-[0_0_8px_#0070F3]'
        }`}
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
          width: isHovered ? 6 : 4,
          height: isHovered ? 6 : 4,
          transition: 'width 0.18s ease, height 0.18s ease',
        }}
      />
    </div>
  );
};
