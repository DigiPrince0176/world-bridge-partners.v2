import React from 'react';

interface BackdropProps {
  variant?: 'onMaroon' | 'onWhite' | 'onNavy';
  className?: string;
  align?: 'right' | 'left' | 'full';
}

/**
 * Architectural cable-stayed suspension bridge vector graphic.
 * Non-interactive background layer crafted strictly in WBP brand tones.
 */
export const BridgeCableBackdrop: React.FC<BackdropProps> = ({
  variant = 'onMaroon',
  className = '',
  align = 'right',
}) => {
  const strokePrimary =
    variant === 'onMaroon'
      ? 'rgba(226, 146, 161, 0.24)'
      : variant === 'onNavy'
        ? 'rgba(226, 146, 161, 0.22)'
        : 'rgba(90, 0, 19, 0.13)';
  const strokeSecondary =
    variant === 'onMaroon'
      ? 'rgba(255, 255, 255, 0.14)'
      : variant === 'onNavy'
        ? 'rgba(255, 255, 255, 0.12)'
        : 'rgba(10, 6, 70, 0.09)';

  const positionClass =
    align === 'left'
      ? 'left-0 top-0 bottom-0 w-full lg:w-[68%]'
      : align === 'full'
        ? 'inset-0 w-full h-full'
        : 'right-0 top-0 bottom-0 w-full lg:w-[68%]';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none absolute overflow-hidden ${positionClass} ${className}`}
    >
      <svg
        viewBox="0 0 1200 620"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full opacity-90"
      >
        {/* Subtle Horizon & Deck Span */}
        <line x1="0" y1="510" x2="1200" y2="510" stroke={strokeSecondary} strokeWidth="1" />
        <line x1="0" y1="522" x2="1200" y2="522" stroke={strokePrimary} strokeWidth="0.75" strokeDasharray="4 6" />

        {/* Architectural Suspension Towers */}
        <g className="wbp-float-slow">
          <line x1="390" y1="80" x2="390" y2="522" stroke={strokePrimary} strokeWidth="1.4" />
          <line x1="404" y1="100" x2="404" y2="522" stroke={strokeSecondary} strokeWidth="0.9" />
          <line x1="870" y1="45" x2="870" y2="522" stroke={strokePrimary} strokeWidth="1.5" />
          <line x1="886" y1="68" x2="886" y2="522" stroke={strokeSecondary} strokeWidth="0.9" />

          {/* Main Parabolic Bridge Cables */}
          <path
            d="M -60 440 Q 190 360 390 105 Q 630 430 870 70 Q 1060 340 1280 420"
            stroke={strokePrimary}
            strokeWidth="1.5"
            className="wbp-draw-line"
          />
          <path
            d="M -60 465 Q 195 390 404 135 Q 638 450 886 98 Q 1070 365 1280 445"
            stroke={strokeSecondary}
            strokeWidth="1"
            className="wbp-draw-line"
          />

          {/* Fanning Precision Stay Cables from Primary Tower (870, 70) */}
          <line x1="870" y1="70" x2="540" y2="510" stroke={strokeSecondary} strokeWidth="0.85" />
          <line x1="870" y1="70" x2="610" y2="510" stroke={strokePrimary} strokeWidth="0.95" />
          <line x1="870" y1="70" x2="680" y2="510" stroke={strokeSecondary} strokeWidth="0.85" />
          <line x1="870" y1="70" x2="750" y2="510" stroke={strokePrimary} strokeWidth="0.95" />
          <line x1="870" y1="70" x2="815" y2="510" stroke={strokeSecondary} strokeWidth="0.85" />
          <line x1="870" y1="70" x2="940" y2="510" stroke={strokeSecondary} strokeWidth="0.85" />
          <line x1="870" y1="70" x2="1015" y2="510" stroke={strokePrimary} strokeWidth="0.95" />
          <line x1="870" y1="70" x2="1095" y2="510" stroke={strokeSecondary} strokeWidth="0.85" />
          <line x1="870" y1="70" x2="1175" y2="510" stroke={strokePrimary} strokeWidth="0.9" />

          {/* Secondary Tower Stay Cables (390, 105) */}
          <line x1="390" y1="105" x2="130" y2="510" stroke={strokeSecondary} strokeWidth="0.8" />
          <line x1="390" y1="105" x2="215" y2="510" stroke={strokePrimary} strokeWidth="0.9" />
          <line x1="390" y1="105" x2="295" y2="510" stroke={strokeSecondary} strokeWidth="0.8" />
          <line x1="390" y1="105" x2="475" y2="510" stroke={strokeSecondary} strokeWidth="0.8" />
          <line x1="390" y1="105" x2="565" y2="510" stroke={strokePrimary} strokeWidth="0.85" />

          {/* Geometric Anchor Nodes */}
          <circle cx="390" cy="105" r="4" stroke={strokePrimary} strokeWidth="1.25" />
          <circle cx="870" cy="70" r="5" stroke={strokePrimary} strokeWidth="1.4" />
          <circle cx="870" cy="70" r="14" stroke={strokeSecondary} strokeWidth="0.8" strokeDasharray="3 3" />
        </g>
      </svg>
    </div>
  );
};

/**
 * Global Meridian Vector Illustration for Strategic Alliances, Global Network & Reach sections.
 */
export const GlobalMeridianGraphic: React.FC<{
  variant?: 'onMaroon' | 'onWhite' | 'onNavy';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}> = ({ variant = 'onMaroon', size = 'md', className = '' }) => {
  const strokeMain =
    variant === 'onWhite'
      ? 'rgba(10, 6, 70, 0.22)'
      : 'rgba(226, 146, 161, 0.42)';
  const strokeSub =
    variant === 'onWhite'
      ? 'rgba(90, 0, 19, 0.16)'
      : 'rgba(255, 255, 255, 0.2)';
  const nodeFill =
    variant === 'onWhite'
      ? '#5A0013'
      : '#E292A1';

  const sizeClass =
    size === 'sm'
      ? 'w-32 h-32'
      : size === 'lg'
        ? 'w-72 h-72 sm:w-84 sm:h-84'
        : 'w-48 h-48 sm:w-56 sm:h-56';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none relative flex items-center justify-center ${sizeClass} ${className}`}
    >
      <svg viewBox="0 0 320 320" fill="none" className="w-full h-full">
        {/* Outer rotating coordinate reticle */}
        <g className="wbp-spin-slow">
          <circle
            cx="160"
            cy="160"
            r="146"
            stroke={strokeSub}
            strokeWidth="1"
            strokeDasharray="4 6"
          />
          <line x1="160" y1="6" x2="160" y2="20" stroke={strokeMain} strokeWidth="1.4" />
          <line x1="160" y1="300" x2="160" y2="314" stroke={strokeMain} strokeWidth="1.4" />
          <line x1="6" y1="160" x2="20" y2="160" stroke={strokeMain} strokeWidth="1.4" />
          <line x1="300" y1="160" x2="314" y2="160" stroke={strokeMain} strokeWidth="1.4" />
        </g>

        {/* Sphere Outline & Meridians */}
        <circle cx="160" cy="160" r="118" stroke={strokeMain} strokeWidth="1.4" />
        <ellipse cx="160" cy="160" rx="68" ry="118" stroke={strokeSub} strokeWidth="1.1" />
        <ellipse cx="160" cy="160" rx="28" ry="118" stroke={strokeSub} strokeWidth="0.9" />
        <ellipse cx="160" cy="160" rx="118" ry="44" stroke={strokeSub} strokeWidth="1.1" />
        <ellipse cx="160" cy="112" rx="104" ry="24" stroke={strokeSub} strokeWidth="0.9" />
        <ellipse cx="160" cy="208" rx="104" ry="24" stroke={strokeSub} strokeWidth="0.9" />

        {/* Bridge Connecting Arcs Across Continents */}
        <path
          d="M 62 184 Q 160 58 262 146"
          stroke={nodeFill}
          strokeWidth="1.6"
          className="wbp-draw-line"
        />
        <path
          d="M 88 108 Q 178 190 248 212"
          stroke={strokeMain}
          strokeWidth="1.3"
          strokeDasharray="3 3"
        />

        {/* Hub Coordinate Vertices */}
        {[
          { x: 62, y: 184 },
          { x: 160, y: 92 },
          { x: 262, y: 146 },
          { x: 88, y: 108 },
          { x: 248, y: 212 },
        ].map((pt, i) => (
          <g key={i}>
            <circle cx={pt.x} cy={pt.y} r="7" stroke={strokeMain} strokeWidth="1" />
            <circle cx={pt.x} cy={pt.y} r="3" fill={nodeFill} />
          </g>
        ))}
      </svg>
    </div>
  );
};

/**
 * Interactive 360-degree Executive Search Orbit Diagram synced with the 6 PROCESS_STEPS.
 */
interface ProcessOrbitDiagramProps {
  activeStep: number;
  onSelectStep: (idx: number) => void;
  steps: { step: string; title: string }[];
}

export const ProcessOrbitDiagram: React.FC<ProcessOrbitDiagramProps> = ({
  activeStep,
  onSelectStep,
  steps,
}) => {
  const cx = 180;
  const cy = 180;
  const radius = 128;

  return (
    <div className="relative flex flex-col items-center justify-center p-6 sm:p-8 bg-[#3D000D]/55 border border-white/15">
      <div className="relative w-full max-w-[340px] aspect-square">
        <svg viewBox="0 0 360 360" className="w-full h-full">
          {/* Outer subtle rotating ring */}
          <circle
            cx={cx}
            cy={cy}
            r="156"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="1"
            strokeDasharray="4 6"
            fill="none"
            className="wbp-spin-slow"
          />

          {/* Main 360° Track */}
          <circle
            cx={cx}
            cy={cy}
            r={radius}
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="1.5"
            fill="none"
          />

          {/* Inner Architectural Ring */}
          <circle
            cx={cx}
            cy={cy}
            r="72"
            stroke="rgba(226,146,161,0.35)"
            strokeWidth="1"
            fill="rgba(10,6,70,0.35)"
          />

          {/* Radial Spokes */}
          {steps.map((s, idx) => {
            const angleRad = ((idx * 60 - 90) * Math.PI) / 180;
            const nx = cx + radius * Math.cos(angleRad);
            const ny = cy + radius * Math.sin(angleRad);
            const isActive = activeStep === idx;

            return (
              <g
                key={s.step}
                onClick={() => onSelectStep(idx)}
                className="cursor-pointer group"
              >
                <line
                  x1={cx}
                  y1={cy}
                  x2={nx}
                  y2={ny}
                  stroke={isActive ? '#E292A1' : 'rgba(255,255,255,0.16)'}
                  strokeWidth={isActive ? '2' : '1'}
                  className="transition-all duration-300"
                />
                {isActive && (
                  <circle
                    cx={nx}
                    cy={ny}
                    r="28"
                    stroke="rgba(226,146,161,0.5)"
                    strokeWidth="1"
                    fill="none"
                  />
                )}
                <circle
                  cx={nx}
                  cy={ny}
                  r={isActive ? 21 : 17}
                  fill={isActive ? '#FFFFFF' : '#5A0013'}
                  stroke={isActive ? '#E292A1' : 'rgba(255,255,255,0.45)'}
                  strokeWidth={isActive ? '2.5' : '1.25'}
                  className="transition-all duration-300"
                />
                <text
                  x={nx}
                  y={ny + 4}
                  textAnchor="middle"
                  fill={isActive ? '#5A0013' : '#FFFFFF'}
                  fontSize="12"
                  fontWeight="700"
                  className="font-display select-none pointer-events-none"
                >
                  {s.step}
                </text>
              </g>
            );
          })}

          {/* Center 360° Indicator */}
          <text
            x={cx}
            y={cy - 4}
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="28"
            fontWeight="600"
            className="font-display select-none"
          >
            360°
          </text>
          <text
            x={cx}
            y={cy + 16}
            textAnchor="middle"
            fill="#E292A1"
            fontSize="9"
            fontWeight="700"
            letterSpacing="2"
            className="uppercase select-none"
          >
            STEP {steps[activeStep]?.step}
          </text>
        </svg>
      </div>

      <div className="mt-4 pt-4 border-t border-white/15 w-full text-center">
        <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E292A1] block">
          Active Methodology Phase
        </span>
        <p className="font-display text-lg font-semibold text-white mt-1">
          {steps[activeStep]?.title}
        </p>
      </div>
    </div>
  );
};

/**
 * Architectural Offset Frame for Photography & Media Showcases.
 * Provides depth, crisp geometric corner brackets, and subtle layered elevation.
 */
interface ArchitecturalFrameProps {
  children: React.ReactNode;
  accent?: 'maroon' | 'navy' | 'ivory';
  className?: string;
}

export const ArchitecturalFrame: React.FC<ArchitecturalFrameProps> = ({
  children,
  accent = 'maroon',
  className = '',
}) => {
  const backingColor =
    accent === 'navy'
      ? 'bg-[#0A0646]'
      : accent === 'ivory'
        ? 'bg-[#F1E9E6]'
        : 'bg-[#5A0013]';

  const cornerColor =
    accent === 'ivory' ? 'border-[#E292A1]' : 'border-[#5A0013]';

  return (
    <div className={`relative group ${className}`}>
      {/* Subtle architectural offset backing */}
      <div
        aria-hidden="true"
        className={`hidden sm:block absolute -bottom-3 -right-3 w-full h-full ${backingColor} opacity-15 pointer-events-none transition-transform duration-500 ease-out group-hover:translate-x-1 group-hover:translate-y-1`}
      />
      {/* Crisp Drafting Corner Brackets */}
      <span
        aria-hidden="true"
        className={`hidden sm:block absolute -top-2 -left-2 w-5 h-5 border-t-2 border-l-2 ${cornerColor} pointer-events-none z-20 transition-transform duration-300 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5`}
      />
      <span
        aria-hidden="true"
        className={`hidden sm:block absolute -bottom-2 -right-2 w-5 h-5 border-b-2 border-r-2 ${cornerColor} pointer-events-none z-20 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5`}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
};

/**
 * Clean Architectural Pattern Background Layer for White Sections.
 */
export const WhiteSectionPattern: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div aria-hidden="true" className={`pointer-events-none select-none absolute inset-0 overflow-hidden ${className}`}>
    <div className="absolute inset-0 bg-bridge-lines opacity-55" />
    <div className="absolute -right-24 top-0 bottom-0 w-1/2 bg-architectural-diagonal opacity-50" />
  </div>
);

/**
 * Clean Architectural Pattern Background Layer for Maroon Sections.
 */
export const MaroonSectionPattern: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div aria-hidden="true" className={`pointer-events-none select-none absolute inset-0 overflow-hidden ${className}`}>
    <div className="absolute inset-0 bg-bridge-pattern-dark opacity-15" />
    <div className="absolute inset-0 bg-architectural-diagonal-dark opacity-45" />
  </div>
);

/**
 * Bespoke Architectural Bridge Line Art exclusively for the Homepage Maroon Hero.
 * Features smooth C1-continuous parabolic arches, a slender cable-stayed spire,
 * precision-anchored harp cables, and feathered gradient masking for seamless integration.
 */
const HERO_LEFT_CABLES = [
  { topY: 90, deckX: 640, deckY: 450.4, tone: 'rose' as const },
  { topY: 112, deckX: 715, deckY: 450.0, tone: 'white' as const },
  { topY: 134, deckX: 790, deckY: 450.3, tone: 'rose' as const },
  { topY: 156, deckX: 865, deckY: 451.5, tone: 'white' as const },
  { topY: 178, deckX: 940, deckY: 453.3, tone: 'rose' as const },
  { topY: 200, deckX: 1015, deckY: 456.0, tone: 'white' as const },
  { topY: 222, deckX: 1090, deckY: 459.5, tone: 'rose' as const },
];

const HERO_RIGHT_CABLES = [
  { topY: 200, deckX: 1230, deckY: 468.0, tone: 'white' as const },
  { topY: 162, deckX: 1300, deckY: 473.2, tone: 'rose' as const },
  { topY: 124, deckX: 1370, deckY: 479.2, tone: 'white' as const },
  { topY: 90, deckX: 1440, deckY: 485.8, tone: 'rose' as const },
];

const HeroBridgeArtwork: React.FC<{ uid: string; isMobile?: boolean }> = ({ uid, isMobile = false }) => {
  const maskId = `${uid}-mask`;
  const hGradId = `${uid}-hgrad`;
  const vGradId = `${uid}-vgrad`;
  const glowId = `${uid}-glow`;

  return (
    <>
      <defs>
        {/* Horizontal opacity fade: keeps left display headline clear while blooming across the open right sky */}
        <linearGradient id={hGradId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="white" stopOpacity={isMobile ? '0.08' : '0.1'} />
          <stop offset="32%" stopColor="white" stopOpacity={isMobile ? '0.35' : '0.24'} />
          <stop offset="56%" stopColor="white" stopOpacity="0.72" />
          <stop offset="78%" stopColor="white" stopOpacity="1" />
          <stop offset="93%" stopColor="white" stopOpacity="0.65" />
          <stop offset="100%" stopColor="white" stopOpacity="0.1" />
        </linearGradient>

        {/* Vertical feather at top & bottom boundaries */}
        <linearGradient id={vGradId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="white" stopOpacity="0.25" />
          <stop offset="10%" stopColor="white" stopOpacity="1" />
          <stop offset="86%" stopColor="white" stopOpacity="0.95" />
          <stop offset="100%" stopColor="white" stopOpacity="0.28" />
        </linearGradient>

        <mask id={maskId}>
          <rect x="-100" y="0" width="1660" height="620" fill={`url(#${hGradId})`} />
          <rect x="-100" y="0" width="1660" height="620" fill={`url(#${vGradId})`} style={{ mixBlendMode: 'multiply' }} />
        </mask>

        {/* Subtle warm rose atmospheric glow around the upper spire */}
        <radialGradient id={glowId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#E292A1" stopOpacity="0.11" />
          <stop offset="55%" stopColor="#E292A1" stopOpacity="0.035" />
          <stop offset="100%" stopColor="#5A0013" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Whisper-soft tonal depth behind the pylon crown */}
      <ellipse cx="1160" cy="175" rx="340" ry="210" fill={`url(#${glowId})`} />

      <g mask={`url(#${maskId})`}>
        {/* Cambered Structural Bridge Deck Curves */}
        <path
          d="M -60 492 Q 720 408 1500 492"
          stroke="rgba(255, 255, 255, 0.2)"
          strokeWidth="1.05"
          vectorEffect="non-scaling-stroke"
          pathLength={1000}
          className="wbp-draw-line"
        />
        <path
          d="M -60 503 Q 720 419 1500 503"
          stroke="rgba(226, 146, 161, 0.22)"
          strokeWidth="0.75"
          strokeDasharray="3 6"
          vectorEffect="non-scaling-stroke"
        />

        {/* Lower Sweeping Architectural Span Arc */}
        <path
          d="M -60 464 Q 720 302 1500 464"
          stroke="rgba(226, 146, 161, 0.16)"
          strokeWidth="0.85"
          vectorEffect="non-scaling-stroke"
          pathLength={1000}
          className="wbp-draw-line"
        />

        {/* Primary Smooth C1-Continuous Cresting Bridge Arch */}
        <path
          d="M -60 408 C 360 340, 770 88, 1160 88 C 1315 88, 1415 210, 1520 330"
          stroke="rgba(226, 146, 161, 0.34)"
          strokeWidth="1.2"
          vectorEffect="non-scaling-stroke"
          pathLength={1000}
          className="wbp-draw-line"
        />

        {/* Companion Tapered Harmonic Chord */}
        <path
          d="M -60 426 C 375 362, 785 108, 1160 108 C 1308 108, 1410 228, 1520 348"
          stroke="rgba(255, 255, 255, 0.19)"
          strokeWidth="0.85"
          vectorEffect="non-scaling-stroke"
          pathLength={1000}
          className="wbp-draw-line"
        />

        {/* Precision Left-Span Harp Stay Cables */}
        {HERO_LEFT_CABLES.map((cable) => (
          <g key={`l-${cable.deckX}`}>
            <line
              x1={1160}
              y1={cable.topY}
              x2={cable.deckX}
              y2={cable.deckY}
              stroke={
                cable.tone === 'rose'
                  ? 'rgba(226, 146, 161, 0.24)'
                  : 'rgba(255, 255, 255, 0.14)'
              }
              strokeWidth="0.7"
              vectorEffect="non-scaling-stroke"
            />
            <circle
              cx={cable.deckX}
              cy={cable.deckY}
              r="1.75"
              fill={cable.tone === 'rose' ? 'rgba(226, 146, 161, 0.42)' : 'rgba(255, 255, 255, 0.28)'}
            />
          </g>
        ))}

        {/* Precision Right-Span Back-Stay Cables */}
        {HERO_RIGHT_CABLES.map((cable) => (
          <g key={`r-${cable.deckX}`}>
            <line
              x1={1160}
              y1={cable.topY}
              x2={cable.deckX}
              y2={cable.deckY}
              stroke={
                cable.tone === 'rose'
                  ? 'rgba(226, 146, 161, 0.22)'
                  : 'rgba(255, 255, 255, 0.13)'
              }
              strokeWidth="0.7"
              vectorEffect="non-scaling-stroke"
            />
            <circle
              cx={cable.deckX}
              cy={cable.deckY}
              r="1.75"
              fill={cable.tone === 'rose' ? 'rgba(226, 146, 161, 0.38)' : 'rgba(255, 255, 255, 0.24)'}
            />
          </g>
        ))}

        {/* Slender Tapered Cable-Stayed Pylon (x = 1160) */}
        <line
          x1="1152.5"
          y1="595"
          x2="1159.2"
          y2="54"
          stroke="rgba(226, 146, 161, 0.32)"
          strokeWidth="0.95"
          vectorEffect="non-scaling-stroke"
        />
        <line
          x1="1167.5"
          y1="595"
          x2="1160.8"
          y2="54"
          stroke="rgba(226, 146, 161, 0.32)"
          strokeWidth="0.95"
          vectorEffect="non-scaling-stroke"
        />
        <line
          x1="1160"
          y1="44"
          x2="1160"
          y2="595"
          stroke="rgba(255, 255, 255, 0.18)"
          strokeWidth="0.65"
          vectorEffect="non-scaling-stroke"
        />

        {/* Minimalist Architectural Cross-Collars & Saddle Node */}
        <line
          x1="1153.5"
          y1="463.4"
          x2="1166.5"
          y2="463.4"
          stroke="rgba(255, 255, 255, 0.34)"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
        <line
          x1="1156"
          y1="234"
          x2="1164"
          y2="234"
          stroke="rgba(226, 146, 161, 0.3)"
          strokeWidth="0.8"
          vectorEffect="non-scaling-stroke"
        />
        <circle
          cx="1160"
          cy="88"
          r="3.2"
          fill="#5A0013"
          stroke="rgba(226, 146, 161, 0.52)"
          strokeWidth="1.1"
          vectorEffect="non-scaling-stroke"
        />
      </g>
    </>
  );
};

export const HomeHeroBridgeGraphic: React.FC<{ className?: string }> = ({ className = '' }) => {
  const uid = React.useId().replace(/:/g, '');

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none absolute inset-0 overflow-hidden ${className}`}
    >
      {/* Desktop & Tablet Full-Width Composition */}
      <svg
        viewBox="0 0 1440 600"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="hidden md:block w-full h-full"
      >
        <HeroBridgeArtwork uid={`${uid}-d`} />
      </svg>

      {/* Mobile Focused Composition */}
      <svg
        viewBox="640 0 760 600"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="block md:hidden w-full h-full"
      >
        <HeroBridgeArtwork uid={`${uid}-m`} isMobile />
      </svg>
    </div>
  );
};

