import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ExternalLink, Layers, X } from 'lucide-react';
import { PORTFOLIO_ITEMS } from '../data/agencyContent';
import type { PortfolioItem } from '../types/agency';

interface PortfolioSectionProps {
  onRequestSimilar: (project: PortfolioItem) => void;
}

const CATEGORIES: Array<'All' | PortfolioItem['category']> = [
  'All',
  'Websites',
  'Mobile Apps',
  'Custom & AI',
];

export function PortfolioSection({ onRequestSimilar }: PortfolioSectionProps) {
  const [activeCategory, setActiveCategory] =
    useState<(typeof CATEGORIES)[number]>('All');
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredItems =
    activeCategory === 'All'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="portfolio" className="border-b border-white/[0.08] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium tracking-wider text-blue-400">
              Portfolio · Sample Work
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
              Sample Website &amp; Mobile App Concepts
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-400">
              Every project below is clearly marked as sample demonstration work illustrating our
              UI architecture, responsive layouts, and engineering capabilities.
            </p>
          </div>

          {/* Interactive Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter portfolio by project category"
            className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-white/[0.08] bg-[#0B0D14] p-1 self-start"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[36px] ${
                    isActive
                      ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Portfolio Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredItems.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.35, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="group flex flex-col overflow-hidden rounded-xl border border-white/[0.08] bg-[#0B0D14] transition-colors hover:border-blue-500/40"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0F1320]">
                {!failedImages[project.id] ? (
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                    }
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0F1424] to-[#17122B] p-6 text-center">
                    <Layers className="mb-2 h-8 w-8 text-blue-400" aria-hidden="true" />
                    <p className="font-display text-base font-semibold text-white">
                      {project.title}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">{project.clientLabel}</p>
                  </div>
                )}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0D14] via-transparent to-transparent opacity-70"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="text-xs font-medium text-violet-400">{project.clientLabel}</p>
                  <h3 className="mt-2 font-display text-xl font-semibold text-white">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{project.summary}</p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.06] pt-4">
                  <span className="text-xs text-slate-400">{project.stack}</span>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[36px]"
                  >
                    <span>Inspect Sample</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Interactive Project Preview Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="portfolio-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-white/15 bg-[#0B0D14] p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-violet-400">
                  {selectedProject.clientLabel}
                </p>
                <h3
                  id="portfolio-modal-title"
                  className="mt-1 font-display text-2xl font-bold text-white"
                >
                  {selectedProject.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project preview"
                className="rounded-lg border border-white/10 p-2 text-slate-400 hover:text-white hover:border-white/25 transition-colors cursor-pointer min-h-[40px] min-w-[40px] flex items-center justify-center"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 overflow-hidden rounded-lg border border-white/[0.08] aspect-[4/3] bg-[#0F1320]">
              {!failedImages[selectedProject.id] ? (
                <img
                  src={selectedProject.image}
                  alt={selectedProject.imageAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-sm text-slate-400">
                  {selectedProject.title}
                </div>
              )}
            </div>

            <p className="mt-5 text-sm leading-relaxed text-slate-300">
              {selectedProject.summary}
            </p>

            <div className="mt-5 border-t border-white/[0.08] pt-5">
              <p className="text-xs font-semibold text-slate-200">
                Sample Architectural Highlights
              </p>
              <ul className="mt-3 space-y-2 text-sm text-slate-400">
                {selectedProject.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2.5">
                    <span className="text-blue-400" aria-hidden="true">
                      —
                    </span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-slate-400">
                Technology Stack: <span className="text-slate-200">{selectedProject.stack}</span>
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-white/[0.08] pt-5">
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="rounded-lg border border-white/10 px-4 py-2.5 text-xs font-medium text-slate-300 hover:text-white transition-colors cursor-pointer min-h-[40px]"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  const proj = selectedProject;
                  setSelectedProject(null);
                  onRequestSimilar(proj);
                }}
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-2.5 text-xs font-semibold text-white hover:from-blue-500 hover:to-violet-500 transition-all cursor-pointer min-h-[40px]"
              >
                <span>Build Something Similar</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
