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

interface FoodBeverageDetailPageProps {
  onNavigate: (page: PageId, anchor?: string) => void;
}

export const FoodBeverageDetailPage: React.FC<FoodBeverageDetailPageProps> = ({ onNavigate }) => {
  const teamMembers = [
    {
      name: 'Jamie Griffin',
      designation: 'VP National Accounts Food Processing',
      profileLink: 'https://worldbridgepartners.com/team/jamie-griffin/',
      image: PEOPLE_PORTRAITS.jamieGriffin,
    },
    {
      name: 'Therese Seefeldt',
      designation: 'VP National Accounts Dairy Processing',
      profileLink: 'https://worldbridgepartners.com/team/therese-seefeldt/',
      image: PEOPLE_PORTRAITS.thereseSeefeldt,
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
    'Food and Beverage',
    'Dairy Products Manufacturing',
    'Pet Food',
  ];

  return (
    <div className="flex flex-col bg-white">
      <SplitHero
        imageSrc={INDUSTRY_PAGE_IMAGES.foodBeverageDairyPetFood.hero}
        imageAlt="Food, Beverage, Dairy & Pet Food"
        imageClassName="w-full h-full object-cover object-[center_25%] opacity-85"
        fallbackTitle="WorldBridge Partners - Food, Beverage, Dairy & Pet Food"
        eyebrow="WBP Industry Practice"
        title="Food, Beverage, Dairy & Pet Food"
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
            <span className="text-white">Food, Beverage, Dairy & Pet Food</span>
          </div>
        }
      >
        <p className="text-base sm:text-lg text-white/90 leading-[1.65] font-normal mb-8 max-w-2xl">
          Providing professional talent to the food, beverage, dairy and pet food industries.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <button
            onClick={() => onNavigate('contact-us', 'food-beverage-dairy-pet-food')}
            className="px-7 py-3.5 bg-white text-[#5A0013] text-[13px] font-semibold uppercase tracking-[0.05em] hover:bg-[#FAF8F6] transition-all shadow-md inline-flex items-center gap-2.5 cursor-pointer rounded-none border border-white"
          >
            <span>Connect With Practice Leadership</span>
            <ChevronRight className="w-4 h-4 stroke-[2]" />
          </button>
        </div>
      </SplitHero>

      <IndustryManagingPartnerSplit
        sectionTitle="Food, Beverage, Dairy & Pet Food"
        roleLabel="Managing Partner"
        industryLabel="Food, Beverage, Dairy & Pet Food"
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
        imageSrc={INDUSTRY_PAGE_IMAGES.foodBeverageDairyPetFood.secondary}
        imageAlt="Food and Dairy Quality Assurance Laboratory"
        imageFallbackTitle="WorldBridge Partners Food, Beverage, Dairy & Pet Food"
        imageClassName="w-full h-full object-cover object-[center_20%]"
      />

      <IndustryOverviewMaroonSection
        overviewEyebrow="Industry Practice Overview"
        overviewHeading="Client-focused solutions for Food, Beverage, Dairy & Pet Food"
        paragraphs={[
          {
            text: 'Attracting top talent is challenging in a candidate-driven market. Our Food, Beverage, Dairy, and Pet Food Practice excels at this. We consult and identify your performance needs and cultural fit. Then, leverage our industry expertise to inspire high performers by positioning your roles as compelling career opportunities they’re seeking.',
          },
          {
            text: 'Trust our insights into candidate motivations and this market landscape to deliver high-performing professionals primed to drive success in your organization.',
          },
          {
            text: 'Jack Downing, a founding member of WorldBridge Partners (WBP) , leads their Technology practice group. With over 1000 global placements, he specializes in recruitment for Food/Beverage/Hospitality, Healthcare Software & Services, and Telecommunications. His expertise helps companies in these sectors find top talent to drive innovation and growth.',
          },
        ]}
        segmentsTitle="KEY SEGMENTS WE SERVE:"
        segments={keySegments}
        segmentsColumns={3}
        extraLink={{
          href: 'https://wbpboise.com/',
          label: 'Click Here for more details',
        }}
      />

      <IndustryTeamShowcase teamMembers={teamMembers} />

      <IndustryWorldBridgeWayBand />

      <EditorialCtaBanner onNavigate={onNavigate} />
    </div>
  );
};
