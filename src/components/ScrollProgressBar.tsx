import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext';

export const ScrollProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const themeContext = useTheme();
  const isDark = themeContext?.theme !== 'light';

  // Apply responsive spring smoothing to the scroll progress
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div
      id="scroll-progress-indicator-container"
      className="fixed top-0 left-0 right-0 h-[3px] z-[100] pointer-events-none select-none overflow-hidden"
      aria-hidden="true"
    >
      <motion.div
        className={`h-full w-full origin-left transition-colors duration-300 ${
          isDark
            ? 'bg-gradient-to-r from-[#0A1F3D] via-[#38A8FF] to-[#48D8FF] shadow-[0_0_12px_rgba(56,168,255,0.85)]'
            : 'bg-gradient-to-r from-[#0052CC] via-[#0070F3] to-[#38A8FF] shadow-[0_0_8px_rgba(0,112,243,0.6)]'
        }`}
        style={{ scaleX }}
      />
    </div>
  );
};
