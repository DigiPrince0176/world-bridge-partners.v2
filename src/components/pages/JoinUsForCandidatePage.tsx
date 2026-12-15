import React, { useState } from 'react';
import { PageId } from '../../types';
import { SplitHero } from '../common/SplitHero';
import { ScrollReveal } from '../common/ScrollReveal';
import { EditorialCtaBanner } from '../common/EditorialCtaBanner';
import {
  ArchitecturalFrame,
  BridgeCableBackdrop,
  MaroonSectionPattern,
  WhiteSectionPattern,
} from '../common/ArchitecturalGraphics';
import { ChevronRight, Upload, FileText, Info } from 'lucide-react';

interface JoinUsForCandidatePageProps {
  onNavigate: (page: PageId, anchor?: string) => void;
}

interface FormState {
  firstName: string;
  lastName: string;
  industry: string;
  phone: string;
  email: string;
  resumeFile: File | null;
  consent: boolean;
}

export const JoinUsForCandidatePage: React.FC<JoinUsForCandidatePageProps> = ({ onNavigate }) => {
  const [form, setForm] = useState<FormState>({
    firstName: '',
    lastName: '',
    industry: '',
    phone: '',
    email: '',
    resumeFile: null,
    consent: false,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [validatedNotice, setValidatedNotice] = useState<string | null>(null);

  const industryOptions = [
    'Banking',
    'Food, Beverage, Dairy & Pet Food',
    'Equipment Leasing & Financing',
    'Healthcare Software & Services',
    'Information Technology',
    'Insurance',
    'IT Contract Staffing',
    'Legal',
    'Manufacturing',
    'Steel, Metal, Oil & Gas',
    'Wealth Management & Investment',
  ];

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

  const validate = (): boolean => {
    const errs: Record<string, string> = {};

    if (!form.firstName.trim()) {
      errs.firstName = 'First name is required.';
    }

    if (!form.lastName.trim()) {
      errs.lastName = 'Last name is required.';
    }

    if (!form.industry) {
      errs.industry = 'Industry is required.';
    }

    const phoneDigits = form.phone.replace(/\D/g, '');
    if (!form.phone.trim()) {
      errs.phone = 'Phone number is required.';
    } else if (phoneDigits.length < 7) {
      errs.phone = 'Please provide a valid phone number.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim()) {
      errs.email = 'Email is required.';
    } else if (!emailRegex.test(form.email)) {
      errs.email = 'Please provide a valid email format.';
    }

    if (!form.resumeFile) {
      errs.resumeFile = 'Resume upload is required (Max. file size: 50 MB).';
    }

    if (!form.consent) {
      errs.consent = 'Consent is required to submit this form.';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setValidatedNotice(null);

    if (!validate()) return;

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setValidatedNotice(
        'Form validated successfully. Note: Backend email/storage endpoint is not configured in this environment. Please configure your form action endpoint or mail delivery service to receive submissions.'
      );
    }, 400);
  };

  return (
    <div className="flex flex-col bg-white">
      {/* 1. SPLIT HERO SECTION */}
      <SplitHero
        imageSrc="https://worldbridgepartners.com/wp-content/uploads/2025/05/Join-Us-Page-use-Mike-OCallaghan%E2%80%93Pat-Tillman-Memorial-Bridge.jpg"
        imageAlt="Join WorldBridge"
        fallbackTitle="WorldBridge Partners - Join WorldBridge"
        eyebrow="Career Opportunities & Placement"
        title="Join WorldBridge"
        topSlot={
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white/85">
            <button onClick={() => onNavigate('home')} className="hover:underline cursor-pointer text-white">
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5 stroke-[2] text-white/70" />
            <span className="text-white/80">Join Us</span>
            <ChevronRight className="w-3.5 h-3.5 stroke-[2] text-white/70" />
            <span className="text-white font-bold">For Candidate</span>
          </div>
        }
      >
        <p className="text-base sm:text-lg text-white/90 leading-[1.7] font-normal max-w-2xl">
          Take the next step in your professional career with access to executive searches across nationwide industry practices.
        </p>
      </SplitHero>

      {/* 2. MAIN HEADING & RESUME GUIDANCE SECTION WITH VIDEO (WHITE) */}
      <section className="py-24 sm:py-32 bg-white border-b border-[#E5E7EB] relative overflow-hidden">
        <WhiteSectionPattern />

        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 relative z-10">
          <ScrollReveal variant="up" className="mb-14 pb-10 border-b border-[#E5E7EB]">
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="h-[1.5px] w-8 bg-[#5A0013]" />
              <span className="text-[11px] sm:text-xs font-semibold tracking-[0.16em] text-[#5A0013] uppercase">
                Candidate Resources
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-[-0.015em] text-[#0A0646] leading-[1.15]">
              Join WorldBridge Partners (WBP)
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <ScrollReveal variant="left" delay={60} className="lg:col-span-5 space-y-6">
              <h3 className="font-display text-2xl sm:text-3xl lg:text-[34px] font-semibold text-[#0A0646] leading-[1.22]">
                Is your resume helping you - or holding you back?
              </h3>
              <div className="space-y-4 text-base sm:text-[17px] text-[#555555] leading-[1.75] font-normal">
                <p>
                  A strong resume makes a powerful first impression, but common mistakes can prevent candidates from standing out.
                </p>
                <p>
                  This video breaks down 10 things to leave off a resume to keep it clear, relevant, and impactful.
                </p>
                <p>
                  From outdated details to unnecessary information, these tips help job seekers showcase their skills in the best possible way.
                </p>
              </div>
            </ScrollReveal>

            {/* Video Section: HTML5 Responsive Player */}
            <ScrollReveal variant="right" delay={120} className="lg:col-span-7">
              <ArchitecturalFrame accent="navy">
                <div className="relative aspect-[16/9] bg-black shadow-2xl overflow-hidden">
                  <video
                    src="https://worldbridgepartners.com/wp-content/uploads/2026/10/Ten-Things-To-Leave-Off-Your-Resume-new.mp4"
                    controls
                    preload="metadata"
                    className="w-full h-full object-contain"
                  >
                    Your browser does not support the video tag.
                  </video>
                </div>
              </ArchitecturalFrame>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 3. CANDIDATE RESUME SUBMISSION FORM (MAROON) */}
      <section className="py-24 sm:py-32 bg-[#5A0013] text-white relative overflow-hidden">
        <MaroonSectionPattern />
        <BridgeCableBackdrop variant="onMaroon" align="full" className="opacity-50" />

        <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 relative z-10">
          <ScrollReveal variant="up" className="bg-white text-[#1D1D20] border-t-[3px] border-[#0A0646] p-8 sm:p-12 lg:p-14 max-w-3xl mx-auto shadow-[0_24px_60px_-15px_rgba(10,6,70,0.35)]">
            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#0A0646] mb-8 pb-4 border-b border-[#E5E7EB]">
              Submit a Resume As Candidate
            </h3>

            {validatedNotice && (
              <div className="mb-8 p-5 bg-[#FAF8F6] border-t-2 border-[#5A0013] text-sm text-[#0A0646] flex items-start gap-3">
                <Info className="w-5 h-5 text-[#5A0013] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-[#5A0013] mb-1">Integration Status</h4>
                  <p className="leading-relaxed">{validatedNotice}</p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#0A0646] mb-2">
                  Name*
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <input
                      type="text"
                      placeholder="First name"
                      value={form.firstName}
                      onChange={(e) => {
                        setForm({ ...form, firstName: e.target.value });
                        if (errors.firstName) {
                          setErrors((prev) => {
                            const n = { ...prev };
                            delete n.firstName;
                            return n;
                          });
                        }
                      }}
                      className={`w-full px-4 py-3.5 bg-[#FAF8F6] border ${
                        errors.firstName ? 'border-red-500' : 'border-[#D1D5DB]'
                      } text-sm text-[#1D1D20] focus:outline-none focus:border-[#5A0013] focus:bg-white transition-colors`}
                    />
                    {errors.firstName && (
                      <p className="mt-1 text-xs text-red-600">{errors.firstName}</p>
                    )}
                  </div>
                  <div>
                    <input
                      type="text"
                      placeholder="Last name"
                      value={form.lastName}
                      onChange={(e) => {
                        setForm({ ...form, lastName: e.target.value });
                        if (errors.lastName) {
                          setErrors((prev) => {
                            const n = { ...prev };
                            delete n.lastName;
                            return n;
                          });
                        }
                      }}
                      className={`w-full px-4 py-3.5 bg-[#FAF8F6] border ${
                        errors.lastName ? 'border-red-500' : 'border-[#D1D5DB]'
                      } text-sm text-[#1D1D20] focus:outline-none focus:border-[#5A0013] focus:bg-white transition-colors`}
                    />
                    {errors.lastName && (
                      <p className="mt-1 text-xs text-red-600">{errors.lastName}</p>
                    )}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#0A0646] mb-2">
                  Industry*
                </label>
                <select
                  value={form.industry}
                  onChange={(e) => {
                    setForm({ ...form, industry: e.target.value });
                    if (errors.industry) {
                      setErrors((prev) => {
                        const n = { ...prev };
                        delete n.industry;
                        return n;
                      });
                    }
                  }}
                  className={`w-full px-4 py-3.5 bg-[#FAF8F6] border ${
                    errors.industry ? 'border-red-500' : 'border-[#D1D5DB]'
                  } text-sm text-[#1D1D20] focus:outline-none focus:border-[#5A0013] focus:bg-white transition-colors cursor-pointer`}
                >
                  <option value="">Select Industry</option>
                  {industryOptions.map((ind, idx) => (
                    <option key={idx} value={ind}>
                      {ind}
                    </option>
                  ))}
                </select>
                {errors.industry && (
                  <p className="mt-1 text-xs text-red-600">{errors.industry}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#0A0646] mb-2">
                  Phone*
                </label>
                <input
                  type="tel"
                  placeholder="(000) 000-0000"
                  value={form.phone}
                  onChange={(e) => {
                    setForm({ ...form, phone: e.target.value });
                    if (errors.phone) {
                      setErrors((prev) => {
                        const n = { ...prev };
                        delete n.phone;
                        return n;
                      });
                    }
                  }}
                  className={`w-full px-4 py-3.5 bg-[#FAF8F6] border ${
                    errors.phone ? 'border-red-500' : 'border-[#D1D5DB]'
                  } text-sm text-[#1D1D20] focus:outline-none focus:border-[#5A0013] focus:bg-white transition-colors`}
                />
                {errors.phone && (
                  <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#0A0646] mb-2">
                  Email*
                </label>
                <input
                  type="email"
                  placeholder="email@address.com"
                  value={form.email}
                  onChange={(e) => {
                    setForm({ ...form, email: e.target.value });
                    if (errors.email) {
                      setErrors((prev) => {
                        const n = { ...prev };
                        delete n.email;
                        return n;
                      });
                    }
                  }}
                  className={`w-full px-4 py-3.5 bg-[#FAF8F6] border ${
                    errors.email ? 'border-red-500' : 'border-[#D1D5DB]'
                  } text-sm text-[#1D1D20] focus:outline-none focus:border-[#5A0013] focus:bg-white transition-colors`}
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#0A0646] mb-2">
                  Upload Resume*
                </label>
                <div
                  className={`relative border-2 border-dashed ${
                    errors.resumeFile ? 'border-red-500 bg-red-50/20' : 'border-[#CBD5E1] bg-[#FAF8F6]'
                  } p-7 text-center hover:border-[#5A0013] transition-colors cursor-pointer`}
                >
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                    onChange={handleFileChange}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                  <div className="flex flex-col items-center pointer-events-none">
                    <Upload className="w-8 h-8 text-[#5A0013] stroke-[1.75] mb-2" />
                    {form.resumeFile ? (
                      <div className="flex items-center gap-2 text-sm font-semibold text-[#0A0646]">
                        <FileText className="w-4 h-4 text-[#5A0013]" />
                        <span>{form.resumeFile.name}</span>
                        <span className="text-xs text-[#666666]">
                          ({(form.resumeFile.size / (1024 * 1024)).toFixed(2)} MB)
                        </span>
                      </div>
                    ) : (
                      <>
                        <span className="text-sm font-semibold text-[#0A0646]">
                          Choose file or drag and drop
                        </span>
                        <span className="text-xs text-[#666666] mt-1">
                          Accepted formats: PDF, DOC, DOCX
                        </span>
                      </>
                    )}
                  </div>
                </div>
                <div className="mt-1.5 flex items-center justify-between text-xs text-[#666666]">
                  <span>Max. file size: 50 MB.</span>
                </div>
                {errors.resumeFile && (
                  <p className="mt-1 text-xs text-red-600">{errors.resumeFile}</p>
                )}
              </div>

              <div className="pt-4 border-t border-[#E5E7EB] space-y-4">
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    id="candidate-consent"
                    checked={form.consent}
                    onChange={(e) => {
                      setForm({ ...form, consent: e.target.checked });
                      if (errors.consent) {
                        setErrors((prev) => {
                          const n = { ...prev };
                          delete n.consent;
                          return n;
                        });
                      }
                    }}
                    className="mt-1 w-4 h-4 text-[#5A0013] border-[#D1D5DB] rounded-none focus:ring-[#5A0013] cursor-pointer"
                  />
                  <label
                    htmlFor="candidate-consent"
                    className="text-xs font-semibold text-[#0A0646] cursor-pointer select-none"
                  >
                    I Agree
                  </label>
                </div>
                {errors.consent && (
                  <p className="text-xs text-red-600">{errors.consent}</p>
                )}

                <p className="text-xs text-[#555555] leading-relaxed">
                  By entering your phone number and submitting this form, I consent to receive written, verbal, and electronic communication, including but not limited to phone calls, emails, and text messages. We will not send you marketing or promotional text messages; we will only respond to you with an answer to your inquiry or pending application.
                </p>

                <div className="pt-2 text-xs text-[#555555] leading-relaxed space-y-1">
                  <div className="font-semibold text-[#0A0646]">Untitled</div>
                  <p>
                    By providing a telephone number and submitting this form you are consenting to be contacted by SMS text message. Message & data rates may apply. Message frequency may vary. Privacy Policy Link. Reply Help for more information. You can reply STOP to opt-out of further messaging.
                  </p>
                </div>
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-[#5A0013] hover:bg-[#0A0646] text-white text-[13px] font-bold uppercase tracking-[0.07em] cursor-pointer flex items-center justify-center gap-2 wbp-btn-sheen"
                >
                  {isSubmitting ? (
                    <span>Validating Form...</span>
                  ) : (
                    <span>Submit Resume</span>
                  )}
                </button>
              </div>
            </form>
          </ScrollReveal>
        </div>
      </section>

      {/* 4. CALL-TO-ACTION SECTION */}
      <EditorialCtaBanner onNavigate={onNavigate} />
    </div>
  );
};
