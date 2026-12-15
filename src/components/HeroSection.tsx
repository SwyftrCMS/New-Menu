import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ROUTE_PREVIEWS, type RouteId } from '../data/navigation';

interface HeroSectionProps {
  activeRoute: Exclude<RouteId, 'digital-business-101'>;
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
      className="relative overflow-hidden bg-[var(--bg-mock)] py-24 transition-colors duration-200 sm:py-32 lg:py-40"
    >
      {/* Matching dual radial glows & dot matrix from techstack-sydney-v2.pages.dev */}
      <div
        aria-hidden="true"
        className="hero-dot-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_78%_68%_at_50%_20%,#000_30%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 52% 86% at 0% 48%, var(--hero-glow-left), transparent 100%), radial-gradient(ellipse 52% 86% at 100% 48%, var(--hero-glow-right), transparent 100%)',
        }}
      />

      <div className="relative mx-auto max-w-[928px] px-6 text-center sm:px-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeRoute}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: EASE_OUT }}
            className="flex flex-col items-center"
          >
            <p className="section-eyebrow mb-4">{preview.eyebrow}</p>

            <h1 id="hero-heading" className="hero-h1 max-w-4xl">
              {preview.headlinePrefix}
              <span className="hero-accent-text">{preview.headlineAccent}</span>
            </h1>

            <p className="hero-subline mx-auto mt-6 max-w-[40rem]">
              {preview.subtitle}
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => setAuditRequested((prev) => !prev)}
                className="btn-primary group"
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
                className="btn-secondary"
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
                Thanks, your request for{' '}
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
