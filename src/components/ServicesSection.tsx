import { motion } from 'motion/react';
import {
  ArrowUpRight,
  Briefcase,
  Building2,
  Cpu,
  Layers,
  RefreshCw,
  Rocket,
  ShoppingBag,
  Smartphone,
} from 'lucide-react';
import { SERVICES } from '../data/agencyContent';
import type { ServiceItem } from '../types/agency';

interface ServicesSectionProps {
  onSelectService: (service: ServiceItem) => void;
}

function ServiceIcon({ name }: { name: ServiceItem['iconName'] }) {
  const cls = 'h-5 w-5 text-blue-400';
  switch (name) {
    case 'Building2':
      return <Building2 className={cls} aria-hidden="true" />;
    case 'ShoppingBag':
      return <ShoppingBag className={cls} aria-hidden="true" />;
    case 'Briefcase':
      return <Briefcase className={cls} aria-hidden="true" />;
    case 'Rocket':
      return <Rocket className={cls} aria-hidden="true" />;
    case 'Smartphone':
      return <Smartphone className={cls} aria-hidden="true" />;
    case 'Layers':
      return <Layers className={cls} aria-hidden="true" />;
    case 'RefreshCw':
      return <RefreshCw className={cls} aria-hidden="true" />;
    case 'Cpu':
      return <Cpu className={cls} aria-hidden="true" />;
  }
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section id="services" className="border-b border-white/[0.08] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wider text-blue-400">Our Services</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
              Websites, Android Apps &amp; Custom Software Built for Measurable Growth
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-400">
            Select any service below to pre-fill your project inquiry with the right technical
            scope.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, idx) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.35, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
              className="group flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#0B0D14] p-6 transition-colors duration-150 hover:border-blue-500/40 hover:bg-[#0F121C]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.08] bg-[#121624] group-hover:border-blue-500/30">
                    <ServiceIcon name={service.iconName} />
                  </div>
                  <span className="font-mono-tabular text-xs font-medium text-slate-500">
                    {service.number}.
                  </span>
                </div>

                <h3 className="mt-5 font-display text-lg font-semibold leading-snug text-white">
                  {service.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                  {service.description}
                </p>

                <ul className="mt-4 space-y-1.5 border-t border-white/[0.06] pt-4 text-xs text-slate-300">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="text-violet-400" aria-hidden="true">
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onSelectService(service)}
                className="mt-6 inline-flex items-center justify-between border-t border-white/[0.06] pt-4 text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors cursor-pointer min-h-[40px]"
              >
                <span>Request This Service</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </button>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
