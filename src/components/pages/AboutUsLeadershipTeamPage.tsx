import React from 'react';
import { PageId } from '../../types';
import { PEOPLE_PORTRAITS } from '../../data/peoplePortraits';
import { SafeImage } from '../common/SafeImage';
import { SplitHero } from '../common/SplitHero';
import { ScrollReveal } from '../common/ScrollReveal';
import { EditorialCtaBanner } from '../common/EditorialCtaBanner';
import { ArchitecturalFrame, WhiteSectionPattern } from '../common/ArchitecturalGraphics';

interface AboutUsLeadershipTeamPageProps {
  onNavigate: (page: PageId, anchor?: string) => void;
}

interface ManagingPartner {
  name: string;
  designation: string;
  image: string;
}

export const AboutUsLeadershipTeamPage: React.FC<AboutUsLeadershipTeamPageProps> = ({ onNavigate }) => {
  const leadershipTeam: ManagingPartner[] = [
    {
      name: 'Brian Courtney',
      designation: 'Managing Partner',
      image: PEOPLE_PORTRAITS.brianCourtney,
    },
    {
      name: 'Todd Dawson',
      designation: 'Managing Partner',
      image: PEOPLE_PORTRAITS.toddDawson,
    },
    {
      name: 'Brian Doherty',
      designation: 'Managing Partner',
      image: PEOPLE_PORTRAITS.brianDoherty,
    },
    {
      name: 'Jack Downing',
      designation: 'Managing Partner',
      image: PEOPLE_PORTRAITS.jackDowning,
    },
    {
      name: 'Gary Fruchtman',
      designation: 'Managing Partner',
      image: PEOPLE_PORTRAITS.garyFruchtman,
    },
    {
      name: 'Dave Sanders',
      designation: 'Managing Partner',
      image: PEOPLE_PORTRAITS.daveSanders,
    },
  ];

  return (
    <div className="flex flex-col bg-white text-[#1D1D20]">
      {/* 1. HERO SECTION */}
      <SplitHero
        imageSrc="https://worldbridgepartners.com/wp-content/uploads/2025/05/Final-Industry-Images.jpg"
        imageAlt="Leadership Team"
        fallbackTitle="Leadership Team"
        eyebrow="Leadership"
        title="Leadership Team"
      >
        <p className="text-lg sm:text-xl text-white/95 font-normal leading-[1.65]">
          WorldBridge Partners (WBP) connects top industry talent to dynamic organizations.
        </p>
      </SplitHero>

      {/* 2. EDITORIAL LEADERSHIP GALLERY (WHITE) */}
      <section className="py-24 sm:py-32 bg-white text-[#1D1D20] border-b border-[#E5E7EB] relative overflow-hidden">
        <WhiteSectionPattern />

        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 relative z-10">
          <ScrollReveal variant="up" className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-end mb-16 sm:mb-20 pb-12 border-b border-[#E5E7EB]">
            <div className="lg:col-span-6 space-y-4">
              <div className="inline-flex items-center gap-3">
                <span className="h-[1.5px] w-8 bg-[#5A0013]" />
                <span className="text-[11px] sm:text-xs font-semibold tracking-[0.16em] text-[#5A0013] uppercase">
                  Managing Partners
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-[-0.015em] text-[#0A0646] leading-[1.15]">
                Meet Our Leadership
              </h2>
            </div>

            <div className="lg:col-span-6">
              <p className="text-base sm:text-lg text-[#555555] leading-[1.72]">
                In 2002, WorldBridge Partners (WBP) was founded by a group of eight innovators with a mission to provide a higher level of executive search consulting to businesses. Meet the leaders who facilitate that mission every day.
              </p>
            </div>
          </ScrollReveal>

          {/* Six Managing Partners — Prominent Editorial Portrait Gallery */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 xl:gap-x-12 gap-y-14 sm:gap-y-16">
            {leadershipTeam.map((member, idx) => (
              <ScrollReveal
                key={idx}
                variant="scale"
                delay={(idx % 3) * 90}
              >
                <article className="group flex flex-col wbp-card-lift p-3 -m-3 bg-white">
                  <ArchitecturalFrame accent="navy" className="mb-6">
                    <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#F1E9E6]">
                      <div className="w-full h-full transform group-hover:scale-[1.04] transition-transform duration-700 ease-out">
                        <SafeImage
                          src={member.image}
                          alt={member.name}
                          fallbackTitle={member.name}
                          aspectRatioClass="h-full w-full"
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                      <div className="absolute inset-x-0 bottom-0 h-1 bg-[#5A0013] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                    </div>
                  </ArchitecturalFrame>

                  <div className="flex items-baseline justify-between gap-4 pb-3 border-b border-[#E5E7EB] group-hover:border-[#5A0013] transition-colors duration-300">
                    <h3 className="font-display text-2xl sm:text-[26px] font-semibold text-[#0A0646] group-hover:text-[#5A0013] transition-colors">
                      {member.name}
                    </h3>
                    <span className="text-xs font-semibold text-[#0A0646]/45 tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5A0013] pt-3">
                    {member.designation}
                  </p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. CALL-TO-ACTION SECTION */}
      <EditorialCtaBanner onNavigate={onNavigate} />
    </div>
  );
};
