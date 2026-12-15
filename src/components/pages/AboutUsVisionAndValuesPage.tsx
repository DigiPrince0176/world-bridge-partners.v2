import React from 'react';
import { PageId } from '../../types';
import { SplitHero } from '../common/SplitHero';
import { ScrollReveal } from '../common/ScrollReveal';
import { EditorialCtaBanner } from '../common/EditorialCtaBanner';
import { GlobalMeridianGraphic, WhiteSectionPattern } from '../common/ArchitecturalGraphics';
import { ArrowRight, Users } from 'lucide-react';

interface AboutUsVisionAndValuesPageProps {
  onNavigate: (page: PageId, anchor?: string) => void;
}

export const AboutUsVisionAndValuesPage: React.FC<AboutUsVisionAndValuesPageProps> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col bg-white text-[#1D1D20]">
      {/* 1. HERO SECTION */}
      <SplitHero
        imageSrc="https://worldbridgepartners.com/wp-content/uploads/2025/05/Final-Industry-Images.jpg"
        imageAlt="WorldBridge Partners Vision and Values"
        fallbackTitle="Vision and Values"
        eyebrow="Our Guiding Philosophy"
        title="Vision and Values"
      >
        <div className="pt-2">
          <a
            href="https://worldbridgepartners.com/about-us/leadership-team/"
            data-route="/about-us/leadership-team"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('about-us/leadership-team');
            }}
            className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-white text-[#5A0013] text-[13px] font-bold tracking-[0.06em] uppercase hover:bg-[#FAF8F6] group cursor-pointer wbp-btn-sheen"
          >
            <Users className="w-4 h-4 stroke-[1.75]" />
            <span>Meet the Leadership Team</span>
            <ArrowRight className="w-4 h-4 stroke-[1.75] group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </SplitHero>

      {/* 2. MAIN SECTION: THE WORLDBRIDGE WAY (WHITE — Asymmetric Editorial Essay) */}
      <section className="py-24 sm:py-32 bg-white text-[#1D1D20] border-b border-[#E5E7EB] relative overflow-hidden">
        <WhiteSectionPattern />

        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
            <ScrollReveal variant="left" className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
              <div className="inline-flex items-center gap-3">
                <span className="h-[1.5px] w-8 bg-[#5A0013]" />
                <span className="text-[11px] sm:text-xs font-semibold tracking-[0.16em] text-[#5A0013] uppercase">
                  Philosophy & Results
                </span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl lg:text-[46px] font-semibold tracking-[-0.015em] text-[#0A0646] leading-[1.14]">
                The WorldBridge Way
              </h2>

              <div className="hidden lg:block pt-4">
                <GlobalMeridianGraphic variant="onWhite" size="md" className="opacity-75" />
              </div>
            </ScrollReveal>

            <ScrollReveal variant="right" delay={100} className="lg:col-span-7 space-y-8 border-t border-[#E5E7EB] pt-8 lg:pt-0 lg:border-t-0">
              <div className="bg-[#FAF8F6] border-t-[3px] border-[#5A0013] p-8 sm:p-10 space-y-7 shadow-[0_18px_45px_-16px_rgba(10,6,70,0.08)]">
                <p className="text-lg sm:text-xl text-[#0A0646] leading-[1.8] font-normal">
                  WorldBridge Partners has never been more exciting, driven by <strong className="font-bold italic text-[#5A0013]">The</strong> <strong className="font-bold italic text-[#5A0013]">WorldBridge Way</strong> – our guiding philosophy for strategy and results. We combine deep industry expertise in acquiring talent that improves revenue, operational excellence, and corporate objectives. Our comprehensive global methodology empowers consultants to deliver executive succession planning, compelling job descriptions, and access to the most valuable talent – not just available candidates.
                </p>

                <p className="text-lg sm:text-xl text-[#0A0646] leading-[1.8] font-normal">
                  <strong className="font-bold italic text-[#5A0013]">The WorldBridge Way</strong> innovates human capital services based on client voices, earning industry awards for providing high-performance leadership across all our Practice areas. This customer-centric approach makes us an exciting firm for clients, candidates, and employees.
                </p>
              </div>

              <div className="pt-6 border-t border-[#E5E7EB] flex flex-wrap items-center justify-between gap-6">
                <a
                  href="https://worldbridgepartners.com/about-us/leadership-team/"
                  data-route="/about-us/leadership-team"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('about-us/leadership-team');
                  }}
                  className="wbp-link-underline text-sm font-semibold text-[#5A0013] hover:text-[#0A0646] transition-colors group cursor-pointer uppercase tracking-[0.08em]"
                >
                  <span>Meet the Leadership Team</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform stroke-[1.75]" />
                </a>

                <button
                  onClick={() => onNavigate('contact-us')}
                  className="px-7 py-3.5 bg-[#5A0013] text-white text-xs font-bold uppercase tracking-[0.08em] hover:bg-[#0A0646] cursor-pointer wbp-btn-sheen"
                >
                  Contact Us
                </button>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 3. CALL-TO-ACTION SECTION */}
      <EditorialCtaBanner onNavigate={onNavigate} />
    </div>
  );
};
