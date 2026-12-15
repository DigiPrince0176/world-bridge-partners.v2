import React from 'react';
import { PageId } from '../../types';
import { ScrollReveal } from './ScrollReveal';
import { ArrowRight } from 'lucide-react';
import executiveSearchBannerImg from '../../assets/images/executive_search_banner_1796129060891.jpg';

interface EditorialCtaBannerProps {
  onNavigate: (page: PageId, anchor?: string) => void;
}

export const EditorialCtaBanner: React.FC<EditorialCtaBannerProps> = ({ onNavigate }) => {
  const handleContactNavigate = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onNavigate('contact-us');
  };

  return (
    <section
      onClick={() => onNavigate('contact-us')}
      className="relative w-full bg-[#0A0646] text-white overflow-hidden group border-t border-[#5A0013]/30 cursor-pointer"
    >
      {/* Top WBP Maroon Brand Accent */}
      <div className="h-[3px] w-full bg-[#5A0013] relative z-20" />

      <ScrollReveal
        variant="fade"
        className="relative w-full min-h-[340px] sm:min-h-[400px] lg:min-h-[440px] xl:min-h-[480px] flex items-center overflow-hidden"
      >
        {/* Background Executive Search Visual */}
        <img
          src={executiveSearchBannerImg}
          alt="WorldBridge Partners - To learn more about our executive search solutions"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />

        {/* Branded Navy & Maroon Scrim for Balanced Contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#5A0013]/40 via-[#0A0646]/72 to-[#0A0646]/92 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0A0646]/80 via-[#0A0646]/25 to-[#0A0646]/45 lg:hidden pointer-events-none"
        />

        {/* Subtle Architectural Inset Hairline Frame */}
        <div
          aria-hidden="true"
          className="absolute inset-4 sm:inset-6 border border-white/15 pointer-events-none transition-colors duration-300 group-hover:border-[#E292A1]/40 z-10"
        />

        {/* Editorial Content Container */}
        <div className="relative z-20 w-full max-w-[1600px] mx-auto px-8 sm:px-12 md:px-14 lg:px-16 py-16 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="hidden lg:block lg:col-span-6" />

            <div className="lg:col-span-6 flex flex-col items-start space-y-6 sm:space-y-7 max-w-xl">
              {/* Branded Blush-Rose Accent Rule */}
              <div className="flex items-center gap-3">
                <span className="h-[1.5px] w-10 bg-[#E292A1] block" />
                <span className="h-1.5 w-1.5 bg-[#5A0013] border border-[#E292A1]/70 block" />
              </div>

              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl xl:text-[42px] font-semibold text-white tracking-[-0.015em] leading-[1.18] [text-wrap:balance] drop-shadow-sm">
                To learn more about our executive search solutions
              </h2>

              <div className="pt-1">
                <a
                  href="https://worldbridgepartners.com/contact-us/"
                  data-route="/contact-us"
                  onClick={handleContactNavigate}
                  className="px-7 py-3.5 bg-white text-[#5A0013] text-[13px] font-bold uppercase tracking-[0.08em] hover:bg-[#5A0013] hover:text-white border border-white hover:border-[#E292A1]/70 inline-flex items-center gap-3 transition-all duration-200 cursor-pointer wbp-btn-sheen shadow-lg"
                >
                  <span>CONTACT US</span>
                  <ArrowRight className="w-4 h-4 stroke-[1.75] transition-transform duration-200 group-hover:translate-x-1" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
};
