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

interface BankingDetailPageProps {
  onNavigate: (page: PageId, anchor?: string) => void;
}

export const BankingDetailPage: React.FC<BankingDetailPageProps> = ({ onNavigate }) => {
  const teamMembers = [
    {
      name: 'Seth Styskal',
      designation: 'Partner | Banking Team Lead',
      profileLink: 'https://worldbridgepartners.com/team/seth-styskal/',
      image: PEOPLE_PORTRAITS.sethStyskal,
    },
    {
      name: 'Ed Kmak',
      designation: 'Partner',
      profileLink: 'https://worldbridgepartners.com/team/ed-kmak/',
      image: PEOPLE_PORTRAITS.edKmak,
    },
    {
      name: 'Kerri Hiatt',
      designation: 'Executive Search Consultant',
      profileLink: 'https://worldbridgepartners.com/team/kerri-hiatt/',
      image: PEOPLE_PORTRAITS.kerriHiatt,
    },
    {
      name: 'Brian Palmgren',
      designation: 'Executive Search Consultant',
      profileLink: 'https://worldbridgepartners.com/team/brian-palmgren/',
      image: PEOPLE_PORTRAITS.brianPalmgren,
    },
    {
      name: 'Al Peters',
      designation: 'Executive Search Consultant',
      profileLink: 'https://worldbridgepartners.com/team/al-peters/',
      image: PEOPLE_PORTRAITS.alPeters,
    },
    {
      name: 'Cory Strack',
      designation: 'Executive Search Consultant',
      profileLink: 'https://worldbridgepartners.com/team/cory-strack/',
      image: PEOPLE_PORTRAITS.coryStrack,
    },
    {
      name: 'Tamra Winters',
      designation: 'Executive Search Consultant',
      profileLink: 'https://worldbridgepartners.com/team/tamra-winters/',
      image: PEOPLE_PORTRAITS.tamraWinters,
    },
    {
      name: 'Mike Costello',
      designation: 'Managing Director – Banking & Wealth Management',
      profileLink: 'https://worldbridgepartners.com/team/mike-costello/',
      image: PEOPLE_PORTRAITS.mikeCostello,
    },
  ];

  return (
    <div className="flex flex-col bg-white">
      <SplitHero
        imageSrc={INDUSTRY_PAGE_IMAGES.banking.hero}
        imageAlt="Banking"
        imageClassName="w-full h-full object-cover object-[40%_center] opacity-85"
        fallbackTitle="WorldBridge Partners - Banking Practice"
        eyebrow="WBP Industry Practice"
        title="Banking"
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
            <span className="text-white">Banking</span>
          </div>
        }
      >
        <p className="text-base sm:text-lg text-white/90 leading-[1.65] font-normal mb-8 max-w-2xl">
          Providing professional and executive talent in the banking industries.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <button
            onClick={() => onNavigate('contact-us', 'banking')}
            className="px-7 py-3.5 bg-white text-[#5A0013] text-[13px] font-semibold uppercase tracking-[0.05em] hover:bg-[#FAF8F6] transition-all shadow-md inline-flex items-center gap-2.5 cursor-pointer rounded-none border border-white"
          >
            <span>Connect With Banking Practice</span>
            <ChevronRight className="w-4 h-4 stroke-[2]" />
          </button>
        </div>
      </SplitHero>

      <IndustryManagingPartnerSplit
        sectionTitle="Banking"
        roleLabel="Managing Partner"
        industryLabel="Banking"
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
        imageSrc={INDUSTRY_PAGE_IMAGES.banking.secondary}
        imageAlt="Banking Executive Boardroom"
        imageFallbackTitle="WorldBridge Partners Banking Practice"
        imageClassName="w-full h-full object-cover object-[center_20%]"
      />

      <IndustryOverviewMaroonSection
        professionalsSubtitle="For Private Bankers see Wealth Management."
        overviewEyebrow="Banking Practice Overview"
        overviewHeading="Client-focused solutions for banking"
        paragraphs={[
          {
            text: 'No title can tell the whole story. If you choose to work with us, you can expect many questions.',
          },
          {
            text: 'Since 1981, our banking practice has evolved from lending to assisting banks of all sizes – from community and regional banks as well as Chemical Bank, Chase Manhattan, and Bankers Trust in building teams, expanding operations, M&A and filling key roles across their organizations.',
          },
          {
            text: 'We’ve witnessed and facilitated significant changes in the industry.',
          },
          {
            text: 'Our firm has filled multiple positions in almost every department of our banking clients.',
          },
          {
            text: 'With Todd’s solid experience and leadership in the Banking and Financial Services practice, he can provide valuable insights into talent acquisition trends. His unique ability to identify and recruit top-tier executives and professionals can help financial institutions drive growth and innovation.',
          },
          {
            text: 'Need help finding what you’re looking for? Call us.',
            emphasis: 'semibold',
          },
        ]}
      />

      <IndustryTeamShowcase teamMembers={teamMembers} />

      <IndustryWorldBridgeWayBand />

      <EditorialCtaBanner onNavigate={onNavigate} />
    </div>
  );
};
