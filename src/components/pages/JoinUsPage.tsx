import React, { useState } from 'react';
import { PageId } from '../../types';
import { WBP_IMAGES, PRACTICE_AREAS } from '../../data/wbpData';
import { SplitHero } from '../common/SplitHero';
import { ScrollReveal } from '../common/ScrollReveal';
import { GlobalMeridianGraphic, WhiteSectionPattern } from '../common/ArchitecturalGraphics';
import {
  Upload,
  FileText,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  X,
  Info,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface JoinUsPageProps {
  onNavigate: (page: PageId, anchor?: string) => void;
}

interface FormState {
  firstName: string;
  lastName: string;
  industry: string;
  phone: string;
  email: string;
  consent: boolean;
  resumeFile: File | null;
}

export const JoinUsPage: React.FC<JoinUsPageProps> = ({ onNavigate }) => {
  const [form, setForm] = useState<FormState>({
    firstName: '',
    lastName: '',
    industry: '',
    phone: '',
    email: '',
    consent: false,
    resumeFile: null,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionSuccess, setSubmissionSuccess] = useState(false);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.firstName.trim()) errs.firstName = 'First name is required.';
    if (!form.lastName.trim()) errs.lastName = 'Last name is required.';
    if (!form.industry) errs.industry = 'Please select your target practice industry.';

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim()) {
      errs.email = 'Email address is required.';
    } else if (!emailRegex.test(form.email)) {
      errs.email = 'Please provide a valid email address.';
    }

    const phoneDigits = form.phone.replace(/\D/g, '');
    if (!form.phone.trim()) {
      errs.phone = 'Phone number is required.';
    } else if (phoneDigits.length < 7) {
      errs.phone = 'Please provide a valid phone number.';
    }

    if (!form.resumeFile) {
      errs.resumeFile = 'Please upload a resume file (PDF, DOC, DOCX up to 50MB).';
    }

    if (!form.consent) {
      errs.consent = 'You must agree to the communication terms and privacy policy.';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const maxSizeBytes = 50 * 1024 * 1024;
    if (file.size > maxSizeBytes) {
      setErrors((prev) => ({
        ...prev,
        resumeFile: `File size exceeds the 50 MB limit (${(file.size / (1024 * 1024)).toFixed(1)} MB).`,
      }));
      return;
    }

    const validExtensions = ['.pdf', '.doc', '.docx'];
    const hasValidExt = validExtensions.some((ext) => file.name.toLowerCase().endsWith(ext));
    if (!hasValidExt) {
      setErrors((prev) => ({
        ...prev,
        resumeFile: 'Invalid file format. Please upload a PDF, DOC, or DOCX document.',
      }));
      return;
    }

    setErrors((prev) => {
      const next = { ...prev };
      delete next.resumeFile;
      return next;
    });
    setForm((prev) => ({ ...prev, resumeFile: file }));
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

  return (
    <div className="flex flex-col bg-white">
      {/* 1. SPLIT HERO SECTION */}
      <SplitHero
        imageSrc={WBP_IMAGES.joinUsHero}
        imageAlt="Mike O'Callaghan–Pat Tillman Memorial Bridge - Join WorldBridge Partners"
        fallbackTitle="Join WorldBridge Partners - Global Recruiter Network"
        eyebrow="Career & Practice Expansion"
        title="JOIN WORLDBRIDGE"
      >
        <p className="text-base sm:text-lg text-white/90 leading-[1.7] font-normal mb-8">
          Are you an experienced executive recruiting office or individual with a track record of success and a passion for helping people achieve their goals? Do you have an uncanny ability to develop relationships with people? If so, WorldBridge Partners (WBP) wants to hear from you.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <button
            onClick={() => onNavigate('join-us/for-recruiter')}
            className="px-7 py-3.5 bg-white text-[#5A0013] text-[13px] font-bold uppercase tracking-[0.07em] hover:bg-[#FAF8F6] inline-flex items-center gap-2.5 border border-white cursor-pointer wbp-btn-sheen"
          >
            <FileText className="w-4 h-4 stroke-[1.75]" />
            <span>For Recruiter</span>
          </button>
          <button
            onClick={() => onNavigate('join-us/for-candidate')}
            className="px-7 py-3.5 bg-transparent text-white border border-white/50 hover:bg-white hover:text-[#5A0013] hover:border-white text-[13px] font-semibold uppercase tracking-[0.07em] transition-all inline-flex items-center gap-2.5 cursor-pointer"
          >
            <FileText className="w-4 h-4 stroke-[1.75]" />
            <span>For Candidate</span>
          </button>
        </div>
      </SplitHero>

      {/* 2. RESUME SUBMISSION FORM */}
      <section id="resume-form" className="py-24 sm:py-32 bg-white text-[#1D1D20] border-b border-[#E5E7EB] relative overflow-hidden">
        <WhiteSectionPattern />

        <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
            <ScrollReveal variant="left" className="lg:col-span-5 lg:sticky lg:top-28 space-y-5">
              <div className="inline-flex items-center gap-3">
                <span className="h-[1.5px] w-8 bg-[#5A0013]" />
                <span className="text-[11px] sm:text-xs font-semibold tracking-[0.16em] text-[#5A0013] uppercase">
                  Confidential Application
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#0A0646] tracking-[-0.015em] leading-[1.15]">
                SUBMIT A RESUME
              </h2>
              <p className="text-base sm:text-lg text-[#555555] leading-[1.72]">
                Please complete the form below. Our practice managing partners review submissions with the utmost discretion and confidentiality.
              </p>
              <div className="hidden lg:block pt-4">
                <GlobalMeridianGraphic variant="onWhite" size="md" className="opacity-70" />
              </div>
            </ScrollReveal>

            <ScrollReveal variant="right" delay={90} className="lg:col-span-7">
              <AnimatePresence>
                {submissionSuccess ? (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="bg-[#FAF8F6] border-t-[3px] border-[#5A0013] p-8 sm:p-10 space-y-6"
                  >
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="w-8 h-8 text-[#5A0013] stroke-[1.75] shrink-0" />
                      <div>
                        <h3 className="font-display text-2xl font-semibold text-[#0A0646] leading-[1.3]">
                          Application Dossier Prepared & Validated
                        </h3>
                        <span className="text-xs text-[#555555]">Intake Dossier Formatted Successfully</span>
                      </div>
                    </div>

                    <div className="p-5 bg-white border border-[#E5E7EB] text-sm text-[#0A0646] space-y-2">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <div><strong>Applicant:</strong> {form.firstName} {form.lastName}</div>
                        <div><strong>Target Practice:</strong> {PRACTICE_AREAS.find(p => p.id === form.industry)?.name || form.industry}</div>
                        <div><strong>Email:</strong> {form.email}</div>
                        <div><strong>Phone:</strong> {form.phone}</div>
                        <div className="sm:col-span-2">
                          <strong>Resume File Attached:</strong> {form.resumeFile?.name} ({(form.resumeFile?.size ? (form.resumeFile.size / (1024 * 1024)).toFixed(2) : 0)} MB)
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-start gap-3">
                      <Info className="w-4 h-4 text-amber-700 stroke-[1.75] shrink-0 mt-0.5" />
                      <div className="leading-[1.6]">
                        <span className="font-semibold">Integration Status:</span> Form inputs and file validation passed client-side checks. To route this resume directly into WBP's corporate ATS or executive mailbox, a backend API endpoint or SMTP gateway is required.
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#E5E7EB]">
                      <button
                        onClick={() => {
                          setSubmissionSuccess(false);
                          setForm({
                            firstName: '',
                            lastName: '',
                            industry: '',
                            phone: '',
                            email: '',
                            consent: false,
                            resumeFile: null,
                          });
                        }}
                        className="px-5 py-3 bg-[#0A0646] text-white text-[13px] font-semibold uppercase tracking-[0.06em] hover:bg-[#0A0646]/90 cursor-pointer"
                      >
                        Submit Another Resume
                      </button>
                      <button
                        onClick={() => onNavigate('contact-us')}
                        className="px-6 py-3 bg-[#5A0013] text-white text-[13px] font-semibold uppercase tracking-[0.06em] hover:bg-[#0A0646] cursor-pointer"
                      >
                        Contact Practice Office Directly
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="bg-[#FAF8F6] border-t-[3px] border-[#5A0013] p-8 sm:p-12 space-y-6 shadow-[0_20px_50px_-15px_rgba(10,6,70,0.12)]">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="firstName" className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#0A0646] mb-2">
                          First Name <span className="text-[#5A0013]">*</span>
                        </label>
                        <input
                          id="firstName"
                          type="text"
                          value={form.firstName}
                          onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                          className={`w-full px-4 py-3.5 bg-white border text-sm text-[#0A0646] focus:outline-none transition-colors ${
                            errors.firstName ? 'border-red-500' : 'border-[#E5E7EB] focus:border-[#5A0013]'
                          }`}
                          placeholder="First name"
                        />
                        {errors.firstName && (
                          <span className="text-xs text-red-600 mt-1.5 flex items-center gap-1 font-medium">
                            <AlertCircle className="w-3.5 h-3.5 stroke-[1.75]" /> {errors.firstName}
                          </span>
                        )}
                      </div>

                      <div>
                        <label htmlFor="lastName" className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#0A0646] mb-2">
                          Last Name <span className="text-[#5A0013]">*</span>
                        </label>
                        <input
                          id="lastName"
                          type="text"
                          value={form.lastName}
                          onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                          className={`w-full px-4 py-3.5 bg-white border text-sm text-[#0A0646] focus:outline-none transition-colors ${
                            errors.lastName ? 'border-red-500' : 'border-[#E5E7EB] focus:border-[#5A0013]'
                          }`}
                          placeholder="Last name"
                        />
                        {errors.lastName && (
                          <span className="text-xs text-red-600 mt-1.5 flex items-center gap-1 font-medium">
                            <AlertCircle className="w-3.5 h-3.5 stroke-[1.75]" /> {errors.lastName}
                          </span>
                        )}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="industry" className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#0A0646] mb-2">
                        Industry Selection <span className="text-[#5A0013]">*</span>
                      </label>
                      <select
                        id="industry"
                        value={form.industry}
                        onChange={(e) => setForm({ ...form, industry: e.target.value })}
                        className={`w-full px-4 py-3.5 bg-white border text-sm text-[#0A0646] focus:outline-none transition-colors ${
                          errors.industry ? 'border-red-500' : 'border-[#E5E7EB] focus:border-[#5A0013]'
                        }`}
                      >
                        <option value="">Select your target practice industry...</option>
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

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#0A0646] mb-2">
                          Email Address <span className="text-[#5A0013]">*</span>
                        </label>
                        <input
                          id="email"
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          className={`w-full px-4 py-3.5 bg-white border text-sm text-[#0A0646] focus:outline-none transition-colors ${
                            errors.email ? 'border-red-500' : 'border-[#E5E7EB] focus:border-[#5A0013]'
                          }`}
                          placeholder="name@example.com"
                        />
                        {errors.email && (
                          <span className="text-xs text-red-600 mt-1.5 flex items-center gap-1 font-medium">
                            <AlertCircle className="w-3.5 h-3.5 stroke-[1.75]" /> {errors.email}
                          </span>
                        )}
                      </div>

                      <div>
                        <label htmlFor="phone" className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#0A0646] mb-2">
                          Phone Number <span className="text-[#5A0013]">*</span>
                        </label>
                        <input
                          id="phone"
                          type="tel"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          className={`w-full px-4 py-3.5 bg-white border text-sm text-[#0A0646] focus:outline-none transition-colors ${
                            errors.phone ? 'border-red-500' : 'border-[#E5E7EB] focus:border-[#5A0013]'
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
                      <div className="flex items-center justify-between mb-2">
                        <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#0A0646]">
                          Resume Upload (50 MB Maximum) <span className="text-[#5A0013]">*</span>
                        </label>
                        <span className="text-[11px] text-[#555555]">PDF, DOC, DOCX</span>
                      </div>

                      {!form.resumeFile ? (
                        <label className="border-2 border-dashed border-[#D1D5DB] hover:border-[#5A0013] bg-white p-8 flex flex-col items-center justify-center cursor-pointer transition-colors group">
                          <Upload className="w-8 h-8 text-[#555555] group-hover:text-[#5A0013] mb-2 transition-colors stroke-[1.75]" />
                          <span className="text-xs font-semibold text-[#0A0646] uppercase tracking-[0.06em]">
                            Select or Drag Resume File
                          </span>
                          <span className="text-[11px] text-[#555555] mt-1">
                            Maximum file size: 50 MB
                          </span>
                          <input
                            type="file"
                            onChange={handleFileChange}
                            accept=".pdf,.doc,.docx"
                            className="hidden"
                          />
                        </label>
                      ) : (
                        <div className="p-4 bg-white border border-[#5A0013] flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <FileText className="w-6 h-6 text-[#5A0013] stroke-[1.75]" />
                            <div>
                              <div className="text-xs font-semibold text-[#0A0646] line-clamp-1">
                                {form.resumeFile.name}
                              </div>
                              <div className="text-[11px] text-[#555555]">
                                {(form.resumeFile.size / (1024 * 1024)).toFixed(2)} MB · Ready for review
                              </div>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => setForm((prev) => ({ ...prev, resumeFile: null }))}
                            className="p-1 text-[#555555] hover:text-red-600 transition-colors cursor-pointer"
                            title="Remove file"
                          >
                            <X className="w-4 h-4 stroke-[1.75]" />
                          </button>
                        </div>
                      )}

                      {errors.resumeFile && (
                        <span className="text-xs text-red-600 mt-1.5 flex items-center gap-1 font-medium">
                          <AlertCircle className="w-3.5 h-3.5 stroke-[1.75]" /> {errors.resumeFile}
                        </span>
                      )}
                    </div>

                    <div className="pt-2">
                      <label className="flex items-start gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={form.consent}
                          onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                          className="mt-1 h-4 w-4 rounded-none border-[#D1D5DB] text-[#5A0013] focus:ring-[#5A0013]"
                        />
                        <span className="text-xs text-[#555555] leading-[1.65] font-normal">
                          By submitting this form, I agree to receive communications from WorldBridge Partners regarding recruitment opportunities and talent consulting services in accordance with the{' '}
                          <a
                            href="https://worldbridgepartners.com/privacy-policy/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#5A0013] font-semibold underline inline-flex items-center gap-0.5"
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
                        className="w-full sm:w-auto px-8 py-4 bg-[#5A0013] text-white text-[13px] font-bold uppercase tracking-[0.07em] hover:bg-[#0A0646] disabled:opacity-50 cursor-pointer wbp-btn-sheen"
                      >
                        {isSubmitting ? 'Validating Application...' : 'Submit Resume'}
                      </button>
                    </div>
                  </form>
                )}
              </AnimatePresence>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
};
