import React from 'react';
import { PageId } from '../../types';
import { SafeImage } from '../common/SafeImage';
import { SplitHero } from '../common/SplitHero';
import { ScrollReveal } from '../common/ScrollReveal';
import { EditorialCtaBanner } from '../common/EditorialCtaBanner';
import { PEOPLE_PORTRAITS } from '../../data/peoplePortraits';
import {
  ArchitecturalFrame,
  BridgeCableBackdrop,
  GlobalMeridianGraphic,
  MaroonSectionPattern,
  WhiteSectionPattern,
} from '../common/ArchitecturalGraphics';
import {
  ChevronRight,
  ExternalLink,
  Phone,
  Mail,
  Clock,
  FileText,
  Lock,
  Server,
  LineChart,
  Zap,
} from 'lucide-react';

interface ITContractStaffingPageProps {
  onNavigate: (page: PageId, anchor?: string) => void;
}

export const ITContractStaffingPage: React.FC<ITContractStaffingPageProps> = ({ onNavigate }) => {
  const getRoleIcon = (title: string) => {
    switch (title) {
      case 'Project Manager':
        return <Clock className="w-5 h-5 text-[#E292A1] stroke-[1.75]" />;
      case 'IT/Business Analyst':
        return <FileText className="w-5 h-5 text-[#E292A1] stroke-[1.75]" />;
      case 'Cybersecurity Specialist':
        return <Lock className="w-5 h-5 text-[#E292A1] stroke-[1.75]" />;
      case 'System Administrator':
        return <Server className="w-5 h-5 text-[#E292A1] stroke-[1.75]" />;
      case 'Data Analyst':
        return <LineChart className="w-5 h-5 text-[#E292A1] stroke-[1.75]" />;
      default:
        return <Zap className="w-5 h-5 text-[#E292A1] stroke-[1.75]" />;
    }
  };

  return (
    <div className="flex flex-col bg-white">
      {/* 1. HERO SECTION */}
      <SplitHero
        imageSrc="https://worldbridgepartners.com/wp-content/uploads/2025/05/IT-Contract-Staffing.jpg"
        imageAlt="IT Contract Staffing"
        fallbackTitle="WorldBridge Partners - IT Contract Staffing"
        eyebrow="On-Demand Technical Solutions"
        title="Leverage our expertise in multiple industries"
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
              onClick={() => onNavigate('services')}
              className="hover:underline cursor-pointer text-white/85 hover:text-white"
            >
              Services
            </button>
            <ChevronRight className="w-3.5 h-3.5 stroke-[2] text-white/60" />
            <span className="text-white">IT Contract Staffing</span>
          </div>
        }
      >
        <div className="flex flex-wrap items-center gap-4 pt-2">
          <a
            href="#profile"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('profile')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="px-7 py-3.5 bg-white text-[#5A0013] text-[13px] font-bold uppercase tracking-[0.07em] hover:bg-[#FAF8F6] inline-flex items-center gap-2.5 cursor-pointer border border-white wbp-btn-sheen"
          >
            <span>Connect With Practice Leadership</span>
            <ChevronRight className="w-4 h-4 stroke-[2]" />
          </a>
        </div>
      </SplitHero>

      {/* 2. PROFILE & MANHATTAN BRIDGE IMAGE SECTION (WHITE) */}
      <section id="profile" className="py-24 sm:py-32 bg-white text-[#1D1D20] border-b border-[#E5E7EB] relative overflow-hidden">
        <WhiteSectionPattern />

        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Column: Michael Hendricks Editorial Showcase */}
            <ScrollReveal variant="left" className="lg:col-span-6 space-y-8">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-3">
                  <span className="h-[1.5px] w-8 bg-[#5A0013]" />
                  <span className="text-[11px] sm:text-xs font-semibold tracking-[0.16em] text-[#5A0013] uppercase">
                    Practice Leadership
                  </span>
                </div>

                <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.015em] text-[#0A0646] leading-[1.15]">
                  IT Contract Staffing
                </h2>
              </div>

              <div className="bg-[#FAF8F6] border-t-[3px] border-[#5A0013] p-6 sm:p-8 flex flex-col sm:flex-row items-center sm:items-start gap-7 wbp-card-lift shadow-[0_18px_45px_-16px_rgba(10,6,70,0.12)]">
                <div className="w-36 h-36 sm:w-44 sm:h-44 shrink-0 overflow-hidden bg-white group">
                  <SafeImage
                    src={PEOPLE_PORTRAITS.michaelHendricks}
                    alt="Michael Hendricks"
                    fallbackTitle="Michael Hendricks"
                    aspectRatioClass="h-full w-full"
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                <div className="flex-1 text-center sm:text-left space-y-3">
                  <a
                    href="https://www.worldbridgepartners.com/team/michael-hendricks/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-display text-2xl sm:text-[28px] font-semibold text-[#0A0646] hover:text-[#5A0013] transition-colors inline-flex items-center gap-2"
                  >
                    <span>Michael Hendricks</span>
                    <ExternalLink className="w-4 h-4 stroke-[1.75] text-[#5A0013]" />
                  </a>

                  <div className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5A0013]">
                    Founding VP of Client Solutions
                  </div>

                  <div className="pt-4 border-t border-[#E5E7EB] flex items-center justify-center sm:justify-start gap-3">
                    <a
                      href="tel:+13017680393"
                      aria-label="Call Michael Hendricks"
                      title="Call"
                      className="w-11 h-11 bg-white border border-[#E5E7EB] text-[#5A0013] hover:bg-[#5A0013] hover:text-white hover:border-[#5A0013] transition-all duration-200 hover:-translate-y-0.5 inline-flex items-center justify-center"
                    >
                      <Phone className="w-4 h-4 stroke-[1.75]" />
                    </a>
                    <a
                      href="mailto:michael.hendricks@clapself.com"
                      aria-label="Email Michael Hendricks"
                      title="Send email"
                      className="w-11 h-11 bg-white border border-[#E5E7EB] text-[#5A0013] hover:bg-[#5A0013] hover:text-white hover:border-[#5A0013] transition-all duration-200 hover:-translate-y-0.5 inline-flex items-center justify-center"
                    >
                      <Mail className="w-4 h-4 stroke-[1.75]" />
                    </a>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Right Column: Layered Manhattan Bridge Photograph */}
            <ScrollReveal variant="right" delay={100} className="lg:col-span-6">
              <ArchitecturalFrame accent="navy">
                <div className="group relative overflow-hidden bg-[#F1E9E6] aspect-[16/10] shadow-[0_24px_60px_-15px_rgba(10,6,70,0.16)]">
                  <div className="w-full h-full transform group-hover:scale-[1.03] transition-transform duration-700 ease-out">
                    <SafeImage
                      src="https://worldbridgepartners.com/wp-content/uploads/2024/11/manhattan-bridge.jpg"
                      alt="Manhattan Bridge"
                      fallbackTitle="WorldBridge Partners Manhattan Bridge"
                      aspectRatioClass="h-full w-full"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 h-[3px] bg-[#5A0013]" />
                </div>
              </ArchitecturalFrame>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 3. CLIENT-FOCUSED SOLUTIONS & ROLES WE FOCUS ON (MAROON) */}
      <section className="py-24 sm:py-32 bg-[#5A0013] text-white relative overflow-hidden">
        <MaroonSectionPattern />
        <BridgeCableBackdrop variant="onMaroon" align="left" className="opacity-55" />

        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 relative z-10">
          <ScrollReveal variant="up" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 pb-10 border-b border-white/20">
            <div className="lg:col-span-6 space-y-4">
              <div className="inline-flex items-center gap-3">
                <span className="h-[1.5px] w-8 bg-[#E292A1]" />
                <span className="text-[11px] sm:text-xs font-semibold tracking-[0.16em] text-white/90 uppercase">
                  Agile Staffing
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.015em] text-white leading-[1.15]">
                Client-focused solutions IT Contract Staffing
              </h2>
            </div>

            <div className="lg:col-span-6 space-y-3 text-base sm:text-lg text-white/85 leading-[1.7] font-normal">
              <p>
                Businesses often require high-caliber talent for short-term needs, such as rapid growth, executive exits, crises, or specialized projects. We deliver immediate, cost-effective solutions to keep your business moving forward.
              </p>
              <p className="font-semibold text-white">
                We focus on IT Contract leaders from executive to mid-level:
              </p>
            </div>
          </ScrollReveal>

          {/* 5 Roles Focus Columns */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 xl:gap-8">
            {[
              'Project Manager',
              'IT/Business Analyst',
              'Cybersecurity Specialist',
              'System Administrator',
              'Data Analyst',
            ].map((role, idx) => (
              <ScrollReveal
                key={idx}
                variant="up"
                delay={idx * 70}
              >
                <div className="group border-t border-white/25 hover:border-[#E292A1] pt-6 p-5 bg-white/[0.03] hover:bg-white/[0.08] transition-all duration-300 space-y-4 h-full">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-2xl font-semibold text-[#E292A1] tabular-nums">
                      0{idx + 1}
                    </span>
                    <div className="transform group-hover:scale-110 transition-transform duration-300">
                      {getRoleIcon(role)}
                    </div>
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-white leading-[1.3]">
                    {role}
                  </h3>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHY CONTRACT STAFFING? & CLOSING PARAGRAPH (WHITE) */}
      <section className="py-24 sm:py-32 bg-white text-[#1D1D20] border-b border-[#E5E7EB] relative overflow-hidden">
        <WhiteSectionPattern />

        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
            <ScrollReveal variant="left" className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-3">
                <span className="h-[1.5px] w-8 bg-[#5A0013]" />
                <span className="text-[11px] sm:text-xs font-semibold tracking-[0.16em] text-[#5A0013] uppercase">
                  Strategic Drivers
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.015em] text-[#0A0646] leading-[1.15]">
                Why Contract Staffing?
              </h2>
            </ScrollReveal>

            <ScrollReveal variant="right" delay={100} className="lg:col-span-7 border-t border-[#E5E7EB]">
              {[
                'Rapid organizational growth',
                'Investor requirements',
                'Sudden executive/leadership exits',
                'Unforeseen crises or changes',
                'Short-term projects requiring specialized expertise',
              ].map((reason, idx) => (
                <div
                  key={idx}
                  className="group flex items-baseline gap-6 sm:gap-8 py-5 border-b border-[#E5E7EB] hover:bg-[#FAF8F6] px-4 -mx-4 transition-colors"
                >
                  <span className="font-display text-2xl font-semibold text-[#5A0013] tabular-nums shrink-0">
                    0{idx + 1}
                  </span>
                  <h3 className="text-base sm:text-xl font-medium text-[#0A0646] group-hover:text-[#5A0013] transition-colors leading-[1.4]">
                    {reason}
                  </h3>
                </div>
              ))}
            </ScrollReveal>
          </div>

          {/* Closing Paragraph Statement */}
          <ScrollReveal variant="up" delay={100} className="mt-16 sm:mt-20 bg-[#0A0646] text-white p-8 sm:p-12 lg:p-14 relative overflow-hidden border-t-[3px] border-[#E292A1]">
            <div className="hidden md:block absolute -right-10 -top-10 opacity-40">
              <GlobalMeridianGraphic variant="onNavy" size="md" />
            </div>
            <div className="max-w-4xl space-y-4 relative z-10">
              <span className="h-[1.5px] w-10 bg-[#E292A1] block" />
              <p className="font-display text-xl sm:text-2xl lg:text-[28px] text-white font-medium leading-[1.5]">
                Trust our interim search process to deliver timely, top-tier talent to keep your business moving forward seamlessly.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 5. CALL-TO-ACTION SECTION */}
      <EditorialCtaBanner onNavigate={onNavigate} />
    </div>
  );
};
