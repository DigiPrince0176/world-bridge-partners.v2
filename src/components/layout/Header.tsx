import React, { useState, useEffect, useRef } from 'react';
import { PageId } from '../../types';
import { Logo } from '../common/Logo';
import { ChevronDown, Menu, X, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  currentPage: PageId;
  onNavigate: (page: PageId, anchor?: string) => void;
  onOpenSearch?: () => void;
}

interface NavSubItem {
  label: string;
  page: PageId;
  anchor?: string;
}

interface NavItem {
  id: PageId;
  label: string;
  hasDropdown: boolean;
  dropdownWidthClass?: string;
  subItems?: NavSubItem[];
}

export const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate, onOpenSearch }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<Record<string, boolean>>({});
  const [isScrolled, setIsScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Monitor scroll for subtle elevation shadow
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleMobileSubmenu = (key: string) => {
    setMobileExpanded((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const navItems: NavItem[] = [
    {
      id: 'home' as PageId,
      label: 'Home',
      hasDropdown: false,
    },
    {
      id: 'services' as PageId,
      label: 'Services',
      hasDropdown: true,
      dropdownWidthClass: 'w-64',
      subItems: [
        { label: 'Executive Recruiting', page: 'services/executive-recruiting' as PageId },
        { label: 'IT Contract Staffing', page: 'services/it-contract-staffing' as PageId },
      ],
    },
    {
      id: 'industries' as PageId,
      label: 'Our Industries',
      hasDropdown: true,
      dropdownWidthClass: 'w-76 sm:w-80',
      subItems: [
        { label: 'Banking', page: 'industries/banking' as PageId },
        { label: 'Equipment Leasing & Financing', page: 'industries/equipment-leasing-financing' as PageId },
        { label: 'Food, Beverage, Dairy & Pet Food', page: 'industries/food-beverage-dairy-pet-food' as PageId },
        { label: 'Healthcare Software & Services', page: 'industries/healthcare-software-services' as PageId },
        { label: 'Information Technology', page: 'industries/information-technology' as PageId },
        { label: 'Insurance', page: 'industries/insurance' as PageId },
        { label: 'Legal', page: 'industries/legal' as PageId },
        { label: 'Manufacturing', page: 'industries/manufacturing' as PageId },
        { label: 'MedTech & Life Sciences', page: 'industries/medtech-life-sciences' as PageId },
        { label: 'Steel, Metals, Oil & Gas', page: 'industries/steel-metals-oil-gas' as PageId },
        { label: 'Wealth Management & Investment', page: 'industries/wealth-management-investment' as PageId },
      ],
    },
    {
      id: 'join-us' as PageId,
      label: 'Join Us',
      hasDropdown: true,
      dropdownWidthClass: 'w-60',
      subItems: [
        { label: 'For Recruiter', page: 'join-us/for-recruiter' as PageId },
        { label: 'For Candidate', page: 'join-us/for-candidate' as PageId },
      ],
    },
    {
      id: 'about-us' as PageId,
      label: 'About Us',
      hasDropdown: true,
      dropdownWidthClass: 'w-72',
      subItems: [
        { label: 'Overview', page: 'about-us' as PageId },
        { label: 'Functional Expertise', page: 'about-us/functional-expertise' as PageId },
        { label: 'The WorldBridge Way', page: 'about-us/the-worldbridge-advantage' as PageId },
        { label: 'Leadership Team', page: 'about-us/leadership-team' as PageId },
        { label: 'Affiliate Partners', page: 'about-us/affiliate-partners' as PageId },
        { label: 'Our Consultants', page: 'about-us/our-consultants' as PageId },
        { label: 'Vision and Values', page: 'about-us/vision-and-values' as PageId },
      ],
    },
    {
      id: 'contact-us' as PageId,
      label: 'Contact Us',
      hasDropdown: false,
    },
  ];

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? 'shadow-[0_4px_24px_-4px_rgba(12,30,58,0.14)]'
          : ''
      }`}
    >
      {/* Main Navbar */}
      <div className="w-full bg-white border-b border-[#E5E7EB]">
        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
          <div className="flex items-center justify-between w-full h-20 sm:h-22 gap-4">
            {/* Brand Logo aligned left */}
            <div className="shrink-0 py-2">
              <Logo variant="light" onClick={() => onNavigate('home')} />
            </div>

            {/* Desktop Navigation aligned right */}
            <nav
              ref={dropdownRef}
              className="hidden lg:flex items-center justify-end space-x-1 xl:space-x-2 2xl:space-x-3 shrink-0"
              aria-label="Main Navigation"
            >
              {navItems.map((item) => {
                const isActive =
                  currentPage === item.id ||
                  (item.id === 'services' && (currentPage === 'services' || currentPage.startsWith('services/'))) ||
                  (item.id === 'industries' && (currentPage === 'industries' || currentPage.startsWith('industries/'))) ||
                  (item.id === 'join-us' && (currentPage === 'join-us' || currentPage.startsWith('join-us/'))) ||
                  (item.id === 'about-us' && (currentPage === 'about-us' || currentPage.startsWith('about-us/')));
                const isDropdownOpen = activeDropdown === item.id;

                if (!item.hasDropdown) {
                  return (
                    <button
                      key={item.id}
                      onClick={() => onNavigate(item.id)}
                      className={`relative px-3.5 py-2.5 text-sm xl:text-[15px] font-semibold tracking-[0.04em] uppercase transition-colors duration-200 cursor-pointer group ${
                        isActive
                          ? 'text-[#5A0013]'
                          : 'text-[#0A0646] hover:text-[#5A0013]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive ? (
                        <motion.div
                          layoutId="activeNavUnderline"
                          className="absolute bottom-0 left-3.5 right-3.5 h-[2.5px] bg-[#5A0013]"
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        />
                      ) : (
                        <span className="absolute bottom-0 left-3.5 right-3.5 h-[2.5px] bg-[#5A0013] scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-200" />
                      )}
                    </button>
                  );
                }

                return (
                  <div
                    key={item.id}
                    className="relative"
                    onMouseEnter={() => setActiveDropdown(item.id)}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    <button
                      onClick={() => {
                        onNavigate(item.id);
                        setActiveDropdown(null);
                      }}
                      className={`relative inline-flex items-center gap-1.5 px-3.5 py-2.5 text-sm xl:text-[15px] font-semibold tracking-[0.04em] uppercase transition-colors duration-200 cursor-pointer group ${
                        isActive
                          ? 'text-[#5A0013]'
                          : 'text-[#0A0646] hover:text-[#5A0013]'
                      }`}
                      aria-expanded={isDropdownOpen}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 stroke-[1.75] transition-transform duration-200 ${
                          isDropdownOpen ? 'rotate-180 text-[#5A0013]' : 'text-[#0A0646]/70 group-hover:text-[#5A0013]'
                        }`}
                      />
                      {isActive ? (
                        <motion.div
                          layoutId="activeNavUnderline"
                          className="absolute bottom-0 left-3.5 right-3.5 h-[2.5px] bg-[#5A0013]"
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        />
                      ) : (
                        <span className="absolute bottom-0 left-3.5 right-3.5 h-[2.5px] bg-[#5A0013] scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-200" />
                      )}
                    </button>

                    {/* Animated Dropdown Menu */}
                    <AnimatePresence>
                      {isDropdownOpen && item.subItems && (
                        <motion.div
                          initial={{ opacity: 0, y: 8, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 4, scale: 0.98 }}
                          transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                          className={`absolute top-full left-0 ${item.dropdownWidthClass || 'w-72'} pt-1 z-50`}
                        >
                          <div className="bg-white border-t-[3px] border-[#5A0013] shadow-[0_20px_44px_rgba(10,6,70,0.14)] border-x border-b border-[#E5E7EB] py-1.5 overflow-hidden max-h-[82vh] overflow-y-auto">
                            {item.subItems.map((sub, idx) => {
                              const isSubActive = currentPage === sub.page;
                              return (
                                <motion.button
                                  key={idx}
                                  initial={{ opacity: 0, x: -6 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ duration: 0.16, delay: idx * 0.02, ease: [0.22, 1, 0.36, 1] }}
                                  onClick={() => {
                                    onNavigate(sub.page, sub.anchor);
                                    setActiveDropdown(null);
                                  }}
                                  className={`w-full text-left px-5 py-2.5 text-sm font-medium transition-all duration-150 block border-b border-[#E5E7EB]/60 last:border-b-0 cursor-pointer ${
                                    isSubActive
                                      ? 'bg-[#5A0013] text-white font-semibold pl-6'
                                      : 'text-[#0A0646] hover:bg-[#FAF8F6] hover:text-[#5A0013] hover:pl-6'
                                  }`}
                                >
                                  {sub.label}
                                </motion.button>
                              );
                            })}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}

              {/* Quick Search utility */}
              {onOpenSearch && (
                <div className="flex items-center pl-4 ml-3 border-l border-[#E5E7EB]">
                  <button
                    onClick={onOpenSearch}
                    className="p-2 text-[#0A0646]/80 hover:text-[#5A0013] hover:bg-[#FAF8F6] transition-colors cursor-pointer"
                    title="Search practices and roles"
                    aria-label="Search practices"
                  >
                    <Search className="w-4 h-4 stroke-[1.75]" />
                  </button>
                </div>
              )}
            </nav>

            {/* Mobile hamburger button */}
            <div className="flex items-center gap-2 lg:hidden">
              {onOpenSearch && (
                <button
                  onClick={onOpenSearch}
                  className="p-2 text-[#0A0646] hover:text-[#5A0013] cursor-pointer"
                  aria-label="Search"
                >
                  <Search className="w-5 h-5 stroke-[1.75]" />
                </button>
              )}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-[#0A0646] hover:text-[#5A0013] focus:outline-none cursor-pointer"
                aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
              >
                {mobileMenuOpen ? <X className="w-6 h-6 stroke-[1.75]" /> : <Menu className="w-6 h-6 stroke-[1.75]" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Animated Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden bg-white border-b-2 border-[#5A0013] shadow-2xl px-5 pt-3 pb-8 max-h-[85vh] overflow-y-auto"
          >
            <div className="divide-y divide-[#E5E7EB]">
              {navItems.map((item) => {
                const isActive =
                  currentPage === item.id ||
                  (item.id === 'services' && (currentPage === 'services' || currentPage.startsWith('services/'))) ||
                  (item.id === 'industries' && (currentPage === 'industries' || currentPage.startsWith('industries/'))) ||
                  (item.id === 'join-us' && (currentPage === 'join-us' || currentPage.startsWith('join-us/'))) ||
                  (item.id === 'about-us' && (currentPage === 'about-us' || currentPage.startsWith('about-us/')));
                const isExpanded = !!mobileExpanded[item.id];

                if (!item.hasDropdown) {
                  return (
                    <div key={item.id} className="py-3">
                      <button
                        onClick={() => {
                          onNavigate(item.id);
                          setMobileMenuOpen(false);
                        }}
                        className={`text-base font-semibold w-full text-left transition-colors cursor-pointer ${
                          isActive ? 'text-[#5A0013] underline underline-offset-4' : 'text-[#0A0646] hover:text-[#5A0013]'
                        }`}
                      >
                        {item.label}
                      </button>
                    </div>
                  );
                }

                return (
                  <div key={item.id} className="py-3">
                    <div className="flex items-center justify-between">
                      <button
                        onClick={() => {
                          onNavigate(item.id);
                          setMobileMenuOpen(false);
                        }}
                        className={`text-base font-semibold text-left transition-colors cursor-pointer ${
                          isActive ? 'text-[#5A0013] underline underline-offset-4' : 'text-[#0A0646] hover:text-[#5A0013]'
                        }`}
                      >
                        {item.label}
                      </button>
                      <button
                        onClick={() => toggleMobileSubmenu(item.id)}
                        className="p-2 text-[#0A0646]/80 hover:text-[#5A0013] cursor-pointer"
                        aria-label={`Toggle ${item.label} submenu`}
                      >
                        <ChevronDown
                          className={`w-5 h-5 stroke-[1.75] transition-transform duration-200 ${
                            isExpanded ? 'rotate-180 text-[#5A0013]' : ''
                          }`}
                        />
                      </button>
                    </div>

                    {isExpanded && item.subItems && (
                      <div className="mt-2 pl-4 border border-[#E5E7EB] space-y-1 py-2 bg-[#FAF8F6]">
                        {item.subItems.map((sub, idx) => {
                          const isSubActive = currentPage === sub.page;
                          return (
                            <button
                              key={idx}
                              onClick={() => {
                                onNavigate(sub.page, sub.anchor);
                                setMobileMenuOpen(false);
                              }}
                              className={`block w-full text-left py-2 px-3 text-sm transition-colors cursor-pointer font-medium ${
                                isSubActive
                                  ? 'text-white font-semibold bg-[#5A0013]'
                                  : 'text-[#0A0646] hover:text-[#5A0013]'
                              }`}
                            >
                              {sub.label}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
