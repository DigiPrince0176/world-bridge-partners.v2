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

interface MedTechLifeSciencesDetailPageProps {
  onNavigate: (page: PageId, anchor?: string) => void;
}

export const MedTechLifeSciencesDetailPage: React.FC<MedTechLifeSciencesDetailPageProps> = ({ onNavigate }) => {
  const teamMembers = [
    {
      name: 'Jennifer Baumeier',
      designation: 'Executive Search Consultant',
      profileLink: 'https://worldbridgepartners.com/team/jennifer-baumeier/',
      image: PEOPLE_PORTRAITS.jenniferBaumeier,
    },
  ];

  return (
    <div className="flex flex-col bg-white">
      <SplitHero
        imageSrc={INDUSTRY_PAGE_IMAGES.medtechLifeSciences.hero}
        imageAlt="MedTech & Life Sciences"
        imageClassName="w-full h-full object-cover object-[center_20%] opacity-85"
        fallbackTitle="WorldBridge Partners - MedTech & Life Sciences"
        eyebrow="WBP Industry Practice"
        title="MedTech & Life Sciences"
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
            <span className="text-white">MedTech & Life Sciences</span>
          </div>
        }
      >
        <p className="text-base sm:text-lg text-white/90 leading-[1.65] font-normal mb-8 max-w-2xl">
          Providing client-focused search solutions for Medtech & Life Sciences.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <button
            onClick={() => onNavigate('contact-us', 'medtech-life-sciences')}
            className="px-7 py-3.5 bg-white text-[#5A0013] text-[13px] font-semibold uppercase tracking-[0.05em] hover:bg-[#FAF8F6] transition-all shadow-md inline-flex items-center gap-2.5 cursor-pointer rounded-none border border-white"
          >
            <span>Connect With Practice Leadership</span>
            <ChevronRight className="w-4 h-4 stroke-[2]" />
          </button>
        </div>
      </SplitHero>

      <IndustryManagingPartnerSplit
        sectionTitle="MedTech & Life Sciences"
        roleLabel="Managing Partner"
        industryLabel="MedTech & Life Sciences"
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
        imageSrc={INDUSTRY_PAGE_IMAGES.medtechLifeSciences.secondary}
        imageAlt="Biomedical Device Engineering and Life Sciences Laboratory"
        imageFallbackTitle="WorldBridge Partners MedTech & Life Sciences Industry"
        imageClassName="w-full h-full object-cover object-[center_20%]"
      />

      <IndustryOverviewMaroonSection
        overviewEyebrow="Industry Practice Overview"
        overviewHeading="CLIENT-FOCUSED SOLUTIONS FOR MEDTECH & LIFE SCIENCES"
        paragraphs={[
          {
            text: 'Our team specializes in connecting innovative MedTech and Life Sciences organizations with the high-impact talent they need to grow, scale, and lead. We work closely with leaders across medical devices, diagnostics, surgical technologies, and digitally enabled health solutions—including AI-driven platforms and connected devices that sit at the intersection of clinical care and technology.',
          },
          {
            text: 'We take the time to understand what makes a top performer—not just on paper, but in the field, with physicians, key stakeholders, patients, and across cross-functional teams.',
          },
          {
            text: 'Our process is rooted in true partnership. We go beyond titles and résumés to understand your business, your culture, and what success looks like in your environment. Whether you’re a legacy device manufacturer or a fast-moving digital diagnostics startup, our goal is to bring you candidates who are aligned, prepared, and ready to make an immediate impact.',
          },
          {
            text: 'While we specialize in executive and leadership search, we also support our partners in hiring critical mid-level and individual contributor talent—especially for roles that are technically complex, commercially vital, or foundational to scaling.',
          },
          {
            text: 'In an industry where innovation and outcomes are everything, the competition for talent has never been more intense. That’s why we go deeper—connecting authentically with each candidate, uncovering their strengths, and preparing them for every step of the interview continuum. We don’t just present qualified résumés—we ensure every candidate is ready to step into the role with confidence and clarity.',
          },
          {
            text: 'When we’ve done our job right, you won’t see us as just another recruiting firm—you’ll see us as a strategic extension of your sourcing function.',
            emphasis: 'bold',
          },
        ]}
        extraBlockTitle="Executive & Professional Search Focus: MedTech & Life Sciences"
        extraBlockParagraph="While we specialize in leadership and executive search, we also support our partners in recruiting critical mid-level and individual contributor talent—especially for roles that are technically complex, commercially vital, or growth-stage sensitive."
      />

      <IndustryTeamShowcase teamMembers={teamMembers} />

      <IndustryWorldBridgeWayBand />

      <EditorialCtaBanner onNavigate={onNavigate} />
    </div>
  );
};
