import { SAMPLE_TESTIMONIALS } from '../data/agencyContent';

interface AboutAndTestimonialsProps {
  agencyName: string;
  onStartProject: () => void;
}

const DELIVERY_STEPS = [
  {
    step: '01',
    title: 'Discovery & Scope',
    text: 'We clarify your business objectives, target audience, features, and milestone timeline before writing a single line of code.',
  },
  {
    step: '02',
    title: 'Interface & Architecture',
    text: 'Clean, responsive layouts and reliable database schemas are designed together so frontend speed and backend logic align.',
  },
  {
    step: '03',
    title: 'Build, Test & Launch',
    text: 'You review live staging links throughout development, followed by production deployment, SEO checks, and ongoing support.',
  },
];

export function AboutAndTestimonials({ agencyName, onStartProject }: AboutAndTestimonialsProps) {
  return (
    <section id="about" className="border-b border-white/[0.08] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* About Us Block */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-wider text-blue-400">About Us</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
              A Focused Digital Engineering Studio Partnering with Growing Businesses
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              {agencyName} was built to bridge the gap between generic website templates and slow,
              overpriced traditional agencies. We combine clean UI engineering, mobile-first Android
              development, and practical backend integrations so businesses can launch products they
              own and trust.
            </p>
            <button
              type="button"
              onClick={onStartProject}
              className="mt-6 inline-flex items-center justify-center rounded-lg border border-white/15 bg-white/[0.03] px-5 py-2.5 text-xs font-semibold text-white hover:border-blue-500/50 hover:bg-white/[0.06] transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[42px]"
            >
              Discuss Your Project With Us
            </button>
          </div>

          <div className="lg:col-span-7">
            <div className="divide-y divide-white/[0.08] rounded-xl border border-white/[0.08] bg-[#0B0D14]">
              {DELIVERY_STEPS.map((item) => (
                <div key={item.step} className="flex flex-col gap-2 p-6 sm:flex-row sm:gap-6">
                  <span className="font-mono-tabular text-xs font-medium text-violet-400 shrink-0 pt-1">
                    {item.step}.
                  </span>
                  <div>
                    <h3 className="font-display text-base font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sample Testimonials Block — Clearly Marked */}
        <div className="mt-20 border-t border-white/[0.08] pt-16">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-medium tracking-wider text-violet-400">
                Client Feedback · Sample Layout
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Sample Testimonials
              </h2>
            </div>
            <p className="text-xs text-slate-400">
              Clearly marked illustrative examples until verified client reviews are published.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {SAMPLE_TESTIMONIALS.map((item) => (
              <blockquote
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#0B0D14] p-6"
              >
                <p className="text-sm leading-relaxed text-slate-300">{item.quote}</p>
                <footer className="mt-6 border-t border-white/[0.06] pt-4">
                  <p className="text-xs font-semibold text-white">{item.placeholderRole}</p>
                  <p className="mt-0.5 text-xs text-slate-400">{item.projectScope}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
