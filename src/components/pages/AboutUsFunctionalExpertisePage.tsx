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
import { PhoneCall, ArrowRight, Award } from 'lucide-react';

interface AboutUsFunctionalExpertisePageProps {
  onNavigate: (page: PageId, anchor?: string) => void;
}

export const AboutUsFunctionalExpertisePage: React.FC<AboutUsFunctionalExpertisePageProps> = ({ onNavigate }) => {
  const methodologyBullets = [
    'In-depth organizational needs analysis',
    'Compelling employer branding',
    'Targeted recruitment of strategically aligned professionals',
    'Rigorous vetting to match exceeding candidates',
    'Negotiation and transition facilitation',
  ];

  const coreExpertiseAreas = [
    { title: 'C-Suite', desc: 'Chief Executive, Operating, Financial, Technology, and Revenue officers shaping organizational strategy and enterprise governance.' },
    { title: 'Finance', desc: 'Controllers, treasurers, risk directors, and financial planning & analysis leaders ensuring fiscal discipline and capital efficiency.' },
    { title: 'Engineering', desc: 'Chief engineers, systems architects, tooling leads, and automation specialists advancing technological capability.' },
    { title: 'HR', desc: 'Chief People Officers, talent acquisition directors, and total rewards strategists fostering high-performance organizational culture.' },
    { title: 'IT', desc: 'CIOs, CISOs, cloud architects, cybersecurity specialists, and enterprise data transformation leaders.' },
    { title: 'Marketing', desc: 'Chief Marketing Officers, brand directors, product marketers, and digital growth executives driving market presence.' },
    { title: 'Operations', desc: 'VPs of operations, plant managers, continuous improvement leaders, and lean manufacturing experts driving throughput.' },
    { title: 'R&D', desc: 'Research fellows, clinical scientists, and product development directors spearheading breakthrough innovations.' },
    { title: 'Sales', desc: 'Chief Commercial Officers, enterprise sales VPs, and strategic account directors accelerating sustainable revenue growth.' },
    { title: 'Supply Chain', desc: 'Global procurement heads, logistics directors, and demand planning executives building resilient supply networks.' },
  ];

  return (
    <div className="flex flex-col bg-white text-[#1D1D20]">
      {/* 1. HERO SECTION */}
      <SplitHero
        imageSrc="https://worldbridgepartners.com/wp-content/uploads/2025/05/Final-Industry-Images.jpg"
        imageAlt="WorldBridge Partners Functional Expertise"
        fallbackTitle="Functional Expertise"
        eyebrow="Search Capabilities"
        title="Functional Expertise"
      >
        <p className="text-lg sm:text-xl text-white font-medium leading-[1.6] mb-5">
          WorldBridge Partners (WBP) connects top industry talent to dynamic organizations.
        </p>
        <p className="text-base sm:text-lg text-white/85 leading-[1.7] font-normal">
          WorldBridge Partners (WBP) doesn’t just provide available candidates – we surface and recruit extraordinary, aligned talent through our proven “The WorldBridge Way” process. Our sophisticated approach, led by industry-expert consultants, leverages specialized recruiting capabilities to identify and engage top performers.
        </p>
      </SplitHero>

      {/* 2. METHODOLOGY SECTION (WHITE — Numbered Architectural List) */}
      <section className="py-24 sm:py-32 bg-white text-[#1D1D20] border-b border-[#E5E7EB] relative overflow-hidden">
        <WhiteSectionPattern />

        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
            <ScrollReveal variant="left" className="lg:col-span-5 space-y-5">
              <div className="inline-flex items-center gap-3">
                <span className="h-[1.5px] w-8 bg-[#5A0013]" />
                <span className="text-[11px] sm:text-xs font-semibold tracking-[0.16em] text-[#5A0013] uppercase">
                  Rigorous Protocol
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.015em] text-[#0A0646] leading-[1.15]">
                Our Methodology:
              </h2>
              <p className="text-base sm:text-lg text-[#555555] leading-[1.72]">
                Every search follows a structured, multi-stage protocol engineered to eliminate guesswork, surface passive leadership talent, and guarantee organizational alignment.
              </p>
              <div className="hidden lg:block pt-4">
                <GlobalMeridianGraphic variant="onWhite" size="md" className="opacity-70" />
              </div>
            </ScrollReveal>

            <ScrollReveal variant="right" delay={100} className="lg:col-span-7 border-t border-[#E5E7EB]">
              {methodologyBullets.map((bullet, idx) => (
                <div
                  key={idx}
                  className="group flex items-baseline gap-6 sm:gap-8 py-6 border-b border-[#E5E7EB] hover:bg-[#FAF8F6] px-4 -mx-4 transition-colors duration-200"
                >
                  <span className="font-display text-2xl sm:text-3xl font-semibold text-[#5A0013] tabular-nums shrink-0">
                    0{idx + 1}
                  </span>
                  <span className="text-base sm:text-xl text-[#0A0646] group-hover:text-[#5A0013] transition-colors font-medium leading-[1.45]">
                    {bullet}
                  </span>
                </div>
              ))}
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 3. CORE EXPERTISE AREAS (MAROON — Clean Architectural Grid) */}
      <section className="py-24 sm:py-32 bg-[#5A0013] text-white relative overflow-hidden">
        <MaroonSectionPattern />
        <BridgeCableBackdrop variant="onMaroon" align="right" className="opacity-50" />

        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 relative z-10">
          <ScrollReveal variant="up" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 pb-10 border-b border-white/20">
            <div className="lg:col-span-6 space-y-4">
              <div className="inline-flex items-center gap-3">
                <span className="h-[1.5px] w-8 bg-[#E292A1]" />
                <span className="text-[11px] sm:text-xs font-semibold tracking-[0.16em] text-white/90 uppercase">
                  Practice Disciplines
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.015em] text-white leading-[1.15]">
                Core Expertise Areas:
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="text-base sm:text-lg text-white/85 leading-[1.7]">
                Our specialized search consultants place impactful leaders across every foundational business discipline.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 xl:gap-8">
            {coreExpertiseAreas.map((area, idx) => (
              <ScrollReveal
                key={idx}
                variant="up"
                delay={(idx % 5) * 70}
              >
                <div className="group border-t border-white/25 hover:border-[#E292A1] pt-6 p-5 bg-white/[0.03] hover:bg-white/[0.08] transition-all duration-300 flex flex-col h-full">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[11px] font-semibold tracking-[0.16em] text-[#E292A1] tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="h-[1px] w-8 bg-white/20 group-hover:w-12 group-hover:bg-[#E292A1] transition-all duration-300" />
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-white mb-3 leading-[1.25]">
                    {area.title}
                  </h3>
                  <p className="text-sm text-white/80 leading-[1.68]">
                    {area.desc}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CLOSING TEXT & CTA (WHITE) */}
      <section className="relative bg-white text-[#1D1D20] py-24 sm:py-28 border-b border-[#E5E7EB] overflow-hidden">
        <WhiteSectionPattern />

        <ScrollReveal variant="up" className="w-full max-w-5xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 text-center relative z-10">
          <div className="inline-flex items-center gap-2.5 mb-5">
            <Award className="w-4 h-4 text-[#5A0013]" />
            <span className="text-[11px] sm:text-xs font-semibold tracking-[0.16em] uppercase text-[#5A0013]">
              Elite Talent Acquisition
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[46px] font-semibold tracking-[-0.015em] text-[#0A0646] mb-6 leading-[1.15]">
            Transformational Leadership Across Functions
          </h2>
          <p className="text-base sm:text-lg text-[#555555] max-w-3xl mx-auto mb-10 font-normal leading-[1.72]">
            Trust our tested process to overcome hiring challenges and secure transformational leaders across industries and functions. We deliver the elite talent driving your future success.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => onNavigate('contact-us')}
              className="px-8 py-4 bg-[#5A0013] text-white text-[13px] font-bold uppercase tracking-[0.08em] hover:bg-[#0A0646] cursor-pointer inline-flex items-center gap-2.5 group wbp-btn-sheen"
            >
              <PhoneCall className="w-4 h-4 stroke-[1.75]" />
              <span>Talk with a Practice Lead</span>
              <ArrowRight className="w-4 h-4 stroke-[1.75] group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => onNavigate('about-us/the-worldbridge-advantage')}
              className="px-7 py-4 border border-[#0A0646] text-[#0A0646] text-[13px] font-semibold uppercase tracking-[0.08em] hover:bg-[#FAF8F6] transition-colors cursor-pointer"
            >
              The WorldBridge Way
            </button>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
};
