import { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  Compass,
  CreditCard,
  Globe,
  Layers,
  Lightbulb,
  MailCheck,
  MessageSquare,
  PhoneMissed,
  Search,
  Smartphone,
  Star,
  Users,
  Zap,
} from 'lucide-react';
import { motion } from 'motion/react';
import { SERVICE_ITEMS, type RouteId } from '../data/navigation';
import {
  SERVICE_PAGES,
  type AccentTone,
  type ServiceId,
} from '../data/servicePages';
import { ServiceGraphic } from './ServiceGraphic';

interface ServicePageSectionsProps {
  serviceId: ServiceId;
  onSelectRoute: (route: RouteId) => void;
}

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

const HOOK_TONE_STYLES: Record<
  AccentTone,
  {
    iconBox: string;
    cardHover: string;
  }
> = {
  blue: {
    iconBox:
      'border-sky-200/80 bg-[#ebf7ff] text-[#0284c7] dark:border-sky-400/25 dark:bg-sky-500/15 dark:text-[#bae6fd]',
    cardHover: 'hover:border-[var(--accent-indigo)]/50',
  },
  orange: {
    iconBox:
      'border-orange-200/80 bg-[#fff7ed] text-[#ea580c] dark:border-orange-400/25 dark:bg-orange-500/15 dark:text-[#fdba74]',
    cardHover: 'hover:border-[var(--accent-indigo)]/50',
  },
  yellow: {
    iconBox:
      'border-amber-200/80 bg-[#fefce8] text-[#ca8a04] dark:border-amber-400/25 dark:bg-amber-400/15 dark:text-amber-300',
    cardHover: 'hover:border-[var(--accent-indigo)]/50',
  },
};

const HOOK_ICONS: Record<string, typeof Globe> = {
  'mobile-dropoffs': Smartphone,
  'search-visibility': Search,
  'rigid-templates': Layers,
  'spreadsheet-sprawl': Layers,
  'per-seat-creep': CreditCard,
  'client-chasing': Users,
  'missed-call-textback': PhoneMissed,
  'manual-followups': MessageSquare,
  'review-requests': Star,
  'email-deliverability': MailCheck,
  'booking-payment-friction': Zap,
  'fragmented-ownership': Compass,
};

export function ServicePageSections({
  serviceId,
  onSelectRoute,
}: ServicePageSectionsProps) {
  const content = SERVICE_PAGES[serviceId];
  const [pitchRequested, setPitchRequested] = useState(false);
  const [imgBroken, setImgBroken] = useState<Record<string, boolean>>({});

  const handleServiceSwitch = (id: ServiceId) => {
    setPitchRequested(false);
    onSelectRoute(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const ownerImgFailed = imgBroken[content.spotlight.ownerImage];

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
                  onClick={() => handleServiceSwitch(item.id)}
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
            onClick={() => onSelectRoute('home')}
            className="text-xs font-medium text-[var(--ink-secondary)] whitespace-nowrap shrink-0 transition-colors hover:text-[var(--menu-selected-ink)] cursor-pointer"
          >
            Back to overview
          </button>
        </div>
      </div>

      {/* AUSTRALIAN BUSINESS SPOTLIGHT + SAAS GRAPHIC */}
      <section className="relative overflow-hidden bg-[var(--bg-canvas)] py-20 transition-colors duration-200 sm:py-28">
        <div className="relative mx-auto max-w-[1240px] px-6 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left: Authentic Australian Owner Photography */}
            <motion.div
              key={`${serviceId}-photo`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32, ease: EASE_OUT }}
              className="lg:col-span-6"
            >
              <div className="overflow-hidden rounded-[1.25rem] border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
                <div className="aspect-[4/3] w-full overflow-hidden">
                  {!ownerImgFailed ? (
                    <img
                      src={content.spotlight.ownerImage}
                      alt={content.spotlight.ownerImageAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setImgBroken((prev) => ({
                          ...prev,
                          [content.spotlight.ownerImage]: true,
                        }))
                      }
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-[var(--bg-mock)] text-sm font-medium text-[var(--ink-secondary)]">
                      {content.spotlight.ownerContext}
                    </div>
                  )}
                </div>
                <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-3.5">
                  <p className="text-xs font-medium text-[var(--ink-secondary)]">
                    Built for{' '}
                    <span className="font-semibold text-[var(--ink-primary)]">
                      {content.spotlight.ownerContext}
                    </span>
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Right: Copy + Live SaaS Graphic */}
            <motion.div
              key={`${serviceId}-graphic`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32, delay: 0.06, ease: EASE_OUT }}
              className="space-y-8 lg:col-span-6"
            >
              <div>
                <p className="section-eyebrow">{content.spotlight.eyebrow}</p>
                <h2 className="section-h2 mt-3">{content.spotlight.heading}</h2>
                <p className="section-sub mt-4 max-w-[55ch]">
                  {content.spotlight.body}
                </p>
              </div>

              <ServiceGraphic serviceId={serviceId} />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 1. PAIN POINT HOOKS (How we solve a big problem) */}
      <section
        aria-labelledby="pain-hooks-heading"
        className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] py-24 transition-colors duration-200 sm:py-32"
      >
        <div className="mx-auto max-w-[1240px] px-6 sm:px-8">
          <div className="max-w-2xl">
            <p className="section-eyebrow">{content.painHooksIntro.eyebrow}</p>
            <h2 id="pain-hooks-heading" className="section-h2 mt-3">
              {content.painHooksIntro.heading}
            </h2>
            <p className="section-sub mt-5 max-w-[55ch]">
              {content.painHooksIntro.subtext}
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-7">
            {content.painHooks.map((hook, idx) => {
              const tone = HOOK_TONE_STYLES[hook.tone];
              const Icon = HOOK_ICONS[hook.id] ?? Globe;

              return (
                <motion.div
                  key={hook.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.28, delay: idx * 0.06, ease: EASE_OUT }}
                  className={`flex flex-col justify-between rounded-[1.25rem] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-7 transition-all duration-200 hover:-translate-y-0.5 sm:p-9 ${tone.cardHover}`}
                >
                  <div>
                    <span
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border ${tone.iconBox}`}
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <h3 className="card-h3 mt-6">{hook.headline}</h3>
                    <p className="mt-3.5 text-[15px] leading-[1.68] text-[var(--ink-secondary)]">
                      {hook.solutionSummary}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. EDUCATIONAL SECTION (Common issues, why they exist, business impact) */}
      <section
        aria-labelledby="educational-heading"
        className="border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-24 transition-colors duration-200 sm:py-32"
      >
        <div className="mx-auto max-w-[1240px] px-6 sm:px-8">
          <div className="max-w-2xl">
            <p className="section-eyebrow">{content.educationalIntro.eyebrow}</p>
            <h2 id="educational-heading" className="section-h2 mt-3">
              {content.educationalIntro.heading}
            </h2>
            <p className="section-sub mt-5 max-w-[55ch]">
              {content.educationalIntro.subtext}
            </p>
          </div>

          <div className="mt-14 divide-y divide-[var(--border-subtle)] rounded-[1.25rem] border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
            {content.educationalIssues.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-1 gap-8 p-7 sm:p-10 lg:grid-cols-12 lg:gap-12"
              >
                <div className="lg:col-span-4">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[var(--accent-indigo-ink)]">
                    <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Common issue</span>
                  </div>
                  <h3 className="card-h3 mt-2.5">{item.issue}</h3>
                </div>

                <div className="lg:col-span-4">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[var(--ink-secondary)]">
                    <Lightbulb
                      className="h-3.5 w-3.5 text-[var(--accent-indigo-ink)]"
                      aria-hidden="true"
                    />
                    <span>Why it exists</span>
                  </div>
                  <p className="mt-2.5 text-[15px] leading-[1.68] text-[var(--ink-secondary)]">
                    {item.whyItExists}
                  </p>
                </div>

                <div className="lg:col-span-4">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[var(--ink-secondary)]">
                    <ArrowRight
                      className="h-3.5 w-3.5 text-[var(--accent-indigo-ink)]"
                      aria-hidden="true"
                    />
                    <span>Impact on your business</span>
                  </div>
                  <p className="mt-2.5 text-[15px] leading-[1.68] text-[var(--ink-secondary)]">
                    {item.businessImpact}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. SALES PITCH (NOT A PROMISE: How we implement a solution & problems we fix) */}
      <section
        aria-labelledby="implementation-heading"
        className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] py-24 transition-colors duration-200 sm:py-32"
      >
        <div className="mx-auto max-w-[1240px] px-6 sm:px-8">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-20">
            <div className="lg:col-span-6">
              <p className="section-eyebrow">
                {content.implementationPitch.eyebrow}
              </p>
              <h2 id="implementation-heading" className="section-h2 mt-3">
                {content.implementationPitch.heading}
              </h2>
              <p className="section-sub mt-5 max-w-[55ch]">
                {content.implementationPitch.approachSummary}
              </p>

              <ul className="mt-9 space-y-5">
                {content.implementationPitch.implementationSteps.map((step) => (
                  <li key={step} className="flex items-start gap-3.5">
                    <CheckCircle2
                      aria-hidden="true"
                      className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-indigo-ink)]"
                    />
                    <span className="text-[15.5px] leading-[1.68] text-[var(--ink-primary)]">
                      {step}
                    </span>
                  </li>
                ))}
              </ul>

              <p className="mt-8 max-w-[55ch] text-[13px] leading-relaxed text-[var(--ink-secondary)]">
                {content.implementationPitch.disclaimerNote}
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="flex h-full flex-col justify-between rounded-[1.25rem] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-7 sm:p-10">
                <div>
                  <h3 className="card-h3">
                    Problems this implementation addresses
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    Concrete friction points we work to remove for{' '}
                    {content.title.toLowerCase()}.
                  </p>

                  <ul className="mt-7 divide-y divide-[var(--border-subtle)] border-t border-b border-[var(--border-subtle)]">
                    {content.implementationPitch.problemsWeFix.map((problem) => (
                      <li
                        key={problem}
                        className="flex items-start gap-3.5 py-4 text-[15px] leading-[1.65] text-[var(--ink-primary)]"
                      >
                        <Check
                          aria-hidden="true"
                          className="mt-1 h-4 w-4 shrink-0 text-[var(--accent-indigo-ink)]"
                        />
                        <span>{problem}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-9 flex flex-wrap items-center gap-5">
                  <button
                    type="button"
                    onClick={() => setPitchRequested((prev) => !prev)}
                    className="btn-primary group"
                  >
                    {pitchRequested ? (
                      <>
                        <Check className="h-4 w-4" aria-hidden="true" />
                        <span>Scope chat requested</span>
                      </>
                    ) : (
                      <>
                        <span>{content.implementationPitch.ctaLabel}</span>
                        <ArrowRight
                          aria-hidden="true"
                          className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                        />
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      onSelectRoute('contact');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="text-sm font-semibold text-[var(--ink-secondary)] transition-colors hover:text-[var(--menu-selected-ink)] hover:underline underline-offset-4 cursor-pointer"
                  >
                    Go to contact details
                  </button>
                </div>

                {pitchRequested && (
                  <p className="mt-4 text-xs leading-relaxed text-[var(--ink-secondary)]">
                    Noted — we will walk through how {content.title.toLowerCase()} fits your current tools in a 10-minute call.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
