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

interface SteelMetalsOilGasDetailPageProps {
  onNavigate: (page: PageId, anchor?: string) => void;
}

export const SteelMetalsOilGasDetailPage: React.FC<SteelMetalsOilGasDetailPageProps> = ({ onNavigate }) => {
  const teamMembers = [
    {
      name: 'Rob Navarette',
      designation: 'Partner',
      profileLink: 'https://worldbridgepartners.com/team/rob-navarette/',
      image: PEOPLE_PORTRAITS.robNavarette,
    },
    {
      name: 'Doug Carter',
      designation: 'Executive Search Consultant',
      profileLink: 'https://worldbridgepartners.com/team/doug-carter/',
      image: PEOPLE_PORTRAITS.dougCarter,
    },
    {
      name: 'Lindsay Miller',
      designation: 'Executive Search Consultant',
      profileLink: 'https://worldbridgepartners.com/team/lindsay-miller/',
      image: PEOPLE_PORTRAITS.lindsayMiller,
    },
    {
      name: 'Meredith Pruitt',
      designation: 'Executive Search Consultant',
      profileLink: 'https://worldbridgepartners.com/team/meredith-pruitt/',
      image: PEOPLE_PORTRAITS.meredithPruitt,
    },
    {
      name: 'Brian Opalenik',
      designation: 'Project Manager',
      profileLink: 'https://worldbridgepartners.com/team/brian-opalenik/',
      image: PEOPLE_PORTRAITS.brianOpalenik,
    },
  ];

  const productTypes = [
    'Flat-Rolled Steel',
    'Long Products',
    'Steel Plate / Coil / Sheet',
    'Steel Pipe & Tube',
    'OCTG / Drill Pipe / Sucker Rod',
    'Wire and Rail',
    'Line Pipe / Transmission Pipe',
    'Mechanical Tube',
    'Structural Pipe/Tube',
    'Spiral Welded Pipe',
    'Rod / Bar / SBQ',
    'Mill Services',
    'Steel/Metals Value Add',
  ];

  return (
    <div className="flex flex-col bg-white">
      <SplitHero
        imageSrc={INDUSTRY_PAGE_IMAGES.steelMetalsOilGas.hero}
        imageAlt="Steel, Metals, Oil & Gas"
        imageClassName="w-full h-full object-cover object-[center_25%] opacity-85"
        fallbackTitle="WorldBridge Partners - Steel, Metals, Oil & Gas"
        eyebrow="WBP Industry Practice"
        title="Steel, Metals, Oil & Gas"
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
            <span className="text-white">Steel, Metals, Oil & Gas</span>
          </div>
        }
      >
        <p className="text-base sm:text-lg text-white/90 leading-[1.65] font-normal mb-8 max-w-2xl">
          Providing client-focused search solutions for oil, gas, steel, and metal products.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <button
            onClick={() => onNavigate('contact-us', 'steel-metals-oil-gas')}
            className="px-7 py-3.5 bg-white text-[#5A0013] text-[13px] font-semibold uppercase tracking-[0.05em] hover:bg-[#FAF8F6] transition-all shadow-md inline-flex items-center gap-2.5 cursor-pointer rounded-none border border-white"
          >
            <span>Connect With Practice Leadership</span>
            <ChevronRight className="w-4 h-4 stroke-[2]" />
          </button>
        </div>
      </SplitHero>

      <IndustryManagingPartnerSplit
        sectionTitle="Steel, Metals, Oil & Gas"
        roleLabel="Managing Partner"
        industryLabel="Steel, Metals, Oil & Gas"
        leaders={[
          {
            name: 'Gary Fruchtman',
            profileLink: 'https://www.worldbridgepartners.com/team/gary-fruchtman/',
            image: PEOPLE_PORTRAITS.garyFruchtman,
            phoneHref: 'tel:+14195371100',
            phoneAriaLabel: 'Call Gary Fruchtman',
            emailHref: 'mailto:gfruchtman@worldbridgepartners.com',
            emailAriaLabel: 'Email Gary Fruchtman',
          },
        ]}
        imageSrc={INDUSTRY_PAGE_IMAGES.steelMetalsOilGas.secondary}
        imageAlt="Heavy Industrial Steelworks and Equipment Yard"
        imageFallbackTitle="WorldBridge Partners Steel, Metals, Oil & Gas Industry"
        imageClassName="w-full h-full object-cover object-[center_20%]"
      />

      <IndustryOverviewMaroonSection
        overviewEyebrow="Industry Practice Overview"
        overviewHeading="Client-focused solutions for Steel, Metals, Oil & Gas"
        paragraphs={[
          {
            text: 'There are few industries as ingrained in the fabric of American culture as steel, oil and gas. The infrastructure of America was built with steel and fueled by oil and gas. But these industries have changed significantly over the last 40 years. What were once manual labor, low-tech-driven industries are now industries driven by technology. Skill demands change rapidly, as do market conditions and regulations.',
          },
          {
            text: 'Successfully navigating the turbulence of this sector requires talent. Since 1993, the Manufacturing Practice of WorldBridge Partners (WBP) has been providing steel mills, pipe & tube mills, ferrous and non-ferrous metal producers, and oil and gas exploration, production, and transmission companies with transformational talent.',
          },
          {
            text: 'Gary Fruchtman, Managing Partner at WorldBridge Partners (WBP), specializes in executive search for the Primary Steel and Oil & Gas industries, with particular expertise in Steel Pipe and Tube. With a background in sales, marketing, and general management, Gary leads a team of eight consultants, focusing on recruiting from front-line supervisors to C-suite executives to drive client growth and profitability in these specialized sectors.',
          },
          {
            text: 'When the match is correct, everyone wins!',
            emphasis: 'bold',
          },
        ]}
        segmentsTitle="Product Types We Work With"
        segments={productTypes}
        segmentsColumns={3}
      />

      <IndustryTeamShowcase teamMembers={teamMembers} />

      <IndustryWorldBridgeWayBand />

      <EditorialCtaBanner onNavigate={onNavigate} />
    </div>
  );
};
