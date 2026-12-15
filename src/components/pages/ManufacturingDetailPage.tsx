import React from 'react';
import { PageId } from '../../types';
import { INDUSTRY_PAGE_IMAGES } from '../../data/wbpData';
import { PEOPLE_PORTRAITS } from '../../data/peoplePortraits';
import { SplitHero } from '../common/SplitHero';
import { EditorialCtaBanner } from '../common/EditorialCtaBanner';
import {
  IndustryManagingPartnerSplit,
  IndustryOverviewMaroonSection,
  IndustryTeamShowcase,
  IndustryWorldBridgeWayBand,
} from '../common/IndustryPracticeSections';
import { ChevronRight } from 'lucide-react';

interface ManufacturingDetailPageProps {
  onNavigate: (page: PageId, anchor?: string) => void;
}

export const ManufacturingDetailPage: React.FC<ManufacturingDetailPageProps> = ({ onNavigate }) => {
  const teamMembers = [
    {
      name: 'Lyndsie Martin',
      designation: 'Project Manager/Researcher',
      profileLink: 'https://worldbridgepartners.com/team/lyndsie-martin/',
      image: PEOPLE_PORTRAITS.lyndsieMartin,
    },
  ];

  return (
    <div className="flex flex-col bg-white">
      <SplitHero
        imageSrc={INDUSTRY_PAGE_IMAGES.manufacturing.hero}
        imageAlt="Manufacturing"
        imageClassName="w-full h-full object-cover object-[60%_20%] opacity-85"
        fallbackTitle="WorldBridge Partners - Manufacturing Practice"
        eyebrow="WBP Industry Practice"
        title="Manufacturing"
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
              onClick={() => onNavigate('industries')}
              className="hover:underline cursor-pointer text-white/85 hover:text-white"
            >
              Our Industries
            </button>
            <ChevronRight className="w-3.5 h-3.5 stroke-[2] text-white/60" />
            <span className="text-white">Manufacturing</span>
          </div>
        }
      >
        <p className="text-base sm:text-lg text-white/90 leading-[1.65] font-normal mb-8 max-w-2xl">
          Providing client-focused search solutions for manufactured products.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <button
            onClick={() => onNavigate('contact-us', 'manufacturing')}
            className="px-7 py-3.5 bg-white text-[#5A0013] text-[13px] font-semibold uppercase tracking-[0.05em] hover:bg-[#FAF8F6] transition-all shadow-md inline-flex items-center gap-2.5 cursor-pointer rounded-none border border-white"
          >
            <span>Connect With Practice Leadership</span>
            <ChevronRight className="w-4 h-4 stroke-[2]" />
          </button>
        </div>
      </SplitHero>

      <IndustryManagingPartnerSplit
        sectionTitle="Manufacturing"
        roleLabel="Managing Partner"
        industryLabel="Manufacturing"
        leaders={[
          {
            name: 'Brian Courtney',
            profileLink: 'https://www.worldbridgepartners.com/team/brian-courtney/',
            image: PEOPLE_PORTRAITS.brianCourtney,
            phoneHref: 'tel:+17024457255',
            phoneAriaLabel: 'Call Brian Courtney',
            emailHref: 'mailto:bcourtney@worldbridgepartners.com',
            emailAriaLabel: 'Email Brian Courtney',
          },
        ]}
        imageSrc={INDUSTRY_PAGE_IMAGES.manufacturing.secondary}
        imageAlt="Precision Manufacturing and Robotics Automation Facility"
        imageFallbackTitle="WorldBridge Partners Manufacturing Industry"
        imageClassName="w-full h-full object-cover object-[center_20%]"
      />

      <IndustryOverviewMaroonSection
        overviewEyebrow="Industry Practice Overview"
        overviewHeading="Client-focused solutions for Manufacturing"
        paragraphs={[
          {
            text: 'Highly engineered product manufacturers struggle with severe labor shortages at all levels. This has spurred investments in automation, lean practices, and continuous improvement – areas facing staffing challenges.',
          },
          {
            text: 'WorldBridge Partners (WBP) manufacturing expertise locates the talented, culturally fit professionals needed to overcome obstacles and drive growth in engineering, operations, supply chain, quality, and more in this challenging market. Partner with us to build a high-performing workforce tailored for your manufacturing success.',
          },
          {
            text: 'Brian Courtney specializes in executive search for capital goods, consumer durables, industrial as well as automotive tier 1 manufacturing. His extensive industry experience and international business background enable him to recruit top talent for senior leadership roles, strengthening companies in the manufacturing sector.',
          },
        ]}
        extraBlockTitle="Our Process"
        extraBlockParagraph="The manufacturing search team follows a five-step process."
      />

      <IndustryTeamShowcase teamMembers={teamMembers} />

      <IndustryWorldBridgeWayBand />

      <EditorialCtaBanner onNavigate={onNavigate} />
    </div>
  );
};
