import { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MessageCircle,
  Send,
  Settings,
} from 'lucide-react';
import { BUDGET_OPTIONS, DEADLINE_OPTIONS } from '../data/agencyContent';
import type {
  AgencyConfig,
  InquiryRecord,
  ProjectInquiryPayload,
  ProjectWantType,
} from '../types/agency';

interface ContactSectionProps {
  config: AgencyConfig;
  preselectedService: string;
  preselectedPackage: string;
  preselectedProjectType: ProjectWantType;
  onOpenOwnerConsole: () => void;
}

const PROJECT_TYPES: ProjectWantType[] = ['Website', 'Mobile App', 'Both'];

export function ContactSection({
  config,
  preselectedService,
  preselectedPackage,
  preselectedProjectType,
  onOpenOwnerConsole,
}: ContactSectionProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [projectType, setProjectType] = useState<ProjectWantType>('Website');
  const [businessName, setBusinessName] = useState('');
  const [projectDescription, setProjectDescription] = useState('');
  const [budget, setBudget] = useState(BUDGET_OPTIONS[1]);
  const [deadline, setDeadline] = useState(DEADLINE_OPTIONS[1]);
  const [selectedService, setSelectedService] = useState('');
  const [selectedPackage, setSelectedPackage] = useState('');

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedInquiry, setSubmittedInquiry] = useState<InquiryRecord | null>(null);
  const [whatsappNotice, setWhatsappNotice] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setSelectedService(preselectedService);
      setSubmittedInquiry(null);
    }
  }, [preselectedService]);

  useEffect(() => {
    if (preselectedPackage) {
      setSelectedPackage(preselectedPackage);
      setSubmittedInquiry(null);
    }
  }, [preselectedPackage]);

  useEffect(() => {
    if (preselectedProjectType) {
      setProjectType(preselectedProjectType);
    }
  }, [preselectedProjectType]);

  const validateClient = (): boolean => {
    const errors: Record<string, string> = {};
    if (fullName.trim().length < 2) {
      errors.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (whatsappNumber.replace(/\D/g, '').length < 7) {
      errors.whatsappNumber = 'Please enter a valid WhatsApp number with country code.';
    }
    if (!businessName.trim()) {
      errors.businessName = 'Please enter your business or project name.';
    }
    if (projectDescription.trim().length < 10) {
      errors.projectDescription =
        'Please share a short summary of your project (at least 10 characters).';
    }
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');
    if (!validateClient()) return;

    const payload: ProjectInquiryPayload = {
      fullName: fullName.trim(),
      email: email.trim(),
      whatsappNumber: whatsappNumber.trim(),
      projectType,
      businessName: businessName.trim(),
      projectDescription: projectDescription.trim(),
      budget,
      deadline,
      selectedService,
      selectedPackage,
    };

    setSubmitting(true);
    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = (await response.json()) as {
        error?: string;
        fieldErrors?: Record<string, string>;
        inquiry?: InquiryRecord;
      };

      if (!response.ok || !data.inquiry) {
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setSubmitError(data.error || 'Could not submit your request. Please try again.');
        return;
      }

      setSubmittedInquiry(data.inquiry);
      setFieldErrors({});
      setFullName('');
      setEmail('');
      setWhatsappNumber('');
      setBusinessName('');
      setProjectDescription('');
      setSelectedService('');
      setSelectedPackage('');
    } catch {
      setSubmitError('Network error while saving your inquiry. Please check your connection.');
    } finally {
      setSubmitting(false);
    }
  };

  const cleanWhatsappDigits = config.whatsappNumber.replace(/\D/g, '');
  const buildWhatsappHref = (customMessage?: string) => {
    if (!cleanWhatsappDigits) return '';
    const msg =
      customMessage ||
      `Hello ${config.agencyName}, I would like to discuss a ${projectType} project.`;
    return `https://wa.me/${cleanWhatsappDigits}?text=${encodeURIComponent(msg)}`;
  };

  const handleWhatsAppClick = (customMessage?: string) => {
    const href = buildWhatsappHref(customMessage);
    if (!href) {
      setWhatsappNotice(true);
      return;
    }
    window.open(href, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contact" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Direct Channels & Booking Info */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-wider text-blue-400">
              Contact &amp; Project Booking
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
              Tell Us About Your Project
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              Complete the project inquiry form with your goals, approximate budget, and timeline.
              Every request is saved directly to our backend database so we can respond promptly
              with a clear scope and quote.
            </p>

            {/* WhatsApp Direct Contact Card */}
            <div className="mt-8 rounded-xl border border-white/[0.08] bg-[#0B0D14] p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-base font-semibold text-white">
                    Direct WhatsApp Chat
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                    Prefer to message directly? Start a WhatsApp conversation with our team to
                    discuss your website or app idea.
                  </p>
                </div>
                <MessageCircle className="h-5 w-5 shrink-0 text-emerald-400" aria-hidden="true" />
              </div>

              {cleanWhatsappDigits ? (
                <p className="mt-3 font-mono-tabular text-xs text-slate-300">
                  Business WhatsApp: {config.whatsappNumber}
                </p>
              ) : (
                <p className="mt-3 text-xs text-slate-400">
                  Business WhatsApp number has not been configured yet. Agency owners can set it in
                  the Owner Console.
                </p>
              )}

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleWhatsAppClick()}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-emerald-500 transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[42px]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </button>

                {!cleanWhatsappDigits && (
                  <button
                    type="button"
                    onClick={onOpenOwnerConsole}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3.5 py-2.5 text-xs font-medium text-slate-300 hover:text-white hover:border-white/30 transition-colors cursor-pointer min-h-[42px]"
                  >
                    <Settings className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Configure Number</span>
                  </button>
                )}
              </div>

              {whatsappNotice && !cleanWhatsappDigits && (
                <div className="mt-4 rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-200">
                  No business WhatsApp number is set yet. Please submit the inquiry form on the
                  right with your WhatsApp number, or if you are the agency owner, add your WhatsApp
                  number in the Owner Console.
                </div>
              )}
            </div>

            {/* Email & Response Expectation */}
            <div className="mt-5 rounded-xl border border-white/[0.08] bg-[#0B0D14] p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-base font-semibold text-white">
                    Business Email Dispatch
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                    {config.businessEmail
                      ? `Inquiries are logged in our database and routed to ${config.businessEmail}.`
                      : 'Inquiries are stored securely in our database and available immediately in the Owner Console for one-click email or WhatsApp reply.'}
                  </p>
                </div>
                <Mail className="h-5 w-5 shrink-0 text-blue-400" aria-hidden="true" />
              </div>
            </div>
          </div>

          {/* Right Project Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-white/[0.1] bg-[#0B0D14] p-6 sm:p-8">
              {submittedInquiry ? (
                <div className="py-4">
                  <div className="flex items-center gap-3 text-emerald-400">
                    <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
                    <span className="text-xs font-semibold uppercase tracking-wider">
                      Project Request Received
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-bold text-white">
                    Thank you, {submittedInquiry.fullName}. Your inquiry is saved.
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    Reference ID:{' '}
                    <span className="font-mono-tabular font-semibold text-blue-400">
                      {submittedInquiry.referenceCode}
                    </span>
                    . {submittedInquiry.emailNote}
                  </p>

                  <div className="mt-6 grid grid-cols-1 gap-4 rounded-lg border border-white/[0.08] bg-[#090B11] p-5 text-xs sm:grid-cols-2">
                    <div>
                      <span className="text-slate-400">Business Name</span>
                      <p className="mt-1 font-medium text-white">{submittedInquiry.businessName}</p>
                    </div>
                    <div>
                      <span className="text-slate-400">Requested Build</span>
                      <p className="mt-1 font-medium text-white">{submittedInquiry.projectType}</p>
                    </div>
                    <div>
                      <span className="text-slate-400">Approximate Budget</span>
                      <p className="mt-1 font-medium text-white">{submittedInquiry.budget}</p>
                    </div>
                    <div>
                      <span className="text-slate-400">Expected Deadline</span>
                      <p className="mt-1 font-medium text-white">{submittedInquiry.deadline}</p>
                    </div>
                    <div>
                      <span className="text-slate-400">Reply Email</span>
                      <p className="mt-1 font-medium text-white">{submittedInquiry.email}</p>
                    </div>
                    <div>
                      <span className="text-slate-400">WhatsApp Contact</span>
                      <p className="mt-1 font-medium text-white">
                        {submittedInquiry.whatsappNumber}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    {cleanWhatsappDigits && (
                      <button
                        type="button"
                        onClick={() =>
                          handleWhatsAppClick(
                            `Hello ${config.agencyName}, I just submitted inquiry ${submittedInquiry.referenceCode} for ${submittedInquiry.businessName} (${submittedInquiry.projectType}).`,
                          )
                        }
                        className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-emerald-500 transition-colors cursor-pointer min-h-[42px]"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>Follow Up on WhatsApp</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => setSubmittedInquiry(null)}
                      className="rounded-lg border border-white/15 px-5 py-2.5 text-xs font-semibold text-slate-200 hover:bg-white/[0.05] transition-colors cursor-pointer min-h-[42px]"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="border-b border-white/[0.08] pb-4">
                    <h3 className="font-display text-xl font-semibold text-white">
                      Project Inquiry Form
                    </h3>
                    {(selectedService || selectedPackage) && (
                      <p className="mt-1.5 text-xs text-blue-400">
                        Pre-selected:{' '}
                        {[selectedService, selectedPackage].filter(Boolean).join(' · ')}
                      </p>
                    )}
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 rounded-lg border border-red-500/40 bg-red-500/10 p-3.5 text-xs text-red-200"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Full Name */}
                    <div>
                      <label
                        htmlFor="inquiry-full-name"
                        className="block text-xs font-medium text-slate-200"
                      >
                        Full Name <span className="text-blue-400">*</span>
                      </label>
                      <input
                        id="inquiry-full-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Your full name"
                        className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#06070B] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 min-h-[44px]"
                      />
                      {fieldErrors.fullName && (
                        <p className="mt-1 text-xs text-red-400">{fieldErrors.fullName}</p>
                      )}
                    </div>

                    {/* Email Address */}
                    <div>
                      <label
                        htmlFor="inquiry-email"
                        className="block text-xs font-medium text-slate-200"
                      >
                        Email Address <span className="text-blue-400">*</span>
                      </label>
                      <input
                        id="inquiry-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#06070B] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 min-h-[44px]"
                      />
                      {fieldErrors.email && (
                        <p className="mt-1 text-xs text-red-400">{fieldErrors.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* WhatsApp Number */}
                    <div>
                      <label
                        htmlFor="inquiry-whatsapp"
                        className="block text-xs font-medium text-slate-200"
                      >
                        WhatsApp Number <span className="text-blue-400">*</span>
                      </label>
                      <input
                        id="inquiry-whatsapp"
                        type="tel"
                        required
                        value={whatsappNumber}
                        onChange={(e) => setWhatsappNumber(e.target.value)}
                        placeholder="+1 555 234 5678 (with country code)"
                        className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#06070B] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 min-h-[44px]"
                      />
                      {fieldErrors.whatsappNumber && (
                        <p className="mt-1 text-xs text-red-400">{fieldErrors.whatsappNumber}</p>
                      )}
                    </div>

                    {/* Business Name */}
                    <div>
                      <label
                        htmlFor="inquiry-business"
                        className="block text-xs font-medium text-slate-200"
                      >
                        Business Name <span className="text-blue-400">*</span>
                      </label>
                      <input
                        id="inquiry-business"
                        type="text"
                        required
                        value={businessName}
                        onChange={(e) => setBusinessName(e.target.value)}
                        placeholder="Company or brand name"
                        className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#06070B] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 min-h-[44px]"
                      />
                      {fieldErrors.businessName && (
                        <p className="mt-1 text-xs text-red-400">{fieldErrors.businessName}</p>
                      )}
                    </div>
                  </div>

                  {/* What do you want? (Website / Mobile App / Both) */}
                  <div>
                    <span className="block text-xs font-medium text-slate-200">
                      What do you want? <span className="text-blue-400">*</span>
                    </span>
                    <div
                      role="radiogroup"
                      aria-label="What do you want?"
                      className="mt-2 grid grid-cols-3 gap-2.5"
                    >
                      {PROJECT_TYPES.map((type) => {
                        const selected = projectType === type;
                        return (
                          <button
                            key={type}
                            type="button"
                            role="radio"
                            aria-checked={selected}
                            onClick={() => setProjectType(type)}
                            className={`rounded-lg border px-3 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[44px] ${
                              selected
                                ? 'border-blue-500 bg-blue-600/20 text-white'
                                : 'border-white/15 bg-[#06070B] text-slate-300 hover:border-white/30'
                            }`}
                          >
                            {type}
                          </button>
                        );
                      })}
                    </div>
                    {fieldErrors.projectType && (
                      <p className="mt-1 text-xs text-red-400">{fieldErrors.projectType}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Approximate Budget */}
                    <div>
                      <label
                        htmlFor="inquiry-budget"
                        className="block text-xs font-medium text-slate-200"
                      >
                        Approximate Budget <span className="text-blue-400">*</span>
                      </label>
                      <select
                        id="inquiry-budget"
                        value={budget}
                        onChange={(e) => setBudget(e.target.value)}
                        className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#06070B] px-3.5 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 min-h-[44px]"
                      >
                        {BUDGET_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Expected Deadline */}
                    <div>
                      <label
                        htmlFor="inquiry-deadline"
                        className="block text-xs font-medium text-slate-200"
                      >
                        Expected Deadline <span className="text-blue-400">*</span>
                      </label>
                      <select
                        id="inquiry-deadline"
                        value={deadline}
                        onChange={(e) => setDeadline(e.target.value)}
                        className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#06070B] px-3.5 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 min-h-[44px]"
                      >
                        {DEADLINE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Project Description */}
                  <div>
                    <label
                      htmlFor="inquiry-description"
                      className="block text-xs font-medium text-slate-200"
                    >
                      Project Description <span className="text-blue-400">*</span>
                    </label>
                    <textarea
                      id="inquiry-description"
                      rows={4}
                      required
                      value={projectDescription}
                      onChange={(e) => setProjectDescription(e.target.value)}
                      placeholder="Describe what you want to build, key features, target users, or reference sites..."
                      className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#06070B] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                    {fieldErrors.projectDescription && (
                      <p className="mt-1 text-xs text-red-400">{fieldErrors.projectDescription}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-950/40 hover:from-blue-500 hover:to-violet-500 disabled:opacity-60 transition-all cursor-pointer min-h-[48px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        <span>Saving Project Request...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" aria-hidden="true" />
                        <span>Submit Project Request</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
