import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ROUTE_PREVIEWS, type RouteId } from '../data/navigation';

interface HeroSectionProps {
  activeRoute: RouteId;
  onOpenServices: () => void;
  isServicesOpen: boolean;
}

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export function HeroSection({
  activeRoute,
  onOpenServices,
  isServicesOpen,
}: HeroSectionProps) {
  const preview = ROUTE_PREVIEWS[activeRoute];
  const [auditRequested, setAuditRequested] = useState(false);

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden py-20 sm:py-28 lg:py-32"
    >
      {/* Subtle uplifting SaaS ambient glow */}
      <div
        aria-hidden="true"
        className="hero-dot-grid pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_15%,#000_35%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-[380px] w-[680px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-indigo-500/12 via-sky-400/10 to-violet-500/12 blur-3xl dark:from-indigo-500/18 dark:via-sky-400/10 dark:to-violet-500/15"
      />

      <div className="relative mx-auto max-w-[920px] px-4 text-center sm:px-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeRoute}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: EASE_OUT }}
            className="flex flex-col items-center"
          >
            <p className="mb-4 text-sm font-medium text-indigo-600 dark:text-indigo-400">
              {preview.eyebrow}
            </p>

            <h1
              id="hero-heading"
              className="max-w-3xl text-[clamp(2.25rem,4.5vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-balance text-slate-950 dark:text-white"
            >
              {preview.headlinePrefix}
              <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-sky-500 bg-clip-text text-transparent dark:from-indigo-400 dark:via-violet-400 dark:to-sky-400">
                {preview.headlineAccent}
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              {preview.subtitle}
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
              <button
                type="button"
                onClick={() => setAuditRequested((prev) => !prev)}
                className="group inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-all duration-150 hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:bg-indigo-500 dark:hover:bg-indigo-400 dark:hover:text-slate-950 cursor-pointer whitespace-nowrap shrink-0"
              >
                {auditRequested ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>Audit Requested</span>
                  </>
                ) : (
                  <>
                    <span>{preview.ctaLabel}</span>
                    <ArrowRight
                      aria-hidden="true"
                      className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                    />
                  </>
                )}
              </button>

              <button
                type="button"
                data-services-toggle="true"
                onClick={onOpenServices}
                className="inline-flex items-center rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors duration-150 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-700 dark:hover:bg-slate-800 dark:hover:text-white cursor-pointer whitespace-nowrap shrink-0"
              >
                {isServicesOpen ? 'Close Services' : 'Explore Services'}
              </button>
            </div>

            {auditRequested && (
              <motion.p
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 text-sm text-slate-600 dark:text-slate-400"
              >
                Thanks — your free audit request for{' '}
                <span className="font-medium text-slate-900 dark:text-slate-100">
                  {preview.eyebrow}
                </span>{' '}
                is noted.
              </motion.p>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
