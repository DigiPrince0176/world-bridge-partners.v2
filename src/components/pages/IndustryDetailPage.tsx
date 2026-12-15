import React from 'react';
import { PageId } from '../../types';
import { INDUSTRY_DETAILS_MAP, INDUSTRIES_LIST } from '../../data/wbpData';
import { SafeImage } from '../common/SafeImage';
import {
  PhoneCall,
  Mail,
  Phone,
  MapPin,
  CheckCircle2,
  ArrowRight,
  ChevronRight,
  ExternalLink,
  Briefcase,
  Users,
  Compass,
} from 'lucide-react';
import { SplitHero } from '../common/SplitHero';
import { ScrollReveal } from '../common/ScrollReveal';
import {
  ArchitecturalFrame,
  BridgeCableBackdrop,
  GlobalMeridianGraphic,
  MaroonSectionPattern,
  WhiteSectionPattern,
} from '../common/ArchitecturalGraphics';
import { BankingDetailPage } from './BankingDetailPage';
import { EquipmentLeasingDetailPage } from './EquipmentLeasingDetailPage';
import { FoodBeverageDetailPage } from './FoodBeverageDetailPage';
import { HealthcareSoftwareDetailPage } from './HealthcareSoftwareDetailPage';
import { InformationTechnologyDetailPage } from './InformationTechnologyDetailPage';
import { InsuranceDetailPage } from './InsuranceDetailPage';
import { LegalDetailPage } from './LegalDetailPage';
import { ManufacturingDetailPage } from './ManufacturingDetailPage';
import { MedTechLifeSciencesDetailPage } from './MedTechLifeSciencesDetailPage';
import { SteelMetalsOilGasDetailPage } from './SteelMetalsOilGasDetailPage';
import { WealthManagementInvestmentDetailPage } from './WealthManagementInvestmentDetailPage';

interface IndustryDetailPageProps {
  slug: string;
  onNavigate: (page: PageId, anchor?: string) => void;
}

export const IndustryDetailPage: React.FC<IndustryDetailPageProps> = ({ slug, onNavigate }) => {
  if (slug === 'banking') {
    return <BankingDetailPage onNavigate={onNavigate} />;
  }

  if (slug === 'equipment-leasing-financing') {
    return <EquipmentLeasingDetailPage onNavigate={onNavigate} />;
  }

  if (slug === 'food-beverage-dairy-pet-food') {
    return <FoodBeverageDetailPage onNavigate={onNavigate} />;
  }

  if (slug === 'healthcare-software-services') {
    return <HealthcareSoftwareDetailPage onNavigate={onNavigate} />;
  }

  if (slug === 'information-technology') {
    return <InformationTechnologyDetailPage onNavigate={onNavigate} />;
  }

  if (slug === 'insurance') {
    return <InsuranceDetailPage onNavigate={onNavigate} />;
  }

  if (slug === 'legal') {
    return <LegalDetailPage onNavigate={onNavigate} />;
  }

  if (slug === 'manufacturing') {
    return <ManufacturingDetailPage onNavigate={onNavigate} />;
  }

  if (slug === 'medtech-life-sciences') {
    return <MedTechLifeSciencesDetailPage onNavigate={onNavigate} />;
  }

  if (slug === 'steel-metals-oil-gas') {
    return <SteelMetalsOilGasDetailPage onNavigate={onNavigate} />;
  }

  if (slug === 'wealth-management-investment') {
    return <WealthManagementInvestmentDetailPage onNavigate={onNavigate} />;
  }

  const industry = INDUSTRY_DETAILS_MAP[slug] || INDUSTRY_DETAILS_MAP['banking'];
  const otherIndustries = INDUSTRIES_LIST.filter((ind) => ind.id !== industry.id);

  return (
    <div className="flex flex-col bg-white">
      {/* 1. HERO SECTION */}
      <SplitHero
        imageSrc={industry.heroImage || industry.image}
        imageAlt={industry.name}
        fallbackTitle={industry.name}
        eyebrow="Dedicated Industry Practice"
        title={industry.name.toUpperCase()}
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
            <span className="text-white">{industry.name}</span>
          </div>
        }
      >
        <p className="text-lg sm:text-xl font-medium text-white mb-4 leading-[1.4]">
          {industry.subtitle}
        </p>
        <p className="text-base sm:text-lg text-white/90 leading-[1.65] font-normal mb-8 max-w-2xl">
          {industry.intro}
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <button
            onClick={() => onNavigate('contact-us', industry.id)}
            className="px-6 py-3.5 bg-white text-[#5A0013] text-[13px] font-semibold uppercase tracking-[0.05em] hover:bg-[#FAF8F6] transition-all shadow-md inline-flex items-center gap-2.5 cursor-pointer rounded-none border border-white"
          >
            <PhoneCall className="w-4 h-4 stroke-[1.75]" />
            <span>Consult Practice Leads</span>
          </button>
          <a
            href={industry.externalLink}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3.5 bg-[#5A0013] border-2 border-white text-white hover:bg-white hover:text-[#5A0013] text-[13px] font-semibold uppercase tracking-[0.05em] transition-all cursor-pointer rounded-none shadow-sm inline-flex items-center gap-2"
          >
            <span>Official WBP Portal</span>
            <ExternalLink className="w-4 h-4 stroke-[1.75]" />
          </a>
        </div>
      </SplitHero>

      {/* 2. OVERVIEW, RECRUITING EXPERTISE & LEADERSHIP */}
      <section className="py-24 sm:py-32 bg-white text-[#1D1D20] border-b border-[#E5E7EB] relative overflow-hidden">
        <WhiteSectionPattern />

        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <ScrollReveal variant="left" className="lg:col-span-7 space-y-8">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-3">
                  <span className="h-[1.5px] w-8 bg-[#5A0013]" />
                  <span className="text-[11px] sm:text-xs font-semibold tracking-[0.16em] text-[#5A0013] uppercase">
                    Practice Scope & Strategy
                  </span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.015em] text-[#0A0646] leading-[1.15]">
                  Recruiting Expertise in {industry.name}
                </h2>
              </div>

              <div className="space-y-4 text-base sm:text-[17px] text-[#555555] leading-[1.75] font-normal">
                {industry.overviewParagraphs.map((p, idx) => (
                  <p key={idx} className="text-[#555555]">{p}</p>
                ))}
              </div>

              <div className="pt-8 border-t border-[#E5E7EB]">
                <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0A0646] mb-5">
                  Key Disciplines & Market Segments
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 text-sm">
                  {industry.keyDisciplines.map((d, i) => (
                    <div key={i} className="pt-3 border-t border-[#E5E7EB] flex items-start gap-2.5">
                      <CheckCircle2 className="w-4.5 h-4.5 text-[#5A0013] stroke-[2] shrink-0 mt-0.5" />
                      <span className="font-medium text-[#0A0646]">{d}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-[#E5E7EB]">
                <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0A0646] mb-4">
                  Why Clients Choose WorldBridge for {industry.name}
                </h3>
                <ul className="space-y-3 text-sm sm:text-base text-[#555555]">
                  {industry.recruitingExpertise.map((exp, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="h-[1.5px] w-4 bg-[#5A0013] shrink-0 mt-2.5" />
                      <span>{exp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>

            <ScrollReveal variant="right" delay={120} className="lg:col-span-5 space-y-8">
              <div className="bg-[#0A0646] text-white p-8 sm:p-10 shadow-xl space-y-6 border-t-[3px] border-[#E292A1] relative overflow-hidden">
                <div className="relative z-10 space-y-6">
                  <div>
                    <span className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#E292A1] block mb-1.5">
                      Managing Practice Leadership
                    </span>
                    <h3 className="font-display text-2xl font-semibold text-white leading-[1.25]">
                      {industry.name} Practice Leads
                    </h3>
                  </div>

                  <div className="space-y-4 pt-2">
                    {industry.practiceLeaders.map((leader, lIdx) => (
                      <div key={lIdx} className="pt-4 border-t border-white/15 space-y-2.5">
                        <div className="flex items-start gap-3">
                          <Users className="w-5 h-5 text-[#E292A1] stroke-[1.75] shrink-0 mt-0.5" />
                          <div>
                            <h4 className="font-display text-lg font-semibold text-white">
                              {leader.name}
                            </h4>
                            <p className="text-xs text-[#CBD5E1] mt-0.5">
                              {leader.title}
                            </p>
                          </div>
                        </div>
                        {(leader.phone || leader.email) && (
                          <div className="pt-2 flex items-center gap-2.5">
                            {leader.phone && (
                              <a
                                href={`tel:+1${leader.phone.replace(/\D/g, '')}`}
                                aria-label={`Call ${leader.name}`}
                                title="Call"
                                className="w-9 h-9 bg-white/10 border border-white/20 text-[#E292A1] hover:bg-[#5A0013] hover:text-white hover:border-[#5A0013] transition-colors inline-flex items-center justify-center"
                              >
                                <Phone className="w-4 h-4 stroke-[1.75]" />
                              </a>
                            )}
                            {leader.email && (
                              <a
                                href={`mailto:${leader.email}`}
                                aria-label={`Email ${leader.name}`}
                                title="Send email"
                                className="w-9 h-9 bg-white/10 border border-white/20 text-[#E292A1] hover:bg-[#5A0013] hover:text-white hover:border-[#5A0013] transition-colors inline-flex items-center justify-center"
                              >
                                <Mail className="w-4 h-4 stroke-[1.75]" />
                              </a>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-white/15 space-y-3 text-xs text-[#CBD5E1]">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-semibold text-white">Direct Practice Contact</span>
                      <div className="flex items-center gap-2.5">
                        <a
                          href={`tel:+1${industry.phone.replace(/\D/g, '')}`}
                          aria-label={`Call ${industry.name} Practice`}
                          title="Call"
                          className="w-9 h-9 bg-white/10 border border-white/20 text-[#E292A1] hover:bg-[#5A0013] hover:text-white hover:border-[#5A0013] transition-colors inline-flex items-center justify-center"
                        >
                          <Phone className="w-4 h-4 stroke-[1.75]" />
                        </a>
                        <a
                          href={`mailto:${industry.email}`}
                          aria-label={`Email ${industry.name} Practice`}
                          title="Send email"
                          className="w-9 h-9 bg-white/10 border border-white/20 text-[#E292A1] hover:bg-[#5A0013] hover:text-white hover:border-[#5A0013] transition-colors inline-flex items-center justify-center"
                        >
                          <Mail className="w-4 h-4 stroke-[1.75]" />
                        </a>
                      </div>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <MapPin className="w-4 h-4 text-[#E292A1] stroke-[1.75] shrink-0" />
                      <span>Nationwide Hubs & Global Partner Network</span>
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      onClick={() => onNavigate('contact-us', industry.id)}
                      className="w-full py-3.5 bg-[#5A0013] text-white text-[13px] font-semibold uppercase tracking-[0.08em] hover:bg-[#7A001A] cursor-pointer text-center inline-flex items-center justify-center gap-2 wbp-btn-sheen"
                    >
                      <PhoneCall className="w-4 h-4 stroke-[1.75]" />
                      <span>Initiate Practice Consultation</span>
                    </button>
                  </div>
                </div>
              </div>

              <ArchitecturalFrame accent="maroon">
                <div className="relative aspect-[16/9] overflow-hidden bg-[#F1E9E6]">
                  <SafeImage
                    src={industry.image}
                    alt={industry.name}
                    fallbackTitle={industry.name}
                    aspectRatioClass="h-full w-full"
                    className="w-full h-full object-cover"
                  />
                </div>
              </ArchitecturalFrame>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 3. PROFESSIONALS WE PLACE */}
      <section className="py-24 sm:py-32 bg-[#5A0013] text-white relative overflow-hidden">
        <MaroonSectionPattern />
        <BridgeCableBackdrop variant="onMaroon" align="left" className="opacity-50" />

        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 relative z-10">
          <ScrollReveal variant="up" className="max-w-3xl mb-14 space-y-4">
            <div className="inline-flex items-center gap-3">
              <span className="h-[1.5px] w-8 bg-[#E292A1]" />
              <span className="text-[11px] sm:text-xs font-semibold tracking-[0.16em] text-[#E292A1] uppercase">
                Talent Matrix
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.015em] text-white leading-[1.15]">
              PROFESSIONALS WE PLACE IN {industry.name.toUpperCase()}
            </h2>
            <p className="text-base sm:text-lg text-white/85 leading-[1.7]">
              WorldBridge Partners specializes in recruiting mid-to-senior level management, executive directors, and C-suite leadership across critical operational and functional domains.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-5">
            {industry.professionalsWePlace.map((role, idx) => (
              <ScrollReveal
                key={idx}
                variant="up"
                delay={(idx % 4) * 60}
              >
                <div className="pt-4 border-t border-white/25 hover:border-[#E292A1] transition-colors flex items-start gap-3">
                  <Briefcase className="w-4 h-4 text-[#E292A1] stroke-[1.75] shrink-0 mt-1" />
                  <span className="text-sm sm:text-base font-medium text-white leading-[1.45]">
                    {role}
                  </span>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal variant="up" delay={120} className="mt-16 bg-[#0A0646] text-white p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden border-t-[3px] border-[#E292A1]">
            <div className="hidden lg:block absolute right-56 -top-12 opacity-35">
              <GlobalMeridianGraphic variant="onNavy" size="md" />
            </div>
            <div className="relative z-10">
              <h4 className="font-display text-xl sm:text-2xl font-semibold text-white">
                Looking for a Specific Role in {industry.name}?
              </h4>
              <p className="text-sm sm:text-base text-[#CBD5E1] mt-2 leading-[1.6]">
                Our consultants actively map talent in this sector. Share your criteria to review qualified candidate profiles.
              </p>
            </div>
            <button
              onClick={() => onNavigate('contact-us', industry.id)}
              className="relative z-10 px-7 py-3.5 bg-white text-[#5A0013] text-[13px] font-semibold uppercase tracking-[0.08em] hover:bg-[#FAF8F6] whitespace-nowrap shrink-0 cursor-pointer wbp-btn-sheen"
            >
              Start Search Mandate
            </button>
          </ScrollReveal>
        </div>
      </section>

      {/* 4. THE WORLDBRIDGE WAY SECTION */}
      <section className="py-24 sm:py-32 bg-white text-[#1D1D20] border-b border-[#E5E7EB] relative overflow-hidden">
        <WhiteSectionPattern />

        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 relative z-10">
          <ScrollReveal variant="up" className="max-w-3xl mb-16 space-y-4">
            <div className="inline-flex items-center gap-3">
              <span className="h-[1.5px] w-8 bg-[#5A0013]" />
              <span className="text-[11px] sm:text-xs font-semibold tracking-[0.16em] text-[#5A0013] uppercase">
                Methodology
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.015em] text-[#0A0646] leading-[1.15]">
              THE WORLDBRIDGE WAY FOR {industry.name.toUpperCase()}
            </h2>
            <p className="text-base sm:text-lg text-[#555555] leading-[1.7]">
              How our structured 360-degree executive recruitment methodology is tailored specifically to the nuances of the {industry.name} sector.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
            {industry.worldBridgeWayPoints.map((point, idx) => (
              <ScrollReveal
                key={idx}
                variant="up"
                delay={idx * 90}
              >
                <article className="pt-8 border-t-2 border-[#5A0013] p-6 bg-[#FAF8F6]/70 hover:bg-white space-y-4 h-full wbp-card-lift">
                  <span className="block font-display text-3xl font-semibold text-[#5A0013] tabular-nums">
                    0{idx + 1}
                  </span>
                  <h3 className="font-display text-2xl font-semibold text-[#0A0646] leading-[1.25]">
                    {point.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#555555] leading-[1.7] font-normal">
                    {point.desc}
                  </p>
                </article>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal variant="up" className="mt-20 pt-10 border-t border-[#E5E7EB]">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-2.5">
                <Compass className="w-4 h-4 text-[#5A0013]" />
                <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0A0646]">
                  Explore Other WorldBridge Industry Sectors ({otherIndustries.length})
                </h4>
              </div>
              <button
                onClick={() => onNavigate('industries')}
                className="text-xs font-semibold uppercase tracking-[0.1em] text-[#5A0013] hover:underline cursor-pointer"
              >
                View All Industries →
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-6 gap-y-4">
              {otherIndustries.map((other) => (
                <button
                  key={other.id}
                  onClick={() => onNavigate(`industries/${other.id}` as PageId)}
                  className="pt-3 border-t border-[#E5E7EB] hover:border-[#5A0013] text-left transition-colors cursor-pointer group"
                >
                  <span className="font-display text-sm font-semibold text-[#0A0646] group-hover:text-[#5A0013] line-clamp-1 block transition-colors">
                    {other.name}
                  </span>
                  <span className="text-[11px] text-[#5A0013] group-hover:underline flex items-center gap-1 mt-1 font-medium">
                    <span>Explore</span>
                    <ArrowRight className="w-3 h-3 stroke-[1.75]" />
                  </span>
                </button>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};
