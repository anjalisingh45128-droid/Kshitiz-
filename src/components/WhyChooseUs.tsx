import { motion } from 'motion/react';
import { WHY_CHOOSE_US } from '../data/agencyContent';

interface WhyChooseUsProps {
  onStartProject: () => void;
}

export function WhyChooseUs({ onStartProject }: WhyChooseUsProps) {
  return (
    <section id="why-us" className="border-b border-white/[0.08] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Sticky Editorial Summary */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-wider text-violet-400">Why Choose Us</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
              Built with Engineering Discipline and Business Clarity
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              Great design only matters when it loads quickly, works across every screen size, and
              turns visitors into paying customers. Every engagement is structured around clear
              communication and predictable shipping.
            </p>

            <div className="mt-8 rounded-xl border border-white/[0.08] bg-[#0B0D14] p-6">
              <p className="font-display text-base font-semibold text-white">
                Direct Engineer-Led Collaboration
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Share your goals once—we translate them into wireframes, production code, and a
                launch-ready website or Android application with clear weekly checkpoints.
              </p>
              <button
                type="button"
                onClick={onStartProject}
                className="mt-5 inline-flex items-center justify-center rounded-lg border border-blue-500/40 bg-blue-600/15 px-4 py-2.5 text-xs font-semibold text-blue-300 hover:bg-blue-600/25 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
              >
                Book a Project Consultation
              </button>
            </div>
          </div>

          {/* Right Structured 6-Pillar Grid */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2">
              {WHY_CHOOSE_US.map((item, idx) => (
                <motion.div
                  key={item.number}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.35, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  className="bg-[#090B11] p-6 transition-colors hover:bg-[#0E111B]"
                >
                  <span className="font-mono-tabular text-xs font-medium text-blue-400">
                    {item.number}.
                  </span>
                  <h3 className="mt-3 font-display text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
