import React, { useState } from 'react';
import { PageId } from '../../types';
import { WBP_IMAGES, WBP_PRINCIPLES, INDUSTRIES_LIST } from '../../data/wbpData';
import { SafeImage } from '../common/SafeImage';
import { AnimatedCounter } from '../common/AnimatedCounter';
import { ScrollReveal } from '../common/ScrollReveal';
import { EditorialCtaBanner } from '../common/EditorialCtaBanner';
import {
  ArchitecturalFrame,
  BridgeCableBackdrop,
  GlobalMeridianGraphic,
  HomeHeroBridgeGraphic,
  MaroonSectionPattern,
  WhiteSectionPattern,
} from '../common/ArchitecturalGraphics';
import {
  ArrowRight,
  ChevronRight,
  ExternalLink,
} from 'lucide-react';

interface HomePageProps {
  onNavigate: (page: PageId, anchor?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const galleryIndustries = INDUSTRIES_LIST;
  const [activePrinciple, setActivePrinciple] = useState<number>(0);

  return (
    <div className="flex flex-col overflow-hidden bg-[#5A0013]">
      {/* ============================================================
          1. HERO SECTION (Maroon #5A0013 Editorial Base with Bridge Showcase)
      ============================================================ */}
      <section className="relative w-full bg-[#5A0013] text-white overflow-hidden">
        <div className="relative w-full overflow-hidden">
          <HomeHeroBridgeGraphic />

          {/* Asymmetric Editorial Hero Composition */}
          <div className="w-full max-w-[1600px] mx-auto pt-14 sm:pt-20 lg:pt-24 pb-12 sm:pb-16 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 relative z-10">
          {/* Eyebrow */}
          <div
            className="inline-flex items-center gap-3 mb-7 sm:mb-9 wbp-hero-left"
            style={{ animationDelay: '0ms' }}
          >
            <span className="h-[1.5px] w-10 bg-[#E292A1] block" />
            <span className="text-[11px] sm:text-xs font-semibold tracking-[0.18em] uppercase text-white/95">
              GLOBAL SEARCH & TALENT CONSULTING
            </span>
          </div>

          {/* Main Asymmetric Headline & Narrative Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-end pb-12 sm:pb-16">
            <div className="lg:col-span-7">
              <h1
                className="hero-headline text-white tracking-[-0.025em] wbp-hero-left"
                style={{ animationDelay: '45ms' }}
              >
                EXPERIENCE.
                <br />
                PROCESS.
                <br />
                PERFORMANCE.
              </h1>
            </div>

            <div className="lg:col-span-5 space-y-6 lg:pb-1">
              <h2
                className="hero-subheadline text-white/95 wbp-hero-left"
                style={{ animationDelay: '95ms' }}
              >
                Connecting Extraordinary Talent to Dynamic Organizations.
              </h2>

              <p
                className="hero-body text-white/85 font-normal leading-relaxed wbp-hero-left"
                style={{ animationDelay: '135ms' }}
              >
                WorldBridge Partners is a global search and talent consulting organization delivering tailored executive recruitment solutions.
              </p>

              <div
                className="flex flex-wrap items-center gap-4 pt-2 wbp-hero-left"
                style={{ animationDelay: '175ms' }}
              >
                <button
                  onClick={() => onNavigate('services')}
                  className="px-7 py-3.5 bg-white text-[#5A0013] text-[13px] font-bold uppercase tracking-[0.07em] hover:bg-[#FAF8F6] cursor-pointer inline-flex items-center gap-2.5 group border border-white wbp-btn-sheen"
                >
                  <span>EXPLORE OUR SERVICES</span>
                  <ArrowRight className="w-4 h-4 stroke-[1.75] group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  onClick={() => onNavigate('about-us', 'advantage')}
                  className="px-6 py-3.5 bg-transparent text-white border border-white/45 text-[13px] font-semibold uppercase tracking-[0.07em] hover:bg-white hover:text-[#5A0013] hover:border-white transition-all duration-200 cursor-pointer inline-flex items-center gap-2 group"
                >
                  <span>DISCOVER THE WBP ADVANTAGE</span>
                  <ChevronRight className="w-4 h-4 stroke-[1.75] text-[#E292A1] group-hover:text-[#5A0013] group-hover:translate-x-0.5 transition-all" />
                </button>
              </div>
            </div>
          </div>

          {/* Architectural Metric Rail */}
          <div
            className="pt-8 sm:pt-10 border-t border-white/25 w-full wbp-hero-left"
            style={{ animationDelay: '220ms' }}
          >
            <div className="grid grid-cols-2 md:grid-cols-4 gap-y-8 gap-x-6 md:gap-0 md:divide-x divide-white/20 w-full">
              <div className="md:pr-8 lg:pr-10">
                <div className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-white tracking-tight tabular-nums">
                  <AnimatedCounter end={15000} suffix="+" duration={1800} />
                </div>
                <div className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-[#E292A1] mt-2 whitespace-nowrap">
                  PLACEMENTS
                </div>
              </div>

              <div className="md:px-8 lg:px-10">
                <div className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-white tracking-tight tabular-nums">
                  <AnimatedCounter end={2002} duration={1500} useGrouping={false} />
                </div>
                <div className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-[#E292A1] mt-2 whitespace-nowrap">
                  ESTABLISHED
                </div>
              </div>

              <div className="md:px-8 lg:px-10">
                <div className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-white tracking-tight tabular-nums">
                  <AnimatedCounter end={15} suffix="+ Years" duration={1400} />
                </div>
                <div className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-[#E292A1] mt-2 whitespace-nowrap">
                  CONSULTANT AVG
                </div>
              </div>

              <div className="md:pl-8 lg:pl-10">
                <div className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-white tracking-tight tabular-nums">
                  <AnimatedCounter end={11} duration={1300} />
                </div>
                <div className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-[#E292A1] mt-2 whitespace-nowrap">
                  PRACTICE VERTICALS
                </div>
              </div>
            </div>
          </div>
        </div>
        </div>

        {/* Bottom: Panoramic Bridge Showcase */}
        <div
          className="relative w-full bg-[#5A0013] border-t border-white/15 wbp-hero-right group"
          style={{ animationDelay: '80ms' }}
        >
          <div className="w-full relative overflow-hidden">
            <div className="aspect-[16/9] sm:aspect-[21/9] lg:aspect-[24/9] 2xl:aspect-[28/9] w-full max-h-[620px] wbp-ken-burns">
              <img
                src={WBP_IMAGES.homeHero}
                alt="Golden-Hour Cable-Stayed River Bridge - Connecting Extraordinary Talent Across WorldBridge Partners"
                className="w-full h-full object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-[1.02]"
              />
            </div>
          </div>

          {/* Architectural caption bar on Navy */}
          <div className="bg-[#0A0646] border-t border-white/15 py-4">
            <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 flex flex-col sm:flex-row items-center justify-between text-xs text-[#CBD5E1] gap-2">
              <div className="flex items-center gap-3">
                <span className="h-[1.5px] w-5 bg-[#E292A1] shrink-0" />
                <span className="font-semibold text-white tracking-wide">
                  Golden-Hour Cable-Stayed River Bridge
                </span>
                <span className="text-[#CBD5E1]/80 hidden md:inline">
                  · Connecting Leaders to Dynamic Opportunities Worldwide
                </span>
              </div>
              <span className="text-[11px] text-[#CBD5E1]/80 font-medium tracking-[0.06em] uppercase">
                WorldBridge Partners · Executive Search & Talent Consulting
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION B: ABOUT WORLDBRIDGE (White Editorial Spread)
      ============================================================ */}
      <section className="py-24 sm:py-32 bg-white text-[#1D1D20] relative overflow-hidden border-b border-[#E5E7EB]">
        <WhiteSectionPattern />

        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 xl:gap-24 items-center">
            {/* Left: Layered Editorial Image Composition */}
            <ScrollReveal variant="left" className="lg:col-span-7 relative">
              <ArchitecturalFrame accent="navy">
                <div className="group relative aspect-[4/3] overflow-hidden bg-[#FAF8F6] shadow-[0_24px_60px_-15px_rgba(10,6,70,0.16)]">
                  <div className="w-full h-full transform group-hover:scale-[1.03] transition-transform duration-700 ease-out">
                    <SafeImage
                      src={WBP_IMAGES.aboutUsHero}
                      alt="WorldBridge Partners Global Leadership Team"
                      fallbackTitle="WorldBridge Partners Search Organization"
                      aspectRatioClass="h-full w-full"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0646]/35 via-transparent to-transparent pointer-events-none" />
                </div>

                {/* Anchored Navy Milestone Bar */}
                <div className="bg-[#0A0646] text-white px-6 sm:px-8 py-6 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center border-t-[3px] border-[#5A0013]">
                  <div className="sm:col-span-3 font-display text-4xl sm:text-[42px] font-semibold text-white leading-none tabular-nums">
                    <AnimatedCounter end={2002} duration={1400} useGrouping={false} />
                  </div>
                  <div className="sm:col-span-9 text-sm text-white/85 leading-relaxed sm:border-l sm:border-white/20 sm:pl-6">
                    Founded by 8 innovators with a mission to redefine executive search consulting.
                  </div>
                </div>
              </ArchitecturalFrame>
            </ScrollReveal>

            {/* Right: Editorial Narrative */}
            <ScrollReveal variant="right" delay={90} className="lg:col-span-5 space-y-7">
              <div className="inline-flex items-center gap-3">
                <span className="h-[1.5px] w-8 bg-[#5A0013]" />
                <span className="text-[11px] sm:text-xs font-semibold tracking-[0.16em] text-[#5A0013] uppercase">
                  Our Philosophy
                </span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#0A0646] tracking-[-0.015em] leading-[1.16]">
                PEOPLE ARE THE BRIDGE TO PROGRESS.
              </h2>

              <p className="text-base sm:text-lg text-[#1D1D20] leading-[1.72] font-normal">
                WorldBridge Partners (WBP) connects exceptional professionals with organizations seeking transformative talent. We deliver tailored recruitment solutions that turn leadership hiring into a decisive competitive advantage.
              </p>

              <p className="text-base text-[#555555] leading-[1.72]">
                Whether you need to fill a pivotal role, execute a multi-seat hiring expansion, or secure contract leadership, our industry practice managing partners bring unmatched rigor and personal commitment to every engagement.
              </p>

              {/* Subtle animated architectural bridge arch line motif */}
              <div className="py-1">
                <svg className="w-full max-w-sm h-10 text-[#5A0013]/55" viewBox="0 0 400 40" fill="none">
                  <path
                    d="M0 34 Q 200 2 400 34"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    fill="none"
                    className="wbp-draw-line"
                  />
                  <line x1="0" y1="34" x2="400" y2="34" stroke="rgba(10,6,70,0.2)" strokeWidth="1" />
                  <line x1="100" y1="24" x2="100" y2="34" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />
                  <line x1="200" y1="18" x2="200" y2="34" stroke="currentColor" strokeWidth="1.25" />
                  <line x1="300" y1="24" x2="300" y2="34" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />
                  <circle cx="200" cy="18" r="3" fill="#5A0013" />
                </svg>
              </div>

              <div className="pt-1">
                <button
                  onClick={() => onNavigate('about-us')}
                  className="px-7 py-4 bg-[#5A0013] text-white text-[13px] font-bold uppercase tracking-[0.08em] hover:bg-[#0A0646] inline-flex items-center gap-3 cursor-pointer group wbp-btn-sheen"
                >
                  <span>Discover Our Story</span>
                  <ArrowRight className="w-4 h-4 stroke-[1.75] group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION C: THE WORLDBRIDGE WAY (Maroon Interactive Editorial Ledger)
      ============================================================ */}
      <section className="py-24 sm:py-32 bg-[#5A0013] text-white relative overflow-hidden">
        <MaroonSectionPattern />
        <BridgeCableBackdrop variant="onMaroon" align="left" className="opacity-50" />

        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Sticky Editorial Intro Column */}
            <ScrollReveal variant="up" className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
              <div className="inline-flex items-center gap-3">
                <span className="h-[1.5px] w-8 bg-[#E292A1]" />
                <span className="text-[11px] sm:text-xs font-semibold tracking-[0.16em] text-white/90 uppercase">
                  Methodology & Standards
                </span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-semibold text-white tracking-[-0.015em] leading-[1.14]">
                THE WORLDBRIDGE WAY
              </h2>

              <p className="text-base sm:text-lg text-white/85 leading-[1.7]">
                Six foundational commitments that define our executive search practice and ensure flawless execution.
              </p>

              {/* Interactive principle quick-index on desktop */}
              <div className="hidden lg:flex items-center gap-2 pt-4">
                {WBP_PRINCIPLES.map((p, idx) => (
                  <button
                    key={p.number}
                    type="button"
                    onClick={() => setActivePrinciple(idx)}
                    className={`px-3 py-1.5 text-xs font-semibold tracking-wider transition-all duration-200 cursor-pointer border ${
                      activePrinciple === idx
                        ? 'bg-white text-[#5A0013] border-white shadow-md scale-105'
                        : 'bg-transparent text-white/75 border-white/25 hover:border-white/60 hover:text-white'
                    }`}
                  >
                    {p.number}
                  </button>
                ))}
              </div>

              <div className="pt-4">
                <button
                  onClick={() => onNavigate('about-us', 'advantage')}
                  className="wbp-link-underline text-[13px] font-semibold uppercase tracking-[0.08em] text-white pb-1 cursor-pointer group"
                >
                  <span>Explore The Full WorldBridge Advantage</span>
                  <ArrowRight className="w-4 h-4 stroke-[1.75] group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </ScrollReveal>

            {/* Right Architectural Principles Ledger */}
            <div className="lg:col-span-8 border-t border-white/20">
              {WBP_PRINCIPLES.map((principle, index) => {
                const isSelected = activePrinciple === index;
                return (
                  <ScrollReveal
                    key={principle.title}
                    variant="up"
                    delay={(index % 3) * 70}
                  >
                    <div
                      onMouseEnter={() => setActivePrinciple(index)}
                      onClick={() => setActivePrinciple(index)}
                      className={`group grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-8 sm:py-10 px-4 sm:px-6 border-b border-white/20 transition-all duration-300 cursor-pointer ${
                        isSelected
                          ? 'bg-white text-[#1D1D20] shadow-[0_20px_45px_-12px_rgba(10,6,70,0.35)]'
                          : 'hover:bg-white/[0.07] text-white'
                      }`}
                    >
                      <div className="md:col-span-2 flex items-baseline justify-between md:block">
                        <span
                          className={`font-display text-3xl sm:text-4xl font-semibold tracking-tight tabular-nums transition-colors ${
                            isSelected ? 'text-[#5A0013]' : 'text-[#E292A1]'
                          }`}
                        >
                          {principle.number}
                        </span>
                        <span
                          className={`md:hidden text-[11px] font-semibold tracking-[0.14em] uppercase ${
                            isSelected ? 'text-[#5A0013]' : 'text-white/70'
                          }`}
                        >
                          PRINCIPLE {principle.number}
                        </span>
                      </div>

                      <div className="md:col-span-10 space-y-2.5">
                        <div
                          className={`hidden md:block text-[11px] font-semibold tracking-[0.16em] uppercase ${
                            isSelected ? 'text-[#5A0013]' : 'text-[#E292A1]'
                          }`}
                        >
                          PRINCIPLE {principle.number}
                        </div>

                        <h3
                          className={`font-display text-xl sm:text-2xl font-semibold leading-[1.25] ${
                            isSelected ? 'text-[#0A0646]' : 'text-white'
                          }`}
                        >
                          {principle.title}
                        </h3>

                        <p
                          className={`text-sm font-semibold ${
                            isSelected ? 'text-[#5A0013]' : 'text-white/95'
                          }`}
                        >
                          {principle.shortDesc}
                        </p>

                        <p
                          className={`text-sm sm:text-[15px] leading-[1.7] font-normal ${
                            isSelected ? 'text-[#555555]' : 'text-white/80'
                          }`}
                        >
                          {principle.fullDesc}
                        </p>
                      </div>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION D: INDUSTRY EXPERTISE (White Asymmetric Editorial Gallery)
      ============================================================ */}
      <section className="py-24 sm:py-32 bg-white text-[#1D1D20] border-b border-[#E5E7EB] relative overflow-hidden">
        <WhiteSectionPattern />

        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 relative z-10">
          <ScrollReveal variant="up" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14 sm:mb-16">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-3 mb-4">
                <span className="h-[1.5px] w-8 bg-[#5A0013]" />
                <span className="text-[11px] sm:text-xs font-semibold tracking-[0.16em] text-[#5A0013] uppercase">
                  Industry Practice Gallery
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-semibold text-[#0A0646] tracking-[-0.015em] leading-[1.14]">
                OUR INDUSTRY SECTORS
              </h2>
              <p className="text-base sm:text-lg text-[#555555] max-w-2xl mt-4 leading-[1.7]">
                Eleven dedicated executive recruitment practices led by veteran consultants deeply immersed in their markets.
              </p>
            </div>

            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <button
                onClick={() => onNavigate('industries')}
                className="px-7 py-4 bg-[#5A0013] text-white text-[13px] font-bold uppercase tracking-[0.08em] hover:bg-[#0A0646] inline-flex items-center gap-3 cursor-pointer group wbp-btn-sheen"
              >
                <span>View All Industries</span>
                <ArrowRight className="w-4 h-4 stroke-[1.75] group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </ScrollReveal>

          {/* Editorial Asymmetric Photographic Grid */}
          <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-6 xl:gap-8">
            {galleryIndustries.map((industry, idx) => {
              const isLeadRow = idx < 2;
              const colSpanClass = isLeadRow
                ? 'md:col-span-3 lg:col-span-6 aspect-[16/10]'
                : 'md:col-span-3 lg:col-span-4 aspect-[4/3]';
              const sectorNumber = String(idx + 1).padStart(2, '0');

              return (
                <ScrollReveal
                  key={industry.id}
                  variant="scale"
                  delay={(idx % 3) * 80}
                  className={colSpanClass}
                >
                  <div
                    onClick={() => onNavigate('industries', industry.id)}
                    className="group relative w-full h-full overflow-hidden bg-[#0A0646] cursor-pointer wbp-card-lift"
                  >
                    {/* Image with gentle zoom */}
                    <div className="w-full h-full transform group-hover:scale-105 transition-transform duration-700 ease-out">
                      <SafeImage
                        src={industry.image}
                        alt={industry.name}
                        fallbackTitle={industry.name}
                        aspectRatioClass="h-full w-full"
                        className="h-full w-full object-cover"
                      />
                    </div>

                    {/* Scrim gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A0646]/90 via-[#0A0646]/30 to-transparent transition-opacity duration-300" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#5A0013]/95 via-[#5A0013]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    {/* Top index marker & architectural accent rule */}
                    <div className="absolute top-5 left-6 right-6 flex items-center justify-between text-[11px] font-semibold tracking-[0.16em] uppercase text-white/80">
                      <span>WBP Practice</span>
                      <span className="tabular-nums text-white/90">{sectorNumber}</span>
                    </div>

                    {/* Precision bottom hairline trace */}
                    <div className="absolute inset-x-0 bottom-0 h-[3px] bg-[#E292A1] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left z-20" />

                    {/* Bottom editorial title & action */}
                    <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7 flex flex-col justify-end">
                      <h3
                        className={`font-display font-semibold text-white leading-[1.2] mb-3 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300 ${
                          isLeadRow ? 'text-2xl sm:text-[28px]' : 'text-xl sm:text-2xl'
                        }`}
                      >
                        {industry.name}
                      </h3>

                      <div className="flex items-center justify-between text-xs text-white/95 opacity-0 group-hover:opacity-100 transition-all duration-300 pt-3 border-t border-white/25">
                        <span className="font-semibold text-[11px] uppercase tracking-[0.14em]">
                          Explore Practice
                        </span>
                        <ArrowRight className="w-4 h-4 stroke-[1.75] group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION E: OUR AFFILIATE PARTNERS (Maroon Editorial Feature + Meridian Hub)
      ============================================================ */}
      <section className="py-24 sm:py-28 bg-[#5A0013] text-white relative overflow-hidden">
        <MaroonSectionPattern />
        <BridgeCableBackdrop variant="onMaroon" align="right" className="opacity-55" />

        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <ScrollReveal variant="left" className="lg:col-span-5 space-y-5">
              <div className="inline-flex items-center gap-3">
                <span className="h-[1.5px] w-8 bg-[#E292A1]" />
                <span className="text-[11px] sm:text-xs font-semibold tracking-[0.16em] text-white/90 uppercase">
                  Strategic Alliances
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[46px] font-semibold text-white tracking-[-0.015em] leading-[1.14]">
                OUR AFFILIATE PARTNERS
              </h2>
            </ScrollReveal>

            <ScrollReveal variant="scale" delay={60} className="lg:col-span-3 flex justify-center py-4 lg:py-0">
              <GlobalMeridianGraphic variant="onMaroon" size="md" />
            </ScrollReveal>

            <ScrollReveal variant="right" delay={110} className="lg:col-span-4 space-y-7">
              <p className="text-base sm:text-lg text-white/90 leading-[1.7]">
                WorldBridge Partners connects top industry talent to dynamic organizations through our trusted network of affiliate partners across specialized industry sectors.
              </p>

              <div>
                <a
                  href="https://affiliatepartnerwbp.netlify.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-4 bg-white text-[#5A0013] text-[13px] font-bold uppercase tracking-[0.08em] hover:bg-[#FAF8F6] inline-flex items-center gap-3 group border border-white wbp-btn-sheen"
                >
                  <span>Explore Our Affiliate Partners</span>
                  <ExternalLink className="w-4 h-4 stroke-[1.75] group-hover:translate-x-0.5 transition-transform" />
                </a>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION F: FINAL BANNER (Executive Search Solutions)
      ============================================================ */}
      <EditorialCtaBanner onNavigate={onNavigate} />
    </div>
  );
};
