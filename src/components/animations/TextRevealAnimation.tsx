import React from 'react';
import { motion, Variants } from 'framer-motion';

export interface TextRevealProps {
  /** The text content to reveal */
  text: string;
  /** HTML element type to render */
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span' | 'div';
  /** How to split the text */
  splitBy?: 'words' | 'characters' | 'lines';
  /** Extra container className */
  className?: string;
  /** Word/char specific className */
  itemClassName?: string;
  /** Delay before reveal begins in seconds */
  delay?: number;
  /** Stagger time between each word/char */
  stagger?: number;
  /** Words to highlight */
  highlightWords?: string[];
  /** Styling for highlighted words */
  highlightClass?: string;
  /** Once true, triggers once on scroll into view */
  once?: boolean;
}

export const TextRevealAnimation: React.FC<TextRevealProps> = ({
  text,
  as: Component = 'div',
  splitBy = 'words',
  className = '',
  itemClassName = '',
  delay = 0,
  stagger = 0.04,
  highlightWords = [],
  highlightClass = 'text-transparent bg-clip-text bg-gradient-to-r from-[#2EA8FF] via-[#70C5FF] to-white',
  once = true,
}) => {
  // Determine units based on split mode
  const units: string[] = React.useMemo(() => {
    if (splitBy === 'characters') {
      return text.split('');
    } else if (splitBy === 'lines') {
      return text.split('\n');
    }
    // Default: words
    return text.split(' ');
  }, [text, splitBy]);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: delay,
        staggerChildren: stagger,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: {
      opacity: 0,
      y: '100%',
      rotateX: -20,
      filter: 'blur(4px)',
    },
    visible: {
      opacity: 1,
      y: '0%',
      rotateX: 0,
      filter: 'blur(0px)',
      transition: {
        type: 'spring' as const,
        damping: 24,
        stiffness: 260,
      },
    },
  };

  const isWordHighlighted = (word: string) => {
    const clean = word.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, '').trim().toLowerCase();
    return highlightWords.some((hw) => hw.trim().toLowerCase() === clean);
  };

  return (
    <Component className={`inline-flex flex-wrap ${className}`}>
      <motion.span
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once, amount: 0.2 }}
        className="inline-flex flex-wrap gap-x-[0.28em] leading-normal"
        style={{ perspective: 1000 }}
      >
        {units.map((unit, index) => {
          const isHighlighted = isWordHighlighted(unit);

          if (splitBy === 'characters') {
            return (
              <span key={index} className="inline-block overflow-hidden py-0.5">
                <motion.span
                  variants={itemVariants}
                  className={`inline-block ${itemClassName}`}
                >
                  {unit === ' ' ? '\u00A0' : unit}
                </motion.span>
              </span>
            );
          }

          return (
            <span key={index} className="inline-block overflow-hidden py-0.5">
              <motion.span
                variants={itemVariants}
                className={`inline-block ${
                  isHighlighted ? highlightClass : ''
                } ${itemClassName}`}
              >
                {unit}
              </motion.span>
            </span>
          );
        })}
      </motion.span>
    </Component>
  );
};
