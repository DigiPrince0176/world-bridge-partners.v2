import React from 'react';
import { PageId } from '../../types';
import { PEOPLE_PORTRAITS } from '../../data/peoplePortraits';
import { SafeImage } from '../common/SafeImage';
import { SplitHero } from '../common/SplitHero';
import { ScrollReveal } from '../common/ScrollReveal';
import { EditorialCtaBanner } from '../common/EditorialCtaBanner';
import {
  ArchitecturalFrame,
  GlobalMeridianGraphic,
  WhiteSectionPattern,
} from '../common/ArchitecturalGraphics';

interface AboutUsAffiliatePartnersPageProps {
  onNavigate: (page: PageId, anchor?: string) => void;
}

interface AffiliatePartner {
  name: string;
  designation: string;
  organization: string;
  location?: string;
  image: string;
}

export const AboutUsAffiliatePartnersPage: React.FC<AboutUsAffiliatePartnersPageProps> = ({ onNavigate }) => {
  const affiliatePartners: AffiliatePartner[] = [
    {
      name: 'Kevin Bacon',
      designation: 'Founder & CEO',
      organization: 'Bacon Legal Recruiting',
      image: PEOPLE_PORTRAITS.kevinBacon,
    },
    {
      name: 'Adam Brenner',
      designation: 'President',
      organization: 'NPPS LLC',
      image: PEOPLE_PORTRAITS.adamBrenner,
    },
    {
      name: 'Lew Griffin',
      designation: 'Managing Director',
      organization: 'WorldBridge Partners Affiliate',
      location: 'Detroit',
      image: PEOPLE_PORTRAITS.lewGriffin,
    },
    {
      name: 'Michael Hendricks',
      designation: 'Founding VP',
      organization: 'Clapself',
      image: PEOPLE_PORTRAITS.michaelHendricks,
    },
    {
      name: 'Jonathan Kirchner',
      designation: 'Founder & CEO',
      organization: 'Jobfuture.ai',
      image: PEOPLE_PORTRAITS.jonathanKirchner,
    },
    {
      name: 'Ed Keil',
      designation: 'CEO',
      organization: 'Plastic Executive Recruiters',
      image: PEOPLE_PORTRAITS.edKeil,
    },
    {
      name: 'Raj Kapoor',
      designation: 'Managing Director',
      organization: 'Legacy Group International',
      image: PEOPLE_PORTRAITS.rajKapoor,
    },
    {
      name: 'Darrell Palombo',
      designation: 'CEO',
      organization: 'Crescent Search, Inc.',
      image: PEOPLE_PORTRAITS.darrellPalombo,
    },
    {
      name: 'Irene Reyes',
      designation: 'Partner',
      organization: 'WorldBridge Partners Affiliate',
      location: 'Southern California',
      image: PEOPLE_PORTRAITS.ireneReyes,
    },
    {
      name: 'Darwin Shurig',
      designation: 'CEO/Founder',
      organization: 'Top Talent Accelerant, Inc.',
      image: PEOPLE_PORTRAITS.darwinShurig,
    },
    {
      name: 'John Zambito',
      designation: 'President',
      organization: 'ZSG',
      image: PEOPLE_PORTRAITS.johnZambito,
    },
  ];

  return (
    <div className="flex flex-col bg-white text-[#1D1D20]">
      {/* 1. HERO SECTION */}
      <SplitHero
        imageSrc="https://worldbridgepartners.com/wp-content/uploads/2025/05/Final-Industry-Images.jpg"
        imageAlt="Affiliate Partners"
        fallbackTitle="Affiliate Partners"
        eyebrow="Strategic Alliances"
        title="Affiliate Partners"
      >
        <p className="text-lg sm:text-xl text-white/95 font-normal leading-[1.65]">
          WorldBridge Partners connects top industry talent to dynamic organizations.
        </p>
      </SplitHero>

      {/* 2. AFFILIATE PARTNER PROFILES (WHITE) */}
      <section className="py-24 sm:py-32 bg-white text-[#1D1D20] border-b border-[#E5E7EB] relative overflow-hidden">
        <WhiteSectionPattern />

        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 relative z-10">
          <ScrollReveal variant="up" className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-16 sm:mb-20 pb-12 border-b border-[#E5E7EB]">
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-3">
                <span className="h-[1.5px] w-8 bg-[#5A0013]" />
                <span className="text-[11px] sm:text-xs font-semibold tracking-[0.16em] text-[#5A0013] uppercase">
                  Trusted Network
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-[-0.015em] text-[#0A0646] leading-[1.15]">
                Our Affiliate Partners
              </h2>
            </div>

            <div className="lg:col-span-5">
              <p className="text-base sm:text-lg text-[#555555] leading-[1.72]">
                WorldBridge Partners connects top industry talent to dynamic organizations through our trusted network of affiliate partners across specialized industry sectors.
              </p>
            </div>

            <div className="hidden lg:flex lg:col-span-2 justify-end">
              <GlobalMeridianGraphic variant="onWhite" size="sm" className="opacity-75" />
            </div>
          </ScrollReveal>

          {/* 11 Profiles in Exact Order — Prominent Editorial Portraits */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 xl:gap-x-10 gap-y-14 sm:gap-y-16">
            {affiliatePartners.map((partner, idx) => (
              <ScrollReveal
                key={idx}
                variant="scale"
                delay={(idx % 4) * 80}
              >
                <article className="group flex flex-col wbp-card-lift p-3 -m-3 bg-white">
                  <ArchitecturalFrame accent="navy" className="mb-5">
                    <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#F1E9E6]">
                      <div className="w-full h-full transform group-hover:scale-[1.04] transition-transform duration-700 ease-out">
                        <SafeImage
                          src={partner.image}
                          alt={partner.name}
                          fallbackTitle={partner.name}
                          aspectRatioClass="h-full w-full"
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                      <div className="absolute inset-x-0 bottom-0 h-[3px] bg-[#5A0013] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                    </div>
                  </ArchitecturalFrame>

                  <div className="flex items-baseline justify-between gap-3 pb-2.5 border-b border-[#E5E7EB] group-hover:border-[#5A0013] transition-colors duration-300">
                    <h3 className="font-display text-2xl font-semibold text-[#0A0646] group-hover:text-[#5A0013] transition-colors">
                      {partner.name}
                    </h3>
                    <span className="text-xs font-semibold text-[#0A0646]/45 tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5A0013] pt-3">
                    {partner.designation}
                  </p>
                  <p className="text-sm font-medium text-[#555555] pt-1">
                    {partner.organization}
                  </p>
                  {partner.location && (
                    <p className="text-xs font-semibold text-[#0A0646]/75 pt-1">
                      {partner.location}
                    </p>
                  )}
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
