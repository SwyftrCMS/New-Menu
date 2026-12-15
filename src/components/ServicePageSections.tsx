import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  CreditCard,
  Globe,
  Layers,
  MailCheck,
  MessageSquare,
  PhoneMissed,
  Smartphone,
  Star,
  Users,
  Zap,
} from 'lucide-react';
import { motion } from 'motion/react';
import { SERVICE_ITEMS, type RouteId } from '../data/navigation';
import {
  SERVICE_PAGES,
  type ServiceId,
  type ServiceTint,
} from '../data/servicePages';
import { ServiceGraphic } from './ServiceGraphic';

interface ServicePageSectionsProps {
  serviceId: ServiceId;
  onSelectRoute: (route: RouteId) => void;
}

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

const SERVICE_TINT_BOX: Record<ServiceTint, string> = {
  sky: 'border-sky-200/80 bg-[#ebf7ff] text-[#0284c7] dark:border-sky-400/25 dark:bg-sky-500/15 dark:text-[#bae6fd]',
  amber:
    'border-amber-200/80 bg-[#fefce8] text-[#ca8a04] dark:border-amber-400/25 dark:bg-amber-400/15 dark:text-amber-300',
  orange:
    'border-orange-200/80 bg-[#fff7ed] text-[#ea580c] dark:border-orange-400/25 dark:bg-orange-500/15 dark:text-[#fdba74]',
  indigo:
    'border-[var(--accent-indigo)]/25 bg-[var(--menu-hover-bg)] text-[var(--accent-indigo-ink)]',
};

const POINT_ICONS: Record<string, typeof Globe> = {
  'mobile-first': Smartphone,
  'easy-updates': Layers,
  'real-enquiries': MailCheck,
  'stop-double-entry': Layers,
  'cut-seat-fees': CreditCard,
  'fewer-status-calls': Users,
  'missed-call-text': PhoneMissed,
  'quote-followups': MessageSquare,
  'google-reviews': Star,
  'email-out-of-spam': MailCheck,
  'bookings-and-deposits': Zap,
  'own-your-accounts': Compass,
};

export function ServicePageSections({
  serviceId,
  onSelectRoute,
}: ServicePageSectionsProps) {
  const content = SERVICE_PAGES[serviceId];
  const [imgBroken, setImgBroken] = useState<Record<string, boolean>>({});
  const iconBoxClass = SERVICE_TINT_BOX[content.secondaryTint];

  const navigateTo = (route: RouteId) => {
    onSelectRoute(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const ownerImgFailed = imgBroken[content.whatItMeans.ownerImage];

  return (
    <div className="transition-colors duration-200">
      {/* Quick Service Switcher Bar */}
      <div className="border-t border-b border-[var(--border-subtle)] bg-[var(--bg-menu)]">
        <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-6 overflow-x-auto px-6 py-3.5 sm:px-8">
          <div className="flex items-center gap-2">
            {SERVICE_ITEMS.map((item) => {
              const isCurrent = item.id === serviceId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo(item.id)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isCurrent
                      ? 'bg-[var(--menu-hover-bg)] text-[var(--menu-selected-ink)]'
                      : 'text-[var(--ink-secondary)] hover:bg-[var(--menu-hover-bg)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {item.title}
                </button>
              );
            })}
          </div>
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className="text-xs font-medium text-[var(--ink-secondary)] whitespace-nowrap shrink-0 transition-colors hover:text-[var(--menu-selected-ink)] cursor-pointer"
          >
            Back to overview
          </button>
        </div>
      </div>

      {/* SECTION 1: What It Means & Why You Should Care */}
      <section
        aria-labelledby="what-it-means-heading"
        className="bg-[var(--bg-canvas)] py-20 transition-colors duration-200 sm:py-28"
      >
        <div className="mx-auto max-w-[1240px] px-6 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left: Direct explanation + 3 crisp "Why care" points */}
            <motion.div
              key={`${serviceId}-meaning`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.26, ease: EASE_OUT }}
              className="lg:col-span-6"
            >
              <p className="section-eyebrow">{content.whatItMeans.eyebrow}</p>
              <h2 id="what-it-means-heading" className="section-h2 mt-3">
                {content.whatItMeans.heading}
              </h2>
              {serviceId === 'digitalise-your-business' && (
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => navigateTo('digital-business-101')}
                    className="btn-primary group"
                  >
                    <span>Set this up now and save yourself $150</span>
                    <ArrowRight
                      aria-hidden="true"
                      className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                    />
                  </button>
                </div>
              )}
              <p className="section-sub mt-5 max-w-[54ch]">
                {content.whatItMeans.summary}
              </p>

              <div className="mt-9 space-y-5 border-t border-[var(--border-subtle)] pt-8">
                {content.whatItMeans.whyPoints.map((point) => {
                  const Icon = POINT_ICONS[point.id] ?? Globe;
                  return (
                    <div key={point.id} className="flex items-start gap-4">
                      <span
                        className={`mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${iconBoxClass}`}
                      >
                        <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="card-h3 text-[1.0625rem]">{point.title}</h3>
                        <p className="mt-1 text-[15px] leading-[1.65] text-[var(--ink-secondary)]">
                          {point.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>

            {/* Right: Authentic Australian Business Owner Photo */}
            <motion.div
              key={`${serviceId}-photo`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.26, delay: 0.05, ease: EASE_OUT }}
              className="lg:col-span-6"
            >
              <div className="overflow-hidden rounded-[1.25rem] border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
                <div className="aspect-[4/3] w-full overflow-hidden">
                  {!ownerImgFailed ? (
                    <img
                      src={content.whatItMeans.ownerImage}
                      alt={content.whatItMeans.ownerImageAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setImgBroken((prev) => ({
                          ...prev,
                          [content.whatItMeans.ownerImage]: true,
                        }))
                      }
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-[var(--bg-mock)] text-sm font-medium text-[var(--ink-secondary)]">
                      {content.whatItMeans.ownerContext}
                    </div>
                  )}
                </div>
                <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-3.5">
                  <p className="text-xs font-medium text-[var(--ink-secondary)]">
                    Built for{' '}
                    <span className="font-semibold text-[var(--ink-primary)]">
                      {content.whatItMeans.ownerContext}
                    </span>
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Visual Example + Clear-Cut Stance & Deliverables */}
      <section
        aria-labelledby="how-we-work-heading"
        className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] py-20 transition-colors duration-200 sm:py-28"
      >
        <div className="mx-auto max-w-[1240px] px-6 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left: Visual Graphic */}
            <div className="order-2 lg:order-1 lg:col-span-6">
              <ServiceGraphic serviceId={serviceId} />
            </div>

            {/* Right: Direct Stance + Practical Deliverables + CTA */}
            <div className="order-1 lg:order-2 lg:col-span-6">
              <p className="section-eyebrow">{content.howWeWork.eyebrow}</p>
              <h2 id="how-we-work-heading" className="section-h2 mt-3">
                {content.howWeWork.heading}
              </h2>
              <p className="section-sub mt-4 max-w-[54ch]">
                {content.howWeWork.stance}
              </p>

              <ul className="mt-8 space-y-4">
                {content.howWeWork.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2
                      aria-hidden="true"
                      className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-indigo-ink)]"
                    />
                    <span className="text-[15.5px] leading-[1.65] text-[var(--ink-primary)]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => navigateTo('contact')}
                  className="btn-primary group"
                >
                  <span>{content.howWeWork.ctaLabel}</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                  />
                </button>

                <button
                  type="button"
                  onClick={() => navigateTo('pricing')}
                  className="btn-secondary"
                >
                  See packages &amp; pricing
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
