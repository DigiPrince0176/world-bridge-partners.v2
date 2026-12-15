import React from 'react';
import { PageId } from '../../types';
import { Mail, ArrowRight } from 'lucide-react';
import { ScrollReveal } from '../common/ScrollReveal';
import { BridgeCableBackdrop } from '../common/ArchitecturalGraphics';
import footerLogo from '../../../footer logo.png';

interface FooterProps {
  onNavigate: (page: PageId, anchor?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#3C3C3C] text-white border-t border-white/10 relative overflow-hidden">
      <div className="h-[3px] w-full bg-[#5A0013]" />
      <BridgeCableBackdrop variant="onMaroon" align="right" className="opacity-20" />
      {/* Main Footer Container */}
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 pt-9 sm:pt-10 pb-7 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 md:gap-9 lg:gap-12 items-start">
          {/* Brand & Mission Column */}
          <ScrollReveal variant="up" delay={0} className="md:col-span-2 lg:col-span-5 space-y-4">
            <div className="flex items-center">
              <a
                href="https://worldbridgepartners.com/"
                data-route="/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('home');
                }}
                className="inline-flex items-center cursor-pointer"
                title="WorldBridge Partners"
              >
                <img
                  src={footerLogo}
                  alt="WorldBridge Partners"
                  className="h-11 sm:h-12 w-auto object-contain"
                />
              </a>
            </div>

            <p className="font-display text-lg sm:text-xl text-white font-medium leading-[1.35] max-w-md">
              WBP executive recruiters help talented people around the world achieve their goals.
            </p>

            <p className="text-sm text-white/80 leading-[1.6] max-w-md font-normal">
              Connecting dynamic organizations with extraordinary leadership talent through specialized industry practices, a proven 360-degree process, and consultative hiring solutions.
            </p>

            {/* Social & Contact Buttons */}
            <div className="pt-1 flex flex-wrap items-center gap-4">
              <a
                href="https://www.linkedin.com/company/worldbridge-partners/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center transition-all duration-200 hover:scale-110 hover:opacity-90"
                aria-label="WorldBridge Partners on LinkedIn"
              >
                <img
                  src="https://worldbridgepartners.com/wp-content/uploads/2026/10/Untitled-design-26.png"
                  alt="LinkedIn"
                  className="w-9 h-9 object-contain"
                />
              </a>
              <a
                href="https://worldbridgepartners.com/contact-us/"
                data-route="/contact-us"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('contact-us');
                }}
                className="inline-flex items-center gap-2.5 px-4 py-2.5 bg-[#5A0013] hover:bg-[#5A0013]/90 text-[13px] font-semibold text-white tracking-[0.06em] uppercase transition-all duration-200 border border-white/25 hover:-translate-y-0.5 cursor-pointer group"
              >
                <Mail className="w-4 h-4 text-white stroke-[1.75]" />
                <span>Contact Practice Leads</span>
              </a>
            </div>
          </ScrollReveal>

          {/* Quick Navigation Links Column */}
          <ScrollReveal variant="up" delay={60} className="lg:col-span-3 space-y-3.5">
            <h4 className="text-[11px] font-semibold tracking-[0.14em] text-white/90 uppercase border-b border-white/15 pb-2.5">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-sm font-medium">
              <li>
                <a
                  href="https://worldbridgepartners.com/"
                  data-route="/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('home');
                  }}
                  className="hover:text-[#E292A1] transition-colors text-white/90 flex items-center gap-2 group cursor-pointer"
                >
                  <ArrowRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-[#E292A1] stroke-[1.75]" />
                  <span>Home</span>
                </a>
              </li>
              <li>
                <a
                  href="https://worldbridgepartners.com/services/"
                  data-route="/services"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('services');
                  }}
                  className="hover:text-[#E292A1] transition-colors text-white/90 flex items-center gap-2 group cursor-pointer"
                >
                  <ArrowRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-[#E292A1] stroke-[1.75]" />
                  <span>Services</span>
                </a>
              </li>
              <li>
                <a
                  href="https://worldbridgepartners.com/industries/"
                  data-route="/industries"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('industries');
                  }}
                  className="hover:text-[#E292A1] transition-colors text-white/90 flex items-center gap-2 group cursor-pointer"
                >
                  <ArrowRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-[#E292A1] stroke-[1.75]" />
                  <span>Our Industries</span>
                </a>
              </li>
              <li>
                <a
                  href="https://worldbridgepartners.com/about-us/"
                  data-route="/about-us"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('about-us');
                  }}
                  className="hover:text-[#E292A1] transition-colors text-white/90 flex items-center gap-2 group cursor-pointer"
                >
                  <ArrowRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-[#E292A1] stroke-[1.75]" />
                  <span>About Us</span>
                </a>
              </li>
              <li>
                <a
                  href="https://worldbridgepartners.com/about-us/the-worldbridge-advantage/"
                  data-route="/about-us/the-worldbridge-advantage"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('about-us/the-worldbridge-advantage');
                  }}
                  className="hover:text-[#E292A1] transition-colors text-white/90 flex items-center gap-2 group cursor-pointer"
                >
                  <ArrowRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-[#E292A1] stroke-[1.75]" />
                  <span>The WorldBridge Way</span>
                </a>
              </li>
              <li>
                <a
                  href="https://worldbridgepartners.com/join-us/join-worldbridge/"
                  data-route="/join-us"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('join-us');
                  }}
                  className="hover:text-[#E292A1] transition-colors text-white/90 flex items-center gap-2 group cursor-pointer"
                >
                  <ArrowRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-[#E292A1] stroke-[1.75]" />
                  <span>Join Us</span>
                </a>
              </li>
            </ul>
          </ScrollReveal>

          {/* Global Search Practices Column */}
          <ScrollReveal variant="up" delay={120} className="lg:col-span-4 space-y-3.5">
            <h4 className="text-[11px] font-semibold tracking-[0.14em] text-white/90 uppercase border-b border-white/15 pb-2.5">
              Practice Sectors
            </h4>
            <div className="grid grid-cols-2 gap-x-5 gap-y-2 text-xs font-medium text-white/85">
              <button onClick={() => onNavigate('industries/banking')} className="text-left hover:text-white transition-colors cursor-pointer">
                Banking
              </button>
              <button onClick={() => onNavigate('industries/information-technology')} className="text-left hover:text-white transition-colors cursor-pointer">
                Information Technology
              </button>
              <button onClick={() => onNavigate('industries/healthcare-software-services')} className="text-left hover:text-white transition-colors cursor-pointer">
                Healthcare Software
              </button>
              <button onClick={() => onNavigate('industries/manufacturing')} className="text-left hover:text-white transition-colors cursor-pointer">
                Manufacturing
              </button>
              <button onClick={() => onNavigate('industries/insurance')} className="text-left hover:text-white transition-colors cursor-pointer">
                Insurance
              </button>
              <button onClick={() => onNavigate('industries/medtech-life-sciences')} className="text-left hover:text-white transition-colors cursor-pointer">
                MedTech & Life Sciences
              </button>
              <button onClick={() => onNavigate('industries/equipment-leasing-financing')} className="text-left hover:text-white transition-colors cursor-pointer">
                Equipment Leasing
              </button>
              <button onClick={() => onNavigate('industries/wealth-management-investment')} className="text-left hover:text-white transition-colors cursor-pointer">
                Wealth Management
              </button>
              <button onClick={() => onNavigate('industries/food-beverage-dairy-pet-food')} className="text-left hover:text-white transition-colors cursor-pointer">
                Food & Beverage CPG
              </button>
              <button onClick={() => onNavigate('industries/legal')} className="text-left hover:text-white transition-colors cursor-pointer">
                Legal Search
              </button>
              <button onClick={() => onNavigate('industries/steel-metals-oil-gas')} className="text-left hover:text-white transition-colors cursor-pointer">
                Steel & Energy
              </button>
              <button onClick={() => onNavigate('services/it-contract-staffing')} className="text-left hover:text-white transition-colors cursor-pointer">
                IT Contract Staffing
              </button>
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="bg-[#3C3C3C] border-t border-white/15 py-3.5 relative z-10">
        <ScrollReveal variant="fade" delay={40} className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 flex flex-col sm:flex-row items-center justify-between text-xs text-white/85 font-medium gap-3">
          <p className="tracking-wide text-center sm:text-left">
            © COPYRIGHT 2026 - WORLDBRIDGE PARTNERS,LLC (WBP). ALL RIGHTS RESERVED.
          </p>
          <div className="flex items-center space-x-6">
            <a
              href="https://worldbridgepartners.com/privacy-policy/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="https://worldbridgepartners.com/contact-us/"
              data-route="/contact-us"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('contact-us');
              }}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Inquiries & Practice Offices
            </a>
          </div>
        </ScrollReveal>
      </div>
    </footer>
  );
};
