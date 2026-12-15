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

interface HealthcareSoftwareDetailPageProps {
  onNavigate: (page: PageId, anchor?: string) => void;
}

export const HealthcareSoftwareDetailPage: React.FC<HealthcareSoftwareDetailPageProps> = ({ onNavigate }) => {
  const teamMembers = [
    {
      name: 'Jon Rice',
      designation: 'Partner | Digital Health',
      profileLink: 'https://worldbridgepartners.com/team/jon-rice/',
      image: PEOPLE_PORTRAITS.jonRice,
    },
    {
      name: 'Amy Sanders',
      designation: 'Partner | VP of Healthcare Recruiting Solutions',
      profileLink: 'https://worldbridgepartners.com/team/amy-sanders/',
      image: PEOPLE_PORTRAITS.amySanders,
    },
    {
      name: 'Beth Major',
      designation: 'Senior Project Manager',
      profileLink: 'https://worldbridgepartners.com/team/beth-major/',
      image: PEOPLE_PORTRAITS.bethMajor,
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

  const keySegments = [
    'Companies that provide both Consulting and Services into the Healthcare market',
    'Companies that provide Software Solutions into the Healthcare market',
    'Hospital/IDN Software Solution Providers',
    'Long Term, Home Care & Skilled Nursing (SNF) Companies',
    'Payer/Health Plan Solution Providers',
    'Physician Office Software Solution Providers',
    'Wellness & Preventative Care Solution Companies',
  ];

  return (
    <div className="flex flex-col bg-white">
      <SplitHero
        imageSrc={INDUSTRY_PAGE_IMAGES.healthcareSoftwareServices.hero}
        imageAlt="Healthcare Software & Services"
        imageClassName="w-full h-full object-cover object-[55%_25%] opacity-85"
        fallbackTitle="WorldBridge Partners - Healthcare Software & Services"
        eyebrow="WBP Industry Practice"
        title="Healthcare Software & Services"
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
            <span className="text-white">Healthcare Software & Services</span>
          </div>
        }
      >
        <p className="text-base sm:text-lg text-white/90 leading-[1.65] font-normal mb-8 max-w-2xl">
          Providing professional talent for the healthcare software and service vendor market.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <button
            onClick={() => onNavigate('contact-us', 'healthcare-software-services')}
            className="px-7 py-3.5 bg-white text-[#5A0013] text-[13px] font-semibold uppercase tracking-[0.05em] hover:bg-[#FAF8F6] transition-all shadow-md inline-flex items-center gap-2.5 cursor-pointer rounded-none border border-white"
          >
            <span>Connect With Practice Leadership</span>
            <ChevronRight className="w-4 h-4 stroke-[2]" />
          </button>
        </div>
      </SplitHero>

      <IndustryManagingPartnerSplit
        sectionTitle="Healthcare Software & Services"
        roleLabel="Managing Partner"
        industryLabel="Healthcare Software & Services"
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
        imageSrc={INDUSTRY_PAGE_IMAGES.healthcareSoftwareServices.secondary}
        imageAlt="Healthcare Software Cloud Infrastructure"
        imageFallbackTitle="WorldBridge Partners Healthcare Software & Services"
        imageClassName="w-full h-full object-cover object-[center_20%]"
      />

      <IndustryOverviewMaroonSection
        overviewEyebrow="Industry Practice Overview"
        overviewHeading="Client-focused solutions for Healthcare Software & Services"
        paragraphs={[
          {
            text: 'WorldBridge Partners (WBP) Healthcare Recruiting Solutions division has exclusively served the healthcare software & services vendor market since 1991. Our specialized team recruits top talent across departments for executive, client-facing, support, and functional roles. We provide comprehensive outsourced recruiting solutions, even for large-scale and hard-to-fill positions.',
          },
          {
            text: 'As a nimble global firm, we deliver high-impact professionals to drive your goals and growth. Trust our 30+ years of healthcare IT expertise to secure game-changing talent, entire teams, or any critical hire.',
          },
          {
            text: 'WBP becomes an extension of your company – locating and delivering the best available performers for your success.',
          },
          {
            text: 'Jack Downing leads WBP’s Technology practice, specializing in Healthcare Software & Services recruitment. His expertise helps healthcare tech companies find top talent to innovate and grow in this rapidly evolving sector.',
          },
        ]}
        segmentsTitle="KEY SEGMENTS WE SERVE:"
        segments={keySegments}
        segmentsColumns={2}
      />

      <IndustryTeamShowcase teamMembers={teamMembers} />

      <IndustryWorldBridgeWayBand />

      <EditorialCtaBanner onNavigate={onNavigate} />
    </div>
  );
};
