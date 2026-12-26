import { Github, Instagram, Linkedin, Lock, Twitter } from 'lucide-react';
import type { AgencyConfig } from '../types/agency';

interface FooterProps {
  config: AgencyConfig;
  onOpenOwnerConsole: () => void;
}

export function Footer({ config, onOpenOwnerConsole }: FooterProps) {
  const year = new Date().getFullYear();

  const socials = [
    { label: 'LinkedIn', href: config.linkedinUrl, Icon: Linkedin },
    { label: 'GitHub', href: config.githubUrl, Icon: Github },
    { label: 'X', href: config.xUrl, Icon: Twitter },
    { label: 'Instagram', href: config.instagramUrl, Icon: Instagram },
  ];

  const configuredSocials = socials.filter((s) => s.href.trim().length > 0);

  return (
    <footer className="border-t border-white/[0.08] bg-[#050609] py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <a href="#top" className="font-display text-lg font-bold tracking-tight text-white">
              {config.agencyName}
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-400">
              Website &amp; mobile app development studio crafting responsive web experiences,
              Android applications, and AI-powered digital products.
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold text-slate-200">Navigation</p>
            <ul className="mt-3 grid grid-cols-2 gap-y-2.5 text-sm text-slate-400">
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#why-us" className="hover:text-white transition-colors">
                  Why Choose Us
                </a>
              </li>
              <li>
                <a href="#portfolio" className="hover:text-white transition-colors">
                  Portfolio
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-white transition-colors">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Book Project
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold text-slate-200">Connect &amp; Manage</p>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              {configuredSocials.length > 0 ? (
                configuredSocials.map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-slate-400 hover:border-blue-500/40 hover:text-white transition-colors"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                ))
              ) : (
                <button
                  type="button"
                  onClick={onOpenOwnerConsole}
                  className="text-xs text-slate-400 hover:text-white underline underline-offset-4 transition-colors cursor-pointer"
                >
                  Add social links in Owner Console
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={onOpenOwnerConsole}
              className="mt-4 inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-2 text-xs font-medium text-slate-300 hover:border-white/25 hover:text-white transition-colors cursor-pointer"
            >
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Owner Console</span>
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/[0.08] pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {config.agencyName}. All rights reserved.
          </p>
          <p>Website &amp; Mobile App Development Agency</p>
        </div>
      </div>
    </footer>
  );
}
