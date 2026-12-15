import React, { useState, useEffect } from 'react';
import { PageId, IndustryItem } from '../../types';
import { INDUSTRIES_LIST } from '../../data/wbpData';
import { SafeImage } from '../common/SafeImage';
import { ScrollReveal } from '../common/ScrollReveal';
import {
  BridgeCableBackdrop,
  GlobalMeridianGraphic,
  WhiteSectionPattern,
} from '../common/ArchitecturalGraphics';
import { ArrowRight, ExternalLink, CheckCircle2, PhoneCall, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface IndustriesPageProps {
  onNavigate: (page: PageId, anchor?: string) => void;
  targetAnchor?: string;
}

export const IndustriesPage: React.FC<IndustriesPageProps> = ({ onNavigate, targetAnchor }) => {
  const [selectedIndustry, setSelectedIndustry] = useState<IndustryItem | null>(null);

  useEffect(() => {
    if (targetAnchor) {
      const match = INDUSTRIES_LIST.find((ind) => ind.id === targetAnchor);
      if (match) {
        setSelectedIndustry(match);
      }
      const element = document.getElementById(targetAnchor);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [targetAnchor]);

  return (
    <div className="flex flex-col bg-white">
      {/* 1. HERO HEADER (MAROON) */}
      <section className="bg-[#5A0013] text-white py-20 sm:py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-bridge-lines-dark opacity-20 pointer-events-none" />
        <BridgeCableBackdrop variant="onMaroon" align="right" className="opacity-85" />

        <div className="relative z-10 w-full max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-3 wbp-hero-left" style={{ animationDelay: '0ms' }}>
                <span className="h-[1.5px] w-8 bg-[#E292A1]" />
                <span className="text-[11px] sm:text-xs font-semibold tracking-[0.16em] uppercase text-white/95">
                  Practice Disciplines & Market Specialization
                </span>
              </div>
              <h1
                className="font-display text-4xl sm:text-5xl lg:text-[56px] font-semibold tracking-[-0.02em] leading-[1.08] text-white wbp-hero-left"
                style={{ animationDelay: '45ms' }}
              >
                OUR INDUSTRIES
              </h1>
            </div>

            <div className="lg:col-span-6 space-y-4 text-base sm:text-lg text-white/85 leading-[1.7] font-normal">
              <p className="wbp-hero-left" style={{ animationDelay: '90ms' }}>
                As an industry leader, we value hiring experts with proven records. Our consultants, with 10+ years of experience, deeply understand the market, competitors, and challenges.
              </p>
              <p className="wbp-hero-left" style={{ animationDelay: '130ms' }}>
                Our proven search methodology, The WorldBridge Way, helps identify top talent tailored to the industry’s rapid pace.
              </p>
              <p className="text-sm sm:text-base text-white/80 wbp-hero-left" style={{ animationDelay: '170ms' }}>
                We specialize in many key industries but aren’t limited to them. Explore our perspective and approach by selecting an industry below.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. EDITORIAL INDUSTRY PRACTICES GALLERY (WHITE SECTION) */}
      <section className="py-24 sm:py-32 bg-white text-[#1D1D20] border-b border-[#E5E7EB] relative overflow-hidden">
        <WhiteSectionPattern />

        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 relative z-10">
          <ScrollReveal variant="up" className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16 pb-8 border-b border-[#E5E7EB]">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5A0013] block mb-2">
                Comprehensive Market Coverage
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.015em] text-[#0A0646] leading-[1.15]">
                Core Industry Practices ({INDUSTRIES_LIST.length})
              </h2>
            </div>
            <button
              onClick={() => onNavigate('contact-us')}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#5A0013] text-white text-[13px] font-bold uppercase tracking-[0.07em] hover:bg-[#0A0646] cursor-pointer self-start sm:self-auto wbp-btn-sheen"
            >
              <PhoneCall className="w-4 h-4 stroke-[1.75]" />
              <span>Contact Practice Leads</span>
            </button>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 xl:gap-x-10 gap-y-14 sm:gap-y-16">
            {INDUSTRIES_LIST.map((industry, listIdx) => (
              <ScrollReveal
                key={industry.id}
                variant="scale"
                delay={(listIdx % 3) * 80}
              >
                <article
                  id={industry.id}
                  onClick={() => onNavigate(`industries/${industry.id}` as PageId)}
                  className="group flex flex-col cursor-pointer h-full wbp-card-lift p-3 -m-3 bg-white"
                >
                  {/* Prominent Editorial Image */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#0A0646] mb-6">
                    <div className="w-full h-full transform group-hover:scale-105 transition-transform duration-700 ease-out">
                      <SafeImage
                        src={industry.image}
                        alt={industry.name}
                        fallbackTitle={industry.name}
                        aspectRatioClass="h-full w-full"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A0646]/80 via-[#0A0646]/15 to-transparent" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#5A0013]/85 via-[#5A0013]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute inset-x-0 bottom-0 h-[3px] bg-[#E292A1] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left z-20" />

                    <div className="absolute top-4 left-5 right-5 flex items-center justify-between text-[11px] font-semibold tracking-[0.16em] uppercase text-white/85">
                      <span>WBP Practice Area</span>
                      <span className="tabular-nums">{String(listIdx + 1).padStart(2, '0')}</span>
                    </div>

                    <div className="absolute bottom-4 left-5 right-5">
                      <h3 className="font-display text-2xl font-semibold text-white leading-[1.2]">
                        {industry.name}
                      </h3>
                    </div>
                  </div>

                  {/* Editorial Narrative & Placements */}
                  <div className="flex-1 flex flex-col justify-between space-y-5">
                    <p className="text-sm sm:text-[15px] text-[#555555] leading-[1.7] font-normal">
                      {industry.description}
                    </p>

                    <div className="space-y-2 pt-4 border-t border-[#E5E7EB]">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5A0013] block">
                        Sample Leadership Placements:
                      </span>
                      <p className="text-xs sm:text-[13px] font-medium text-[#0A0646] leading-[1.6]">
                        {industry.sampleRoles.join(' · ')}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#E5E7EB] flex items-center justify-between text-xs">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onNavigate(`industries/${industry.id}` as PageId);
                        }}
                        className="font-bold uppercase tracking-[0.08em] text-[#5A0013] group-hover:text-[#0A0646] inline-flex items-center gap-2 cursor-pointer"
                      >
                        <span>View Practice Page</span>
                        <ArrowRight className="w-3.5 h-3.5 stroke-[1.75] group-hover:translate-x-1 transition-transform" />
                      </button>

                      <a
                        href={industry.externalLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1.5 text-[#555555] hover:text-[#5A0013] transition-colors"
                        title={`Official WBP ${industry.name} portal`}
                      >
                        <span className="font-medium">Official Portal</span>
                        <ExternalLink className="w-3 h-3 stroke-[1.75]" />
                      </a>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>

          {/* IT Contract Staffing 12th Practice Highlight */}
          <ScrollReveal variant="up" delay={100} className="mt-20 bg-[#0A0646] text-white p-8 sm:p-12 lg:p-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 relative overflow-hidden border-t-[3px] border-[#E292A1]">
            <div className="hidden lg:block absolute right-56 -top-8 opacity-40">
              <GlobalMeridianGraphic variant="onNavy" size="md" />
            </div>
            <div className="space-y-2 max-w-2xl relative z-10">
              <span className="text-[11px] font-semibold tracking-[0.16em] text-[#E292A1] uppercase block">
                Specialized Agile Solutions
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white leading-[1.2]">
                IT Contract Staffing & Agile Interim Solutions
              </h3>
              <p className="text-sm sm:text-base text-[#CBD5E1] pt-1 leading-[1.7]">
                In addition to retained and contingency executive search, WBP provides specialized IT contractors, interim technology leaders, and project consultants for time-critical technology transformations.
              </p>
            </div>
            <button
              onClick={() => onNavigate('services/it-contract-staffing')}
              className="relative z-10 px-7 py-4 bg-[#5A0013] text-white text-[13px] font-bold uppercase tracking-[0.07em] hover:bg-white hover:text-[#5A0013] whitespace-nowrap shrink-0 cursor-pointer wbp-btn-sheen"
            >
              Explore IT Contract Staffing
            </button>
          </ScrollReveal>
        </div>
      </section>

      {/* 3. INDUSTRY DETAIL MODAL / DRAWER */}
      <AnimatePresence>
        {selectedIndustry && (
          <div className="fixed inset-0 z-50 overflow-y-auto bg-[#0A0646]/75 backdrop-blur-xs flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.2 }}
              className="bg-white max-w-3xl w-full border-t-4 border-[#5A0013] shadow-2xl relative overflow-hidden"
            >
              <div className="p-6 sm:p-8 bg-[#0A0646] text-white border-b border-white/15 flex items-start justify-between">
                <div>
                  <span className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#E292A1]">
                    WorldBridge Practice Overview
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white mt-1 leading-[1.2]">
                    {selectedIndustry.name}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedIndustry(null)}
                  className="p-2 text-white/70 hover:text-white transition-colors cursor-pointer"
                  aria-label="Close details"
                >
                  <X className="w-5 h-5 stroke-[1.75]" />
                </button>
              </div>

              <div className="p-6 sm:p-8 space-y-6 max-h-[70vh] overflow-y-auto">
                <div className="relative aspect-[16/9] overflow-hidden bg-[#0A0646]">
                  <SafeImage
                    src={selectedIndustry.image}
                    alt={selectedIndustry.name}
                    fallbackTitle={selectedIndustry.name}
                    aspectRatioClass="h-full w-full"
                    className="h-full w-full object-cover"
                  />
                </div>

                <div>
                  <h4 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5A0013] mb-2">
                    Practice Scope & Strategy
                  </h4>
                  <p className="text-sm sm:text-base text-[#555555] leading-[1.7] font-normal">
                    {selectedIndustry.description}
                  </p>
                </div>

                {selectedIndustry.keyDisciplines && (
                  <div>
                    <h4 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5A0013] mb-3">
                      Key Disciplines & Specializations
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm">
                      {selectedIndustry.keyDisciplines.map((d, i) => (
                        <div key={i} className="flex items-center gap-2.5 py-2 border-b border-[#E5E7EB] text-[#0A0646]">
                          <CheckCircle2 className="w-4 h-4 text-[#5A0013] stroke-[1.75] shrink-0" />
                          <span className="font-medium">{d}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <h4 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5A0013] mb-2">
                    Representative Leadership Placements
                  </h4>
                  <p className="text-sm font-medium text-[#0A0646] leading-[1.6]">
                    {selectedIndustry.sampleRoles.join(' · ')}
                  </p>
                </div>
              </div>

              <div className="p-6 bg-[#FAF8F6] border-t border-[#E5E7EB] flex flex-wrap items-center justify-between gap-4">
                <a
                  href={selectedIndustry.externalLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#555555] hover:text-[#5A0013]"
                >
                  <span>Visit Official {selectedIndustry.name} Portal</span>
                  <ExternalLink className="w-3.5 h-3.5 stroke-[1.75]" />
                </a>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => {
                      const id = selectedIndustry.id;
                      setSelectedIndustry(null);
                      onNavigate(`industries/${id}` as PageId);
                    }}
                    className="px-5 py-2.5 border border-[#0A0646] text-xs font-semibold uppercase tracking-[0.06em] text-[#0A0646] hover:bg-[#0A0646] hover:text-white cursor-pointer bg-white transition-colors"
                  >
                    View Dedicated Page
                  </button>
                  <button
                    onClick={() => {
                      setSelectedIndustry(null);
                      onNavigate('contact-us', selectedIndustry.id);
                    }}
                    className="px-6 py-2.5 bg-[#5A0013] text-white text-xs font-bold uppercase tracking-[0.06em] hover:bg-[#0A0646] cursor-pointer transition-colors"
                  >
                    Connect With Practice Leads
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
