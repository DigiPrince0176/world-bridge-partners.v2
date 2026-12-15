import React, { useState } from 'react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  aspectRatioClass?: string;
  overlayClass?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle,
  aspectRatioClass = 'aspect-16/9',
  overlayClass = '',
}) => {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  if (hasError) {
    return (
      <div
        className={`relative overflow-hidden bg-slate-900 flex items-center justify-center text-center p-6 ${aspectRatioClass} ${className}`}
        aria-label={alt}
      >
        {/* Subtle geometric architectural background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-[#0A0646] to-[#5A0013]/40 opacity-90" />
        <svg
          className="absolute inset-0 w-full h-full opacity-10 pointer-events-none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id="grid-bridge" width="32" height="32" patternUnits="userSpaceOnUse">
              <path d="M 32 0 L 0 0 0 32" fill="none" stroke="white" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid-bridge)" />
        </svg>

        <div className="relative z-10 flex flex-col items-center max-w-xs">
          <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center mb-3 text-white/80">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
          </div>
          <span className="text-xs uppercase tracking-widest text-[#D19BA8] font-semibold mb-1">
            WorldBridge Partners
          </span>
          <span className="text-sm font-medium text-white/95 line-clamp-2">
            {fallbackTitle || alt}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#F1E9E6] ${aspectRatioClass} ${className}`}>
      {!isLoaded && (
        <div className="absolute inset-0 bg-[#E8DDD8]/70 transition-opacity duration-300" />
      )}
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover transition-all duration-700 ease-out ${
          isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-[1.03]'
        }`}
      />
      {overlayClass && <div className={`absolute inset-0 pointer-events-none ${overlayClass}`} />}
    </div>
  );
};
