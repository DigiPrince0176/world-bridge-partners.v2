import React from 'react';
import { PageId } from '../../types';
import { PEOPLE_PORTRAITS } from '../../data/peoplePortraits';
import { SafeImage } from '../common/SafeImage';
import { SplitHero } from '../common/SplitHero';
import { ScrollReveal } from '../common/ScrollReveal';
import { EditorialCtaBanner } from '../common/EditorialCtaBanner';
import {
  BridgeCableBackdrop,
  MaroonSectionPattern,
  WhiteSectionPattern,
} from '../common/ArchitecturalGraphics';

interface AboutUsOurConsultantsPageProps {
  onNavigate: (page: PageId, anchor?: string) => void;
}

interface ConsultantProfile {
  name: string;
  designation: string;
  image?: string;
}

export const AboutUsOurConsultantsPage: React.FC<AboutUsOurConsultantsPageProps> = ({ onNavigate }) => {
  // Section 1: Partners (Exact order 1 to 8)
  const partners: ConsultantProfile[] = [
    {
      name: 'Marcus Dawson',
      designation: 'Partner',
      image: PEOPLE_PORTRAITS.marcusDawson,
    },
    {
      name: 'Jonathan Fisher',
      designation: 'Partner',
      image: PEOPLE_PORTRAITS.jonathanFisher,
    },
    {
      name: 'Ed Kmak',
      designation: 'Partner',
      image: PEOPLE_PORTRAITS.edKmak,
    },
    {
      name: 'Chad McLaughlin',
      designation: 'Partner',
      image: PEOPLE_PORTRAITS.chadMcLaughlin,
    },
    {
      name: 'Rob Navarette',
      designation: 'Partner',
      image: PEOPLE_PORTRAITS.robNavarette,
    },
    {
      name: 'Jon Rice',
      designation: 'Partner',
      image: PEOPLE_PORTRAITS.jonRice,
    },
    {
      name: 'Amy Sanders',
      designation: 'Partner',
      image: PEOPLE_PORTRAITS.amySanders,
    },
    {
      name: 'Seth Styskal',
      designation: 'Partner',
      image: PEOPLE_PORTRAITS.sethStyskal,
    },
  ];

  // Section 2: Executive Search Consultants (Exact order 1 to 17)
  const executiveSearchConsultants: ConsultantProfile[] = [
    {
      name: 'Jennifer Baumeier',
      designation: 'Executive Search Consultant',
      image: PEOPLE_PORTRAITS.jenniferBaumeier,
    },
    {
      name: 'Doug Carter',
      designation: 'Executive Search Consultant',
      image: PEOPLE_PORTRAITS.dougCarter,
    },
    {
      name: 'Wendy Collins',
      designation: 'Executive Search Consultant',
      image: PEOPLE_PORTRAITS.wendyCollins,
    },
    {
      name: 'Mike Costello',
      designation: 'Executive Search Consultant',
      image: PEOPLE_PORTRAITS.mikeCostello,
    },
    {
      name: 'John Ellis',
      designation: 'Executive Search Consultant',
      image: PEOPLE_PORTRAITS.johnEllis,
    },
    {
      name: 'Jamie Griffin',
      designation: 'Executive Search Consultant',
      image: PEOPLE_PORTRAITS.jamieGriffin,
    },
    {
      name: 'Ben Hess',
      designation: 'Executive Search Consultant',
      image: PEOPLE_PORTRAITS.benHess,
    },
    {
      name: 'Kerri Hiatt',
      designation: 'Executive Search Consultant',
      image: PEOPLE_PORTRAITS.kerriHiatt,
    },
    {
      name: 'Chris McBratney',
      designation: 'Executive Search Consultant',
      image: PEOPLE_PORTRAITS.chrisMcBratney,
    },
    {
      name: 'Lindsay Miller',
      designation: 'Executive Search Consultant',
      image: PEOPLE_PORTRAITS.lindsayMiller,
    },
    {
      name: 'Brian Palmgren',
      designation: 'Executive Search Consultant',
      image: PEOPLE_PORTRAITS.brianPalmgren,
    },
    {
      name: 'Al Peters',
      designation: 'Executive Search Consultant',
      image: PEOPLE_PORTRAITS.alPeters,
    },
    {
      name: 'Meredith Pruitt',
      designation: 'Executive Search Consultant',
      image: PEOPLE_PORTRAITS.meredithPruitt,
    },
    {
      name: 'Peter Ransom',
      designation: 'Executive Search Consultant',
      image: PEOPLE_PORTRAITS.peterRansom,
    },
    {
      name: 'Therese Seefeldt',
      designation: 'Executive Search Consultant',
      image: PEOPLE_PORTRAITS.thereseSeefeldt,
    },
    {
      name: 'Cory Strack',
      designation: 'Executive Search Consultant',
      image: PEOPLE_PORTRAITS.coryStrack,
    },
    {
      name: 'Tamra Winters',
      designation: 'Executive Search Consultant',
      image: PEOPLE_PORTRAITS.tamraWinters,
    },
  ];

  // Section 3: Project Managers (Exact order 1 to 3)
  const projectManagers: ConsultantProfile[] = [
    {
      name: 'Beth Major',
      designation: 'Senior Project Manager',
      image: PEOPLE_PORTRAITS.bethMajor,
    },
    {
      name: 'Lyndsie Martin',
      designation: 'Project Manager',
      image: PEOPLE_PORTRAITS.lyndsieMartin,
    },
    {
      name: 'Brian Opalenik',
      designation: 'Project Manager',
      image: PEOPLE_PORTRAITS.brianOpalenik,
    },
  ];

  const renderEditorialPortrait = (
    profile: ConsultantProfile,
    idx: number,
    theme: 'onWhite' | 'onMaroon'
  ) => {
    const isMaroon = theme === 'onMaroon';

    return (
      <ScrollReveal
        key={idx}
        variant="scale"
        delay={(idx % 4) * 70}
      >
        <article
          className={`group flex flex-col p-2.5 -m-2.5 transition-all duration-300 ${
            isMaroon ? 'hover:bg-white/[0.05]' : 'wbp-card-lift bg-white'
          }`}
        >
          {/* Clean Portrait Frame with Architectural Accent */}
          <div
            className={`relative aspect-square w-full overflow-hidden mb-5 ${
              isMaroon ? 'bg-[#3D000D]' : 'bg-[#F1E9E6]'
            }`}
          >
            {profile.image ? (
              <div className="w-full h-full transform group-hover:scale-[1.05] transition-transform duration-700 ease-out">
                <SafeImage
                  src={profile.image}
                  alt={profile.name}
                  fallbackTitle={profile.name}
                  aspectRatioClass="h-full w-full"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-[#F1E9E6] text-[#5A0013] font-display font-semibold text-2xl">
                {profile.name
                  .split(' ')
                  .map((n) => n[0])
                  .join('')}
              </div>
            )}
            <div
              className={`absolute inset-x-0 bottom-0 h-[3px] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left ${
                isMaroon ? 'bg-[#E292A1]' : 'bg-[#5A0013]'
              }`}
            />
          </div>

          <div
            className={`pb-2.5 border-b transition-colors duration-300 ${
              isMaroon
                ? 'border-white/20 group-hover:border-[#E292A1]'
                : 'border-[#E5E7EB] group-hover:border-[#5A0013]'
            }`}
          >
            <h4
              className={`font-display text-xl sm:text-[22px] font-semibold leading-snug transition-colors ${
                isMaroon
                  ? 'text-white group-hover:text-[#E292A1]'
                  : 'text-[#0A0646] group-hover:text-[#5A0013]'
              }`}
            >
              {profile.name}
            </h4>
          </div>

          <p
            className={`text-[11px] font-semibold uppercase tracking-[0.12em] pt-2.5 ${
              isMaroon ? 'text-[#E292A1]' : 'text-[#5A0013]'
            }`}
          >
            {profile.designation}
          </p>
        </article>
      </ScrollReveal>
    );
  };

  return (
    <div className="flex flex-col bg-white text-[#1D1D20]">
      {/* 1. HERO SECTION (MAROON) */}
      <SplitHero
        imageSrc="https://worldbridgepartners.com/wp-content/uploads/2025/05/Final-Industry-Images.jpg"
        imageAlt="Our Consultants"
        fallbackTitle="Our Consultants"
        eyebrow="Our Team"
        title="Our Consultants"
      >
        <p className="text-lg sm:text-xl text-white/95 font-normal leading-[1.65]">
          WorldBridge Partners (WBP) connects top industry talent to dynamic organizations.
        </p>
      </SplitHero>

      {/* 2. INTRODUCTION CONTENT & PARTNERS (WHITE) */}
      <section className="py-24 sm:py-32 bg-white text-[#1D1D20] border-b border-[#E5E7EB] relative overflow-hidden">
        <WhiteSectionPattern />

        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 relative z-10">
          {/* Editorial Intro Split */}
          <ScrollReveal variant="up" className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-end mb-16 sm:mb-20 pb-12 border-b border-[#E5E7EB]">
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-3">
                <span className="h-[1.5px] w-8 bg-[#5A0013]" />
                <span className="text-[11px] sm:text-xs font-semibold tracking-[0.16em] text-[#5A0013] uppercase">
                  Search Specialists
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-[-0.015em] text-[#0A0646] leading-[1.15]">
                Meet Our Consultants
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-4 text-base sm:text-lg text-[#555555] leading-[1.72]">
              <p>
                Every member of the WBP team is an expert with deep roots in their industry. We are proud of the fact that our recruiters all have an average of 10+ years of industry and/or recruiting expertise.
              </p>
              <p>
                Meet the dedicated, passionate experts who have completed more than 15,000 successful placements.
              </p>
            </div>
          </ScrollReveal>

          {/* Section 1: Partners */}
          <div>
            <ScrollReveal variant="up" className="border-b border-[#E5E7EB] pb-4 mb-10 flex items-baseline justify-between">
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#0A0646] tracking-[-0.01em]">
                Partners
              </h3>
              <span className="text-xs font-semibold text-[#5A0013] uppercase tracking-[0.14em] tabular-nums">
                {partners.length} Profiles
              </span>
            </ScrollReveal>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-6 lg:gap-x-8 gap-y-12">
              {partners.map((p, idx) => renderEditorialPortrait(p, idx, 'onWhite'))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. EXECUTIVE SEARCH CONSULTANTS (MAROON) */}
      <section className="py-24 sm:py-32 bg-[#5A0013] text-white relative overflow-hidden">
        <MaroonSectionPattern />
        <BridgeCableBackdrop variant="onMaroon" align="right" className="opacity-45" />

        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 relative z-10">
          <ScrollReveal variant="up" className="border-b border-white/25 pb-4 mb-10 flex items-baseline justify-between">
            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white tracking-[-0.01em]">
              Executive Search Consultants
            </h3>
            <span className="text-xs font-semibold text-[#E292A1] uppercase tracking-[0.14em] tabular-nums">
              {executiveSearchConsultants.length} Profiles
            </span>
          </ScrollReveal>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-6 lg:gap-x-8 gap-y-12">
            {executiveSearchConsultants.map((c, idx) => renderEditorialPortrait(c, idx, 'onMaroon'))}
          </div>
        </div>
      </section>

      {/* 4. PROJECT MANAGERS (WHITE) */}
      <section className="py-24 sm:py-32 bg-white text-[#1D1D20] border-b border-[#E5E7EB] relative overflow-hidden">
        <WhiteSectionPattern />

        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 relative z-10">
          <ScrollReveal variant="up" className="border-b border-[#E5E7EB] pb-4 mb-10 flex items-baseline justify-between">
            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#0A0646] tracking-[-0.01em]">
              Project Managers
            </h3>
            <span className="text-xs font-semibold text-[#5A0013] uppercase tracking-[0.14em] tabular-nums">
              {projectManagers.length} Profiles
            </span>
          </ScrollReveal>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-6 lg:gap-x-8 gap-y-12">
            {projectManagers.map((pm, idx) => renderEditorialPortrait(pm, idx, 'onWhite'))}
          </div>
        </div>
      </section>

      {/* 5. CALL-TO-ACTION SECTION */}
      <EditorialCtaBanner onNavigate={onNavigate} />
    </div>
  );
};
