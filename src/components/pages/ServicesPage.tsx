import React, { useState } from 'react';
import { PageId } from '../../types';
import { WBP_IMAGES, WBP_PRINCIPLES, PROCESS_STEPS } from '../../data/wbpData';
import { SplitHero } from '../common/SplitHero';
import { ScrollReveal } from '../common/ScrollReveal';
import { AnimatedCounter } from '../common/AnimatedCounter';
import {
  BridgeCableBackdrop,
  MaroonSectionPattern,
  ProcessOrbitDiagram,
  WhiteSectionPattern,
} from '../common/ArchitecturalGraphics';
import {
  ArrowRight,
  PhoneCall,
} from 'lucide-react';

interface ServicesPageProps {
  onNavigate: (page: PageId, anchor?: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onNavigate }) => {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <div className="flex flex-col bg-white">
      {/* 1. HERO SECTION */}
      <SplitHero
        imageSrc={WBP_IMAGES.servicesHero}
        imageAlt="Veterans Glass City Skyway - WorldBridge Partners Services"
        fallbackTitle="WorldBridge Partners Services & Executive Search Capabilities"
        eyebrow="Executive Search & Advisory"
        title="EXTRAORDINARY TALENT, DELIVERED"
      >
        <p className="text-base sm:text-lg text-white/90 leading-[1.7] font-normal mb-8">
          Connecting dynamic organizations with top managers, directors, VPs, and C-suite leaders through our proven 360-degree search methodology.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <button
            onClick={() => onNavigate('contact-us')}
            className="px-7 py-3.5 bg-white text-[#5A0013] text-[13px] font-bold uppercase tracking-[0.07em] hover:bg-[#FAF8F6] inline-flex items-center gap-2.5 cursor-pointer border border-white wbp-btn-sheen"
          >
            <PhoneCall className="w-4 h-4 stroke-[1.75]" />
            <span>Start A Mandate</span>
          </button>
          <button
            onClick={() => onNavigate('industries')}
            className="px-6 py-3.5 bg-transparent border border-white/50 text-white hover:bg-white hover:text-[#5A0013] hover:border-white text-[13px] font-semibold uppercase tracking-[0.07em] transition-all cursor-pointer"
          >
            View Industry Verticals
          </button>
        </div>
      </SplitHero>

      {/* 2. EXECUTIVE RECRUITING ALIGNED WITH YOUR GOALS (WHITE SECTION) */}
      <section id="overview" className="py-24 sm:py-32 bg-white text-[#1D1D20] border-b border-[#E5E7EB] relative overflow-hidden">
        <WhiteSectionPattern />

        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
            <ScrollReveal variant="left" className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-3">
                <span className="h-[1.5px] w-8 bg-[#5A0013]" />
                <span className="text-[11px] sm:text-xs font-semibold tracking-[0.16em] text-[#5A0013] uppercase">
                  Executive Alignment
                </span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.015em] text-[#0A0646] leading-[1.15]">
                Executive Recruiting Aligned With Your Goals
              </h2>

              <div className="space-y-5 text-base sm:text-[17px] text-[#555555] leading-[1.72] font-normal">
                <p>
                  Finding the right talent is crucial, and at WBP, we take pride in our ability to recruit exceptional professionals efficiently for your organization. WBP’s personalized approach understands your unique needs to deliver candidates primed for immediate impact and long-term success in driving your business strategy and goals.
                </p>
                <p>
                  With deep industry expertise, WBP specializes in sourcing top managers, directors, VPs, and executives through our proven 360-degree process. Our consultative solutions leverage over 15,000 successful placements to navigate challenges and customize each search for precise hiring of talented leaders.
                </p>
                <p className="font-semibold text-[#0A0646] pt-2">
                  Trust WBP’s accuracy, efficiency, and service excellence to elevate your team with perfectly matched talent that combines expertise with seamless cultural alignment for sustainable growth and innovation.
                </p>
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-4">
                <button
                  onClick={() => onNavigate('contact-us')}
                  className="px-7 py-4 bg-[#5A0013] text-white text-[13px] font-bold uppercase tracking-[0.07em] hover:bg-[#0A0646] inline-flex items-center gap-2.5 cursor-pointer wbp-btn-sheen"
                >
                  <PhoneCall className="w-4 h-4 stroke-[1.75]" />
                  <span>Consult with Practice Leads</span>
                </button>
                <button
                  onClick={() => onNavigate('industries')}
                  className="px-6 py-4 border border-[#0A0646] text-[#0A0646] text-[13px] font-semibold uppercase tracking-[0.07em] hover:bg-[#0A0646] hover:text-white transition-all cursor-pointer bg-white"
                >
                  Explore Practice Areas
                </button>
              </div>
            </ScrollReveal>

            {/* Right: Architectural Metric Showcase with Animated Counters */}
            <ScrollReveal variant="right" delay={100} className="lg:col-span-6">
              <div className="bg-[#FAF8F6] text-[#1D1D20] border-t-[3px] border-[#5A0013] p-8 sm:p-10 lg:p-12 space-y-8 shadow-[0_20px_50px_-15px_rgba(10,6,70,0.12)] wbp-card-lift">
                <div>
                  <span className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#5A0013]">
                    Track Record Highlights
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#0A0646] mt-2 leading-[1.25]">
                    Leadership Placements Across Critical Tiers
                  </h3>
                </div>

                <div className="grid grid-cols-2 border-y border-[#E5E7EB]">
                  <div className="py-6 pr-6 border-r border-b border-[#E5E7EB]">
                    <div className="font-display text-4xl sm:text-5xl font-semibold text-[#5A0013] tracking-tight tabular-nums">
                      <AnimatedCounter end={15000} suffix="+" duration={1700} />
                    </div>
                    <div className="text-xs text-[#0A0646] mt-2 font-semibold uppercase tracking-[0.1em]">
                      Placements Completed
                    </div>
                  </div>
                  <div className="py-6 pl-6 border-b border-[#E5E7EB]">
                    <div className="font-display text-4xl sm:text-5xl font-semibold text-[#5A0013] tracking-tight tabular-nums">
                      <AnimatedCounter end={15} suffix="+ Years" duration={1400} />
                    </div>
                    <div className="text-xs text-[#0A0646] mt-2 font-semibold uppercase tracking-[0.1em]">
                      Consultant Tenure
                    </div>
                  </div>
                  <div className="py-6 pr-6 border-r border-[#E5E7EB]">
                    <div className="font-display text-4xl sm:text-5xl font-semibold text-[#5A0013] tracking-tight tabular-nums">
                      <AnimatedCounter end={11} duration={1200} />
                    </div>
                    <div className="text-xs text-[#0A0646] mt-2 font-semibold uppercase tracking-[0.1em]">
                      Dedicated Practices
                    </div>
                  </div>
                  <div className="py-6 pl-6">
                    <div className="font-display text-4xl sm:text-5xl font-semibold text-[#5A0013] tracking-tight tabular-nums">
                      <AnimatedCounter end={360} suffix="°" duration={1500} />
                    </div>
                    <div className="text-xs text-[#0A0646] mt-2 font-semibold uppercase tracking-[0.1em]">
                      Evaluation Protocol
                    </div>
                  </div>
                </div>

                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5A0013] block mb-4">
                    Executive Roles Frequently Placed:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                    {[
                      'Chief Executive Officer (CEO)',
                      'Chief Information Officer (CIO)',
                      'Chief Financial Officer (CFO)',
                      'Senior Vice President (SVP)',
                      'Vice President of Operations',
                      'Practice Managing Director',
                      'Director of Clinical Informatics',
                      'Chief Actuary (FSA/FCAS)',
                    ].map((role, i) => (
                      <div key={i} className="text-sm text-[#0A0646] font-medium py-1.5 border-b border-[#E5E7EB]/80">
                        {role}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 3. THE 360-DEGREE PROVEN SEARCH PROCESS (MAROON SECTION WITH INTERACTIVE ORBIT) */}
      <section id="process" className="py-24 sm:py-32 bg-[#5A0013] text-white relative overflow-hidden">
        <MaroonSectionPattern />
        <BridgeCableBackdrop variant="onMaroon" align="right" className="opacity-50" />

        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 relative z-10">
          <ScrollReveal variant="up" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 pb-10 border-b border-white/20">
            <div className="lg:col-span-6 space-y-4">
              <div className="inline-flex items-center gap-3">
                <span className="h-[1.5px] w-8 bg-[#E292A1]" />
                <span className="text-[11px] sm:text-xs font-semibold tracking-[0.16em] text-white/90 uppercase">
                  Methodology
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.015em] text-white leading-[1.15]">
                OUR PROVEN 360-DEGREE PROCESS
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="text-base sm:text-lg text-white/85 leading-[1.7]">
                Refined across over 15,000 successful placements, our search methodology ensures comprehensive market coverage, rigorous candidate calibration, and lasting leadership alignment.
              </p>
            </div>
          </ScrollReveal>

          {/* Interactive Orbit Dial + 6-Step Editorial Progression */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-10 items-center">
            <ScrollReveal variant="scale" className="xl:col-span-4">
              <ProcessOrbitDiagram
                activeStep={activeStep}
                onSelectStep={setActiveStep}
                steps={PROCESS_STEPS}
              />
            </ScrollReveal>

            <div className="xl:col-span-8 grid grid-cols-1 md:grid-cols-2 border-t border-white/20">
              {PROCESS_STEPS.map((step, idx) => {
                const isActive = activeStep === idx;
                return (
                  <ScrollReveal
                    key={step.step}
                    variant="up"
                    delay={(idx % 2) * 80}
                    className="flex"
                  >
                    <div
                      onClick={() => setActiveStep(idx)}
                      onMouseEnter={() => setActiveStep(idx)}
                      className={`p-7 sm:p-8 border-b border-white/20 md:odd:border-r transition-all duration-250 cursor-pointer w-full flex flex-col justify-between ${
                        isActive
                          ? 'bg-white text-[#1D1D20] shadow-[0_18px_40px_-10px_rgba(10,6,70,0.3)]'
                          : 'bg-transparent text-white hover:bg-white/[0.06]'
                      }`}
                    >
                      <div>
                        <div className="flex items-baseline justify-between mb-4">
                          <span
                            className={`font-display text-3xl font-semibold tabular-nums ${
                              isActive ? 'text-[#5A0013]' : 'text-[#E292A1]'
                            }`}
                          >
                            {step.step}
                          </span>
                          <span
                            className={`text-[11px] font-semibold tracking-[0.16em] uppercase ${
                              isActive ? 'text-[#5A0013]' : 'text-white/60'
                            }`}
                          >
                            STEP {step.step}
                          </span>
                        </div>
                        <h3
                          className={`font-display text-xl sm:text-2xl font-semibold mb-3 leading-[1.25] ${
                            isActive ? 'text-[#0A0646]' : 'text-white'
                          }`}
                        >
                          {step.title}
                        </h3>
                        <p
                          className={`text-sm sm:text-[15px] leading-[1.7] font-normal ${
                            isActive ? 'text-[#555555]' : 'text-white/80'
                          }`}
                        >
                          {step.summary}
                        </p>
                      </div>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>

          <ScrollReveal variant="up" delay={100} className="mt-14 bg-[#0A0646] text-white p-8 sm:p-10 lg:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-t-[3px] border-[#E292A1]">
            <div>
              <h4 className="font-display text-2xl font-semibold text-white">
                Initiate a Confidential Search Assessment
              </h4>
              <p className="text-sm sm:text-base text-[#CBD5E1] mt-2 leading-[1.65] max-w-2xl">
                Consult with our practice managing partners for market mapping, compensation benchmarking, or succession timelines.
              </p>
            </div>
            <button
              onClick={() => onNavigate('contact-us')}
              className="px-7 py-4 bg-white text-[#5A0013] text-[13px] font-bold uppercase tracking-[0.07em] hover:bg-[#FAF8F6] whitespace-nowrap shrink-0 cursor-pointer wbp-btn-sheen"
            >
              Consult With WBP
            </button>
          </ScrollReveal>
        </div>
      </section>

      {/* 4. THE SIX PRINCIPLES OF THE WORLDBRIDGE WAY (WHITE SECTION) */}
      <section id="principles" className="py-24 sm:py-32 bg-white text-[#1D1D20] border-b border-[#E5E7EB] relative overflow-hidden">
        <WhiteSectionPattern />

        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 relative z-10">
          <ScrollReveal variant="up" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 pb-10 border-b border-[#E5E7EB]">
            <div className="lg:col-span-6 space-y-4">
              <div className="inline-flex items-center gap-3">
                <span className="h-[1.5px] w-8 bg-[#5A0013]" />
                <span className="text-[11px] sm:text-xs font-semibold tracking-[0.16em] text-[#5A0013] uppercase">
                  Core Standards
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.015em] text-[#0A0646] leading-[1.15]">
                THE WORLDBRIDGE WAY
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="text-base sm:text-lg text-[#555555] leading-[1.7]">
                Every client engagement and executive search is governed by these six non-negotiable principles.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
            {WBP_PRINCIPLES.map((principle, idx) => (
              <ScrollReveal
                key={principle.title}
                variant="up"
                delay={(idx % 3) * 80}
              >
                <div className="group border-t-2 border-[#5A0013] pt-7 p-6 bg-[#FAF8F6]/65 hover:bg-white space-y-3 h-full wbp-card-lift border-x border-b border-[#E5E7EB]/60">
                  <div className="flex items-baseline justify-between">
                    <span className="font-display text-3xl font-semibold text-[#5A0013]/45 group-hover:text-[#5A0013] transition-colors tabular-nums">
                      {principle.number}
                    </span>
                    <span className="text-[11px] font-semibold text-[#5A0013] tracking-[0.14em] uppercase">
                      PRINCIPLE {principle.number}
                    </span>
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#0A0646] leading-[1.25]">
                    {principle.title}
                  </h3>
                  <p className="text-sm font-semibold text-[#5A0013] leading-[1.5]">
                    {principle.shortDesc}
                  </p>
                  <p className="text-sm sm:text-[15px] text-[#555555] leading-[1.7] font-normal">
                    {principle.fullDesc}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Cross navigation links */}
          <ScrollReveal variant="up" className="mt-20 pt-10 border-t border-[#E5E7EB] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h4 className="font-display text-2xl font-semibold text-[#0A0646]">
                Explore How Our Principles Apply to Your Sector
              </h4>
              <p className="text-sm sm:text-base text-[#555555] mt-1.5">
                Review industry focus areas or initiate a dialogue with practice leaders.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={() => onNavigate('industries')}
                className="px-6 py-3.5 border border-[#0A0646] text-[13px] font-semibold uppercase tracking-[0.07em] text-[#0A0646] hover:bg-[#0A0646] hover:text-white transition-colors cursor-pointer bg-white"
              >
                Our Industries
              </button>
              <button
                onClick={() => onNavigate('contact-us')}
                className="px-7 py-3.5 bg-[#5A0013] text-white text-[13px] font-bold uppercase tracking-[0.07em] hover:bg-[#0A0646] cursor-pointer inline-flex items-center gap-2 wbp-btn-sheen"
              >
                <span>Contact Us</span>
                <ArrowRight className="w-4 h-4 stroke-[1.75]" />
              </button>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};
