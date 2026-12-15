import React from 'react';
import { PageId } from '../../types';
import { SplitHero } from '../common/SplitHero';
import { ScrollReveal } from '../common/ScrollReveal';
import { EditorialCtaBanner } from '../common/EditorialCtaBanner';
import {
  GlobalMeridianGraphic,
  WhiteSectionPattern,
} from '../common/ArchitecturalGraphics';

interface AboutUsTheWorldBridgeAdvantagePageProps {
  onNavigate: (page: PageId, anchor?: string) => void;
}

export const AboutUsTheWorldBridgeAdvantagePage: React.FC<AboutUsTheWorldBridgeAdvantagePageProps> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col bg-white text-[#1D1D20]">
      {/* 1. HERO SECTION */}
      <SplitHero
        imageSrc="https://worldbridgepartners.com/wp-content/uploads/2025/05/Final-Industry-Images.jpg"
        imageAlt="The WorldBridge Way"
        fallbackTitle="The WorldBridge Way"
        eyebrow="Search Methodology"
        title={<span className="italic">The WorldBridge Way</span>}
      >
        <p className="text-lg sm:text-xl text-white/95 font-normal leading-[1.65]">
          WorldBridge Partners (WBP) delivers talent in nearly every functional position across 10+ industries:
        </p>
      </SplitHero>

      {/* 2. MAIN CONTENT (WHITE — Editorial 3-Pillar Columns) */}
      <section className="py-24 sm:py-32 bg-white text-[#1D1D20] border-b border-[#E5E7EB] relative overflow-hidden">
        <WhiteSectionPattern />

        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 relative z-10">
          <ScrollReveal variant="up" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 pb-12 border-b border-[#E5E7EB]">
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-3">
                <span className="h-[1.5px] w-8 bg-[#5A0013]" />
                <span className="text-[11px] sm:text-xs font-semibold tracking-[0.16em] text-[#5A0013] uppercase">
                  Core Methodology
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-[-0.015em] text-[#0A0646] leading-[1.15] italic">
                The WorldBridge Way
              </h2>
            </div>
            <div className="lg:col-span-7">
              <p className="text-base sm:text-lg text-[#555555] leading-[1.72]">
                WorldBridge Partners (WBP) delivers talent in nearly every functional position across 10+ industries:
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
            {/* Experience */}
            <ScrollReveal variant="up" delay={0}>
              <div className="group border-t-2 border-[#5A0013] pt-7 p-6 sm:p-8 bg-[#FAF8F6]/75 hover:bg-white space-y-4 h-full wbp-card-lift">
                <div className="flex items-center justify-between">
                  <span className="font-display text-4xl text-[#5A0013]/45 group-hover:text-[#5A0013] transition-colors font-semibold tabular-nums block">
                    01
                  </span>
                  <span className="h-[1px] w-12 bg-[#0A0646]/15 group-hover:w-20 group-hover:bg-[#5A0013] transition-all duration-300" />
                </div>
                <h3 className="font-display text-2xl sm:text-[28px] font-semibold text-[#0A0646] leading-[1.25]">
                  Experience –
                </h3>
                <p className="text-base text-[#555555] leading-[1.72] font-normal">
                  Deep-roots understanding of your industry challenges, client needs and your competition. Our search consultants have successfully completed over 15,000 searches.
                </p>
              </div>
            </ScrollReveal>

            {/* Process */}
            <ScrollReveal variant="up" delay={90}>
              <div className="group border-t-2 border-[#5A0013] pt-7 p-6 sm:p-8 bg-[#FAF8F6]/75 hover:bg-white space-y-4 h-full wbp-card-lift">
                <div className="flex items-center justify-between">
                  <span className="font-display text-4xl text-[#5A0013]/45 group-hover:text-[#5A0013] transition-colors font-semibold tabular-nums block">
                    02
                  </span>
                  <span className="h-[1px] w-12 bg-[#0A0646]/15 group-hover:w-20 group-hover:bg-[#5A0013] transition-all duration-300" />
                </div>
                <h3 className="font-display text-2xl sm:text-[28px] font-semibold text-[#0A0646] leading-[1.25]">
                  Process –
                </h3>
                <p className="text-base text-[#555555] leading-[1.72] font-normal">
                  Our proven, rigorous 360-degree methodology is tailored to your needs resulting in delivering high-impact professionals that exceed your hiring goals.
                </p>
              </div>
            </ScrollReveal>

            {/* Performance */}
            <ScrollReveal variant="up" delay={180}>
              <div className="group border-t-2 border-[#5A0013] pt-7 p-6 sm:p-8 bg-[#FAF8F6]/75 hover:bg-white space-y-4 h-full wbp-card-lift">
                <div className="flex items-center justify-between">
                  <span className="font-display text-4xl text-[#5A0013]/45 group-hover:text-[#5A0013] transition-colors font-semibold tabular-nums block">
                    03
                  </span>
                  <span className="h-[1px] w-12 bg-[#0A0646]/15 group-hover:w-20 group-hover:bg-[#5A0013] transition-all duration-300" />
                </div>
                <h3 className="font-display text-2xl sm:text-[28px] font-semibold text-[#0A0646] leading-[1.25]">
                  Performance –
                </h3>
                <p className="text-base text-[#555555] leading-[1.72] font-normal">
                  Our specialized approach ensures fast, precise, quality candidates. You will be happy with our performance!
                </p>
              </div>
            </ScrollReveal>
          </div>

          {/* Concluding Navy Editorial Statement */}
          <ScrollReveal variant="up" delay={120} className="mt-16 sm:mt-20 bg-[#0A0646] text-white p-8 sm:p-12 lg:p-14 relative overflow-hidden border-t-[3px] border-[#E292A1]">
            <div className="hidden md:block absolute -right-10 -top-10 opacity-40">
              <GlobalMeridianGraphic variant="onNavy" size="md" />
            </div>
            <div className="max-w-4xl space-y-4 relative z-10">
              <span className="h-[1.5px] w-10 bg-[#E292A1] block" />
              <p className="font-display text-xl sm:text-2xl lg:text-[28px] font-medium leading-[1.5] text-white">
                Our clients trust our reputation and methodology that provides you with service excellence resulting in access to extraordinary talent. Learn more about how WorldBridge Partners (WBP) can help you.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 3. CALL-TO-ACTION SECTION */}
      <EditorialCtaBanner onNavigate={onNavigate} />
    </div>
  );
};
