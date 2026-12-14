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
      className="relative overflow-hidden bg-[var(--bg-canvas)] py-24 transition-colors duration-200 sm:py-32 lg:py-40"
    >
      {/* Subtle dot backdrop and matching dual radial glows from techstack-sydney-v2 */}
      <div
        aria-hidden="true"
        className="hero-dot-grid pointer-events-none absolute inset-0 opacity-65 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,#000_35%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-80 w-80 rounded-full bg-[#9333ea]/12 blur-3xl dark:bg-[#9333ea]/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-4 right-1/4 h-80 w-80 rounded-full bg-[#3b82f6]/12 blur-3xl dark:bg-[#38bdf8]/15"
      />

      <div className="relative mx-auto max-w-[960px] px-6 text-center sm:px-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeRoute}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: EASE_OUT }}
            className="flex flex-col items-center"
          >
            <p className="mb-5 text-sm font-medium tracking-wide text-[var(--accent-indigo-ink)]">
              {preview.eyebrow}
            </p>

            <h1
              id="hero-heading"
              className="max-w-3xl text-[clamp(2.35rem,4.6vw,3.85rem)] font-bold leading-[1.08] tracking-[-0.03em] text-balance text-[var(--ink-primary)]"
            >
              {preview.headlinePrefix}
              <span className="hero-accent-text">{preview.headlineAccent}</span>
            </h1>

            <p className="mt-6 max-w-[58ch] text-base leading-[1.7] text-[var(--ink-secondary)] sm:text-[1.125rem]">
              {preview.subtitle}
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => setAuditRequested((prev) => !prev)}
                className="group inline-flex items-center gap-2 rounded-lg bg-[var(--accent-indigo)] px-5 py-3 text-sm font-semibold text-white shadow-xs transition-all duration-150 hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-indigo-ink)] cursor-pointer whitespace-nowrap shrink-0"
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
                className="inline-flex items-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-3 text-sm font-semibold text-[var(--ink-primary)] transition-colors duration-150 hover:border-[var(--accent-indigo)]/45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-indigo-ink)] cursor-pointer whitespace-nowrap shrink-0"
              >
                {isServicesOpen ? 'Close Services' : 'Explore Services'}
              </button>
            </div>

            {auditRequested && (
              <motion.p
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-5 text-sm text-[var(--ink-secondary)]"
              >
                Thanks — your free audit request for{' '}
                <span className="font-semibold text-[var(--ink-primary)]">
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
