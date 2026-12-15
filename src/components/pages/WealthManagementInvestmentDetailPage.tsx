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

interface WealthManagementInvestmentDetailPageProps {
  onNavigate: (page: PageId, anchor?: string) => void;
}

export const WealthManagementInvestmentDetailPage: React.FC<WealthManagementInvestmentDetailPageProps> = ({ onNavigate }) => {
  const teamMembers = [
    {
      name: 'Ed Kmak',
      designation: 'Partner',
      profileLink: 'https://worldbridgepartners.com/team/ed-kmak/',
      image: PEOPLE_PORTRAITS.edKmak,
    },
    {
      name: 'Mike Costello',
      designation: 'Managing Director – Banking & Wealth Management',
      profileLink: 'https://worldbridgepartners.com/team/mike-costello/',
      image: PEOPLE_PORTRAITS.mikeCostello,
    },
    {
      name: 'Wendy Collins',
      designation: 'Executive Search Consultant',
      profileLink: 'https://worldbridgepartners.com/team/wendy-collins/',
      image: PEOPLE_PORTRAITS.wendyCollins,
    },
    {
      name: 'Peter Ransom',
      designation: 'Executive Search Consultant',
      profileLink: 'https://worldbridgepartners.com/team/peter-ransom/',
      image: PEOPLE_PORTRAITS.peterRansom,
    },
  ];

  return (
    <div className="flex flex-col bg-white">
      <SplitHero
        imageSrc={INDUSTRY_PAGE_IMAGES.wealthManagementInvestment.hero}
        imageAlt="Wealth Management & Investment"
        imageClassName="w-full h-full object-cover object-[center_25%] opacity-85"
        fallbackTitle="WorldBridge Partners - Wealth Management & Investment"
        eyebrow="WBP Industry Practice"
        title="Wealth Management & Investment"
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
            <span className="text-white">Wealth Management & Investment</span>
          </div>
        }
      >
        <p className="text-base sm:text-lg text-white/90 leading-[1.65] font-normal mb-8 max-w-2xl">
          Providing professional and executive talent in the wealth management industries.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <button
            onClick={() => onNavigate('contact-us', 'wealth-management-investment')}
            className="px-7 py-3.5 bg-white text-[#5A0013] text-[13px] font-semibold uppercase tracking-[0.05em] hover:bg-[#FAF8F6] transition-all shadow-md inline-flex items-center gap-2.5 cursor-pointer rounded-none border border-white"
          >
            <span>Connect With Practice Leadership</span>
            <ChevronRight className="w-4 h-4 stroke-[2]" />
          </button>
        </div>
      </SplitHero>

      <IndustryManagingPartnerSplit
        sectionTitle="Wealth Management & Investment"
        roleLabel="Managing Partner"
        industryLabel="Wealth Management & Investment"
        leaders={[
          {
            name: 'Jack Downing',
            profileLink: 'https://www.worldbridgepartners.com/team/jack-downing/',
            image: PEOPLE_PORTRAITS.jackDowning,
            phoneHref: 'tel:+13123481305',
            phoneAriaLabel: 'Call Jack Downing',
            emailHref: 'mailto:jack.downing@worldbridgepartners.com',
            emailAriaLabel: 'Email Jack Downing',
          },
        ]}
        imageSrc={INDUSTRY_PAGE_IMAGES.wealthManagementInvestment.secondary}
        imageAlt="Private Wealth and Investment Executive Boardroom"
        imageFallbackTitle="WorldBridge Partners Wealth Management & Investment Industry"
        imageClassName="w-full h-full object-cover object-[center_20%]"
      />

      <IndustryOverviewMaroonSection
        overviewEyebrow="Industry Practice Overview"
        overviewHeading="Client-focused solutions for Wealth Management & Investment"
        paragraphs={[
          {
            text: 'WorldBridge Partners (WBP) wealth and investment management expertise evolved from traditional banking clientele transitioning to private banking and AUM focus.',
          },
          {
            text: 'Today’s landscape of UHNW, HNW, bank wealth, brokerages, independents, and RIAs makes distinguishing your firm’s approach easier.',
          },
          {
            text: 'We take a tailored approach, understanding your distinct value proposition to build a compelling employment brand that attracts ideal culturally aligned talent.',
          },
          {
            text: 'Trust our specialization to provide a competitive hiring edge, delivering professionals primed to drive your wealth management success.',
          },
        ]}
      />

      <IndustryTeamShowcase teamMembers={teamMembers} />

      <IndustryWorldBridgeWayBand />

      <EditorialCtaBanner onNavigate={onNavigate} />
    </div>
  );
};
