import React from 'react';
import { motion, Variants } from 'framer-motion';

export interface ScrollRevealHeadingProps {
  /** Optional top category badge / eyebrow text */
  badge?: string;
  /** Optional badge icon component */
  badgeIcon?: React.ElementType;
  /** Main heading text */
  title: string;
  /** Highlighted words in title to receive gradient color */
  highlightWords?: string[];
  /** Custom highlight gradient or text class */
  highlightClass?: string;
  /** Subtitle or explanatory description */
  description?: string;
  /** Alignment of heading content */
  align?: 'center' | 'left' | 'right';
  /** Extra container className */
  className?: string;
  /** Whether to animate an expanding gradient accent line under the heading */
  showAccentLine?: boolean;
  /** Fraction of element visible in viewport before triggering (0 to 1) */
  threshold?: number;
  /** Root margin offset for intersection observer */
  rootMargin?: string;
  /** Whether animation fires only once or re-triggers */
  once?: boolean;
  /** Base delay in seconds */
  delay?: number;
  /** Children to render below description if provided */
  children?: React.ReactNode;
}

export const ScrollRevealHeading: React.FC<ScrollRevealHeadingProps> = ({
  badge,
  badgeIcon: BadgeIcon,
  title,
  highlightWords = [],
  highlightClass = 'text-transparent bg-clip-text bg-gradient-to-r from-[#2EA8FF] via-[#70C5FF] to-white',
  description,
  align = 'center',
  className = '',
  showAccentLine = true,
  threshold = 0.2,
  rootMargin = '-50px 0px',
  once = true,
  delay = 0,
  children,
}) => {
  const alignClass =
    align === 'center'
      ? 'text-center mx-auto items-center'
      : align === 'right'
      ? 'text-right ml-auto items-end'
      : 'text-left mr-auto items-start';

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: delay,
      },
    },
  };

  const badgeVariants: Variants = {
    hidden: { opacity: 0, y: -16, scale: 0.92 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: 'spring',
        damping: 20,
        stiffness: 300,
      },
    },
  };

  const titleVariants: Variants = {
    hidden: { opacity: 0, y: 24, filter: 'blur(6px)' },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        type: 'spring',
        damping: 24,
        stiffness: 260,
      },
    },
  };

  const lineVariants: Variants = {
    hidden: { scaleX: 0, opacity: 0 },
    visible: {
      scaleX: 1,
      opacity: 1,
      transition: {
        duration: 0.65,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const descVariants: Variants = {
    hidden: { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  // Render title with highlight word splitting
  const words = title.split(' ');

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: threshold, margin: rootMargin }}
      className={`max-w-3xl flex flex-col mb-16 ${alignClass} ${className}`}
    >
      {/* 1. Category Eyebrow Badge */}
      {badge && (
        <motion.div variants={badgeVariants} className="mb-4">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#2EA8FF]/15 border border-[#2EA8FF]/30 text-xs font-bold uppercase tracking-wider text-[#2EA8FF] shadow-sm shadow-[#2EA8FF]/10">
            {BadgeIcon && <BadgeIcon className="w-3.5 h-3.5" />}
            <span>{badge}</span>
          </div>
        </motion.div>
      )}

      {/* 2. Main Title with Word Highlighting */}
      <motion.h2
        variants={titleVariants}
        className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight mb-4 flex flex-wrap gap-x-[0.28em] justify-center"
        style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
      >
        {words.map((word, i) => {
          const cleanWord = word.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, '');
          const isHighlight = highlightWords.some(
            (hw) => hw.toLowerCase() === cleanWord.toLowerCase()
          );

          return (
            <span
              key={i}
              className={`inline-block ${isHighlight ? highlightClass : ''}`}
            >
              {word}
            </span>
          );
        })}
      </motion.h2>

      {/* 3. Dynamic Expanding Gradient Accent Underline */}
      {showAccentLine && (
        <motion.div
          variants={lineVariants}
          style={{ originX: align === 'center' ? 0.5 : align === 'right' ? 1 : 0 }}
          className="h-1 w-24 bg-gradient-to-r from-[#2EA8FF] via-[#70C5FF] to-transparent rounded-full mb-5 shadow-sm shadow-[#2EA8FF]/40"
        />
      )}

      {/* 4. Subtitle / Description */}
      {description && (
        <motion.p
          variants={descVariants}
          className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl"
        >
          {description}
        </motion.p>
      )}

      {/* 5. Optional Child Elements (buttons, tabs, etc.) */}
      {children && (
        <motion.div variants={descVariants} className="mt-4 w-full">
          {children}
        </motion.div>
      )}
    </motion.div>
  );
};
