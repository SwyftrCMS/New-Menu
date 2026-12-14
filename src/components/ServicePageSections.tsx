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
    glow: string;
  }
> = {
  blue: {
    iconBox:
      'border-sky-200/90 bg-sky-50 text-sky-600 dark:border-sky-500/30 dark:bg-sky-500/15 dark:text-sky-300',
    cardHover: 'hover:border-sky-400/60 dark:hover:border-sky-400/50',
    glow: 'from-sky-500/10 via-transparent to-transparent',
  },
  orange: {
    iconBox:
      'border-orange-200/90 bg-orange-50 text-orange-600 dark:border-orange-500/30 dark:bg-orange-500/15 dark:text-orange-300',
    cardHover: 'hover:border-orange-400/60 dark:hover:border-orange-400/50',
    glow: 'from-orange-500/10 via-transparent to-transparent',
  },
  yellow: {
    iconBox:
      'border-amber-200/90 bg-amber-50 text-amber-600 dark:border-amber-400/30 dark:bg-amber-400/15 dark:text-amber-300',
    cardHover: 'hover:border-amber-400/60 dark:hover:border-amber-400/50',
    glow: 'from-amber-400/12 via-transparent to-transparent',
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
      <div className="border-t border-b border-[var(--border-subtle)] bg-[var(--bg-mock)]">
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
                      ? 'bg-[var(--accent-indigo)] text-white'
                      : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--ink-primary)]'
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
            className="text-xs font-medium text-[var(--ink-secondary)] whitespace-nowrap shrink-0 transition-colors hover:text-[var(--ink-primary)] cursor-pointer"
          >
            Back to overview
          </button>
        </div>
      </div>

      {/* LIVELY AUSTRALIAN BUSINESS SPOTLIGHT + SAAS GRAPHIC */}
      <section className="relative overflow-hidden bg-[var(--bg-surface)] py-20 transition-colors duration-200 sm:py-28">
        {/* Soft warm orange, blue & yellow ambient studio glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-10 h-80 w-80 rounded-full bg-orange-400/10 blur-3xl dark:bg-orange-500/12"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-16 right-1/4 h-80 w-80 rounded-full bg-sky-400/10 blur-3xl dark:bg-sky-500/12"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 right-12 h-72 w-72 rounded-full bg-amber-300/12 blur-3xl dark:bg-amber-400/10"
        />

        <div className="relative mx-auto max-w-[1240px] px-6 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left: Authentic Australian Owner Photography */}
            <motion.div
              key={`${serviceId}-photo`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: EASE_OUT }}
              className="lg:col-span-6"
            >
              <div className="relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] shadow-sm">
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
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-sky-50 via-amber-50 to-orange-50 text-sm font-medium text-[var(--ink-secondary)] dark:from-slate-800 dark:to-slate-900">
                      {content.spotlight.ownerContext}
                    </div>
                  )}
                </div>
                <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-3.5">
                  <p className="text-xs font-medium text-[var(--ink-secondary)]">
                    Built for <span className="font-semibold text-[var(--ink-primary)]">{content.spotlight.ownerContext}</span>
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Right: Copy + Live Interactive SaaS Graphic */}
            <motion.div
              key={`${serviceId}-graphic`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.06, ease: EASE_OUT }}
              className="space-y-8 lg:col-span-6"
            >
              <div>
                <p className="text-sm font-semibold text-orange-600 dark:text-orange-400">
                  {content.spotlight.eyebrow}
                </p>
                <h2 className="mt-2.5 text-[clamp(1.65rem,2.8vw,2.25rem)] font-bold leading-[1.16] tracking-[-0.025em] text-[var(--ink-primary)]">
                  {content.spotlight.heading}
                </h2>
                <p className="mt-4 max-w-[56ch] text-[15.5px] leading-[1.7] text-[var(--ink-secondary)]">
                  {content.spotlight.body}
                </p>
              </div>

              <ServiceGraphic serviceId={serviceId} />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 1. PAIN POINT HOOKS (How we solve a big problem — Blue / Orange / Yellow) */}
      <section
        aria-labelledby="pain-hooks-heading"
        className="border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-24 transition-colors duration-200 sm:py-32 lg:py-36"
      >
        <div className="mx-auto max-w-[1240px] px-6 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-wide text-sky-600 dark:text-sky-400">
              {content.painHooksIntro.eyebrow}
            </p>
            <h2
              id="pain-hooks-heading"
              className="mt-3 text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.15] tracking-[-0.025em] text-[var(--ink-primary)]"
            >
              {content.painHooksIntro.heading}
            </h2>
            <p className="mt-5 max-w-[60ch] text-base leading-[1.7] text-[var(--ink-secondary)] sm:text-[1.0625rem]">
              {content.painHooksIntro.subtext}
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-3 lg:gap-8">
            {content.painHooks.map((hook, idx) => {
              const tone = HOOK_TONE_STYLES[hook.tone];
              const Icon = HOOK_ICONS[hook.id] ?? Globe;

              return (
                <motion.div
                  key={hook.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.3, delay: idx * 0.06, ease: EASE_OUT }}
                  className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-7 transition-all duration-200 hover:-translate-y-1 sm:p-9 ${tone.cardHover}`}
                >
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${tone.glow} opacity-75 transition-opacity duration-200 group-hover:opacity-100`}
                  />
                  <div className="relative">
                    <span
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border ${tone.iconBox}`}
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <h3 className="mt-6 text-[1.1875rem] font-semibold leading-[1.32] tracking-[-0.015em] text-[var(--ink-primary)]">
                      {hook.headline}
                    </h3>
                    <p className="mt-3.5 text-[15px] leading-[1.7] text-[var(--ink-secondary)]">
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
        className="relative overflow-hidden border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] py-24 transition-colors duration-200 sm:py-32 lg:py-36"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-20 left-1/3 h-80 w-80 rounded-full bg-amber-300/10 blur-3xl dark:bg-amber-400/10"
        />

        <div className="relative mx-auto max-w-[1240px] px-6 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-wide text-amber-600 dark:text-amber-400">
              {content.educationalIntro.eyebrow}
            </p>
            <h2
              id="educational-heading"
              className="mt-3 text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.15] tracking-[-0.025em] text-[var(--ink-primary)]"
            >
              {content.educationalIntro.heading}
            </h2>
            <p className="mt-5 max-w-[60ch] text-base leading-[1.7] text-[var(--ink-secondary)] sm:text-[1.0625rem]">
              {content.educationalIntro.subtext}
            </p>
          </div>

          <div className="mt-14 divide-y divide-[var(--border-subtle)] rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
            {content.educationalIssues.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-1 gap-8 p-7 sm:p-10 lg:grid-cols-12 lg:gap-12"
              >
                {/* Common Issue (Orange) */}
                <div className="lg:col-span-4">
                  <div className="flex items-center gap-2 text-xs font-semibold text-orange-600 dark:text-orange-400">
                    <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Common issue</span>
                  </div>
                  <h3 className="mt-2.5 text-[1.125rem] font-semibold leading-[1.35] tracking-[-0.015em] text-[var(--ink-primary)]">
                    {item.issue}
                  </h3>
                </div>

                {/* Why It Exists (Blue) */}
                <div className="lg:col-span-4">
                  <div className="flex items-center gap-2 text-xs font-semibold text-sky-600 dark:text-sky-400">
                    <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Why it exists</span>
                  </div>
                  <p className="mt-2.5 text-[15px] leading-[1.7] text-[var(--ink-secondary)]">
                    {item.whyItExists}
                  </p>
                </div>

                {/* Business Impact (Yellow / Amber) */}
                <div className="lg:col-span-4">
                  <div className="flex items-center gap-2 text-xs font-semibold text-amber-600 dark:text-amber-400">
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Impact on your business</span>
                  </div>
                  <p className="mt-2.5 text-[15px] leading-[1.7] text-[var(--ink-secondary)]">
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
        className="border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-24 transition-colors duration-200 sm:py-32 lg:py-36"
      >
        <div className="mx-auto max-w-[1240px] px-6 sm:px-8">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-20">
            {/* Left: How we implement it */}
            <div className="lg:col-span-6">
              <p className="text-sm font-semibold tracking-wide text-[var(--accent-indigo-ink)]">
                {content.implementationPitch.eyebrow}
              </p>
              <h2
                id="implementation-heading"
                className="mt-3 text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.15] tracking-[-0.025em] text-[var(--ink-primary)]"
              >
                {content.implementationPitch.heading}
              </h2>
              <p className="mt-5 max-w-[60ch] text-base leading-[1.7] text-[var(--ink-secondary)] sm:text-[1.0625rem]">
                {content.implementationPitch.approachSummary}
              </p>

              <ul className="mt-9 space-y-5">
                {content.implementationPitch.implementationSteps.map((step, idx) => {
                  const stepColors = [
                    'text-sky-600 dark:text-sky-400',
                    'text-orange-600 dark:text-orange-400',
                    'text-amber-600 dark:text-amber-400',
                  ];
                  return (
                    <li key={step} className="flex items-start gap-3.5">
                      <CheckCircle2
                        aria-hidden="true"
                        className={`mt-0.5 h-5 w-5 shrink-0 ${stepColors[idx % stepColors.length]}`}
                      />
                      <span className="text-[15.5px] leading-[1.68] text-[var(--ink-primary)]">
                        {step}
                      </span>
                    </li>
                  );
                })}
              </ul>

              <p className="mt-8 max-w-[58ch] text-[13px] leading-relaxed text-[var(--ink-secondary)]">
                {content.implementationPitch.disclaimerNote}
              </p>
            </div>

            {/* Right: Problems we fix + Clear Next Step */}
            <div className="lg:col-span-6">
              <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-7 sm:p-10">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-sky-500 via-orange-500 to-amber-400"
                />

                <div>
                  <h3 className="text-[1.25rem] font-semibold leading-[1.3] tracking-[-0.015em] text-[var(--ink-primary)]">
                    Problems this implementation addresses
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    Concrete friction points we work to remove for {content.title.toLowerCase()}.
                  </p>

                  <ul className="mt-7 divide-y divide-[var(--border-subtle)] border-t border-b border-[var(--border-subtle)]">
                    {content.implementationPitch.problemsWeFix.map((problem) => (
                      <li
                        key={problem}
                        className="flex items-start gap-3.5 py-4 text-[15px] leading-[1.65] text-[var(--ink-primary)]"
                      >
                        <Check
                          aria-hidden="true"
                          className="mt-1 h-4 w-4 shrink-0 text-orange-500 dark:text-orange-400"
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
                    className="group inline-flex items-center gap-2 rounded-lg bg-[var(--accent-indigo)] px-5 py-3 text-sm font-semibold text-white shadow-xs transition-all duration-150 hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-indigo-ink)] cursor-pointer whitespace-nowrap shrink-0"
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
                    className="text-sm font-semibold text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink-primary)] hover:underline underline-offset-4 cursor-pointer"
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
