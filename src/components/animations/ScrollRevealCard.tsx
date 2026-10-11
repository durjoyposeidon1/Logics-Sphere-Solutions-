import React from 'react';
import { motion, Variants } from 'framer-motion';

export type ScrollAnimationType =
  | 'slideUp'
  | 'slideFromLeft'
  | 'slideFromRight'
  | 'blurIn'
  | 'scaleIn'
  | 'fade';

export interface ScrollRevealCardProps {
  children: React.ReactNode;
  /** Animation transition style */
  animation?: ScrollAnimationType;
  /** Index in list for automatic delay stagger calculation */
  index?: number;
  /** Stagger step in seconds per index */
  staggerStep?: number;
  /** Base delay offset in seconds */
  delay?: number;
  /** Container className */
  className?: string;
  /** Viewport intersection threshold (0 to 1) */
  threshold?: number;
  /** Root margin offset for intersection observer */
  rootMargin?: string;
  /** Only animate once on entering viewport */
  once?: boolean;
  /** Lift up slightly on mouse hover */
  hoverLift?: boolean;
  /** Custom onClick callback */
  onClick?: () => void;
  /** Optional HTML id */
  id?: string;
}

export const ScrollRevealCard: React.FC<ScrollRevealCardProps> = ({
  children,
  animation = 'slideUp',
  index = 0,
  staggerStep = 0.08,
  delay = 0,
  className = '',
  threshold = 0.15,
  rootMargin = '-40px 0px',
  once = true,
  hoverLift = true,
  onClick,
  id,
}) => {
  const calculatedDelay = delay + index * staggerStep;

  const getVariants = (): Variants => {
    switch (animation) {
      case 'slideFromLeft':
        return {
          hidden: { opacity: 0, x: -45 },
          visible: {
            opacity: 1,
            x: 0,
            transition: {
              type: 'spring',
              damping: 24,
              stiffness: 260,
              delay: calculatedDelay,
            },
          },
        };

      case 'slideFromRight':
        return {
          hidden: { opacity: 0, x: 45 },
          visible: {
            opacity: 1,
            x: 0,
            transition: {
              type: 'spring',
              damping: 24,
              stiffness: 260,
              delay: calculatedDelay,
            },
          },
        };

      case 'blurIn':
        return {
          hidden: { opacity: 0, y: 25, filter: 'blur(8px)' },
          visible: {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            transition: {
              type: 'spring',
              damping: 22,
              stiffness: 240,
              delay: calculatedDelay,
            },
          },
        };

      case 'scaleIn':
        return {
          hidden: { opacity: 0, scale: 0.88, y: 20 },
          visible: {
            opacity: 1,
            scale: 1,
            y: 0,
            transition: {
              type: 'spring',
              damping: 20,
              stiffness: 280,
              delay: calculatedDelay,
            },
          },
        };

      case 'fade':
        return {
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: {
              duration: 0.5,
              ease: [0.22, 1, 0.36, 1],
              delay: calculatedDelay,
            },
          },
        };

      case 'slideUp':
      default:
        return {
          hidden: { opacity: 0, y: 35, scale: 0.97 },
          visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: {
              type: 'spring',
              damping: 24,
              stiffness: 260,
              delay: calculatedDelay,
            },
          },
        };
    }
  };

  return (
    <motion.div
      id={id}
      variants={getVariants()}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: threshold, margin: rootMargin }}
      whileHover={
        hoverLift
          ? {
              y: -6,
              transition: { duration: 0.22, ease: 'easeOut' },
            }
          : undefined
      }
      onClick={onClick}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export interface ScrollRevealGridProps {
  children: React.ReactNode;
  /** Stagger interval between child items in seconds */
  stagger?: number;
  /** Initial delay before stagger starts */
  delay?: number;
  /** Container CSS classes */
  className?: string;
  /** Viewport amount required to trigger */
  threshold?: number;
  /** Intersection observer root margin */
  rootMargin?: string;
  /** Fire once */
  once?: boolean;
}

export const ScrollRevealGrid: React.FC<ScrollRevealGridProps> = ({
  children,
  stagger = 0.1,
  delay = 0.05,
  className = '',
  threshold = 0.12,
  rootMargin = '-50px 0px',
  once = true,
}) => {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: stagger,
        delayChildren: delay,
      },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: threshold, margin: rootMargin }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
