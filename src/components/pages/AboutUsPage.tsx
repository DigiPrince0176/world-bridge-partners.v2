import React from 'react';
import { PageId } from '../../types';
import { SplitHero } from '../common/SplitHero';
import { ScrollReveal } from '../common/ScrollReveal';
import {
  BridgeCableBackdrop,
  GlobalMeridianGraphic,
  MaroonSectionPattern,
  WhiteSectionPattern,
} from '../common/ArchitecturalGraphics';
import { Target, Building2, Compass, PhoneCall, ArrowRight, ShieldCheck } from 'lucide-react';

interface AboutUsPageProps {
  onNavigate: (page: PageId, anchor?: string) => void;
}

export const AboutUsPage: React.FC<AboutUsPageProps> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col bg-white text-[#1D1D20]">
      {/* 1. HERO SECTION (MAROON) */}
      <SplitHero
        imageSrc="https://worldbridgepartners.com/wp-content/uploads/2025/05/Final-Industry-Images.jpg"
        imageAlt="WorldBridge Partners Overview"
        fallbackTitle="WorldBridge Partners (WBP)"
        eyebrow="About"
        title="WorldBridge Partners (WBP)"
      >
        <p className="text-lg sm:text-xl text-white font-medium leading-[1.6] mb-5">
          WorldBridge Partners (WBP) connects top industry talent to dynamic organizations.
        </p>
        <p className="text-base sm:text-lg text-white/85 leading-[1.7] font-normal">
          Founded in 2002 by a group of eight innovators, WorldBridge Partners (WBP) set out with a mission to provide a higher level of executive search consulting. Today, that legacy is carried on by our Managing Partners.
        </p>
      </SplitHero>

      {/* 2. WHAT WE DO (WHITE) */}
      <section className="py-24 sm:py-32 bg-white text-[#1D1D20] border-b border-[#E5E7EB] relative overflow-hidden">
        <WhiteSectionPattern />

        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
            <ScrollReveal variant="left" className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-3">
                <span className="h-[1.5px] w-8 bg-[#5A0013]" />
                <span className="text-[11px] sm:text-xs font-semibold tracking-[0.16em] text-[#5A0013] uppercase">
                  Our Mission
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.015em] text-[#0A0646] leading-[1.15]">
                What We Do
              </h2>
              <blockquote className="pt-4 border-t border-[#E5E7EB] font-display text-2xl sm:text-[28px] text-[#0A0646] leading-[1.45] font-medium">
                “Simply put, we make hiring easier and smarter. Whether you need to fill a key role, have a big hiring push, or want contract help, we’ve got you covered, tailored to your needs.”
              </blockquote>
            </ScrollReveal>

            <ScrollReveal variant="right" delay={100} className="lg:col-span-5">
              <div className="bg-[#FAF8F6] text-[#1D1D20] border-t-[3px] border-t-[#5A0013] p-8 sm:p-10 space-y-6 shadow-[0_18px_45px_-16px_rgba(10,6,70,0.1)] wbp-card-lift">
                <div className="w-11 h-11 bg-white border border-[#E5E7EB] flex items-center justify-center text-[#5A0013]">
                  <Target className="w-5 h-5 text-[#5A0013] stroke-[1.75]" />
                </div>
                <h3 className="font-display text-2xl sm:text-[26px] font-semibold text-[#0A0646] leading-[1.25]">
                  Tailored Search Solutions
                </h3>
                <p className="text-sm sm:text-base text-[#555555] leading-[1.7]">
                  From retained executive recruiting to agile IT contract staffing, our industry specialists tailor each search to your specific timeline and organizational goals.
                </p>
                <div className="pt-5 border-t border-[#E5E7EB]">
                  <button
                    onClick={() => onNavigate('services')}
                    className="wbp-link-underline text-[#5A0013] hover:text-[#0A0646] text-xs font-semibold tracking-[0.12em] uppercase cursor-pointer group"
                  >
                    <span>Explore Search Services</span>
                    <ArrowRight className="w-4 h-4 stroke-[1.75] group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 3. WHO WE WORK WITH (MAROON) */}
      <section className="py-24 sm:py-32 bg-[#5A0013] text-white relative overflow-hidden">
        <MaroonSectionPattern />
        <BridgeCableBackdrop variant="onMaroon" align="left" className="opacity-50" />

        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
            <ScrollReveal variant="left" className="lg:col-span-5 order-2 lg:order-1">
              <div className="bg-white text-[#1D1D20] border-t-[3px] border-t-[#0A0646] p-8 sm:p-10 space-y-6 shadow-[0_24px_55px_-14px_rgba(10,6,70,0.3)] wbp-card-lift">
                <div className="w-11 h-11 bg-[#FAF8F6] border border-[#E5E7EB] flex items-center justify-center text-[#5A0013]">
                  <Building2 className="w-5 h-5 text-[#5A0013] stroke-[1.75]" />
                </div>
                <h3 className="font-display text-2xl sm:text-[26px] font-semibold text-[#0A0646] leading-[1.25]">
                  Industry-Leading Clients
                </h3>
                <p className="text-sm sm:text-base text-[#555555] leading-[1.7]">
                  Serving dynamic organizations across 11 key industries where leadership talent drives competitive advantage and enterprise value.
                </p>
                <div className="pt-5 border-t border-[#E5E7EB]">
                  <button
                    onClick={() => onNavigate('industries')}
                    className="wbp-link-underline text-[#5A0013] hover:text-[#0A0646] text-xs font-semibold tracking-[0.12em] uppercase cursor-pointer group"
                  >
                    <span>View Our Industries</span>
                    <ArrowRight className="w-4 h-4 stroke-[1.75] group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal variant="right" delay={100} className="lg:col-span-7 order-1 lg:order-2 space-y-6">
              <div className="inline-flex items-center gap-3">
                <span className="h-[1.5px] w-8 bg-[#E292A1]" />
                <span className="text-[11px] sm:text-xs font-semibold tracking-[0.16em] text-white/90 uppercase">
                  Partnership
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.015em] text-white leading-[1.15]">
                Who We Work With
              </h2>
              <blockquote className="pt-4 border-t border-white/25 font-display text-2xl sm:text-[28px] text-white leading-[1.45] font-medium">
                “Our clients are diverse, from fresh start-ups disrupting the game to iconic Fortune 500 players. But they have one thing in common—they know their people give them the edge. And that’s where we come in.”
              </blockquote>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 4. HOW WE DO IT (WHITE) */}
      <section className="py-24 sm:py-32 bg-white text-[#1D1D20] border-b border-[#E5E7EB] relative overflow-hidden">
        <WhiteSectionPattern />

        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
            <ScrollReveal variant="left" className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-3">
                <span className="h-[1.5px] w-8 bg-[#5A0013]" />
                <span className="text-[11px] sm:text-xs font-semibold tracking-[0.16em] text-[#5A0013] uppercase">
                  Methodology
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.015em] text-[#0A0646] leading-[1.15]">
                How We Do It
              </h2>
              <blockquote className="pt-4 border-t border-[#E5E7EB] font-display text-2xl sm:text-[28px] text-[#0A0646] leading-[1.45] font-medium">
                “We’re not about just throwing resumes at you. We dig in to understand your business, culture, and what you need. Then, we find the right professionals who’ll take you to the next level. With an industry expert guiding every search, you can be sure we’ll deliver results you’ll feel good about.”
              </blockquote>
            </ScrollReveal>

            <ScrollReveal variant="right" delay={100} className="lg:col-span-5">
              <div className="bg-[#FAF8F6] text-[#1D1D20] border-t-[3px] border-t-[#5A0013] p-8 sm:p-10 space-y-6 shadow-[0_18px_45px_-16px_rgba(10,6,70,0.1)] wbp-card-lift">
                <div className="w-11 h-11 bg-white border border-[#E5E7EB] flex items-center justify-center text-[#5A0013]">
                  <Compass className="w-5 h-5 text-[#5A0013] stroke-[1.75]" />
                </div>
                <h3 className="font-display text-2xl sm:text-[26px] font-semibold text-[#0A0646] leading-[1.25]">
                  The WorldBridge Way
                </h3>
                <p className="text-sm sm:text-base text-[#555555] leading-[1.7]">
                  Our rigorous 360-degree executive search protocol is built upon six foundational principles ensuring precision, cultural fit, and multi-year retention.
                </p>
                <div className="pt-5 border-t border-[#E5E7EB]">
                  <button
                    onClick={() => onNavigate('about-us/the-worldbridge-advantage')}
                    className="wbp-link-underline text-[#5A0013] hover:text-[#0A0646] text-xs font-semibold tracking-[0.12em] uppercase cursor-pointer group"
                  >
                    <span>Discover The WorldBridge Way</span>
                    <ArrowRight className="w-4 h-4 stroke-[1.75] group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 5. CLOSING CTA BANNER (MAROON) */}
      <section className="relative bg-[#5A0013] text-white py-24 sm:py-28 overflow-hidden">
        <MaroonSectionPattern />
        <BridgeCableBackdrop variant="onMaroon" align="full" className="opacity-55" />
        <div className="hidden lg:block absolute right-12 top-1/2 -translate-y-1/2 opacity-35">
          <GlobalMeridianGraphic variant="onMaroon" size="lg" />
        </div>

        <ScrollReveal variant="up" className="w-full max-w-5xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 text-center relative z-10">
          <div className="inline-flex items-center gap-2.5 mb-5">
            <ShieldCheck className="w-4 h-4 text-[#E292A1]" />
            <span className="text-[11px] sm:text-xs font-semibold tracking-[0.16em] uppercase text-white/95">
              Elevate Your Leadership
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[48px] font-semibold tracking-[-0.015em] text-white mb-6 leading-[1.15]">
            Don’t settle for second-best talent.
          </h2>
          <p className="text-base sm:text-lg text-white/85 max-w-2xl mx-auto mb-10 font-normal leading-[1.7]">
            Let’s talk about how WorldBridge Partners can help you build the team you need to achieve your goals.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => onNavigate('contact-us')}
              className="px-8 py-4 bg-white text-[#5A0013] text-[13px] font-bold uppercase tracking-[0.08em] hover:bg-[#FAF8F6] cursor-pointer inline-flex items-center gap-2.5 group wbp-btn-sheen"
            >
              <PhoneCall className="w-4 h-4 stroke-[1.75]" />
              <span>Talk with a Partner</span>
              <ArrowRight className="w-4 h-4 stroke-[1.75] group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => onNavigate('about-us/leadership-team')}
              className="px-7 py-4 border border-white/50 text-white text-[13px] font-semibold uppercase tracking-[0.08em] hover:bg-white hover:text-[#5A0013] hover:border-white transition-all cursor-pointer"
            >
              Meet Our Leadership
            </button>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
};
