import React, { useState } from 'react';
import { WBP_LOGO_URL } from '../../data/wbpData';

interface LogoProps {
  className?: string;
  variant?: 'light' | 'dark';
  onClick?: () => void;
}

export const Logo: React.FC<LogoProps> = ({ className = 'h-10 w-auto', variant = 'light', onClick }) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    // Elegant SVG fallback matching WorldBridge Partners brand identity
    const isDark = variant === 'dark';
    return (
      <div 
        onClick={onClick}
        className={`inline-flex items-center gap-2 cursor-pointer select-none ${className}`}
        aria-label="WorldBridge Partners"
      >
        <svg 
          viewBox="0 0 42 36" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="h-8 w-auto shrink-0"
        >
          {/* Bridge arch styling in Burgundy and Navy */}
          <path 
            d="M2 30C12 14 30 14 40 30" 
            stroke={isDark ? '#FFFFFF' : '#5A0013'} 
            strokeWidth="3.5" 
            strokeLinecap="round" 
          />
          <path 
            d="M6 30C15 19 27 19 36 30" 
            stroke={isDark ? '#F1F5F9' : '#0A0646'} 
            strokeWidth="2" 
            strokeLinecap="round" 
          />
          <path d="M21 16V30" stroke={isDark ? '#E2E8F0' : '#5A0013'} strokeWidth="1.5" strokeDasharray="2 2" />
          <path d="M14 20V30" stroke={isDark ? '#94A3B8' : '#0A0646'} strokeWidth="1.2" />
          <path d="M28 20V30" stroke={isDark ? '#94A3B8' : '#0A0646'} strokeWidth="1.2" />
        </svg>
        <div className="flex flex-col text-left leading-none">
          <span className={`text-[1.125rem] font-bold tracking-tight ${isDark ? 'text-white' : 'text-[#0A0646]'}`}>
            WorldBridge
          </span>
          <span className={`text-[0.625rem] font-semibold tracking-[0.2em] uppercase mt-0.5 ${isDark ? 'text-slate-300' : 'text-[#5A0013]'}`}>
            Partners
          </span>
        </div>
      </div>
    );
  }

  const isDark = variant === 'dark';

  return (
    <div onClick={onClick} className={`inline-flex items-center cursor-pointer ${className}`}>
      <div className={isDark ? 'bg-white px-3.5 py-1.5 rounded-sm shadow-sm' : ''}>
        <img
          src={WBP_LOGO_URL}
          alt="WorldBridge Partners Logo"
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className="max-h-10 sm:max-h-12 w-auto object-contain transition-opacity duration-300"
        />
      </div>
    </div>
  );
};
