import React from 'react';
import { SafeImage } from './SafeImage';
import { BridgeCableBackdrop } from './ArchitecturalGraphics';

interface SplitHeroProps {
  imageSrc: string;
  imageAlt: string;
  fallbackTitle: string;
  eyebrow?: string;
  title: React.ReactNode;
  children?: React.ReactNode;
  topSlot?: React.ReactNode;
  minHeightClass?: string;
  imageClassName?: string;
}

function flattenHeroChildren(nodes: React.ReactNode): React.ReactNode[] {
  const result: React.ReactNode[] = [];
  React.Children.forEach(nodes, (child) => {
    if (child === null || child === undefined || typeof child === 'boolean') return;
    if (React.isValidElement(child) && child.type === React.Fragment) {
      result.push(...flattenHeroChildren((child.props as { children?: React.ReactNode }).children));
    } else {
      result.push(child);
    }
  });
  return result;
}

/**
 * Editorial Split Hero Component for WorldBridge Partners:
 * - Left panel: Solid WBP brand maroon (#5A0013) layered with cable-stayed architectural vectors & crisp typography.
 * - Right canvas: Architectural photography framed over warm ivory (#F1E9E6) with smooth Ken Burns reveal & drafting hairlines.
 */
export const SplitHero: React.FC<SplitHeroProps> = ({
  imageSrc,
  imageAlt,
  fallbackTitle,
  eyebrow,
  title,
  children,
  topSlot,
  minHeightClass = 'min-h-[460px] sm:min-h-[520px] lg:min-h-[560px]',
  imageClassName = 'w-full h-full object-cover object-center opacity-85',
}) => {
  const childSlots = flattenHeroChildren(children);

  return (
    <section className="relative bg-[#5A0013] text-white overflow-hidden border-b border-[#5A0013]">
      <div className={`relative ${minHeightClass} grid grid-cols-1 lg:grid-cols-12 items-stretch overflow-hidden`}>
        {/* Left Editorial Panel on Solid WBP Maroon */}
        <div className="lg:col-span-7 relative z-10 flex items-center bg-[#5A0013] overflow-hidden">
          <div className="absolute inset-0 bg-bridge-lines-dark opacity-20 pointer-events-none" />
          <BridgeCableBackdrop variant="onMaroon" align="full" className="opacity-85" />

          <div className="relative z-10 w-full max-w-[920px] ml-auto px-4 sm:px-6 md:px-10 lg:pl-12 lg:pr-14 xl:pl-16 xl:pr-20 py-16 sm:py-20 lg:py-24">
            {topSlot && (
              <div className="mb-6 wbp-hero-left" style={{ animationDelay: '0ms' }}>
                {topSlot}
              </div>
            )}

            {eyebrow && (
              <div
                className="inline-flex items-center gap-3 mb-5 wbp-hero-left"
                style={{ animationDelay: '30ms' }}
              >
                <span className="h-[1.5px] w-8 bg-[#E292A1]" />
                <span className="text-[11px] sm:text-xs font-semibold tracking-[0.16em] uppercase text-white/95">
                  {eyebrow}
                </span>
              </div>
            )}

            <h1
              className="font-display text-3xl sm:text-4xl lg:text-[48px] xl:text-[54px] font-semibold tracking-[-0.02em] leading-[1.12] text-white mb-6 wbp-hero-left"
              style={{ animationDelay: '65ms' }}
            >
              {title}
            </h1>

            {childSlots.map((slot, index) => (
              <div
                key={index}
                className="wbp-hero-left"
                style={{ animationDelay: `${115 + index * 55}ms` }}
              >
                {slot}
              </div>
            ))}
          </div>
        </div>

        {/* Right Photographic Canvas */}
        <div
          className="lg:col-span-5 relative min-h-[260px] sm:min-h-[320px] lg:min-h-full bg-[#F1E9E6] overflow-hidden wbp-hero-right group"
          style={{ animationDelay: '70ms' }}
        >
          <div className="w-full h-full wbp-ken-burns">
            <SafeImage
              src={imageSrc}
              alt={imageAlt}
              fallbackTitle={fallbackTitle}
              aspectRatioClass="h-full w-full"
              className={`${imageClassName} transition-transform duration-700 ease-out group-hover:scale-[1.03]`}
            />
          </div>
          {/* Soft architectural gradient linking the maroon typography panel into photography */}
          <div className="hidden lg:block absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#5A0013] via-[#5A0013]/55 to-transparent pointer-events-none" />
          <div className="lg:hidden absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#5A0013] to-transparent pointer-events-none" />
          <div className="absolute inset-0 bg-[#0A0646]/10 pointer-events-none" />

          {/* Precision architectural corner hairline framing */}
          <div
            aria-hidden="true"
            className="hidden sm:block absolute top-5 right-5 w-10 h-10 border-t border-r border-white/45 pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="hidden sm:block absolute bottom-5 right-5 w-10 h-10 border-b border-r border-[#E292A1]/65 pointer-events-none"
          />
        </div>
      </div>
    </section>
  );
};
