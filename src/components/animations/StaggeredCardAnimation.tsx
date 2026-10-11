import React from 'react';
import { motion, Variants } from 'framer-motion';

export interface StaggerContainerProps {
  children: React.ReactNode;
  /** Stagger delay between subsequent items in seconds */
  stagger?: number;
  /** Initial delay before first child starts */
  delay?: number;
  /** Extra container className */
  className?: string;
  /** Triggers animation once when reaching viewport */
  once?: boolean;
  /** Amount of element in viewport before triggering (0 to 1) */
  viewportAmount?: number;
}

export const StaggerContainer: React.FC<StaggerContainerProps> = ({
  children,
  stagger = 0.1,
  delay = 0.05,
  className = '',
  once = true,
  viewportAmount = 0.15,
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
      viewport={{ once, amount: viewportAmount }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export interface StaggerCardProps {
  children: React.ReactNode;
  /** Card container className */
  className?: string;
  /** Direction / animation style */
  animationStyle?: 'slideUp' | 'scaleUp' | 'fade' | 'slideRight';
  /** Hover elevation effect */
  hoverLift?: boolean;
  /** Custom onClick handler */
  onClick?: () => void;
  /** Optional layoutId or key */
  id?: string;
}

export const StaggerCard: React.FC<StaggerCardProps> = ({
  children,
  className = '',
  animationStyle = 'slideUp',
  hoverLift = true,
  onClick,
  id,
}) => {
  const getVariants = (): Variants => {
    switch (animationStyle) {
      case 'scaleUp':
        return {
          hidden: { opacity: 0, scale: 0.92, y: 16 },
          visible: {
            opacity: 1,
            scale: 1,
            y: 0,
            transition: {
              type: 'spring',
              damping: 24,
              stiffness: 260,
            },
          },
        };
      case 'slideRight':
        return {
          hidden: { opacity: 0, x: -30 },
          visible: {
            opacity: 1,
            x: 0,
            transition: {
              type: 'spring',
              damping: 24,
              stiffness: 260,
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
            },
          },
        };
      case 'slideUp':
      default:
        return {
          hidden: { opacity: 0, y: 28, scale: 0.98 },
          visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: {
              type: 'spring',
              damping: 24,
              stiffness: 260,
            },
          },
        };
    }
  };

  return (
    <motion.div
      key={id}
      variants={getVariants()}
      whileHover={
        hoverLift
          ? {
              y: -6,
              transition: { duration: 0.25, ease: 'easeOut' },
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
