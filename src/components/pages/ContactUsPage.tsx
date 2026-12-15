import React, { useState, useEffect } from 'react';
import { PageId } from '../../types';
import { WBP_IMAGES, PRACTICE_AREAS } from '../../data/wbpData';
import { SplitHero } from '../common/SplitHero';
import { ScrollReveal } from '../common/ScrollReveal';
import {
  BridgeCableBackdrop,
  GlobalMeridianGraphic,
  MaroonSectionPattern,
  WhiteSectionPattern,
} from '../common/ArchitecturalGraphics';
import {
  Mail,
  Phone,
  MapPin,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Info,
  Send,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ContactUsPageProps {
  onNavigate: (page: PageId, anchor?: string) => void;
  targetIndustryId?: string;
}

interface InquiryForm {
  name: string;
  company: string;
  email: string;
  phone: string;
  industry: string;
  message: string;
  consent: boolean;
}

export const ContactUsPage: React.FC<ContactUsPageProps> = ({ onNavigate, targetIndustryId }) => {
  const [selectedIndustry, setSelectedIndustry] = useState<string>(targetIndustryId || '');
  const [form, setForm] = useState<InquiryForm>({
    name: '',
    company: '',
    email: '',
    phone: '',
    industry: targetIndustryId || '',
    message: '',
    consent: false,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionSuccess, setSubmissionSuccess] = useState(false);

  useEffect(() => {
    if (targetIndustryId) {
      setSelectedIndustry(targetIndustryId);
      setForm((prev) => ({ ...prev, industry: targetIndustryId }));
    }
  }, [targetIndustryId]);

  const handleSelectIndustry = (id: string) => {
    setSelectedIndustry(id);
    setForm((prev) => ({ ...prev, industry: id }));
    if (errors.industry) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next.industry;
        return next;
      });
    }
  };

  const getPracticeRoute = (id: string): PageId =>
    id === 'it-contract-staffing' ? 'services/it-contract-staffing' : (`industries/${id}` as PageId);


  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.name.trim()) errs.name = 'Full name is required.';
    if (!form.company.trim()) errs.company = 'Company name is required.';

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim()) {
      errs.email = 'Email address is required.';
    } else if (!emailRegex.test(form.email)) {
      errs.email = 'Please provide a valid business email address.';
    }

    const phoneDigits = form.phone.replace(/\D/g, '');
    if (!form.phone.trim()) {
      errs.phone = 'Phone number is required.';
    } else if (phoneDigits.length < 7) {
      errs.phone = 'Please provide a valid phone number.';
    }

    if (!form.industry) {
      errs.industry = 'Please select an industry practice.';
    }

    if (!form.message.trim()) {
      errs.message = 'Please describe your search mandate or inquiry.';
    }

    if (!form.consent) {
      errs.consent = 'Consent is required to submit your inquiry.';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmissionSuccess(true);
    }, 600);
  };

  const currentPractice = PRACTICE_AREAS.find((p) => p.id === selectedIndustry);

  return (
    <div className="flex flex-col bg-white">
      {/* 1. HERO SECTION */}
      <SplitHero
        imageSrc={WBP_IMAGES.contactUsHero}
        imageAlt="Hope Memorial Bridge Cleveland - Connect With WorldBridge Partners"
        fallbackTitle="WorldBridge Partners Practice Network & Inquiries"
        eyebrow="Global Practice Leadership"
        title="CONNECT WITH WORLDBRIDGE"
      >
        <p className="text-base sm:text-lg text-white/90 leading-[1.7] font-normal max-w-2xl">
          Select your industry of interest to connect directly with our specialized managing practice leaders and executive search consultants.
        </p>
      </SplitHero>

      {/* 2. INTERACTIVE 12 PRACTICE AREA GRID (WHITE) */}
      <section className="py-24 sm:py-28 bg-white text-[#1D1D20] border-b border-[#E5E7EB] relative overflow-hidden">
        <WhiteSectionPattern />

        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 relative z-10">
          <ScrollReveal variant="up" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14 pb-8 border-b border-[#E5E7EB]">
            <div className="lg:col-span-6 space-y-4">
              <div className="inline-flex items-center gap-3">
                <span className="h-[1.5px] w-8 bg-[#5A0013]" />
                <span className="text-[11px] sm:text-xs font-semibold tracking-[0.16em] text-[#5A0013] uppercase">
                  Practice Selection
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#0A0646] tracking-[-0.015em] leading-[1.15]">
                SELECT YOUR PRACTICE OF INTEREST
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="text-base text-[#555555] leading-[1.7]">
                Click an industry below to focus your search mandate and route to our specialized managing practice leaders.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
            {PRACTICE_AREAS.map((practice, pIdx) => {
              const isSelected = selectedIndustry === practice.id;
              return (
                <ScrollReveal
                  key={practice.id}
                  variant="up"
                  delay={(pIdx % 6) * 50}
                  className="flex"
                >
                  <button
                    type="button"
                    onClick={() => onNavigate(getPracticeRoute(practice.id))}
                    className={`p-5 text-left border transition-all duration-200 relative group cursor-pointer w-full flex flex-col justify-between wbp-card-lift ${
                      isSelected
                        ? 'bg-[#0A0646] border-[#0A0646] text-white shadow-[0_18px_36px_-14px_rgba(10,6,70,0.45)]'
                        : 'bg-[#FAF8F6] border-[#E5E7EB] text-[#0A0646] hover:border-[#5A0013] hover:bg-white'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span
                        className={`text-xs font-semibold uppercase tracking-[0.06em] line-clamp-2 transition-colors ${
                          isSelected ? 'text-white' : 'text-[#0A0646] group-hover:text-[#5A0013]'
                        }`}
                      >
                        {practice.name}
                      </span>
                      {isSelected && (
                        <CheckCircle2 className="w-4 h-4 text-[#E292A1] stroke-[2] shrink-0" />
                      )}
                    </div>
                    <p
                      className={`text-[12px] mt-3 line-clamp-2 leading-[1.55] ${
                        isSelected ? 'text-[#CBD5E1]' : 'text-[#555555]'
                      }`}
                    >
                      {practice.description}
                    </p>
                  </button>
                </ScrollReveal>
              );
            })}
          </div>

          {currentPractice && (
            <div className="mt-8 p-6 sm:p-8 bg-[#0A0646] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E292A1] block mb-1">
                  Selected Practice Desk:
                </span>
                <h4 className="font-display text-xl sm:text-2xl font-semibold text-white">
                  {currentPractice.name} — {currentPractice.leadTitle}
                </h4>
              </div>
              <span className="text-xs text-[#CBD5E1] font-medium">
                Inquiry below is formatted for this practice leadership group.
              </span>
            </div>
          )}
        </div>
      </section>

      {/* 3. INQUIRY FORM & OFFICE LOCATIONS (MAROON) */}
      <section className="py-24 sm:py-32 bg-[#5A0013] text-white relative overflow-hidden">
        <MaroonSectionPattern />
        <BridgeCableBackdrop variant="onMaroon" align="left" className="opacity-50" />

        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Form Column */}
            <ScrollReveal variant="left" className="lg:col-span-7">
              <div className="mb-8 space-y-2">
                <span className="text-[11px] font-semibold tracking-[0.16em] text-[#E292A1] uppercase block">
                  Confidential Search Mandate
                </span>
                <h3 className="font-display text-3xl sm:text-4xl font-semibold text-white leading-[1.2]">
                  Consult With Practice Leaders
                </h3>
                <p className="text-sm sm:text-base text-white/85 pt-1 leading-[1.65]">
                  Share your requirements below and our team will connect with you promptly.
                </p>
              </div>

              <AnimatePresence>
                {submissionSuccess ? (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="bg-white border-t-[3px] border-[#0A0646] p-8 sm:p-10 space-y-6 text-[#1D1D20]"
                  >
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="w-8 h-8 text-[#5A0013] stroke-[2] shrink-0" />
                      <div>
                        <h4 className="font-display text-2xl font-semibold text-[#0A0646] leading-[1.3]">
                          Inquiry Received & Validated
                        </h4>
                        <span className="text-xs text-[#555555]">Practice Mandate Intake Successful</span>
                      </div>
                    </div>

                    <div className="p-5 bg-[#FAF8F6] border border-[#E5E7EB] text-sm text-[#555555] space-y-2">
                      <div><strong className="text-[#0A0646]">Contact:</strong> {form.name} ({form.company})</div>
                      <div><strong className="text-[#0A0646]">Email:</strong> {form.email} · <strong className="text-[#0A0646]">Phone:</strong> {form.phone}</div>
                      <div><strong className="text-[#0A0646]">Industry Practice:</strong> {PRACTICE_AREAS.find(p => p.id === form.industry)?.name || form.industry}</div>
                      <div><strong className="text-[#0A0646]">Message:</strong> {form.message}</div>
                    </div>

                    <div className="p-4 bg-[#F1E9E6] border border-[#E292A1]/60 text-[#5A0013] text-xs flex items-start gap-3">
                      <Info className="w-4 h-4 text-[#5A0013] stroke-[1.75] shrink-0 mt-0.5" />
                      <div className="leading-[1.6]">
                        <span className="font-semibold text-[#0A0646]">Integration Notice:</span> All input fields and client-side validations passed. In production, connect this form to your corporate email gateway or CRM API to dispatch notifications directly to practice managing partners.
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        setSubmissionSuccess(false);
                        setForm({
                          name: '',
                          company: '',
                          email: '',
                          phone: '',
                          industry: selectedIndustry || '',
                          message: '',
                          consent: false,
                        });
                      }}
                      className="px-7 py-3.5 bg-[#5A0013] text-white text-[13px] font-bold uppercase tracking-[0.07em] hover:bg-[#0A0646] cursor-pointer transition-colors"
                    >
                      Submit Another Inquiry
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="bg-white text-[#1D1D20] border-t-[3px] border-[#0A0646] p-8 sm:p-12 space-y-6 shadow-[0_24px_60px_-15px_rgba(10,6,70,0.35)]">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="contact-name" className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#0A0646] mb-2">
                          Your Full Name <span className="text-[#5A0013]">*</span>
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          className={`w-full px-4 py-3.5 bg-[#FAF8F6] border text-sm text-[#1D1D20] focus:outline-none focus:bg-white transition-colors ${
                            errors.name ? 'border-red-500' : 'border-[#CBD5E1] focus:border-[#5A0013]'
                          }`}
                          placeholder="e.g. Eleanor Vance"
                        />
                        {errors.name && (
                          <span className="text-xs text-red-600 mt-1.5 flex items-center gap-1 font-medium">
                            <AlertCircle className="w-3.5 h-3.5 stroke-[1.75]" /> {errors.name}
                          </span>
                        )}
                      </div>

                      <div>
                        <label htmlFor="contact-company" className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#0A0646] mb-2">
                          Company / Organization <span className="text-[#5A0013]">*</span>
                        </label>
                        <input
                          id="contact-company"
                          type="text"
                          value={form.company}
                          onChange={(e) => setForm({ ...form, company: e.target.value })}
                          className={`w-full px-4 py-3.5 bg-[#FAF8F6] border text-sm text-[#1D1D20] focus:outline-none focus:bg-white transition-colors ${
                            errors.company ? 'border-red-500' : 'border-[#CBD5E1] focus:border-[#5A0013]'
                          }`}
                          placeholder="Company Name"
                        />
                        {errors.company && (
                          <span className="text-xs text-red-600 mt-1.5 flex items-center gap-1 font-medium">
                            <AlertCircle className="w-3.5 h-3.5 stroke-[1.75]" /> {errors.company}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="contact-email" className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#0A0646] mb-2">
                          Business Email <span className="text-[#5A0013]">*</span>
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          className={`w-full px-4 py-3.5 bg-[#FAF8F6] border text-sm text-[#1D1D20] focus:outline-none focus:bg-white transition-colors ${
                            errors.email ? 'border-red-500' : 'border-[#CBD5E1] focus:border-[#5A0013]'
                          }`}
                          placeholder="evance@company.com"
                        />
                        {errors.email && (
                          <span className="text-xs text-red-600 mt-1.5 flex items-center gap-1 font-medium">
                            <AlertCircle className="w-3.5 h-3.5 stroke-[1.75]" /> {errors.email}
                          </span>
                        )}
                      </div>

                      <div>
                        <label htmlFor="contact-phone" className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#0A0646] mb-2">
                          Phone Number <span className="text-[#5A0013]">*</span>
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          className={`w-full px-4 py-3.5 bg-[#FAF8F6] border text-sm text-[#1D1D20] focus:outline-none focus:bg-white transition-colors ${
                            errors.phone ? 'border-red-500' : 'border-[#CBD5E1] focus:border-[#5A0013]'
                          }`}
                          placeholder="(555) 000-0000"
                        />
                        {errors.phone && (
                          <span className="text-xs text-red-600 mt-1.5 flex items-center gap-1 font-medium">
                            <AlertCircle className="w-3.5 h-3.5 stroke-[1.75]" /> {errors.phone}
                          </span>
                        )}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-industry" className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#0A0646] mb-2">
                        Practice Industry <span className="text-[#5A0013]">*</span>
                      </label>
                      <select
                        id="contact-industry"
                        value={form.industry}
                        onChange={(e) => handleSelectIndustry(e.target.value)}
                        className={`w-full px-4 py-3.5 bg-[#FAF8F6] border text-sm text-[#1D1D20] focus:outline-none focus:bg-white transition-colors ${
                          errors.industry ? 'border-red-500' : 'border-[#CBD5E1] focus:border-[#5A0013]'
                        }`}
                      >
                        <option value="">Select an industry practice area...</option>
                        {PRACTICE_AREAS.map((practice) => (
                          <option key={practice.id} value={practice.id}>
                            {practice.name}
                          </option>
                        ))}
                      </select>
                      {errors.industry && (
                        <span className="text-xs text-red-600 mt-1.5 flex items-center gap-1 font-medium">
                          <AlertCircle className="w-3.5 h-3.5 stroke-[1.75]" /> {errors.industry}
                        </span>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-message" className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#0A0646] mb-2">
                        Message / Search Mandate Requirements <span className="text-[#5A0013]">*</span>
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        className={`w-full px-4 py-3.5 bg-[#FAF8F6] border text-sm text-[#1D1D20] focus:outline-none focus:bg-white transition-colors ${
                          errors.message ? 'border-red-500' : 'border-[#CBD5E1] focus:border-[#5A0013]'
                        }`}
                        placeholder="Please share details regarding your organization, target leadership role, timeline, or talent consulting inquiry..."
                      />
                      {errors.message && (
                        <span className="text-xs text-red-600 mt-1.5 flex items-center gap-1 font-medium">
                          <AlertCircle className="w-3.5 h-3.5 stroke-[1.75]" /> {errors.message}
                        </span>
                      )}
                    </div>

                    <div className="pt-2">
                      <label className="flex items-start gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={form.consent}
                          onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                          className="mt-1 h-4 w-4 rounded-none border-[#CBD5E1] text-[#5A0013] focus:ring-[#5A0013]"
                        />
                        <span className="text-xs text-[#555555] leading-[1.65] font-normal">
                          I agree to receive communications from WorldBridge Partners regarding recruitment inquiries and executive search consulting in accordance with the{' '}
                          <a
                            href="https://worldbridgepartners.com/privacy-policy/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#5A0013] underline font-semibold inline-flex items-center gap-0.5 hover:text-[#0A0646]"
                          >
                            <span>Privacy Policy</span>
                            <ExternalLink className="w-3 h-3 stroke-[1.75] inline" />
                          </a>
                          .
                        </span>
                      </label>
                      {errors.consent && (
                        <span className="text-xs text-red-600 mt-1.5 flex items-center gap-1 font-medium">
                          <AlertCircle className="w-3.5 h-3.5 stroke-[1.75]" /> {errors.consent}
                        </span>
                      )}
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="px-8 py-4 bg-[#5A0013] text-white text-[13px] font-bold uppercase tracking-[0.07em] hover:bg-[#0A0646] disabled:opacity-50 cursor-pointer inline-flex items-center gap-2.5 wbp-btn-sheen"
                      >
                        <Send className="w-3.5 h-3.5 stroke-[1.75]" />
                        <span>{isSubmitting ? 'Sending Request...' : 'Send Inquiry'}</span>
                      </button>
                    </div>
                  </form>
                )}
              </AnimatePresence>
            </ScrollReveal>

            {/* Global Reach & Support Info */}
            <ScrollReveal variant="right" delay={100} className="lg:col-span-5 space-y-8">
              <div className="bg-[#0A0646] border-t-[3px] border-[#E292A1] p-8 sm:p-10 space-y-6 text-white relative overflow-hidden shadow-[0_24px_55px_-14px_rgba(10,6,70,0.4)]">
                <div className="hidden sm:block absolute -right-12 -bottom-12 opacity-35">
                  <GlobalMeridianGraphic variant="onNavy" size="md" />
                </div>
                <h4 className="font-display text-2xl font-semibold text-white border-b border-white/15 pb-4 relative z-10">
                  WorldBridge Partners Global Network
                </h4>

                <div className="space-y-5 text-sm text-[#CBD5E1]">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-white/10 border border-white/20 text-[#E292A1] inline-flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4 stroke-[1.75]" />
                    </div>
                    <div>
                      <strong className="text-white block mb-1">Corporate Operations & Practice Hubs</strong>
                      <span className="leading-[1.6] text-xs sm:text-sm">Offices across North America with international partner representation.</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <a
                      href="mailto:inquiries@worldbridgepartners.com"
                      aria-label="Email WorldBridge Partners Confidential Inquiries"
                      title="Send email"
                      className="w-10 h-10 bg-white/10 border border-white/25 text-[#E292A1] hover:bg-[#5A0013] hover:text-white hover:border-[#5A0013] transition-colors inline-flex items-center justify-center shrink-0"
                    >
                      <Mail className="w-4 h-4 stroke-[1.75]" />
                    </a>
                    <div>
                      <strong className="text-white block mb-1">Confidential Inquiries</strong>
                      <span className="leading-[1.6] text-xs sm:text-sm">Click the mail icon to send a direct confidential inquiry.</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-white/10 border border-white/20 text-[#E292A1] inline-flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4 stroke-[1.75]" />
                    </div>
                    <div>
                      <strong className="text-white block mb-1">Direct Practice Consultation</strong>
                      <span className="leading-[1.6] text-xs sm:text-sm">Connect with practice leaders via the practice selection grid.</span>
                    </div>
                  </div>
                </div>

                <div className="pt-5 border-t border-white/15">
                  <a
                    href="https://worldbridgepartners.com/contact-us/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-[#E292A1] hover:text-white inline-flex items-center gap-1.5 transition-colors uppercase tracking-[0.08em]"
                  >
                    <span>Visit Official WBP Contact Portal</span>
                    <ExternalLink className="w-3.5 h-3.5 stroke-[1.75]" />
                  </a>
                </div>
              </div>

              <div className="border-t border-white/25 pt-8 space-y-4 text-white">
                <span className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#E292A1] block">
                  The WBP Commitment
                </span>
                <h4 className="font-display text-2xl font-semibold text-white leading-[1.25]">
                  Executive Discretion & Rapid Response
                </h4>
                <p className="text-sm sm:text-base text-white/85 leading-[1.7] font-normal">
                  Every executive search inquiry is treated under strict non-disclosure. A practice managing partner with deep expertise in your market vertical will review your requirements and respond promptly.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
};
