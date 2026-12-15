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

interface InformationTechnologyDetailPageProps {
  onNavigate: (page: PageId, anchor?: string) => void;
}

export const InformationTechnologyDetailPage: React.FC<InformationTechnologyDetailPageProps> = ({ onNavigate }) => {
  const teamMembers = [
    {
      name: 'Jonathan Fisher',
      designation: 'Partner',
      profileLink: 'https://worldbridgepartners.com/team/jonathan-fisher/',
      image: PEOPLE_PORTRAITS.jonathanFisher,
    },
    {
      name: 'Chad McLaughlin',
      designation: 'Partner',
      profileLink: 'https://worldbridgepartners.com/team/chad-mclaughlin/',
      image: PEOPLE_PORTRAITS.chadMcLaughlin,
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
    'Cloud Services',
    'Data Center Infrastructure Management (DCIM)',
    'Enterprise Software & Services',
    'IT Systems Integration',
    'Mobile Application and Game Development',
    'Network Management Software & Services',
    'Digital Marketing',
  ];

  return (
    <div className="flex flex-col bg-white">
      <SplitHero
        imageSrc={INDUSTRY_PAGE_IMAGES.informationTechnology.hero}
        imageAlt="Information Technology"
        imageClassName="w-full h-full object-cover object-center opacity-85"
        fallbackTitle="WorldBridge Partners - Information Technology"
        eyebrow="WBP Industry Practice"
        title="Information Technology"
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
            <span className="text-white">Information Technology</span>
          </div>
        }
      >
        <p className="text-base sm:text-lg text-white/90 leading-[1.65] font-normal mb-8 max-w-2xl">
          Providing information technology and healthcare software talent to dynamic organizations.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <button
            onClick={() => onNavigate('contact-us', 'information-technology')}
            className="px-7 py-3.5 bg-white text-[#5A0013] text-[13px] font-semibold uppercase tracking-[0.05em] hover:bg-[#FAF8F6] transition-all shadow-md inline-flex items-center gap-2.5 cursor-pointer rounded-none border border-white"
          >
            <span>Connect With Practice Leadership</span>
            <ChevronRight className="w-4 h-4 stroke-[2]" />
          </button>
        </div>
      </SplitHero>

      <IndustryManagingPartnerSplit
        sectionTitle="Information Technology"
        roleLabel="Managing Partners"
        industryLabel="Information Technology"
        leaders={[
          {
            name: 'Jack Downing',
            profileLink: 'https://worldbridgepartners.com/team/jack-downing/',
            image: PEOPLE_PORTRAITS.jackDowning,
            phoneHref: 'tel:+13123481305',
            phoneAriaLabel: 'Call Jack Downing',
            emailHref: 'mailto:jack.downing@worldbridgepartners.com',
            emailAriaLabel: 'Email Jack Downing',
          },
          {
            name: 'Dave Sanders',
            profileLink: 'https://worldbridgepartners.com/dave-sanders/',
            image: PEOPLE_PORTRAITS.daveSanders,
            phoneHref: 'tel:+19168034000',
            phoneAriaLabel: 'Call Dave Sanders',
            emailHref: 'mailto:dave@worldbridgepartners.com',
            emailAriaLabel: 'Email Dave Sanders',
          },
        ]}
        imageSrc={INDUSTRY_PAGE_IMAGES.informationTechnology.secondary}
        imageAlt="Enterprise Cloud Data Center Infrastructure"
        imageFallbackTitle="WorldBridge Partners Information Technology"
        imageClassName="w-full h-full object-cover object-[center_20%]"
      />

      <IndustryOverviewMaroonSection
        overviewEyebrow="Industry Practice Overview"
        overviewHeading="Client-Focused Search Solutions for Information Technology"
        paragraphs={[
          {
            text: 'The information technology market is expected to grow to $12,417 billion in 2028, with a compound annual growth rate (CAGR) of 8.3%. This growth is attributed to factors like globalization of IT services, digital transformation, and cybersecurity innovations. From 2022 to 2032, computer occupations are expected to grow 14.2%, which is much faster than the 3% growth projected for all occupations.',
          },
          {
            text: 'With more jobs in cybersecurity than skilled labor and unemployment rate near record lows, it is difficult to find and attract top candidates for key information technology roles. Highly skilled tech pros aren’t actively looking for new opportunities, and it takes talent to find talent. Furthermore, candidates are entertaining multiple offers, and they are essentially writing their own tickets, making it challenging for organizations to conduct successful searches on their own.',
          },
          {
            text: 'When the market is this tight, many IT recruiters will simply hammer their clients with resumes, many unqualified and not screened. The Information Technology Practice of WorldBridge Partners (WBP) is different. As a specialized IT executive search firm, we target and actively recruit the exact people you’re looking for. Our reputation for excellence, our robust database of talent, and the compelling story we tell candidates about our clients, is a key differentiator that opens doors for the companies we represent. IT and cybersecurity individuals respect our 25+ year history, comprehensive search process and sincere desire to help them advance their careers.',
          },
          {
            text: 'WorldBridge Partners (WBP) can help shorten your search time, control costs, improve retention in an industry rife with shortages and turnover, and will help you quickly access the high-level tech talent and leaders you need to achieve your goals.',
          },
        ]}
        segmentsTitle="KEY SEGMENTS WE SERVE:"
        segments={keySegments}
        segmentsColumns={3}
      />

      <IndustryTeamShowcase teamMembers={teamMembers} />

      <IndustryWorldBridgeWayBand />

      <EditorialCtaBanner onNavigate={onNavigate} />
    </div>
  );
};
