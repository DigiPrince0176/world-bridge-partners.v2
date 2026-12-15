/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { PageId } from './types';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { HomePage } from './components/pages/HomePage';
import { ServicesPage } from './components/pages/ServicesPage';
import { ExecutiveRecruitingPage } from './components/pages/ExecutiveRecruitingPage';
import { ITContractStaffingPage } from './components/pages/ITContractStaffingPage';
import { IndustriesPage } from './components/pages/IndustriesPage';
import { IndustryDetailPage } from './components/pages/IndustryDetailPage';
import { JoinUsPage } from './components/pages/JoinUsPage';
import { JoinUsForRecruiterPage } from './components/pages/JoinUsForRecruiterPage';
import { JoinUsForCandidatePage } from './components/pages/JoinUsForCandidatePage';
import { AboutUsPage } from './components/pages/AboutUsPage';
import { AboutUsFunctionalExpertisePage } from './components/pages/AboutUsFunctionalExpertisePage';
import { AboutUsTheWorldBridgeAdvantagePage } from './components/pages/AboutUsTheWorldBridgeAdvantagePage';
import { AboutUsLeadershipTeamPage } from './components/pages/AboutUsLeadershipTeamPage';
import { AboutUsAffiliatePartnersPage } from './components/pages/AboutUsAffiliatePartnersPage';
import { AboutUsOurConsultantsPage } from './components/pages/AboutUsOurConsultantsPage';
import { AboutUsVisionAndValuesPage } from './components/pages/AboutUsVisionAndValuesPage';
import { ContactUsPage } from './components/pages/ContactUsPage';
import { SearchModal } from './components/common/SearchModal';
import { motion, MotionConfig } from 'motion/react';

const VALID_PAGES: PageId[] = [
  'home',
  'services',
  'services/executive-recruiting',
  'services/it-contract-staffing',
  'industries',
  'industries/banking',
  'industries/equipment-leasing-financing',
  'industries/food-beverage-dairy-pet-food',
  'industries/healthcare-software-services',
  'industries/information-technology',
  'industries/insurance',
  'industries/legal',
  'industries/manufacturing',
  'industries/medtech-life-sciences',
  'industries/steel-metals-oil-gas',
  'industries/wealth-management-investment',
  'join-us',
  'join-us/for-recruiter',
  'join-us/for-candidate',
  'about-us',
  'about-us/functional-expertise',
  'about-us/the-worldbridge-advantage',
  'about-us/leadership-team',
  'about-us/affiliate-partners',
  'about-us/our-consultants',
  'about-us/vision-and-values',
  'contact-us',
];

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [currentAnchor, setCurrentAnchor] = useState<string | undefined>(undefined);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Parse location from window.location.hash or window.location.pathname
  const parseCurrentLocation = useCallback((): { page: PageId; anchor?: string } => {
    // Check hash first (e.g., #services/executive-recruiting or #join-us/for-recruiter/)
    const rawHash = window.location.hash.replace(/^#\/?/, '').replace(/\/$/, '').trim();
    // Check pathname (e.g., /services/executive-recruiting or /industries/banking)
    const rawPath = window.location.pathname.replace(/^\//, '').replace(/\/$/, '').trim();

    const candidate = rawHash || rawPath;

    if (!candidate || candidate === 'home') {
      return { page: 'home' };
    }

    // Direct match against known PageId
    if (VALID_PAGES.includes(candidate as PageId)) {
      return { page: candidate as PageId };
    }

    // Handle compound paths like "industries/banking" or "about-us/advantage"
    const parts = candidate.split('/');
    if (parts.length >= 2) {
      const twoSegment = `${parts[0]}/${parts[1]}` as PageId;
      if (VALID_PAGES.includes(twoSegment)) {
        return { page: twoSegment, anchor: parts[2] || undefined };
      }
      const firstSegment = parts[0] as PageId;
      if (VALID_PAGES.includes(firstSegment)) {
        return { page: firstSegment, anchor: parts.slice(1).join('/') };
      }
    }

    // Single segment fallback check
    if (VALID_PAGES.includes(parts[0] as PageId)) {
      return { page: parts[0] as PageId };
    }

    return { page: 'home' };
  }, []);

  // Sync state on mount, hash change, and browser back/forward (popstate)
  useEffect(() => {
    const syncRoute = () => {
      const { page, anchor } = parseCurrentLocation();
      setCurrentPage(page);
      setCurrentAnchor(anchor);
    };

    syncRoute();

    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);

    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
    };
  }, [parseCurrentLocation]);

  // Update dynamic document title based on active page
  useEffect(() => {
    const titles: Record<string, string> = {
      'home': 'WorldBridge Partners | Global Executive Search & Advisory',
      'services': 'Services | WorldBridge Partners',
      'services/executive-recruiting': 'Executive Recruiting | WorldBridge Partners',
      'services/it-contract-staffing': 'IT Contract Staffing | WorldBridge Partners',
      'industries': 'Our Industries | WorldBridge Partners',
      'industries/banking': 'Banking Practice | WorldBridge Partners',
      'industries/equipment-leasing-financing': 'Equipment Leasing & Finance | WorldBridge Partners',
      'industries/food-beverage-dairy-pet-food': 'Food, Beverage & Pet Food Practice | WorldBridge Partners',
      'industries/healthcare-software-services': 'Healthcare Software & Services | WorldBridge Partners',
      'industries/information-technology': 'Information Technology Practice | WorldBridge Partners',
      'industries/insurance': 'Insurance Practice | WorldBridge Partners',
      'industries/legal': 'Legal Search Practice | WorldBridge Partners',
      'industries/manufacturing': 'Manufacturing Practice | WorldBridge Partners',
      'industries/medtech-life-sciences': 'MedTech & Life Sciences | WorldBridge Partners',
      'industries/steel-metals-oil-gas': 'Steel, Metals, Oil & Gas Practice | WorldBridge Partners',
      'industries/wealth-management-investment': 'Wealth Management & Investment | WorldBridge Partners',
      'join-us': 'Join Us | WorldBridge Partners',
      'join-us/for-recruiter': 'For Recruiter | Join WorldBridge Partners',
      'join-us/for-candidate': 'For Candidate | Join WorldBridge Partners',
      'about-us': 'About Us | WorldBridge Partners',
      'about-us/functional-expertise': 'Functional Expertise | WorldBridge Partners',
      'about-us/the-worldbridge-advantage': 'The WorldBridge Way | WorldBridge Partners',
      'about-us/leadership-team': 'Leadership Team | WorldBridge Partners',
      'about-us/affiliate-partners': 'Affiliate Partners | WorldBridge Partners',
      'about-us/our-consultants': 'Our Consultants | WorldBridge Partners',
      'about-us/vision-and-values': 'Vision and Values | WorldBridge Partners',
      'contact-us': 'Contact Us | WorldBridge Partners',
    };

    document.title = titles[currentPage] || 'WorldBridge Partners | Executive Search';
  }, [currentPage]);

  const navigateTo = (page: PageId, anchor?: string) => {
    setCurrentPage(page);
    setCurrentAnchor(anchor);

    // Format new URL representation (sync both pushState and hash for SPA compatibility)
    const targetPath = page === 'home' ? '/' : `/${page}`;
    const targetHash = anchor ? `#${anchor}` : '';

    try {
      window.history.pushState({ page, anchor }, '', targetHash ? `${targetPath}${targetHash}` : targetPath);
    } catch {
      window.location.hash = anchor ? `#${page}/${anchor}` : `#${page}`;
    }

    // Smooth scroll handling
    if (anchor) {
      setTimeout(() => {
        const el = document.getElementById(anchor);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#5A0013] text-white antialiased font-['Public_Sans',system-ui,-apple-system,'Segoe_UI',sans-serif]">
        {/* Header matching screenshot reference: logo left, navigation right, thin horizontal divider */}
        <Header
          currentPage={currentPage}
          onNavigate={navigateTo}
          onOpenSearch={() => setIsSearchOpen(true)}
        />

        {/* Main Page Content with Smooth Transition */}
        <main className="flex-1">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
          >
          {currentPage === 'home' && <HomePage onNavigate={navigateTo} />}
          {currentPage === 'services' && <ServicesPage onNavigate={navigateTo} />}
          {currentPage === 'services/executive-recruiting' && (
            <ExecutiveRecruitingPage onNavigate={navigateTo} />
          )}
          {currentPage === 'services/it-contract-staffing' && (
            <ITContractStaffingPage onNavigate={navigateTo} />
          )}
          {currentPage === 'industries' && (
            <IndustriesPage onNavigate={navigateTo} targetAnchor={currentAnchor} />
          )}
          {currentPage.startsWith('industries/') && (
            <IndustryDetailPage
              slug={currentPage.replace('industries/', '')}
              onNavigate={navigateTo}
            />
          )}
          {currentPage === 'join-us' && <JoinUsPage onNavigate={navigateTo} />}
          {currentPage === 'join-us/for-recruiter' && (
            <JoinUsForRecruiterPage onNavigate={navigateTo} />
          )}
          {currentPage === 'join-us/for-candidate' && (
            <JoinUsForCandidatePage onNavigate={navigateTo} />
          )}
          {currentPage === 'about-us' && <AboutUsPage onNavigate={navigateTo} />}
          {currentPage === 'about-us/functional-expertise' && (
            <AboutUsFunctionalExpertisePage onNavigate={navigateTo} />
          )}
          {currentPage === 'about-us/the-worldbridge-advantage' && (
            <AboutUsTheWorldBridgeAdvantagePage onNavigate={navigateTo} />
          )}
          {currentPage === 'about-us/leadership-team' && (
            <AboutUsLeadershipTeamPage onNavigate={navigateTo} />
          )}
          {currentPage === 'about-us/affiliate-partners' && (
            <AboutUsAffiliatePartnersPage onNavigate={navigateTo} />
          )}
          {currentPage === 'about-us/our-consultants' && (
            <AboutUsOurConsultantsPage onNavigate={navigateTo} />
          )}
          {currentPage === 'about-us/vision-and-values' && (
            <AboutUsVisionAndValuesPage onNavigate={navigateTo} />
          )}
          {currentPage === 'contact-us' && (
            <ContactUsPage onNavigate={navigateTo} targetIndustryId={currentAnchor} />
          )}
        </motion.div>
      </main>

      {/* Consistent Enterprise Footer */}
      <Footer onNavigate={navigateTo} />

      {/* Global Practice & Role Search Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onNavigate={navigateTo}
      />
      </div>
    </MotionConfig>
  );
}
