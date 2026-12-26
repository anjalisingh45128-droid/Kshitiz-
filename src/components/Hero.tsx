import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Code2 } from 'lucide-react';

interface HeroProps {
  agencyName: string;
  onStartProject: () => void;
  onExploreServices: () => void;
}

const DISCIPLINES = [
  {
    index: '01',
    title: 'Web Architecture',
    detail: 'Business, E-commerce & Landing Systems',
  },
  {
    index: '02',
    title: 'Android Mobile Apps',
    detail: 'Native Builds & Play Store Launch',
  },
  {
    index: '03',
    title: 'Custom Web Platforms',
    detail: 'Client Portals, Dashboards & APIs',
  },
  {
    index: '04',
    title: 'AI Integrations',
    detail: 'Smart Workflows & Automated Lead Tools',
  },
];

export function Hero({ agencyName, onStartProject, onExploreServices }: HeroProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="top" className="relative overflow-hidden border-b border-white/[0.08]">
      {/* Subtle atmospheric radial glow in electric blue & deep purple */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(37,99,235,0.16),rgba(124,58,237,0.08)_45%,transparent_72%)] blur-2xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 pt-14 pb-12 sm:px-6 sm:pt-20 sm:pb-16 lg:px-8 lg:pt-24 lg:pb-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Left Narrative Column */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-6"
          >
            <p className="mb-4 text-xs font-medium tracking-wider text-blue-400">
              {agencyName} · Website &amp; App Development Agency
            </p>

            <h1 className="font-display text-[clamp(2.25rem,4.2vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-white [text-wrap:balance]">
              We Build Digital Experiences That Grow Your Business.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              From stunning websites to powerful mobile apps, we turn your ideas into reality.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onStartProject}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-950/40 hover:from-blue-500 hover:to-violet-500 transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <span>Get Your Project Started</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onExploreServices}
                className="inline-flex items-center justify-center rounded-lg border border-white/15 bg-white/[0.03] px-6 py-3.5 text-sm font-semibold text-slate-100 hover:border-blue-500/50 hover:bg-white/[0.06] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                Explore Our Services
              </button>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-400">
              <span>Custom Websites &amp; E-commerce</span>
              <span aria-hidden="true">·</span>
              <span>Android Applications</span>
              <span aria-hidden="true">·</span>
              <span>AI-Powered Products</span>
            </div>
          </motion.div>

          {/* Right 16:9 Studio Visual Column */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex"
          >
            <div className="relative w-full overflow-hidden rounded-xl border border-white/[0.1] bg-[#0D1018] aspect-video lg:aspect-auto lg:min-h-[380px]">
              {!imgError ? (
                <img
                  src="/src/assets/images/hero_agency_studio_1795194431659.jpg"
                  alt="Modern dark software engineering studio with geometric UI architecture"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0D1018] via-[#10172A] to-[#17122B] p-8 text-center">
                  <Code2 className="mb-3 h-10 w-10 text-blue-400" aria-hidden="true" />
                  <p className="font-display text-lg font-semibold text-white">{agencyName}</p>
                  <p className="mt-1 text-sm text-slate-400">
                    Websites, Android Apps &amp; Custom Software Engineering
                  </p>
                </div>
              )}

              {/* Measured bottom scrim for subtle caption legibility */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06070B]/85 via-transparent to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 px-5 py-4 text-xs text-slate-300">
                <span>Full-Stack Web &amp; Mobile Engineering</span>
                <span className="text-slate-400">Tailored Quotes Within 24h</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-width 4-column capability strip below hero split */}
        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2 lg:grid-cols-4">
          {DISCIPLINES.map((item) => (
            <div key={item.index} className="bg-[#090B11] px-5 py-4">
              <div className="flex items-baseline gap-2.5">
                <span className="font-mono-tabular text-xs font-medium text-blue-400">
                  {item.index}.
                </span>
                <h2 className="font-display text-sm font-semibold text-white">{item.title}</h2>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
