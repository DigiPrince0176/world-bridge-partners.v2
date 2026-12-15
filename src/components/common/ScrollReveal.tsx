import React, { useEffect, useRef, useState } from 'react';

export type ScrollRevealVariant = 'up' | 'left' | 'right' | 'fade' | 'scale';

interface ScrollRevealProps {
  children: React.ReactNode;
  variant?: ScrollRevealVariant;
  delay?: number;
  className?: string;
  as?: 'div' | 'section' | 'article' | 'li' | 'span';
  threshold?: number;
  style?: React.CSSProperties;
}

/**
 * Lightweight, fail-safe scroll entrance wrapper using IntersectionObserver + GPU CSS transitions.
 * - Triggers once when entering the viewport (never replays/flickers on slight scroll).
 * - Immediately reveals content if reduced motion is preferred or IntersectionObserver is unavailable.
 * - Animates only opacity & transform so layout dimensions remain strictly unchanged.
 */
export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  variant = 'up',
  delay = 0,
  className = '',
  as = 'div',
  threshold = 0.01,
  style,
}) => {
  const ref = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return true;
    if (typeof IntersectionObserver === 'undefined') return true;
    return false;
  });

  useEffect(() => {
    if (isVisible) return;

    const el = ref.current;
    if (!el) {
      setIsVisible(true);
      return;
    }

    const revealIfInOrAboveView = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight || 800;
      if (rect.top <= vh + 40) {
        setIsVisible(true);
        return true;
      }
      return false;
    };

    if (revealIfInOrAboveView()) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top <= (window.innerHeight || 800) + 40) {
            setIsVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      {
        threshold,
        rootMargin: '0px 0px 40px 0px',
      }
    );

    observer.observe(el);

    // Fail-safe check after initial paint/route scroll settle
    const fallbackTimer = window.setTimeout(() => {
      revealIfInOrAboveView();
    }, 120);

    return () => {
      observer.disconnect();
      window.clearTimeout(fallbackTimer);
    };
  }, [isVisible, threshold]);

  const Component = as as React.ElementType;
  const clampedDelay = Math.max(0, Math.min(Math.round(delay * 0.55), 160));

  return (
    <Component
      ref={ref}
      className={`wbp-reveal wbp-reveal--${variant}${isVisible ? ' wbp-reveal--visible' : ''}${
        className ? ` ${className}` : ''
      }`}
      style={
        {
          '--wbp-delay': `${clampedDelay}ms`,
          ...style,
        } as React.CSSProperties
      }
    >
      {children}
    </Component>
  );
};
