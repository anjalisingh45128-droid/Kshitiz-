import { motion } from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import { PRICING_TIERS } from '../data/agencyContent';
import type { PricingTier } from '../types/agency';

interface PricingSectionProps {
  onSelectPackage: (tier: PricingTier) => void;
}

export function PricingSection({ onSelectPackage }: PricingSectionProps) {
  return (
    <section id="pricing" className="border-b border-white/[0.08] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wider text-violet-400">
            Packages &amp; Scoping
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
            Transparent Scopes Tailored to Your Requirements
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400">
            Rather than locking you into rigid fixed fees, every package is quoted after reviewing
            your exact goals, integrations, and timeline.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {PRICING_TIERS.map((tier, idx) => (
            <motion.article
              key={tier.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.35, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className={`flex flex-col justify-between rounded-xl border p-6 transition-colors ${
                tier.featured
                  ? 'border-blue-500/50 bg-[#0E1322]'
                  : 'border-white/[0.08] bg-[#0B0D14] hover:border-white/20'
              }`}
            >
              <div>
                <p className="text-xs font-medium text-blue-400">{tier.subtitle}</p>
                <h3 className="mt-2 font-display text-xl font-semibold text-white">
                  {tier.name}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">{tier.idealFor}</p>

                <div className="mt-6 border-y border-white/[0.08] py-4">
                  <p className="font-display text-2xl font-bold tracking-tight text-white">
                    {tier.priceLabel}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    Custom estimate based on project scope
                  </p>
                </div>

                <ul className="mt-5 space-y-3 text-xs leading-relaxed text-slate-300">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-400"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onSelectPackage(tier)}
                className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-3 text-xs font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                  tier.featured
                    ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white hover:from-blue-500 hover:to-violet-500'
                    : 'border border-white/15 bg-white/[0.03] text-slate-100 hover:border-blue-500/50 hover:bg-white/[0.06]'
                }`}
              >
                <span>Get a Quote</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
