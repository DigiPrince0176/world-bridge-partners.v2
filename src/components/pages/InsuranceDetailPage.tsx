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

interface InsuranceDetailPageProps {
  onNavigate: (page: PageId, anchor?: string) => void;
}

export const InsuranceDetailPage: React.FC<InsuranceDetailPageProps> = ({ onNavigate }) => {
  const teamMembers = [
    {
      name: 'Chris McBratney',
      designation: 'Executive Search Consultant',
      profileLink: 'https://worldbridgepartners.com/team/chris-mcbratney/',
      image: PEOPLE_PORTRAITS.chrisMcBratney,
    },
  ];

  return (
    <div className="flex flex-col bg-white">
      <SplitHero
        imageSrc={INDUSTRY_PAGE_IMAGES.insurance.hero}
        imageAlt="Insurance"
        imageClassName="w-full h-full object-cover object-[55%_center] opacity-85"
        fallbackTitle="WorldBridge Partners - Insurance Practice"
        eyebrow="WBP Industry Practice"
        title="Insurance"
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
            <span className="text-white">Insurance</span>
          </div>
        }
      >
        <p className="text-base sm:text-lg text-white/90 leading-[1.65] font-normal mb-8 max-w-2xl">
          Providing professional and executive talent in the insurance industries.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <button
            onClick={() => onNavigate('contact-us', 'insurance')}
            className="px-7 py-3.5 bg-white text-[#5A0013] text-[13px] font-semibold uppercase tracking-[0.05em] hover:bg-[#FAF8F6] transition-all shadow-md inline-flex items-center gap-2.5 cursor-pointer rounded-none border border-white"
          >
            <span>Connect With Practice Leadership</span>
            <ChevronRight className="w-4 h-4 stroke-[2]" />
          </button>
        </div>
      </SplitHero>

      <IndustryManagingPartnerSplit
        sectionTitle="Insurance"
        roleLabel="Practice Leader"
        industryLabel="Insurance Industry"
        leaders={[
          {
            name: 'Todd Dawson',
            profileLink: 'https://worldbridgepartners.com/team/todd-dawson/',
            image: PEOPLE_PORTRAITS.toddDawson,
            phoneHref: 'tel:+14023978320',
            phoneAriaLabel: 'Call Todd Dawson',
            emailHref: 'mailto:tdawson@worldbridgepartners.com',
            emailAriaLabel: 'Email Todd Dawson',
          },
        ]}
        imageSrc={INDUSTRY_PAGE_IMAGES.insurance.secondary}
        imageAlt="Insurance Carrier Corporate Headquarters"
        imageFallbackTitle="WorldBridge Partners Insurance Industry"
        imageClassName="w-full h-full object-cover object-center"
      />

      <IndustryOverviewMaroonSection
        overviewEyebrow="Industry Practice Overview"
        overviewHeading="Client-Focused Solutions for Insurance"
        paragraphs={[
          {
            text: 'Established in 1983, WorldBridge Partners’ Insurance Group is a leading recruiting agency for the group life and health insurance sectors. We provide top talent to commercial carriers, TPAs, consulting firms, and brokers nationally and internationally.',
          },
          {
            text: 'With deep industry expertise, we identify high-quality professionals for executive, home office, and field roles such as sales, underwriting, claims, actuarial, and administration. Our knowledge keeps clients informed on trends and regulations.',
          },
          {
            text: 'Trust our tailored approach to deliver the insurance talent driving your success in this dynamic market.',
          },
          {
            text: 'Todd is well-positioned to assist insurance companies in finding skilled professionals across various roles, from sales and marketing to underwriting and claims management, helping organizations stay competitive in a rapidly evolving industry.',
          },
        ]}
      />

      <IndustryTeamShowcase teamMembers={teamMembers} />

      <IndustryWorldBridgeWayBand />

      <EditorialCtaBanner onNavigate={onNavigate} />
    </div>
  );
};
