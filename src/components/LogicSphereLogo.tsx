import React from 'react';

interface LogoProps {
  className?: string;
  variant?: 'light' | 'dark' | 'monochrome' | 'colored';
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'custom';
  showText?: boolean;
  align?: 'horizontal' | 'vertical';
}

export const LogicSphereLogo: React.FC<LogoProps> = ({
  className = '',
  variant = 'light',
  size = 'md',
  showText = true,
  align = 'horizontal',
}) => {
  // Color configuration
  const isLight = variant === 'light';
  const isMonochrome = variant === 'monochrome';
  const isDark = variant === 'dark';

  // In the uploaded logo:
  // On dark background (isLight):
  // - White circles & circuits: #FFFFFF
  // - Soft Ice Blue circles: #93C5FD
  // - Vibrant Electric Blue circles: #2EA8FF
  // - Central Trunk: #CBD5E1 (silvery slate blue)
  // - Text: LOGICSPHERE in #FFFFFF, Solutions in #94A3B8 / #2EA8FF

  // On light background (isDark / colored):
  // - Deep Navy circles & circuits: #071A2F
  // - Soft Ice Blue circles: #60A5FA
  // - Vibrant Electric Blue circles: #0070F3
  // - Central Trunk: #475569
  // - Text: LOGICSPHERE in #071A2F, Solutions in #475569

  const whiteFill = isLight ? '#FFFFFF' : isMonochrome ? '#000000' : '#071A2F';
  const iceBlueFill = isLight ? '#93C5FD' : isMonochrome ? '#000000' : '#60A5FA';
  const electricBlueFill = isLight ? '#2EA8FF' : isMonochrome ? '#000000' : '#0070F3';
  const trunkFill = isLight ? '#CBD5E1' : isMonochrome ? '#000000' : '#475569';
  const primaryText = isLight ? '#FFFFFF' : isMonochrome ? '#000000' : '#071A2F';
  const secondaryText = isLight ? '#94A3B8' : '#475569';

  // Dimension scaling
  const iconSizes = {
    sm: 34,
    md: 46,
    lg: 68,
    xl: 96,
    custom: undefined,
  };

  const currentIconSize = iconSizes[size] || 46;

  // Exact reproduction of the user's uploaded logo emblem:
  // Canopy: Multi-tonal circular node cluster (White, Ice Blue, Electric Blue)
  // Trunk: Silvery-blue central column with angled white circuit branches & circular terminal nodes
  // Base: Grounding bar with flanking dual-node circuit loops
  const SymbolSVG = (
    <svg
      viewBox="0 0 200 220"
      width={currentIconSize}
      height={(currentIconSize * 220) / 200}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0 transition-transform duration-300 group-hover:scale-105"
      aria-label="LogicSphere Logo Emblem"
    >
      {/* 1. Central Metallic Trunk Column */}
      <rect
        x="94"
        y="82"
        width="12"
        height="118"
        rx="3.5"
        fill={trunkFill}
      />

      {/* 2. Circuit Tree Branches terminating in circular nodes */}
      <g className="circuit-branches">
        {/* Upper Left Branch: steps left, rises up */}
        <path
          d="M 94,116 L 78,116 L 78,98"
          stroke={whiteFill}
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="78" cy="94" r="5" fill={whiteFill} />

        {/* Lower Left Branch: 45 degree angle out to terminal node */}
        <path
          d="M 94,152 L 70,128"
          stroke={whiteFill}
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="66" cy="124" r="5.5" fill={whiteFill} />

        {/* Upper Right Branch: steps right, rises up */}
        <path
          d="M 106,112 L 120,112 L 120,96"
          stroke={whiteFill}
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="120" cy="92" r="5" fill={whiteFill} />

        {/* Mid Right Branch: angles diagonally up-right */}
        <path
          d="M 106,138 L 130,116"
          stroke={whiteFill}
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="134" cy="112" r="5.5" fill={whiteFill} />

        {/* Lower Right Branch: extends out horizontally to right */}
        <path
          d="M 106,168 L 142,168"
          stroke={whiteFill}
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="147" cy="168" r="5.5" fill={whiteFill} />
      </g>

      {/* 3. Canopy: Clustered Circular Network Nodes (Exact positions and 3 colors from uploaded image) */}
      <g className="canopy-cluster">
        {/* Topmost Crown */}
        <circle cx="93" cy="38" r="9" fill={whiteFill} />
        <circle cx="108" cy="40" r="9" fill={whiteFill} />
        <circle cx="124" cy="46" r="8.5" fill={iceBlueFill} />

        {/* Upper Layer */}
        <circle cx="78" cy="46" r="8.5" fill={whiteFill} />
        <circle cx="92" cy="55" r="8.5" fill={iceBlueFill} />
        <circle cx="107" cy="56" r="8.5" fill={whiteFill} />
        <circle cx="122" cy="61" r="8.5" fill={electricBlueFill} />

        {/* Mid-Left Canopy Arc */}
        <circle cx="64" cy="60" r="8.5" fill={whiteFill} />
        <circle cx="77" cy="69" r="8.5" fill={iceBlueFill} />
        <circle cx="53" cy="76" r="8" fill={whiteFill} />
        <circle cx="66" cy="84" r="8" fill={iceBlueFill} />

        {/* Lower-Left Dangling Nodes */}
        <circle cx="44" cy="94" r="7.5" fill={iceBlueFill} />
        <circle cx="56" cy="103" r="7.5" fill={whiteFill} />

        {/* Mid & Center Canopy */}
        <circle cx="91" cy="72" r="8.5" fill={whiteFill} />
        <circle cx="106" cy="73" r="8.5" fill={iceBlueFill} />
        <circle cx="121" cy="77" r="8" fill={whiteFill} />
        <circle cx="135" cy="75" r="8" fill={iceBlueFill} />

        {/* Right Canopy Foliage */}
        <circle cx="147" cy="87" r="7.5" fill={electricBlueFill} />
        <circle cx="133" cy="92" r="8" fill={whiteFill} />
        <circle cx="122" cy="96" r="7.5" fill={whiteFill} />
        <circle cx="138" cy="107" r="7.5" fill={iceBlueFill} />
        <circle cx="152" cy="102" r="7.5" fill={electricBlueFill} />
      </g>

      {/* 4. Base Network Loops (Left and Right) */}
      <g className="base-network">
        {/* Left Base Circuit Bridge */}
        <path
          d="M 52,200 L 52,187 L 70,187 L 78,195 L 88,195 L 88,200"
          stroke={whiteFill}
          strokeWidth="2.5"
          fill="none"
          strokeLinejoin="round"
        />
        <circle cx="52" cy="187" r="3.5" fill={whiteFill} />
        <circle cx="70" cy="187" r="3.5" fill={whiteFill} />
        <circle cx="78" cy="195" r="3.5" fill={whiteFill} />

        {/* Right Base Circuit Bridge */}
        <path
          d="M 112,200 L 112,195 L 122,195 L 130,187 L 148,187 L 148,200"
          stroke={whiteFill}
          strokeWidth="2.5"
          fill="none"
          strokeLinejoin="round"
        />
        <circle cx="122" cy="195" r="3.5" fill={whiteFill} />
        <circle cx="130" cy="187" r="3.5" fill={whiteFill} />
        <circle cx="148" cy="187" r="3.5" fill={whiteFill} />
      </g>

      {/* 5. Grounding Baseline Bar */}
      <rect
        x="46"
        y="199"
        width="108"
        height="6"
        rx="3"
        fill={whiteFill}
      />
    </svg>
  );

  if (!showText) {
    return <div className={`inline-flex items-center ${className}`}>{SymbolSVG}</div>;
  }

  if (align === 'vertical') {
    return (
      <div className={`inline-flex flex-col items-center text-center ${className}`}>
        {SymbolSVG}
        <div className="mt-3">
          <div
            className="font-extrabold tracking-wider leading-none text-2xl"
            style={{
              color: primaryText,
              fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif",
              letterSpacing: '0.08em',
            }}
          >
            LOGICSPHERE
          </div>
          <div
            className="text-xs font-medium tracking-[0.25em] uppercase mt-1.5"
            style={{ color: secondaryText }}
          >
            Solutions
          </div>
        </div>
      </div>
    );
  }

  // Horizontal layout (standard for Navbar, Footer, Headers)
  return (
    <div className={`inline-flex items-center gap-3.5 group cursor-pointer ${className}`}>
      {SymbolSVG}
      <div className="flex flex-col justify-center">
        <span
          className="font-extrabold text-lg sm:text-xl tracking-[0.06em] leading-none transition-colors"
          style={{
            color: primaryText,
            fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif",
          }}
        >
          LOGICSPHERE
        </span>
        <span
          className="text-[11px] sm:text-[12px] font-medium tracking-[0.22em] uppercase mt-1 leading-none"
          style={{ color: secondaryText }}
        >
          Solutions
        </span>
      </div>
    </div>
  );
};

