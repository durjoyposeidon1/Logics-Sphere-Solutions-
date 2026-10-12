import React, { useId } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext';

interface CinematicBackgroundSystemProps {
  variant?: 'hero' | 'section-a' | 'section-b' | 'footer';
  className?: string;
  showParticles?: boolean;
  showGrid?: boolean;
  showTrails?: boolean;
}

export const CinematicBackgroundSystem: React.FC<CinematicBackgroundSystemProps> = ({
  variant = 'section-a',
  className = '',
  showParticles = true,
  showGrid = true,
  showTrails = true,
}) => {
  const uniqueId = useId();
  const themeContext = useTheme();
  const isDark = themeContext?.theme !== 'light';

  if (!isDark) {
    return (
      <div
        className={`absolute inset-0 pointer-events-none overflow-hidden select-none z-0 ${className}`}
        aria-hidden="true"
      >
        {/* Subtle light mode grid */}
        {showGrid && (
          <div
            className="absolute inset-0 opacity-[0.035]"
            style={{
              backgroundImage: 'radial-gradient(circle at 1px 1px, #38A8FF 1px, transparent 0)',
              backgroundSize: '48px 48px',
            }}
          />
        )}
      </div>
    );
  }

  return (
    <div
      className={`absolute inset-0 pointer-events-none overflow-hidden select-none z-0 ${className}`}
      aria-hidden="true"
    >
      {/* 1. Base Midnight Navy & Deep Blue Atmospheric Gradients */}
      {variant === 'hero' && (
        <>
          <div className="absolute top-[-10%] left-[15%] w-[650px] h-[650px] rounded-full bg-[#38A8FF]/10 blur-[130px]" />
          <div className="absolute top-[20%] right-[-5%] w-[600px] h-[600px] rounded-full bg-[#48D8FF]/12 blur-[140px]" />
          <div className="absolute bottom-[-15%] left-[-10%] w-[550px] h-[550px] rounded-full bg-[#0A1F3D]/80 blur-[120px]" />
        </>
      )}

      {variant === 'section-a' && (
        <>
          <div className="absolute top-[-20%] right-[10%] w-[500px] h-[500px] rounded-full bg-[#38A8FF]/08 blur-[120px]" />
          <div className="absolute bottom-[-20%] left-[5%] w-[520px] h-[520px] rounded-full bg-[#48D8FF]/06 blur-[110px]" />
        </>
      )}

      {variant === 'section-b' && (
        <>
          <div className="absolute top-[30%] left-[50%] -translate-x-1/2 w-[700px] h-[450px] rounded-full bg-[#0A1F3D]/60 blur-[140px]" />
          <div className="absolute bottom-0 right-[15%] w-[420px] h-[420px] rounded-full bg-[#38A8FF]/08 blur-[100px]" />
        </>
      )}

      {/* 2. Precision Geometric Dot Matrix */}
      {showGrid && (
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: 'radial-gradient(circle at 1.5px 1.5px, #38A8FF 1.2px, transparent 0)',
            backgroundSize: '40px 40px',
            maskImage: 'radial-gradient(ellipse at center, rgba(0,0,0,1) 40%, rgba(0,0,0,0) 80%)',
            WebkitMaskImage: 'radial-gradient(ellipse at center, rgba(0,0,0,1) 40%, rgba(0,0,0,0) 80%)',
          }}
        />
      )}

      {/* 3. Luminous Flowing Light Trails (SVG) */}
      {showTrails && (
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.18]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id={`trail-grad-1-${uniqueId}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38A8FF" stopOpacity="0" />
              <stop offset="50%" stopColor="#48D8FF" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#F5F8FF" stopOpacity="0" />
            </linearGradient>
            <linearGradient id={`trail-grad-2-${uniqueId}`} x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#48D8FF" stopOpacity="0" />
              <stop offset="60%" stopColor="#38A8FF" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#0A1F3D" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Flowing curve 1 */}
          <path
            d="M -100,200 Q 300,50 700,280 T 1600,120"
            fill="none"
            stroke={`url(#trail-grad-1-${uniqueId})`}
            strokeWidth="1.5"
            strokeDasharray="180 320"
            className="animate-pulse"
          />

          {/* Flowing curve 2 */}
          <path
            d="M 1600,450 Q 1100,200 650,480 T -200,320"
            fill="none"
            stroke={`url(#trail-grad-2-${uniqueId})`}
            strokeWidth="1.2"
            strokeDasharray="140 280"
          />
        </svg>
      )}

      {/* 4. Subtle Floating Digital Energy Particles */}
      {showParticles && (
        <div className="absolute inset-0">
          {[
            { top: '15%', left: '22%', size: 3, delay: 0, duration: 9 },
            { top: '35%', left: '78%', size: 4, delay: 1.5, duration: 11 },
            { top: '65%', left: '12%', size: 3, delay: 3, duration: 10 },
            { top: '80%', left: '60%', size: 2.5, delay: 2, duration: 8 },
            { top: '25%', left: '88%', size: 3.5, delay: 4, duration: 12 },
            { top: '75%', left: '85%', size: 3, delay: 0.8, duration: 9.5 },
          ].map((pt, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full bg-[#48D8FF]"
              style={{
                top: pt.top,
                left: pt.left,
                width: pt.size,
                height: pt.size,
                boxShadow: '0 0 10px #38A8FF',
              }}
              animate={{
                y: [0, -18, 0],
                opacity: [0.2, 0.7, 0.2],
                scale: [0.9, 1.25, 0.9],
              }}
              transition={{
                duration: pt.duration,
                repeat: Infinity,
                delay: pt.delay,
                ease: 'easeInOut',
              }}
            />
          ))}
        </div>
      )}

      {/* 5. Soft Bottom Section Separation Vignette */}
      <div className="absolute bottom-0 inset-x-0 h-28 bg-gradient-to-t from-[#061426] to-transparent opacity-80" />
    </div>
  );
};
