import React from 'react';
import { useMedia } from '../contexts/MediaContext';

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
  const { settings } = useMedia();
  const customLogo = settings.customImages?.customLogo;

  if (customLogo) {
    const heightMap: Record<string, string> = {
      sm: 'h-8 sm:h-9',
      md: 'h-10 sm:h-11',
      lg: 'h-14 sm:h-16',
      xl: 'h-20 sm:h-24',
      custom: 'h-auto',
    };
    const dimensionMap: Record<string, { width: number; height: number }> = {
      sm: { width: 140, height: 36 },
      md: { width: 176, height: 44 },
      lg: { width: 240, height: 64 },
      xl: { width: 280, height: 96 },
      custom: { width: 200, height: 48 },
    };
    const hClass = heightMap[size] || 'h-10 sm:h-11';
    const dims = dimensionMap[size] || dimensionMap.md;

    return (
      <div className={`inline-flex items-center gap-2.5 shrink-0 ${className}`}>
        <img
          src={customLogo}
          alt="LogicSphere Solutions Logo"
          width={dims.width}
          height={dims.height}
          decoding="async"
          className={`${hClass} w-auto max-w-[240px] sm:max-w-[280px] object-contain transition-transform duration-200 group-hover:scale-105 select-none`}
        />
      </div>
    );
  }

  // Color configuration
  const isLight = variant === 'light';

  // Master colors directly calibrated to the uploaded LOGICSPHERE Solutions logo:
  // On dark background (isLight):
  // - Pure white, bright silver, and slate for high contrast on dark navy/midnight
  // On light background (isDark / monochrome / colored):
  // - Authentic deep black, dark charcoal, slate gray, and mid-gray
  const cBlack = isLight ? '#FFFFFF' : '#000000';
  const cDark = isLight ? '#E2E8F0' : '#1E2229';
  const cMid = isLight ? '#94A3B8' : '#4B5563';
  const cLight = isLight ? '#64748B' : '#9CA3AF';
  const gridGapColor = isLight ? '#071A2F' : '#FFFFFF';
  const primaryText = isLight ? '#FFFFFF' : '#000000';
  const secondaryText = isLight ? '#94A3B8' : '#1F2937';

  // Dimension scaling
  const iconSizes = {
    sm: 36,
    md: 48,
    lg: 72,
    xl: 104,
    custom: undefined,
  };

  const currentIconSize = iconSizes[size] || 48;

  // Exact reproduction of the user's master logo emblem:
  // 1. 3D Geodesic Hexagonal Sphere Dome (tilted perspective with tonal hexagon tiles)
  // 2. 5-Track Parallel Circuit Trunk with 90° and 45° branches ending in solid nodes
  // 3. Flanking Molecular / Honeycomb node constellations at lower-left & lower-right
  // 4. Solid Grounding Baseline Bar
  const SymbolSVG = (
    <svg
      viewBox="0 0 500 330"
      width={currentIconSize}
      height={(currentIconSize * 330) / 500}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0 transition-transform duration-300 group-hover:scale-105"
      aria-label="LOGICSPHERE Solutions Master Emblem"
    >
      {/* 1. Geodesic Hexagonal Sphere Dome */}
      <g className="geodesic-dome">
        {/* Crown (Apex) */}
        <polygon points="250.0,52.2 264.3,60.1 264.3,75.9 250.0,83.8 235.7,75.9 235.7,60.1" fill={cBlack} stroke={gridGapColor} strokeWidth="1.8" strokeLinejoin="round" />
        <polygon points="222.0,58.6 235.9,66.3 235.9,81.7 222.0,89.4 208.1,81.7 208.1,66.3" fill={cDark} stroke={gridGapColor} strokeWidth="1.8" strokeLinejoin="round" />
        <polygon points="278.0,58.6 291.9,66.3 291.9,81.7 278.0,89.4 264.1,81.7 264.1,66.3" fill={cMid} stroke={gridGapColor} strokeWidth="1.8" strokeLinejoin="round" />
        <polygon points="195.0,72.1 208.4,79.5 208.4,94.5 195.0,101.9 181.6,94.5 181.6,79.5" fill={cDark} stroke={gridGapColor} strokeWidth="1.8" strokeLinejoin="round" />
        <polygon points="305.0,72.1 318.4,79.5 318.4,94.5 305.0,101.9 291.6,94.5 291.6,79.5" fill={cBlack} stroke={gridGapColor} strokeWidth="1.8" strokeLinejoin="round" />

        {/* Row 2 */}
        <polygon points="168.0,90.6 181.0,97.8 181.0,112.2 168.0,119.4 155.0,112.2 155.0,97.8" fill={cBlack} stroke={gridGapColor} strokeWidth="1.8" strokeLinejoin="round" />
        <polygon points="196.0,96.6 209.9,104.3 209.9,119.7 196.0,127.4 182.1,119.7 182.1,104.3" fill={cMid} stroke={gridGapColor} strokeWidth="1.8" strokeLinejoin="round" />
        <polygon points="224.0,83.2 238.3,91.1 238.3,106.9 224.0,114.8 209.7,106.9 209.7,91.1" fill={cBlack} stroke={gridGapColor} strokeWidth="1.8" strokeLinejoin="round" />
        <polygon points="250.0,77.7 264.7,85.8 264.7,102.2 250.0,110.3 235.3,102.2 235.3,85.8" fill={cDark} stroke={gridGapColor} strokeWidth="1.8" strokeLinejoin="round" />
        <polygon points="276.0,83.2 290.3,91.1 290.3,106.9 276.0,114.8 261.7,106.9 261.7,91.1" fill={cBlack} stroke={gridGapColor} strokeWidth="1.8" strokeLinejoin="round" />
        <polygon points="304.0,96.6 317.9,104.3 317.9,119.7 304.0,127.4 290.1,119.7 290.1,104.3" fill={cDark} stroke={gridGapColor} strokeWidth="1.8" strokeLinejoin="round" />
        <polygon points="332.0,90.6 345.0,97.8 345.0,112.2 332.0,119.4 319.0,112.2 319.0,97.8" fill={cMid} stroke={gridGapColor} strokeWidth="1.8" strokeLinejoin="round" />

        {/* Row 3 (Equator of Sphere) */}
        <polygon points="144.0,114.1 156.6,121.0 156.6,135.0 144.0,141.9 131.4,135.0 131.4,121.0" fill={cDark} stroke={gridGapColor} strokeWidth="1.8" strokeLinejoin="round" />
        <polygon points="171.0,118.1 184.4,125.6 184.4,140.4 171.0,147.9 157.6,140.4 157.6,125.6" fill={cBlack} stroke={gridGapColor} strokeWidth="1.8" strokeLinejoin="round" />
        <polygon points="199.0,121.6 212.9,129.3 212.9,144.7 199.0,152.4 185.1,144.7 185.1,129.3" fill={cDark} stroke={gridGapColor} strokeWidth="1.8" strokeLinejoin="round" />
        <polygon points="226.0,108.2 240.3,116.1 240.3,131.9 226.0,139.8 211.7,131.9 211.7,116.1" fill={cMid} stroke={gridGapColor} strokeWidth="1.8" strokeLinejoin="round" />
        <polygon points="250.0,103.7 264.7,111.8 264.7,128.2 250.0,136.3 235.3,128.2 235.3,111.8" fill={cBlack} stroke={gridGapColor} strokeWidth="1.8" strokeLinejoin="round" />
        <polygon points="274.0,108.2 288.3,116.1 288.3,131.9 274.0,139.8 259.7,131.9 259.7,116.1" fill={cDark} stroke={gridGapColor} strokeWidth="1.8" strokeLinejoin="round" />
        <polygon points="301.0,121.6 314.9,129.3 314.9,144.7 301.0,152.4 287.1,144.7 287.1,129.3" fill={cBlack} stroke={gridGapColor} strokeWidth="1.8" strokeLinejoin="round" />
        <polygon points="329.0,118.1 342.4,125.6 342.4,140.4 329.0,147.9 315.6,140.4 315.6,125.6" fill={cDark} stroke={gridGapColor} strokeWidth="1.8" strokeLinejoin="round" />
        <polygon points="356.0,114.6 368.1,121.3 368.1,134.7 356.0,141.4 343.9,134.7 343.9,121.3" fill={cBlack} stroke={gridGapColor} strokeWidth="1.8" strokeLinejoin="round" />

        {/* Row 4 */}
        <polygon points="128.0,140.6 140.1,147.3 140.1,160.7 128.0,167.4 115.9,160.7 115.9,147.3" fill={cBlack} stroke={gridGapColor} strokeWidth="1.8" strokeLinejoin="round" />
        <polygon points="153.0,143.6 166.0,150.8 166.0,165.2 153.0,172.4 140.0,165.2 140.0,150.8" fill={cDark} stroke={gridGapColor} strokeWidth="1.8" strokeLinejoin="round" />
        <polygon points="180.0,147.1 193.4,154.6 193.4,169.4 180.0,176.9 166.6,169.4 166.6,154.6" fill={cMid} stroke={gridGapColor} strokeWidth="1.8" strokeLinejoin="round" />
        <polygon points="208.0,148.6 221.9,156.3 221.9,171.7 208.0,179.4 194.1,171.7 194.1,156.3" fill={cBlack} stroke={gridGapColor} strokeWidth="1.8" strokeLinejoin="round" />
        <polygon points="236.0,135.2 250.3,143.1 250.3,158.9 236.0,166.8 221.7,158.9 221.7,143.1" fill={cDark} stroke={gridGapColor} strokeWidth="1.8" strokeLinejoin="round" />
        <polygon points="264.0,135.2 278.3,143.1 278.3,158.9 264.0,166.8 249.7,158.9 249.7,143.1" fill={cMid} stroke={gridGapColor} strokeWidth="1.8" strokeLinejoin="round" />
        <polygon points="292.0,148.6 305.9,156.3 305.9,171.7 292.0,179.4 278.1,171.7 278.1,156.3" fill={cDark} stroke={gridGapColor} strokeWidth="1.8" strokeLinejoin="round" />
        <polygon points="320.0,147.1 333.4,154.6 333.4,169.4 320.0,176.9 306.6,169.4 306.6,154.6" fill={cBlack} stroke={gridGapColor} strokeWidth="1.8" strokeLinejoin="round" />
        <polygon points="347.0,143.6 360.0,150.8 360.0,165.2 347.0,172.4 334.0,165.2 334.0,150.8" fill={cDark} stroke={gridGapColor} strokeWidth="1.8" strokeLinejoin="round" />

        {/* Row 5 (Lower Perimeter Curving Down to Left) */}
        <polygon points="118.0,170.0 129.7,176.5 129.7,189.5 118.0,196.0 106.3,189.5 106.3,176.5" fill={cDark} stroke={gridGapColor} strokeWidth="1.8" strokeLinejoin="round" />
        <polygon points="142.0,172.1 154.6,179.0 154.6,193.0 142.0,199.9 129.4,193.0 129.4,179.0" fill={cBlack} stroke={gridGapColor} strokeWidth="1.8" strokeLinejoin="round" />
        <polygon points="167.0,174.6 180.0,181.8 180.0,196.2 167.0,203.4 154.0,196.2 154.0,181.8" fill={cDark} stroke={gridGapColor} strokeWidth="1.8" strokeLinejoin="round" />
        <polygon points="194.0,176.1 207.4,183.6 207.4,198.4 194.0,205.9 180.6,198.4 180.6,183.6" fill={cBlack} stroke={gridGapColor} strokeWidth="1.8" strokeLinejoin="round" />
        <polygon points="222.0,162.6 235.9,170.3 235.9,185.7 222.0,193.4 208.1,185.7 208.1,170.3" fill={cMid} stroke={gridGapColor} strokeWidth="1.8" strokeLinejoin="round" />

        {/* Bottom Left Rim (Underhang) */}
        <polygon points="116.0,199.5 127.3,205.8 127.3,218.2 116.0,224.5 104.7,218.2 104.7,205.8" fill={cBlack} stroke={gridGapColor} strokeWidth="1.8" strokeLinejoin="round" />
        <polygon points="139.0,201.6 151.1,208.3 151.1,221.7 139.0,228.4 126.9,221.7 126.9,208.3" fill={cDark} stroke={gridGapColor} strokeWidth="1.8" strokeLinejoin="round" />
        <polygon points="163.0,203.1 175.6,210.0 175.6,224.0 163.0,230.9 150.4,224.0 150.4,210.0" fill={cBlack} stroke={gridGapColor} strokeWidth="1.8" strokeLinejoin="round" />
      </g>

      {/* 2. Flanking Molecular / Honeycomb Constellations */}
      {/* Left Cluster */}
      <g className="cluster-left">
        <line x1="168" y1="262" x2="182" y2="248" stroke={cBlack} strokeWidth="2.4" />
        <line x1="182" y1="248" x2="196" y2="256" stroke={cBlack} strokeWidth="2.4" />
        <line x1="196" y1="256" x2="196" y2="272" stroke={cBlack} strokeWidth="2.4" />
        <line x1="196" y1="272" x2="182" y2="280" stroke={cBlack} strokeWidth="2.4" />
        <line x1="182" y1="280" x2="168" y2="272" stroke={cBlack} strokeWidth="2.4" />
        <line x1="168" y1="272" x2="168" y2="262" stroke={cBlack} strokeWidth="2.4" />
        <line x1="168" y1="262" x2="154" y2="254" stroke={cBlack} strokeWidth="2.4" />
        <line x1="154" y1="254" x2="142" y2="264" stroke={cBlack} strokeWidth="2.4" />
        <line x1="182" y1="248" x2="182" y2="234" stroke={cBlack} strokeWidth="2.4" />
        
        <circle cx="168" cy="262" r="5" fill={gridGapColor} stroke={cBlack} strokeWidth="2.2" />
        <circle cx="182" cy="248" r="5" fill={gridGapColor} stroke={cBlack} strokeWidth="2.2" />
        <circle cx="196" cy="256" r="5" fill={gridGapColor} stroke={cBlack} strokeWidth="2.2" />
        <circle cx="196" cy="272" r="5" fill={gridGapColor} stroke={cBlack} strokeWidth="2.2" />
        <circle cx="182" cy="280" r="5" fill={gridGapColor} stroke={cBlack} strokeWidth="2.2" />
        <circle cx="168" cy="272" r="5" fill={gridGapColor} stroke={cBlack} strokeWidth="2.2" />
        <circle cx="154" cy="254" r="4.5" fill={gridGapColor} stroke={cBlack} strokeWidth="2" />
        <circle cx="142" cy="264" r="4.5" fill={gridGapColor} stroke={cBlack} strokeWidth="2" />
        <circle cx="182" cy="234" r="4.5" fill={gridGapColor} stroke={cBlack} strokeWidth="2" />

        <circle cx="168" cy="262" r="1.6" fill={cBlack} />
        <circle cx="182" cy="248" r="1.6" fill={cBlack} />
        <circle cx="196" cy="256" r="1.6" fill={cBlack} />
        <circle cx="196" cy="272" r="1.6" fill={cBlack} />
        <circle cx="182" cy="280" r="1.6" fill={cBlack} />
        <circle cx="168" cy="272" r="1.6" fill={cBlack} />
      </g>

      {/* Right Cluster */}
      <g className="cluster-right">
        <line x1="304" y1="256" x2="318" y2="248" stroke={cBlack} strokeWidth="2.4" />
        <line x1="318" y1="248" x2="332" y2="262" stroke={cBlack} strokeWidth="2.4" />
        <line x1="332" y1="262" x2="332" y2="272" stroke={cBlack} strokeWidth="2.4" />
        <line x1="332" y1="272" x2="318" y2="280" stroke={cBlack} strokeWidth="2.4" />
        <line x1="318" y1="280" x2="304" y2="272" stroke={cBlack} strokeWidth="2.4" />
        <line x1="304" y1="272" x2="304" y2="256" stroke={cBlack} strokeWidth="2.4" />
        <line x1="332" y1="262" x2="346" y2="254" stroke={cBlack} strokeWidth="2.4" />
        <line x1="346" y1="254" x2="358" y2="264" stroke={cBlack} strokeWidth="2.4" />
        <line x1="318" y1="248" x2="318" y2="234" stroke={cBlack} strokeWidth="2.4" />

        <circle cx="304" cy="256" r="5" fill={gridGapColor} stroke={cBlack} strokeWidth="2.2" />
        <circle cx="318" cy="248" r="5" fill={gridGapColor} stroke={cBlack} strokeWidth="2.2" />
        <circle cx="332" cy="262" r="5" fill={gridGapColor} stroke={cBlack} strokeWidth="2.2" />
        <circle cx="332" cy="272" r="5" fill={gridGapColor} stroke={cBlack} strokeWidth="2.2" />
        <circle cx="318" cy="280" r="5" fill={gridGapColor} stroke={cBlack} strokeWidth="2.2" />
        <circle cx="304" cy="272" r="5" fill={gridGapColor} stroke={cBlack} strokeWidth="2.2" />
        <circle cx="346" cy="254" r="4.5" fill={gridGapColor} stroke={cBlack} strokeWidth="2" />
        <circle cx="358" cy="264" r="4.5" fill={gridGapColor} stroke={cBlack} strokeWidth="2" />
        <circle cx="318" cy="234" r="4.5" fill={gridGapColor} stroke={cBlack} strokeWidth="2" />

        <circle cx="304" cy="256" r="1.6" fill={cBlack} />
        <circle cx="318" cy="248" r="1.6" fill={cBlack} />
        <circle cx="332" cy="262" r="1.6" fill={cBlack} />
        <circle cx="332" cy="272" r="1.6" fill={cBlack} />
        <circle cx="318" cy="280" r="1.6" fill={cBlack} />
        <circle cx="304" cy="272" r="1.6" fill={cBlack} />
      </g>

      {/* 3. Circuit Tree Tracks & Branches */}
      <g className="circuit-tree">
        {/* Track 1 (Leftmost): Up, 90 deg Left, 90 deg Up */}
        <path d="M 222,284 L 222,228 L 192,228 L 192,204" stroke={cBlack} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="192" cy="197" r="9" fill={cBlack} />

        {/* Track 2: Up, 45 deg Left */}
        <path d="M 236,284 L 236,212 L 208,184" stroke={cBlack} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="204" cy="180" r="9.5" fill={cBlack} />

        {/* Track 3 (Center Track): Straight up to upper dome */}
        <path d="M 250,284 L 250,110" stroke={cBlack} strokeWidth="7.5" strokeLinecap="round" />
        <circle cx="250" cy="102" r="10" fill={cBlack} />

        {/* Track 4: Up, 45 deg Right, Up into cutout */}
        <path d="M 264,284 L 264,204 L 286,182 L 286,146" stroke={cBlack} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="286" cy="138" r="9.5" fill={cBlack} />

        {/* Track 5 (Rightmost): Up, 90 deg Right, 90 deg Up, 90 deg Right */}
        <path d="M 278,284 L 278,246 L 314,246 L 314,232 L 340,232" stroke={cBlack} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="349" cy="232" r="11" fill={cBlack} />
      </g>

      {/* 4. Grounding Baseline Bar */}
      <rect x="202" y="284" width="96" height="7" rx="3.5" fill={cBlack} />
    </svg>
  );

  if (!showText) {
    return <div className={`inline-flex items-center ${className}`}>{SymbolSVG}</div>;
  }

  if (align === 'vertical') {
    return (
      <div className={`inline-flex flex-col items-center text-center ${className}`}>
        {SymbolSVG}
        <div className="mt-4">
          <div
            className="font-black tracking-[0.06em] leading-none text-2xl sm:text-3xl"
            style={{
              color: primaryText,
              fontFamily: "'Outfit', 'Plus Jakarta Sans', system-ui, sans-serif",
            }}
          >
            LOGICSPHERE
          </div>
          <div
            className="text-xs sm:text-sm font-semibold tracking-[0.24em] uppercase mt-2"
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
    <div className={`inline-flex items-center gap-3 sm:gap-3.5 group cursor-pointer shrink-0 select-none ${className}`}>
      {SymbolSVG}
      <div className="flex flex-col justify-center shrink-0 whitespace-nowrap">
        <span
          className="font-black text-lg sm:text-xl tracking-[0.05em] leading-none transition-colors"
          style={{
            color: primaryText,
            fontFamily: "'Outfit', 'Plus Jakarta Sans', system-ui, sans-serif",
          }}
        >
          LOGICSPHERE
        </span>
        <span
          className="text-[11px] sm:text-[12px] font-semibold tracking-[0.22em] uppercase mt-1 leading-none"
          style={{ color: secondaryText }}
        >
          Solutions
        </span>
      </div>
    </div>
  );
};
