import React from 'react';
import { motion } from 'framer-motion';

export interface FloatingGradientOrbsProps {
  /** Number of floating orbs to render (2, 3, or 4) */
  count?: 2 | 3 | 4;
  /** Global opacity multiplier (0.1 to 1) */
  opacity?: number;
  /** Blur intensity in pixels */
  blurAmount?: number;
  /** Container className */
  className?: string;
  /** Extra custom orb styling */
  variant?: 'cyan-blue' | 'aurora' | 'deep-navy' | 'subtle';
}

export const FloatingGradientOrbs: React.FC<FloatingGradientOrbsProps> = ({
  count = 3,
  opacity = 0.35,
  blurAmount = 90,
  className = '',
  variant = 'cyan-blue',
}) => {
  // Pre-configured orb profiles
  const orbs = [
    {
      id: 'orb-1',
      color:
        variant === 'aurora'
          ? 'from-emerald-400 via-teal-500 to-cyan-500'
          : variant === 'deep-navy'
          ? 'from-[#0D2A4A] via-[#1E3A5F] to-[#2EA8FF]'
          : 'from-[#2EA8FF] via-[#0070F3] to-[#60A5FA]',
      size: 'w-72 h-72 sm:w-96 sm:h-96 md:w-[460px] md:h-[460px]',
      initialPosition: { top: '5%', left: '5%' },
      animate: {
        x: [0, 45, -35, 20, 0],
        y: [0, -40, 30, -25, 0],
        scale: [1, 1.12, 0.94, 1.06, 1],
        rotate: [0, 30, -20, 15, 0],
      },
      transition: {
        duration: 18,
        repeat: Infinity,
        ease: 'easeInOut' as const,
      },
    },
    {
      id: 'orb-2',
      color:
        variant === 'aurora'
          ? 'from-cyan-400 via-blue-500 to-indigo-500'
          : variant === 'deep-navy'
          ? 'from-[#1A3D66] via-[#2EA8FF] to-[#0A1F36]'
          : 'from-[#38BDF8] via-[#6366F1] to-[#2EA8FF]',
      size: 'w-64 h-64 sm:w-80 sm:h-80 md:w-[380px] md:h-[380px]',
      initialPosition: { top: '35%', right: '5%' },
      animate: {
        x: [0, -50, 40, -25, 0],
        y: [0, 35, -45, 20, 0],
        scale: [1, 0.92, 1.15, 0.97, 1],
        rotate: [0, -40, 25, -15, 0],
      },
      transition: {
        duration: 22,
        repeat: Infinity,
        ease: 'easeInOut' as const,
      },
    },
    {
      id: 'orb-3',
      color:
        variant === 'aurora'
          ? 'from-teal-300 via-emerald-500 to-blue-500'
          : variant === 'deep-navy'
          ? 'from-[#0A1F36] via-[#1E3A5F] to-[#2EA8FF]'
          : 'from-[#00D4FF] via-[#2EA8FF] to-[#0D2A4A]',
      size: 'w-60 h-60 sm:w-72 sm:h-72 md:w-[340px] md:h-[340px]',
      initialPosition: { bottom: '10%', left: '30%' },
      animate: {
        x: [0, 35, -45, 15, 0],
        y: [0, -30, 25, -35, 0],
        scale: [1, 1.08, 0.9, 1.04, 1],
      },
      transition: {
        duration: 16,
        repeat: Infinity,
        ease: 'easeInOut' as const,
      },
    },
    {
      id: 'orb-4',
      color: 'from-[#818CF8] via-[#2EA8FF] to-[#38BDF8]',
      size: 'w-52 h-52 sm:w-64 sm:h-64 md:w-[300px] md:h-[300px]',
      initialPosition: { top: '55%', left: '10%' },
      animate: {
        x: [0, -30, 25, -20, 0],
        y: [0, 40, -30, 25, 0],
        scale: [1, 0.95, 1.1, 0.98, 1],
      },
      transition: {
        duration: 20,
        repeat: Infinity,
        ease: 'easeInOut' as const,
      },
    },
  ];

  const activeOrbs = orbs.slice(0, count);

  return (
    <div
      className={`absolute inset-0 overflow-hidden pointer-events-none select-none z-0 ${className}`}
      style={{ opacity }}
      aria-hidden="true"
    >
      <div className="hidden md:block absolute inset-0">
        {activeOrbs.map((orb) => (
          <motion.div
            key={orb.id}
            className={`absolute rounded-full bg-gradient-to-tr ${orb.color} ${orb.size}`}
            style={{
              ...orb.initialPosition,
              filter: `blur(${blurAmount}px)`,
              willChange: 'transform',
            }}
            animate={orb.animate}
            transition={orb.transition}
          />
        ))}
      </div>
    </div>
  );
};
