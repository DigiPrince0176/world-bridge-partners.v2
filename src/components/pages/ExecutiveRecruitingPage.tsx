import React from 'react';
import { PageId } from '../../types';
import { SafeImage } from '../common/SafeImage';
import { SplitHero } from '../common/SplitHero';
import { ScrollReveal } from '../common/ScrollReveal';
import { EditorialCtaBanner } from '../common/EditorialCtaBanner';
import {
  ArchitecturalFrame,
  BridgeCableBackdrop,
  GlobalMeridianGraphic,
  MaroonSectionPattern,
  WhiteSectionPattern,
} from '../common/ArchitecturalGraphics';
import {
  ChevronRight,
  ExternalLink,
  Users,
} from 'lucide-react';

interface ExecutiveRecruitingPageProps {
  onNavigate: (page: PageId, anchor?: string) => void;
}

export const ExecutiveRecruitingPage: React.FC<ExecutiveRecruitingPageProps> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col bg-white">
      {/* 1. HERO SECTION */}
      <SplitHero
        imageSrc="https://worldbridgepartners.com/wp-content/uploads/2025/05/Services-Pages-Veterans-Glass-City-Skyway.jpg"
        imageAlt="Veterans Glass City Skyway"
        fallbackTitle="WorldBridge Partners - Services Pages"
        eyebrow="Executive Search"
        title="Leverage our expertise in multiple industries"
        topSlot={
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white/85">
            <button
              onClick={() => onNavigate('home')}
              className="hover:underline cursor-pointer text-white/85 hover:text-white"
            >
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5 stroke-[2] text-white/60" />
            <button
              onClick={() => onNavigate('services')}
              className="hover:underline cursor-pointer text-white/85 hover:text-white"
            >
              Services
            </button>
            <ChevronRight className="w-3.5 h-3.5 stroke-[2] text-white/60" />
            <span className="text-white">Executive Recruiting</span>
          </div>
        }
      >
        <div className="flex flex-wrap items-center gap-4 pt-2">
          <a
            href="https://worldbridgepartners.com/about-us/leadership-team/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-7 py-3.5 bg-white text-[#5A0013] text-[13px] font-bold uppercase tracking-[0.07em] hover:bg-[#FAF8F6] inline-flex items-center gap-2.5 cursor-pointer border border-white wbp-btn-sheen"
          >
            <Users className="w-4 h-4 stroke-[1.75]" />
            <span>MEET THE LEADERSHIP TEAM</span>
            <ExternalLink className="w-3.5 h-3.5 stroke-[1.75] ml-0.5" />
          </a>
        </div>
      </SplitHero>

      {/* 2. MAIN EXECUTIVE RECRUITING SECTION (WHITE) */}
      <section className="py-24 sm:py-32 bg-white text-[#1D1D20] border-b border-[#E5E7EB] relative overflow-hidden">
        <WhiteSectionPattern />

        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
            {/* Left: Layered Editorial Image */}
            <ScrollReveal variant="left" className="lg:col-span-5 order-2 lg:order-1">
              <ArchitecturalFrame accent="navy">
                <div className="group relative overflow-hidden bg-[#F1E9E6] shadow-[0_24px_60px_-15px_rgba(10,6,70,0.16)]">
                  <div className="w-full h-full transform group-hover:scale-[1.03] transition-transform duration-700 ease-out">
                    <SafeImage
                      src="https://worldbridgepartners.com/wp-content/uploads/2025/05/Untitled-design-3.jpg"
                      alt="Executive Recruiting"
                      fallbackTitle="WorldBridge Partners Executive Recruiting"
                      aspectRatioClass="aspect-[4/4]"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 h-[3px] bg-[#5A0013]" />
                </div>
              </ArchitecturalFrame>
            </ScrollReveal>

            {/* Right: Content */}
            <ScrollReveal variant="right" delay={100} className="lg:col-span-7 order-1 lg:order-2 space-y-6">
              <div className="inline-flex items-center gap-3">
                <span className="h-[1.5px] w-8 bg-[#5A0013]" />
                <span className="text-[11px] sm:text-xs font-semibold tracking-[0.16em] text-[#5A0013] uppercase">
                  WBP Practice
                </span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.015em] text-[#0A0646] leading-[1.15]">
                Executive Recruiting
              </h2>

              <div className="space-y-5 text-base sm:text-[17px] text-[#555555] leading-[1.72] font-normal">
                <p>
                  Organizations are driven by leaders and business strategies that inspire others to perform at their highest level.
                </p>
                <p>
                  A mismatched hire can cost 10 times the amount of their salary and hurt your team. Effective recruiting concerns your unique needs, the perfect search campaign, and matching exceptional candidates with the cultural fit that hits the ground running.
                </p>
                <p className="font-semibold text-[#0A0646] pt-2">
                  We focus on executive recruitment of leaders from executive to mid-level:
                </p>
              </div>

              {/* Roles Focus Editorial List */}
              <div className="border-t border-[#E5E7EB] pt-2 grid grid-cols-1 sm:grid-cols-2 gap-x-8">
                {[
                  'Executive Leadership',
                  'VPs',
                  'Directors',
                  'Managers',
                  'Enterprise Sales',
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="group flex items-baseline gap-4 py-3.5 px-3 -mx-3 border-b border-[#E5E7EB] hover:bg-[#FAF8F6] transition-colors"
                  >
                    <span className="font-display text-lg font-semibold text-[#5A0013] tabular-nums">
                      0{idx + 1}
                    </span>
                    <span className="text-sm sm:text-base font-semibold text-[#0A0646] group-hover:text-[#5A0013] transition-colors">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 3. SUBHEADING & DELIVERABLES (MAROON) */}
      <section className="py-24 sm:py-32 bg-[#5A0013] text-white relative overflow-hidden">
        <MaroonSectionPattern />
        <BridgeCableBackdrop variant="onMaroon" align="right" className="opacity-55" />

        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 relative z-10">
          <ScrollReveal variant="up" className="max-w-3xl mb-16 pb-10 border-b border-white/20">
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="h-[1.5px] w-8 bg-[#E292A1]" />
              <span className="text-[11px] sm:text-xs font-semibold tracking-[0.16em] text-white/90 uppercase">
                Core Standards
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.015em] text-white leading-[1.15]">
              WorldBridge Partners (WBP) delivers:
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
            {[
              {
                title: 'Service',
                desc: 'Your executive search consultant becomes an extension of your team.',
              },
              {
                title: 'Efficiency',
                desc: 'Our process is customized to your goals and designed for maximum efficiency and speed.',
              },
              {
                title: 'Quality',
                desc: 'Every presented candidate strives to exceed your expectations.',
              },
              {
                title: 'Transparency',
                desc: 'We provide immediate, direct, candid communication with clients and candidates at every step.',
              },
              {
                title: 'Agility',
                desc: 'Services can be scaled and adjusted quickly based on changing needs or conditions.',
              },
              {
                title: 'Retention',
                desc: 'We deliver talent who are committed to grow with your company long term.',
              },
            ].map((del, idx) => (
              <ScrollReveal
                key={idx}
                variant="up"
                delay={(idx % 3) * 80}
              >
                <div className="group border-t border-white/25 hover:border-[#E292A1] pt-6 p-6 bg-white/[0.03] hover:bg-white/[0.07] transition-all duration-300 space-y-3 h-full">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-3xl font-semibold text-[#E292A1] tabular-nums block">
                      0{idx + 1}
                    </span>
                    <span className="h-[1px] w-10 bg-white/20 group-hover:w-16 group-hover:bg-[#E292A1] transition-all duration-300" />
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-white leading-[1.25]">
                    {del.title}
                  </h3>
                  <p className="text-sm sm:text-base text-white/80 leading-[1.7] font-normal">
                    {del.desc}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Closing Paragraph Statement */}
          <ScrollReveal variant="up" delay={100} className="mt-16 sm:mt-20 bg-[#0A0646] text-white p-8 sm:p-12 lg:p-14 relative overflow-hidden border-t-[3px] border-[#E292A1]">
            <div className="hidden md:block absolute -right-10 -top-10 opacity-40">
              <GlobalMeridianGraphic variant="onNavy" size="md" />
            </div>
            <div className="max-w-4xl space-y-4 relative z-10">
              <span className="h-[1.5px] w-10 bg-[#E292A1] block" />
              <p className="font-display text-xl sm:text-2xl lg:text-[28px] text-white font-medium leading-[1.5]">
                Don’t settle for average candidates, the unhappy or unemployed that respond to your ads. Proactively attract the leaders in your industry that you deserve with WBP.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 4. CALL-TO-ACTION SECTION */}
      <EditorialCtaBanner onNavigate={onNavigate} />
    </div>
  );
};
