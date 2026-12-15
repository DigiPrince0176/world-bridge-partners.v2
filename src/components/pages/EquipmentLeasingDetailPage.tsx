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

interface EquipmentLeasingDetailPageProps {
  onNavigate: (page: PageId, anchor?: string) => void;
}

export const EquipmentLeasingDetailPage: React.FC<EquipmentLeasingDetailPageProps> = ({ onNavigate }) => {
  const teamMembers = [
    {
      name: 'Ben Hess',
      designation: 'Executive Search Consultant',
      profileLink: 'https://worldbridgepartners.com/team/ben-hess/',
      image: PEOPLE_PORTRAITS.benHess,
    },
  ];

  return (
    <div className="flex flex-col bg-white">
      <SplitHero
        imageSrc={INDUSTRY_PAGE_IMAGES.equipmentLeasingFinancing.hero}
        imageAlt="Equipment Leasing & Financing"
        imageClassName="w-full h-full object-cover object-[45%_center] opacity-85"
        fallbackTitle="WorldBridge Partners - Equipment Leasing & Financing"
        eyebrow="WBP Industry Practice"
        title="Equipment Leasing & Financing"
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
            <span className="text-white">Equipment Leasing & Financing</span>
          </div>
        }
      >
        <p className="text-base sm:text-lg text-white/90 leading-[1.65] font-normal mb-8 max-w-2xl">
          Providing professional and executive talent in the equipment leasing & financing industries.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <button
            onClick={() => onNavigate('contact-us', 'equipment-leasing-financing')}
            className="px-7 py-3.5 bg-white text-[#5A0013] text-[13px] font-semibold uppercase tracking-[0.05em] hover:bg-[#FAF8F6] transition-all shadow-md inline-flex items-center gap-2.5 cursor-pointer rounded-none border border-white"
          >
            <span>Connect With Practice Leadership</span>
            <ChevronRight className="w-4 h-4 stroke-[2]" />
          </button>
        </div>
      </SplitHero>

      <IndustryManagingPartnerSplit
        sectionTitle="Equipment Leasing & Financing"
        roleLabel="Managing Partner"
        industryLabel="Equipment Leasing & Financing"
        leaders={[
          {
            name: 'Brian Doherty',
            profileLink: 'https://www.worldbridgepartners.com/team/brian-doherty/',
            image: PEOPLE_PORTRAITS.brianDoherty,
            phoneHref: 'tel:+14405469154',
            phoneAriaLabel: 'Call Brian Doherty',
            emailHref: 'mailto:bdoherty@worldbridgepartners.com',
            emailAriaLabel: 'Email Brian Doherty',
          },
        ]}
        imageSrc={INDUSTRY_PAGE_IMAGES.equipmentLeasingFinancing.secondary}
        imageAlt="Commercial Fleet and Equipment Logistics Hub"
        imageFallbackTitle="WorldBridge Partners Equipment Leasing & Financing"
        imageClassName="w-full h-full object-cover object-[center_20%]"
      />

      <IndustryOverviewMaroonSection
        overviewEyebrow="Industry Practice Overview"
        overviewHeading="Client-Focused Solutions for Equipment Leasing and Financing"
        paragraphs={[
          {
            text: 'The equipment leasing and finance industry faces a talent crisis, with an aging workforce and a shortage of professionals for critical roles. Over 40 years, WorldBridge Partners’ deep industry experience and relationships have given clients unmatched access to top talent.',
          },
          {
            text: 'If you have been struggling to find talent in the industry, partner with WorldBridge and connect with extraordinary talent quickly.',
          },
          {
            text: 'Brian Doherty is a recruiting specialist specializing in acquiring equipment leasing and financing talent. He places top professionals from entry-level to C-suite across all 50 states and internationally. Brian’s expertise helps companies build strong teams tailored to the unique demands of equipment leasing and financing.',
          },
        ]}
      />

      <IndustryTeamShowcase teamMembers={teamMembers} />

      <IndustryWorldBridgeWayBand />

      <EditorialCtaBanner onNavigate={onNavigate} />
    </div>
  );
};
