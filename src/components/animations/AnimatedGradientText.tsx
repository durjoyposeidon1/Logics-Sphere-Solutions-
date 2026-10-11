import React from 'react';

export type GradientPreset = 
  | 'electricBlue' 
  | 'cyanIndigo' 
  | 'aurora' 
  | 'emeraldSky' 
  | 'sunsetGold'
  | 'silverBlue';

export interface AnimatedGradientTextProps {
  children: React.ReactNode;
  /** Predefined color palette or custom gradient string */
  preset?: GradientPreset;
  /** Custom gradient CSS string (e.g. "linear-gradient(to right, ...)") */
  customGradient?: string;
  /** Speed variant: 'slow' (6s), 'normal' (4s), 'fast' (2.5s) */
  speed?: 'slow' | 'normal' | 'fast';
  /** Extra container className */
  className?: string;
  /** Optional HTML tag */
  as?: 'span' | 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'div';
  /** Subtle glow aura behind the text */
  glow?: boolean;
}

const PRESET_GRADIENTS: Record<GradientPreset, string> = {
  electricBlue: 'linear-gradient(135deg, #2EA8FF 0%, #60A5FA 25%, #38BDF8 50%, #818CF8 75%, #2EA8FF 100%)',
  cyanIndigo: 'linear-gradient(135deg, #00F0FF 0%, #2EA8FF 30%, #6366F1 70%, #A855F7 100%)',
  aurora: 'linear-gradient(135deg, #2EA8FF 0%, #10B981 35%, #06B6D4 70%, #3B82F6 100%)',
  emeraldSky: 'linear-gradient(135deg, #34D399 0%, #38BDF8 50%, #2EA8FF 100%)',
  sunsetGold: 'linear-gradient(135deg, #F59E0B 0%, #EF4444 40%, #EC4899 80%, #2EA8FF 100%)',
  silverBlue: 'linear-gradient(135deg, #F8FAFC 0%, #94A3B8 25%, #2EA8FF 60%, #FFFFFF 100%)',
};

export const AnimatedGradientText: React.FC<AnimatedGradientTextProps> = ({
  children,
  preset = 'electricBlue',
  customGradient,
  speed = 'normal',
  className = '',
  as: Component = 'span',
  glow = false,
}) => {
  const gradient = customGradient || PRESET_GRADIENTS[preset];

  const speedClass = 
    speed === 'fast' 
      ? 'animate-gradient-flow-fast' 
      : speed === 'slow' 
      ? 'animate-gradient-flow' 
      : 'animate-text-shimmer';

  return (
    <Component className={`relative inline-block ${className}`}>
      {glow && (
        <span
          className={`absolute inset-0 blur-lg opacity-40 pointer-events-none select-none ${speedClass}`}
          style={{
            backgroundImage: gradient,
            backgroundSize: '250% 250%',
          }}
          aria-hidden="true"
        >
          {children}
        </span>
      )}
      <span
        className={`relative inline-block text-transparent bg-clip-text font-extrabold ${speedClass}`}
        style={{
          backgroundImage: gradient,
          backgroundSize: '250% 250%',
        }}
      >
        {children}
      </span>
    </Component>
  );
};
