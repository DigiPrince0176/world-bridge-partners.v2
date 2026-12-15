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

interface LegalDetailPageProps {
  onNavigate: (page: PageId, anchor?: string) => void;
}

export const LegalDetailPage: React.FC<LegalDetailPageProps> = ({ onNavigate }) => {
  const teamMembers = [
    {
      name: 'Marcus Dawson',
      designation: 'Partner',
      profileLink: 'https://worldbridgepartners.com/team/marcus-dawson/',
      image: PEOPLE_PORTRAITS.marcusDawson,
    },
    {
      name: 'John Ellis',
      designation: 'Executive Search Consultant',
      profileLink: 'https://worldbridgepartners.com/team/john-ellis/',
      image: PEOPLE_PORTRAITS.johnEllis,
    },
    {
      name: 'Kevin Bacon',
      designation: 'Affiliate Partner',
      profileLink: 'https://worldbridgepartners.com/team/kevin-bacon-2/',
      image: PEOPLE_PORTRAITS.kevinBacon,
    },
  ];

  const keySegments = [
    'Corporate',
    'Finance',
    'Intellectual Property',
    'Labor and Employment',
    'Litigation',
    'Real Estate',
    'Tax',
  ];

  return (
    <div className="flex flex-col bg-white">
      <SplitHero
        imageSrc={INDUSTRY_PAGE_IMAGES.legal.hero}
        imageAlt="Legal"
        imageClassName="w-full h-full object-cover object-[45%_center] opacity-85"
        fallbackTitle="WorldBridge Partners - Legal Practice"
        eyebrow="WBP Industry Practice"
        title="Legal"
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
            <span className="text-white">Legal</span>
          </div>
        }
      >
        <p className="text-base sm:text-lg text-white/90 leading-[1.65] font-normal mb-8 max-w-2xl">
          Providing legal recruitment services to growing firms of all sizes across the United States.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <button
            onClick={() => onNavigate('contact-us', 'legal')}
            className="px-7 py-3.5 bg-white text-[#5A0013] text-[13px] font-semibold uppercase tracking-[0.05em] hover:bg-[#FAF8F6] transition-all shadow-md inline-flex items-center gap-2.5 cursor-pointer rounded-none border border-white"
          >
            <span>Connect With Practice Leadership</span>
            <ChevronRight className="w-4 h-4 stroke-[2]" />
          </button>
        </div>
      </SplitHero>

      <IndustryManagingPartnerSplit
        sectionTitle="Legal"
        roleLabel="Managing Partner"
        industryLabel="Legal"
        leaders={[
          {
            name: 'Todd Dawson',
            profileLink: 'https://www.worldbridgepartners.com/team/todd-dawson/',
            image: PEOPLE_PORTRAITS.toddDawson,
            phoneHref: 'tel:+14023978320',
            phoneAriaLabel: 'Call Todd Dawson',
            emailHref: 'mailto:tdawson@worldbridgepartners.com',
            emailAriaLabel: 'Email Todd Dawson',
          },
        ]}
        imageSrc={INDUSTRY_PAGE_IMAGES.legal.secondary}
        imageAlt="Corporate Law Firm Library and Executive Suite"
        imageFallbackTitle="WorldBridge Partners Legal Industry"
        imageClassName="w-full h-full object-cover object-[center_20%]"
      />

      <IndustryOverviewMaroonSection
        overviewEyebrow="Industry Practice Overview"
        overviewHeading="Client-Focused Search Solutions for the Legal Market"
        paragraphs={[
          {
            text: 'There is pressure in the market today for big law firms to get bigger and for boutique law firms to build comprehensive succession strategies. Ultimately, success depends on a firm’s ability to locate, attract and hire the best attorneys in the business.',
          },
          {
            text: 'The Legal Practice of WorldBridge Partners (WBP) helps firms find the talent needed to grow and succeed in the market. Whether you are looking for corporate talent, navigating an M&A, opening a new office, expanding into new areas of practice or simply growing your existing practice, our legal recruitment services will help you achieve your goals.',
          },
          {
            text: 'Todd’s criminal justice background and Legal Practice leadership equip him to understand the specific needs of law firms and corporate legal departments. This allows him to source and place high-caliber legal professionals who can contribute to their organizations’ success.',
          },
        ]}
        segmentsTitle="Key Segments We Serve:"
        segments={keySegments}
        segmentsColumns={3}
      />

      <IndustryTeamShowcase teamMembers={teamMembers} />

      <IndustryWorldBridgeWayBand />

      <EditorialCtaBanner onNavigate={onNavigate} />
    </div>
  );
};
