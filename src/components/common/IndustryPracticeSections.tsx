import React from 'react';
import { SafeImage } from './SafeImage';
import { ScrollReveal } from './ScrollReveal';
import {
  ArchitecturalFrame,
  BridgeCableBackdrop,
  GlobalMeridianGraphic,
  MaroonSectionPattern,
  WhiteSectionPattern,
} from './ArchitecturalGraphics';
import { CheckCircle2, ExternalLink, Mail, Phone } from 'lucide-react';

export interface PracticeLeaderCardData {
  name: string;
  profileLink: string;
  image: string;
  phoneHref: string;
  phoneAriaLabel: string;
  emailHref: string;
  emailAriaLabel: string;
}

export interface PracticeTeamMemberData {
  name: string;
  designation: string;
  profileLink: string;
  image: string;
}

interface IndustryManagingPartnerSplitProps {
  sectionTitle: string;
  roleLabel: string;
  industryLabel: string;
  leaders: PracticeLeaderCardData[];
  imageSrc: string;
  imageAlt: string;
  imageFallbackTitle: string;
  imageClassName?: string;
}

export const IndustryManagingPartnerSplit: React.FC<IndustryManagingPartnerSplitProps> = ({
  sectionTitle,
  roleLabel,
  industryLabel,
  leaders,
  imageSrc,
  imageAlt,
  imageFallbackTitle,
  imageClassName = 'w-full h-full object-cover',
}) => {
  const isMultiple = leaders.length > 1;

  return (
    <section className="py-24 sm:py-32 bg-white text-[#1D1D20] border-b border-[#E5E7EB] relative overflow-hidden">
      <WhiteSectionPattern />

      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Practice Leadership Editorial Showcase */}
          <ScrollReveal variant="left" className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-3">
                <span className="h-[1.5px] w-8 bg-[#5A0013]" />
                <span className="text-[11px] sm:text-xs font-semibold tracking-[0.16em] text-[#5A0013] uppercase">
                  Practice Leadership
                </span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.015em] text-[#0A0646] leading-[1.15]">
                {sectionTitle}
              </h2>
            </div>

            <div className="pt-8 border-t border-[#0A0646]/15 space-y-8">
              <div className={isMultiple ? 'grid grid-cols-1 sm:grid-cols-2 gap-8' : ''}>
                {leaders.map((leader) => (
                  <div
                    key={leader.name}
                    className={`group flex wbp-card-lift p-4 -m-4 bg-white/70 hover:bg-[#FAF8F6] transition-colors ${
                      isMultiple
                        ? 'flex-col items-start gap-5'
                        : 'flex-col sm:flex-row items-center sm:items-start gap-7'
                    }`}
                  >
                    <div
                      className={`relative shrink-0 overflow-hidden bg-[#F1E9E6] ${
                        isMultiple ? 'w-32 h-32 sm:w-36 sm:h-36' : 'w-36 h-36 sm:w-44 sm:h-44'
                      }`}
                    >
                      <div className="w-full h-full transform group-hover:scale-[1.04] transition-transform duration-700 ease-out">
                        <SafeImage
                          src={leader.image}
                          alt={leader.name}
                          fallbackTitle={leader.name}
                          aspectRatioClass="h-full w-full"
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                      <div className="absolute inset-x-0 bottom-0 h-[3px] bg-[#5A0013] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                    </div>

                    <div
                      className={`flex-1 space-y-2.5 ${
                        isMultiple ? 'text-left' : 'text-center sm:text-left'
                      }`}
                    >
                      <a
                        href={leader.profileLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-display text-2xl sm:text-[26px] font-semibold text-[#0A0646] hover:text-[#5A0013] transition-colors inline-flex items-center gap-2 leading-tight"
                      >
                        <span>{leader.name}</span>
                        <ExternalLink className="w-4 h-4 stroke-[1.75] text-[#5A0013] shrink-0" />
                      </a>

                      {!isMultiple && (
                        <>
                          <div className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5A0013]">
                            {roleLabel}
                          </div>
                          <div className="text-xs font-semibold uppercase tracking-[0.12em] text-[#555555]">
                            {industryLabel}
                          </div>
                        </>
                      )}

                      <div
                        className={`pt-4 mt-2 border-t border-[#E5E7EB] flex items-center gap-3 ${
                          isMultiple ? 'justify-start' : 'justify-center sm:justify-start'
                        }`}
                      >
                        <a
                          href={leader.phoneHref}
                          aria-label={leader.phoneAriaLabel}
                          title="Call"
                          className="w-10 h-10 bg-white border border-[#E5E7EB] text-[#5A0013] hover:bg-[#5A0013] hover:text-white hover:border-[#5A0013] transition-all duration-200 hover:-translate-y-0.5 inline-flex items-center justify-center"
                        >
                          <Phone className="w-4 h-4 stroke-[1.75]" />
                        </a>
                        <a
                          href={leader.emailHref}
                          aria-label={leader.emailAriaLabel}
                          title="Send email"
                          className="w-10 h-10 bg-white border border-[#E5E7EB] text-[#5A0013] hover:bg-[#5A0013] hover:text-white hover:border-[#5A0013] transition-all duration-200 hover:-translate-y-0.5 inline-flex items-center justify-center"
                        >
                          <Mail className="w-4 h-4 stroke-[1.75]" />
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {isMultiple && (
                <div className="pt-5 border-t border-[#E5E7EB] flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5A0013]">
                    {roleLabel}
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#555555]">
                    {industryLabel}
                  </span>
                </div>
              )}
            </div>
          </ScrollReveal>

          {/* Right Column: Layered Main Industry Photography */}
          <ScrollReveal variant="right" delay={120} className="lg:col-span-6">
            <ArchitecturalFrame accent="navy">
              <div className="relative overflow-hidden bg-[#F1E9E6] aspect-[16/10] shadow-[0_24px_60px_-15px_rgba(10,6,70,0.18)] group">
                <div className="w-full h-full transform group-hover:scale-[1.03] transition-transform duration-700 ease-out">
                  <SafeImage
                    src={imageSrc}
                    alt={imageAlt}
                    fallbackTitle={imageFallbackTitle}
                    aspectRatioClass="h-full w-full"
                    className={imageClassName}
                  />
                </div>
                <div className="absolute inset-x-0 bottom-0 h-[3px] bg-[#5A0013]" />
              </div>
            </ArchitecturalFrame>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

interface IndustryOverviewParagraph {
  text: string;
  emphasis?: 'semibold' | 'bold';
}

interface IndustryOverviewMaroonSectionProps {
  professionalsSubtitle?: string;
  overviewEyebrow?: string;
  overviewHeading: string;
  paragraphs: IndustryOverviewParagraph[];
  segmentsTitle?: string;
  segments?: string[];
  segmentsColumns?: 2 | 3;
  extraBlockTitle?: string;
  extraBlockParagraph?: string;
  extraLink?: {
    href: string;
    label: string;
  };
}

export const IndustryOverviewMaroonSection: React.FC<IndustryOverviewMaroonSectionProps> = ({
  professionalsSubtitle,
  overviewEyebrow = 'Industry Practice Overview',
  overviewHeading,
  paragraphs,
  segmentsTitle,
  segments,
  segmentsColumns = 3,
  extraBlockTitle,
  extraBlockParagraph,
  extraLink,
}) => {
  const segmentGridCols =
    segmentsColumns === 2
      ? 'grid-cols-1 sm:grid-cols-2'
      : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';

  return (
    <section className="py-24 sm:py-32 bg-[#5A0013] text-white relative overflow-hidden">
      <MaroonSectionPattern />
      <BridgeCableBackdrop variant="onMaroon" align="left" className="opacity-55" />

      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Sticky Editorial Header Column */}
          <ScrollReveal variant="up" className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div className="pb-6 border-b border-white/20 space-y-2.5">
              <h2 className="text-sm sm:text-base font-semibold uppercase tracking-[0.14em] text-[#E292A1]">
                PROFESSIONALS WE PLACE:
              </h2>
              {professionalsSubtitle && (
                <p className="text-sm sm:text-base text-white/90 font-medium leading-[1.6]">
                  {professionalsSubtitle}
                </p>
              )}
            </div>

            <div className="space-y-4">
              <div className="inline-flex items-center gap-3">
                <span className="h-[1.5px] w-8 bg-[#E292A1]" />
                <span className="text-[11px] sm:text-xs font-semibold tracking-[0.16em] text-[#E292A1] uppercase">
                  {overviewEyebrow}
                </span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl lg:text-[40px] font-semibold tracking-[-0.015em] text-white leading-[1.18]">
                {overviewHeading}
              </h2>
            </div>

            <div className="hidden lg:block pt-4">
              <GlobalMeridianGraphic variant="onMaroon" size="sm" className="opacity-75" />
            </div>
          </ScrollReveal>

          {/* Right Editorial Narrative + Segments */}
          <div className="lg:col-span-7 space-y-12">
            <ScrollReveal variant="up" delay={100} className="space-y-5 text-base sm:text-[17px] text-white/90 leading-[1.78] font-normal">
              {paragraphs.map((p, idx) => (
                <p
                  key={idx}
                  className={
                    p.emphasis === 'bold'
                      ? 'font-display font-semibold text-white text-xl sm:text-2xl pt-3 leading-[1.45]'
                      : p.emphasis === 'semibold'
                        ? 'font-semibold text-white text-lg pt-2'
                        : undefined
                  }
                >
                  {p.text}
                </p>
              ))}
            </ScrollReveal>

            {segmentsTitle && segments && segments.length > 0 && (
              <div className="pt-10 border-t border-white/20 space-y-6">
                <ScrollReveal variant="up">
                  <h3 className="text-sm sm:text-base font-semibold uppercase tracking-[0.12em] text-[#E292A1]">
                    {segmentsTitle}
                  </h3>
                </ScrollReveal>

                <div className={`grid ${segmentGridCols} gap-x-8 gap-y-4`}>
                  {segments.map((segment, idx) => (
                    <ScrollReveal key={idx} variant="up" delay={(idx % 3) * 60}>
                      <div className="pt-3.5 border-t border-white/20 hover:border-[#E292A1] transition-colors flex items-start gap-3 text-sm sm:text-[15px] text-white">
                        <CheckCircle2 className="w-4 h-4 text-[#E292A1] stroke-[2] shrink-0 mt-1" />
                        <span className="font-medium leading-relaxed">{segment}</span>
                      </div>
                    </ScrollReveal>
                  ))}
                </div>

                {extraLink && (
                  <ScrollReveal variant="fade" delay={140} className="pt-2">
                    <a
                      href={extraLink.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-white border-b border-white/40 pb-1 hover:border-[#E292A1] hover:text-[#E292A1] transition-colors"
                    >
                      <span>{extraLink.label}</span>
                      <ExternalLink className="w-3.5 h-3.5 stroke-[1.75]" />
                    </a>
                  </ScrollReveal>
                )}
              </div>
            )}

            {extraBlockTitle && extraBlockParagraph && (
              <ScrollReveal variant="up" delay={140}>
                <div className="pt-10 border-t border-white/20 space-y-3">
                  <h3 className="font-display text-2xl sm:text-[26px] font-semibold text-white leading-snug">
                    {extraBlockTitle}
                  </h3>
                  <p className="text-base sm:text-[17px] text-white/90 leading-[1.75] font-normal">
                    {extraBlockParagraph}
                  </p>
                </div>
              </ScrollReveal>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

interface IndustryTeamShowcaseProps {
  teamMembers: PracticeTeamMemberData[];
}

export const IndustryTeamShowcase: React.FC<IndustryTeamShowcaseProps> = ({ teamMembers }) => {
  return (
    <section className="py-24 sm:py-32 bg-white text-[#1D1D20] border-b border-[#E5E7EB] relative overflow-hidden">
      <WhiteSectionPattern />

      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 relative z-10">
        <ScrollReveal variant="up" className="border-b border-[#E5E7EB] pb-6 mb-14 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-3">
              <span className="h-[1.5px] w-8 bg-[#5A0013]" />
              <span className="text-[11px] sm:text-xs font-semibold tracking-[0.16em] text-[#5A0013] uppercase">
                Practice Specialists
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.015em] text-[#0A0646] leading-[1.15]">
              MEET THE TEAM
            </h2>
          </div>

          <span className="text-xs font-semibold text-[#5A0013] uppercase tracking-[0.14em] tabular-nums">
            {teamMembers.length} {teamMembers.length === 1 ? 'Specialist' : 'Specialists'}
          </span>
        </ScrollReveal>

        <div className="flex flex-wrap justify-start gap-x-8 gap-y-12">
          {teamMembers.map((member, idx) => (
            <ScrollReveal
              key={member.name}
              variant="scale"
              delay={(idx % 5) * 70}
              className="w-[calc(50%-16px)] sm:w-[210px] md:w-[225px] lg:w-[235px]"
            >
              <article className="group flex flex-col h-full wbp-card-lift p-2 -m-2 bg-white">
                <a
                  href={member.profileLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block relative aspect-square w-full overflow-hidden bg-[#F1E9E6] mb-5 shadow-xs"
                >
                  <div className="w-full h-full transform group-hover:scale-[1.05] transition-transform duration-700 ease-out">
                    <SafeImage
                      src={member.image}
                      alt={member.name}
                      fallbackTitle={member.name}
                      aspectRatioClass="h-full w-full"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 h-[3px] bg-[#5A0013] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                </a>

                <div className="pb-2.5 border-b border-[#E5E7EB] group-hover:border-[#5A0013] transition-colors duration-300">
                  <a
                    href={member.profileLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-display text-xl font-semibold text-[#0A0646] group-hover:text-[#5A0013] transition-colors inline-flex items-center gap-1.5 leading-snug"
                  >
                    <span>{member.name}</span>
                    <ExternalLink className="w-3.5 h-3.5 stroke-[1.75] text-[#5A0013] shrink-0" />
                  </a>
                </div>

                <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#5A0013] pt-2.5 leading-[1.45]">
                  {member.designation}
                </p>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export const IndustryWorldBridgeWayBand: React.FC = () => {
  const pillars = [
    {
      num: '01',
      title: 'Experience –',
      description:
        'Deep-roots understanding of your industry challenges, client needs and your competition. Our search consultants have successfully completed over 15,000 searches.',
    },
    {
      num: '02',
      title: 'Process –',
      description:
        'Our proven, rigorous 360-degree methodology is tailored to your needs resulting in delivering high-impact professionals that exceed your hiring goals.',
    },
    {
      num: '03',
      title: 'Performance –',
      description:
        'Our specialized approach ensures fast, precise, quality candidates. You will be happy with our performance!',
    },
  ];

  return (
    <section className="py-24 sm:py-32 bg-[#5A0013] text-white relative overflow-hidden">
      <MaroonSectionPattern />
      <BridgeCableBackdrop variant="onMaroon" align="right" className="opacity-65" />

      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 relative z-10">
        <ScrollReveal variant="up" className="max-w-4xl mb-14 space-y-4">
          <div className="inline-flex items-center gap-3">
            <span className="h-[1.5px] w-8 bg-[#E292A1]" />
            <span className="text-[11px] sm:text-xs font-semibold tracking-[0.16em] text-[#E292A1] uppercase">
              Search Methodology
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.015em] text-white leading-[1.15]">
            The WorldBridge Way
          </h2>
          <p className="text-base sm:text-lg text-white/85 leading-[1.7]">
            WorldBridge Partners (WBP) delivers talent in nearly every functional position across 10+ industries:
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
          {pillars.map((pillar, idx) => (
            <ScrollReveal key={pillar.num} variant="up" delay={idx * 90}>
              <article className="group pt-8 border-t border-white/25 hover:border-[#E292A1] transition-colors space-y-4 h-full bg-white/[0.03] hover:bg-white/[0.06] p-6 sm:p-8">
                <div className="flex items-center justify-between">
                  <span className="block font-display text-3xl font-semibold text-[#E292A1] tabular-nums">
                    {pillar.num}
                  </span>
                  <span className="h-[1px] w-12 bg-white/20 group-hover:w-20 group-hover:bg-[#E292A1] transition-all duration-300" />
                </div>
                <h3 className="font-display text-2xl font-semibold text-white leading-[1.25]">
                  {pillar.title}
                </h3>
                <p className="text-sm sm:text-base text-white/85 leading-[1.72] font-normal">
                  {pillar.description}
                </p>
              </article>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal variant="up" delay={120}>
          <div className="mt-16 bg-[#0A0646] text-white p-8 sm:p-12 relative overflow-hidden border-t-[3px] border-[#E292A1]">
            <div className="hidden md:block absolute -right-10 -top-10 opacity-45">
              <GlobalMeridianGraphic variant="onNavy" size="md" />
            </div>
            <p className="font-display text-xl sm:text-2xl text-white font-medium leading-[1.55] max-w-4xl relative z-10">
              Our clients trust our reputation and methodology that provides you with service excellence resulting in access to extraordinary talent. Learn more about how WorldBridge Partners (WBP) can help you.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
