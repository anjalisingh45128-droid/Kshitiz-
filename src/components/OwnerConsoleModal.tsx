import { useEffect, useState } from 'react';
import {
  Check,
  Loader2,
  Lock,
  Mail,
  MessageCircle,
  RefreshCw,
  Settings,
  Trash2,
  X,
} from 'lucide-react';
import type { AgencyConfig, InquiryRecord, InquiryStatus } from '../types/agency';

interface OwnerConsoleModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: AgencyConfig;
  onConfigUpdated: (updated: AgencyConfig) => void;
}

const STATUS_FILTERS: Array<'all' | InquiryStatus> = [
  'all',
  'new',
  'contacted',
  'quoted',
  'archived',
];

export function OwnerConsoleModal({
  isOpen,
  onClose,
  config,
  onConfigUpdated,
}: OwnerConsoleModalProps) {
  const [token, setToken] = useState<string>(() => sessionStorage.getItem('arc_owner_token') || '');
  const [passcode, setPasscode] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  const [activeTab, setActiveTab] = useState<'inquiries' | 'settings'>('inquiries');
  const [inquiries, setInquiries] = useState<InquiryRecord[]>([]);
  const [statusFilter, setStatusFilter] = useState<'all' | InquiryStatus>('all');
  const [loadingInquiries, setLoadingInquiries] = useState(false);

  const [agencyNameInput, setAgencyNameInput] = useState(config.agencyName);
  const [businessEmailInput, setBusinessEmailInput] = useState(config.businessEmail);
  const [whatsappInput, setWhatsappInput] = useState(config.whatsappNumber);
  const [githubInput, setGithubInput] = useState(config.githubUrl);
  const [linkedinInput, setLinkedinInput] = useState(config.linkedinUrl);
  const [xInput, setXInput] = useState(config.xUrl);
  const [instagramInput, setInstagramInput] = useState(config.instagramUrl);
  const [savingSettings, setSavingSettings] = useState(false);
  const [settingsSavedMsg, setSettingsSavedMsg] = useState('');

  useEffect(() => {
    setAgencyNameInput(config.agencyName);
    setBusinessEmailInput(config.businessEmail);
    setWhatsappInput(config.whatsappNumber);
    setGithubInput(config.githubUrl);
    setLinkedinInput(config.linkedinUrl);
    setXInput(config.xUrl);
    setInstagramInput(config.instagramUrl);
  }, [config]);

  const fetchInquiries = async (authToken: string) => {
    setLoadingInquiries(true);
    try {
      const res = await fetch('/api/inquiries', {
        headers: { Authorization: `Bearer ${authToken}` },
      });
      if (res.status === 401) {
        sessionStorage.removeItem('arc_owner_token');
        setToken('');
        return;
      }
      const data = (await res.json()) as { inquiries?: InquiryRecord[] };
      if (data.inquiries) {
        setInquiries(data.inquiries);
      }
    } finally {
      setLoadingInquiries(false);
    }
  };

  useEffect(() => {
    if (isOpen && token) {
      fetchInquiries(token);
    }
  }, [isOpen, token]);

  if (!isOpen) return null;

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);
    try {
      const endpoint = config.adminPasscodeConfigured ? '/api/admin/login' : '/api/admin/setup';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode }),
      });
      const data = (await res.json()) as { token?: string; error?: string };
      if (!res.ok || !data.token) {
        setAuthError(data.error || 'Authentication failed.');
        return;
      }
      sessionStorage.setItem('arc_owner_token', data.token);
      setToken(data.token);
      setPasscode('');
      if (!config.adminPasscodeConfigured) {
        onConfigUpdated({ ...config, adminPasscodeConfigured: true });
      }
    } catch {
      setAuthError('Network error during authentication.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleUpdateStatus = async (id: number, status: InquiryStatus) => {
    const res = await fetch(`/api/inquiries/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      setInquiries((prev) => prev.map((item) => (item.id === id ? { ...item, status } : item)));
    }
  };

  const handleDeleteInquiry = async (id: number) => {
    const res = await fetch(`/api/inquiries/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      setInquiries((prev) => prev.filter((item) => item.id !== id));
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingSettings(true);
    setSettingsSavedMsg('');
    try {
      const res = await fetch('/api/config', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          agencyName: agencyNameInput,
          businessEmail: businessEmailInput,
          whatsappNumber: whatsappInput,
          githubUrl: githubInput,
          linkedinUrl: linkedinInput,
          xUrl: xInput,
          instagramUrl: instagramInput,
        }),
      });
      if (res.ok) {
        const updated = (await res.json()) as AgencyConfig;
        onConfigUpdated(updated);
        setSettingsSavedMsg('Agency settings saved to database.');
      }
    } finally {
      setSavingSettings(false);
    }
  };

  const filteredInquiries =
    statusFilter === 'all' ? inquiries : inquiries.filter((i) => i.status === statusFilter);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="owner-console-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-white/15 bg-[#0B0D14]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/[0.08] px-6 py-4">
          <div>
            <h2 id="owner-console-title" className="font-display text-lg font-bold text-white">
              Agency Owner Console
            </h2>
            <p className="text-xs text-slate-400">
              Manage saved client inquiries, reply directly, and configure agency contact details
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Owner Console"
            className="rounded-lg border border-white/10 p-2 text-slate-400 hover:text-white cursor-pointer min-h-[40px] min-w-[40px] flex items-center justify-center"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {!token ? (
            <form onSubmit={handleAuthSubmit} className="mx-auto max-w-sm py-8">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-blue-500/30 bg-blue-600/15 text-blue-400">
                <Lock className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold text-white">
                {config.adminPasscodeConfigured
                  ? 'Sign in to Owner Console'
                  : 'Set Owner Console Passcode'}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                {config.adminPasscodeConfigured
                  ? 'Enter your passcode to view submitted project inquiries and update agency contact settings.'
                  : 'Create an owner passcode (minimum 4 characters) to protect your client inquiry database.'}
              </p>

              {authError && (
                <p className="mt-3 rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2 text-xs text-red-300">
                  {authError}
                </p>
              )}

              <label htmlFor="owner-passcode" className="mt-4 block text-xs font-medium text-slate-300">
                Passcode
              </label>
              <input
                id="owner-passcode"
                type="password"
                required
                minLength={4}
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="Enter passcode"
                className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#06070B] px-3.5 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none min-h-[44px]"
              />

              <button
                type="submit"
                disabled={authLoading}
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2.5 text-xs font-semibold text-white hover:from-blue-500 hover:to-violet-500 cursor-pointer min-h-[44px]"
              >
                {authLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : config.adminPasscodeConfigured ? (
                  'Unlock Console'
                ) : (
                  'Set Passcode & Open Console'
                )}
              </button>
            </form>
          ) : (
            <>
              {/* Console Tabs */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
                <div className="inline-flex rounded-lg border border-white/[0.08] bg-[#06070B] p-1">
                  <button
                    type="button"
                    onClick={() => setActiveTab('inquiries')}
                    className={`rounded-md px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      activeTab === 'inquiries'
                        ? 'bg-blue-600 text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Client Inquiries ({inquiries.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('settings')}
                    className={`inline-flex items-center gap-1.5 rounded-md px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      activeTab === 'settings'
                        ? 'bg-blue-600 text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <Settings className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Agency Settings</span>
                  </button>
                </div>

                {activeTab === 'inquiries' && (
                  <button
                    type="button"
                    onClick={() => fetchInquiries(token)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-white cursor-pointer"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    <span>Refresh</span>
                  </button>
                )}
              </div>

              {activeTab === 'inquiries' ? (
                <div className="mt-5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {STATUS_FILTERS.map((status) => (
                      <button
                        key={status}
                        type="button"
                        onClick={() => setStatusFilter(status)}
                        className={`rounded-md px-3 py-1.5 text-xs font-medium capitalize transition-colors cursor-pointer ${
                          statusFilter === status
                            ? 'bg-white/15 text-white'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        {status}
                      </button>
                    ))}
                  </div>

                  {loadingInquiries ? (
                    <div className="flex items-center justify-center py-12 text-xs text-slate-400">
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Loading inquiries from SQLite database...
                    </div>
                  ) : filteredInquiries.length === 0 ? (
                    <div className="mt-6 rounded-xl border border-white/[0.08] bg-[#06070B] p-8 text-center text-sm text-slate-400">
                      No inquiries found for this filter yet.
                    </div>
                  ) : (
                    <div className="mt-4 space-y-4">
                      {filteredInquiries.map((inq) => {
                        const clientWhatsappDigits = inq.whatsappNumber.replace(/\D/g, '');
                        const mailSubject = `Re: Your ${inq.projectType} Project Inquiry (${inq.referenceCode})`;
                        const mailBody = `Hi ${inq.fullName},\n\nThank you for reaching out to ${config.agencyName} regarding ${inq.businessName}.\n\nI reviewed your ${inq.projectType} request (${inq.budget}, target timeline: ${inq.deadline}) and would love to discuss next steps.\n\nBest regards,\n${config.agencyName}`;
                        const whatsappReply = `Hi ${inq.fullName}, thank you for contacting ${config.agencyName} about ${inq.businessName} (${inq.referenceCode}). When is a good time to discuss your ${inq.projectType} project?`;

                        return (
                          <article
                            key={inq.id}
                            className="rounded-xl border border-white/[0.08] bg-[#06070B] p-5"
                          >
                            <div className="flex flex-wrap items-start justify-between gap-4">
                              <div>
                                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                                  <span className="font-mono-tabular font-semibold text-blue-400">
                                    {inq.referenceCode}
                                  </span>
                                  <span aria-hidden="true">·</span>
                                  <span>{inq.projectType}</span>
                                  <span aria-hidden="true">·</span>
                                  <span>{inq.budget}</span>
                                  <span aria-hidden="true">·</span>
                                  <span>{new Date(inq.createdAt).toLocaleString()}</span>
                                </div>
                                <h3 className="mt-1 font-display text-base font-semibold text-white">
                                  {inq.fullName} — {inq.businessName}
                                </h3>
                              </div>

                              <div className="flex items-center gap-2">
                                <select
                                  aria-label={`Status for ${inq.referenceCode}`}
                                  value={inq.status}
                                  onChange={(e) =>
                                    handleUpdateStatus(inq.id, e.target.value as InquiryStatus)
                                  }
                                  className="rounded-lg border border-white/15 bg-[#0B0D14] px-2.5 py-1.5 text-xs text-white focus:border-blue-500 focus:outline-none"
                                >
                                  <option value="new">New</option>
                                  <option value="contacted">Contacted</option>
                                  <option value="quoted">Quoted</option>
                                  <option value="archived">Archived</option>
                                </select>

                                <button
                                  type="button"
                                  onClick={() => handleDeleteInquiry(inq.id)}
                                  aria-label={`Delete inquiry ${inq.referenceCode}`}
                                  className="rounded-lg border border-white/10 p-1.5 text-slate-400 hover:border-red-500/40 hover:text-red-400 cursor-pointer"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            </div>

                            <p className="mt-3 text-sm leading-relaxed text-slate-300">
                              {inq.projectDescription}
                            </p>

                            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-slate-400">
                              <span>Email: {inq.email}</span>
                              <span>WhatsApp: {inq.whatsappNumber}</span>
                              <span>Deadline: {inq.deadline}</span>
                              {inq.selectedService && <span>Service: {inq.selectedService}</span>}
                              {inq.selectedPackage && <span>Package: {inq.selectedPackage}</span>}
                            </div>

                            <div className="mt-4 flex flex-wrap items-center gap-2.5 border-t border-white/[0.06] pt-3">
                              <a
                                href={`mailto:${encodeURIComponent(inq.email)}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(mailBody)}`}
                                className="inline-flex items-center gap-1.5 rounded-lg border border-blue-500/40 bg-blue-600/15 px-3 py-1.5 text-xs font-semibold text-blue-300 hover:bg-blue-600/25"
                              >
                                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Reply via Email</span>
                              </a>

                              {clientWhatsappDigits && (
                                <a
                                  href={`https://wa.me/${clientWhatsappDigits}?text=${encodeURIComponent(whatsappReply)}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-600/15 px-3 py-1.5 text-xs font-semibold text-emerald-300 hover:bg-emerald-600/25"
                                >
                                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>Reply on WhatsApp</span>
                                </a>
                              )}

                              <span className="ml-auto text-xs text-slate-500">
                                Email delivery: {inq.emailStatus}
                              </span>
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  )}
                </div>
              ) : (
                <form onSubmit={handleSaveSettings} className="mt-5 space-y-4 max-w-xl">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-medium text-slate-300">
                        Agency Name
                      </label>
                      <input
                        type="text"
                        required
                        value={agencyNameInput}
                        onChange={(e) => setAgencyNameInput(e.target.value)}
                        className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#06070B] px-3.5 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-300">
                        Business Email (receives inquiry alerts)
                      </label>
                      <input
                        type="email"
                        value={businessEmailInput}
                        onChange={(e) => setBusinessEmailInput(e.target.value)}
                        placeholder="hello@yourdomain.com"
                        className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#06070B] px-3.5 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-300">
                      Business WhatsApp Number (with country code)
                    </label>
                    <input
                      type="tel"
                      value={whatsappInput}
                      onChange={(e) => setWhatsappInput(e.target.value)}
                      placeholder="+15551234567"
                      className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#06070B] px-3.5 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-medium text-slate-300">
                        LinkedIn URL
                      </label>
                      <input
                        type="url"
                        value={linkedinInput}
                        onChange={(e) => setLinkedinInput(e.target.value)}
                        placeholder="https://linkedin.com/company/..."
                        className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#06070B] px-3.5 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-300">
                        GitHub URL
                      </label>
                      <input
                        type="url"
                        value={githubInput}
                        onChange={(e) => setGithubInput(e.target.value)}
                        placeholder="https://github.com/..."
                        className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#06070B] px-3.5 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-300">
                        X / Twitter URL
                      </label>
                      <input
                        type="url"
                        value={xInput}
                        onChange={(e) => setXInput(e.target.value)}
                        placeholder="https://x.com/..."
                        className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#06070B] px-3.5 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-300">
                        Instagram URL
                      </label>
                      <input
                        type="url"
                        value={instagramInput}
                        onChange={(e) => setInstagramInput(e.target.value)}
                        placeholder="https://instagram.com/..."
                        className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#06070B] px-3.5 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  {settingsSavedMsg && (
                    <p className="inline-flex items-center gap-1.5 text-xs text-emerald-400">
                      <Check className="h-3.5 w-3.5" />
                      <span>{settingsSavedMsg}</span>
                    </p>
                  )}

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={savingSettings}
                      className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-2.5 text-xs font-semibold text-white hover:from-blue-500 hover:to-violet-500 cursor-pointer min-h-[42px]"
                    >
                      {savingSettings ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        'Save Agency Settings'
                      )}
                    </button>
                  </div>
                </form>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
