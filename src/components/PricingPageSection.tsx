import { useState } from 'react';
import {
  ArrowRight,
  Check,
  Compass,
  FileText,
  Globe,
  Layers,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Wrench,
  Workflow,
} from 'lucide-react';
import type { RouteId } from '../data/navigation';

interface PricingPageSectionProps {
  onSelectRoute: (route: RouteId) => void;
}

interface CarePlan {
  id: string;
  name: string;
  price: string;
  cadence: string;
  tagline: string;
  recommended?: boolean;
  features: string[];
}

interface ServicePackage {
  id: string;
  name: string;
  price: string;
  priceNote: string;
  summary: string;
  icon: typeof Globe;
  iconStyle: string;
  inclusions: string[];
  subSpecs?: { label: string; detail: string }[];
}

const DISCOVERY_STEPS = [
  {
    title: 'Basic meet & greet',
    description:
      'A brief introductory conversation to understand your business, current tools, and whether we are a practical fit.',
    icon: MessageCircle,
    iconBox:
      'border-sky-200/80 bg-[#ebf7ff] text-[#0284c7] dark:border-sky-400/25 dark:bg-sky-500/15 dark:text-[#bae6fd]',
  },
  {
    title: 'Discovery meeting',
    description:
      'We walk through your exact workflows, edge cases, and technical constraints so nothing is guessed or overlooked.',
    icon: Compass,
    iconBox:
      'border-orange-200/80 bg-[#fff7ed] text-[#ea580c] dark:border-orange-400/25 dark:bg-orange-500/15 dark:text-[#fdba74]',
  },
  {
    title: 'Scope-based pricing',
    description:
      'You receive pricing aligned directly to defined scope, with sensible buffers that account for scope creep upfront.',
    icon: FileText,
    iconBox:
      'border-amber-200/80 bg-[#fefce8] text-[#ca8a04] dark:border-amber-400/25 dark:bg-amber-400/15 dark:text-amber-300',
  },
];

const CARE_PLANS: CarePlan[] = [
  {
    id: 'standard',
    name: 'Standard Care',
    price: '$145',
    cadence: 'per month · AUD',
    tagline: 'Essential upkeep and peace of mind for straightforward business websites.',
    features: [
      '24/7 uptime and SSL certificate monitoring',
      'Weekly off-site automated backups',
      'Monthly core, theme, and dependency updates',
      'Up to 30 mins/month of minor text or image edits',
    ],
  },
  {
    id: 'growth',
    name: 'Growth Care',
    price: '$320',
    cadence: 'per month · AUD',
    tagline: 'Proactive care for active sites, booking flows, and connected automations.',
    recommended: true,
    features: [
      'Everything in Standard Care plus daily backups',
      'Automation, form, and webhook delivery checks',
      'Priority bug fixes and performance reviews',
      'Up to 1.5 hours/month of updates and tweaks',
    ],
  },
  {
    id: 'priority',
    name: 'Priority Care',
    price: '$640',
    cadence: 'per month · AUD',
    tagline: 'Dedicated ongoing engineering care for custom apps, portals, and critical workflows.',
    features: [
      'Everything in Growth Care with staging deployments',
      'Same-business-day response for urgent issues',
      'Proactive API, database, and error-log monitoring',
      'Up to 3.5 hours/month of iterative improvements',
    ],
  },
];

const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: 'pkg-websites',
    name: 'Coded Website',
    price: '$499',
    priceNote: 'AUD · Predefined scope',
    summary:
      'A clean, custom-coded landing page, lead funnel, or up to 4-page website designed to turn local searches into enquiries.',
    icon: Globe,
    iconStyle:
      'border-sky-200/80 bg-[#ebf7ff] text-[#0284c7] dark:border-sky-400/25 dark:bg-sky-500/15 dark:text-[#bae6fd]',
    inclusions: [
      'Custom-coded landing page, conversion funnel, or up to 4-page site',
      'Mobile-first responsive layout and fast loading structure',
      'Foundational on-page SEO metadata and clean URLs',
      'Enquiry form and call/booking action wiring',
    ],
  },
  {
    id: 'pkg-automations',
    name: 'Essential Automations',
    price: '$1,450',
    priceNote: 'AUD · Market-aligned package',
    summary:
      'Practical lead-capture and workflow connections built to stop enquiries slipping through the cracks.',
    icon: Workflow,
    iconStyle:
      'border-orange-200/80 bg-[#fff7ed] text-[#ea580c] dark:border-orange-400/25 dark:bg-orange-500/15 dark:text-[#fdba74]',
    inclusions: [
      'Missed call text-back SMS workflow configured for your number',
      '1 major connection (up to 10 automated steps)',
      '2 minor connections (webhooks, scripts, or API links)',
      'End-to-end testing and team handover walkthrough',
    ],
    subSpecs: [
      {
        label: 'Major connection',
        detail: 'Up to 10-step automation across intake, CRM, follow-ups, or calendar.',
      },
      {
        label: 'Minor connection',
        detail: 'Targeted webhook, custom script, or direct API integration.',
      },
    ],
  },
  {
    id: 'pkg-webapp',
    name: 'Web App (5-Feature MVP)',
    price: '$5,000',
    priceNote: 'AUD · Predefined MVP scope',
    summary:
      'A focused 5-feature custom web application or client portal built cleanly on proven boilerplates with branded UI.',
    icon: Layers,
    iconStyle:
      'border-amber-200/80 bg-[#fefce8] text-[#ca8a04] dark:border-amber-400/25 dark:bg-amber-400/15 dark:text-amber-300',
    inclusions: [
      'Up to 5 clearly scoped core MVP features',
      'Built on proven, production-ready boilerplates',
      'Custom branded UI design aligned to your business',
      'Staging review, revisions, and launch preparation',
    ],
  },
];

export function PricingPageSection({ onSelectRoute }: PricingPageSectionProps) {
  const [selectedItem, setSelectedItem] = useState<string | null>(null);

  const handleChooseItem = (itemName: string) => {
    setSelectedItem(itemName);
  };

  const goToContact = () => {
    onSelectRoute('contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="transition-colors duration-200">
      {/* SECTION 1: Tailored Approach & Discovery Scoping */}
      <section
        aria-labelledby="tailored-pricing-heading"
        className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] py-24 transition-colors duration-200 sm:py-32"
      >
        <div className="mx-auto max-w-[1240px] px-6 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="section-eyebrow">How We Price Work</p>
              <h2 id="tailored-pricing-heading" className="section-h2 mt-3">
                Tailored solutions scoped around real requirements
              </h2>
              <p className="section-sub mt-5 max-w-[55ch]">
                Our focus is tailored solutions. Following a basic meet and greet and a subsequent discovery meeting, we price the work according to scope and account for scope creep. As such, we do not provide fixed pricing for bespoke outcomes. We do, however, offer the clear care plans and pre-packaged services below.
              </p>

              <button
                type="button"
                onClick={goToContact}
                className="btn-primary group mt-8"
              >
                <span>Book a meet &amp; greet</span>
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                />
              </button>
            </div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                {DISCOVERY_STEPS.map((step) => {
                  const Icon = step.icon;
                  return (
                    <div
                      key={step.title}
                      className="flex flex-col rounded-[1.25rem] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-6 sm:p-7"
                    >
                      <span
                        className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${step.iconBox}`}
                      >
                        <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
                      </span>
                      <h3 className="card-h3 mt-5">{step.title}</h3>
                      <p className="mt-2.5 text-sm leading-[1.68] text-[var(--ink-secondary)]">
                        {step.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: 3 Care Plans (Maintenance & Ongoing Support) */}
      <section
        aria-labelledby="care-plans-heading"
        className="border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-24 transition-colors duration-200 sm:py-32"
      >
        <div className="mx-auto max-w-[1240px] px-6 sm:px-8">
          <div className="max-w-2xl">
            <div className="section-eyebrow flex items-center gap-2">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>Care Plans</span>
            </div>
            <h2 id="care-plans-heading" className="section-h2 mt-3">
              Ongoing maintenance, monitoring, and support
            </h2>
            <p className="section-sub mt-4 max-w-[55ch]">
              Keep your website, automations, and applications updated, backed up, and reliable after launch with predictable monthly care.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3 lg:gap-7">
            {CARE_PLANS.map((plan) => {
              const isSelected = selectedItem === plan.name;
              return (
                <div
                  key={plan.id}
                  className={`relative flex flex-col justify-between overflow-hidden rounded-[1.25rem] border bg-[var(--bg-surface)] p-7 transition-all duration-200 sm:p-9 ${
                    plan.recommended
                      ? 'border-[var(--accent-indigo)]/60 shadow-sm'
                      : 'border-[var(--border-subtle)] hover:border-[var(--accent-indigo)]/45'
                  }`}
                >
                  {plan.recommended && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-[3px]"
                      style={{ backgroundImage: 'var(--hero-accent-grad)' }}
                    />
                  )}

                  <div>
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="card-h3">{plan.name}</h3>
                      {plan.recommended && (
                        <span className="text-xs font-semibold text-[var(--menu-selected-ink)]">
                          Recommended
                        </span>
                      )}
                    </div>

                    <div className="mt-5 flex items-baseline gap-2">
                      <span
                        className="text-3xl font-bold tracking-tight tabular-nums text-[var(--ink-primary)] sm:text-4xl"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        {plan.price}
                      </span>
                      <span className="text-xs font-medium text-[var(--ink-secondary)]">
                        {plan.cadence}
                      </span>
                    </div>

                    <p className="mt-3.5 text-sm leading-[1.68] text-[var(--ink-secondary)]">
                      {plan.tagline}
                    </p>

                    <ul className="mt-7 space-y-3.5 border-t border-[var(--border-subtle)] pt-7">
                      {plan.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-3 text-[14.5px] leading-relaxed text-[var(--ink-primary)]"
                        >
                          <Check
                            aria-hidden="true"
                            className="mt-1 h-4 w-4 shrink-0 text-[var(--accent-indigo-ink)]"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-9">
                    <button
                      type="button"
                      onClick={() => handleChooseItem(plan.name)}
                      className={
                        plan.recommended
                          ? 'btn-primary w-full'
                          : 'btn-secondary w-full'
                      }
                    >
                      {isSelected ? (
                        <>
                          <Check className="h-4 w-4" aria-hidden="true" />
                          <span>{plan.name} selected</span>
                        </>
                      ) : (
                        <>
                          <span>Enquire about {plan.name}</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 3: 3x Pre-Packaged Service Packages */}
      <section
        aria-labelledby="packages-heading"
        className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] py-24 transition-colors duration-200 sm:py-32"
      >
        <div className="mx-auto max-w-[1240px] px-6 sm:px-8">
          <div className="max-w-2xl">
            <div className="section-eyebrow flex items-center gap-2">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>Pre-Packaged Services</span>
            </div>
            <h2 id="packages-heading" className="section-h2 mt-3">
              Three clear starting packages
            </h2>
            <p className="section-sub mt-4 max-w-[58ch]">
              <span className="italic text-[var(--ink-primary)]">
                Scope is predefined, inclusions and exclusions are discussed during discovery meeting.
              </span>
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3 lg:gap-7">
            {SERVICE_PACKAGES.map((pkg) => {
              const Icon = pkg.icon;
              const isSelected = selectedItem === pkg.name;

              return (
                <div
                  key={pkg.id}
                  className="flex flex-col justify-between rounded-[1.25rem] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-7 transition-colors duration-200 hover:border-[var(--accent-indigo)]/45 sm:p-9"
                >
                  <div>
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${pkg.iconStyle}`}
                      >
                        <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                      </span>
                      <h3 className="card-h3">{pkg.name}</h3>
                    </div>

                    <div className="mt-6 flex items-baseline gap-2.5">
                      <span
                        className="text-3xl font-bold tracking-tight tabular-nums text-[var(--ink-primary)] sm:text-[2.15rem]"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        {pkg.price}
                      </span>
                      <span className="text-xs font-medium text-[var(--ink-secondary)]">
                        {pkg.priceNote}
                      </span>
                    </div>

                    <p className="mt-4 text-sm leading-[1.68] text-[var(--ink-secondary)]">
                      {pkg.summary}
                    </p>

                    <ul className="mt-7 space-y-3.5 border-t border-[var(--border-subtle)] pt-7">
                      {pkg.inclusions.map((inc) => (
                        <li
                          key={inc}
                          className="flex items-start gap-3 text-[14.5px] leading-relaxed text-[var(--ink-primary)]"
                        >
                          <Check
                            aria-hidden="true"
                            className="mt-1 h-4 w-4 shrink-0 text-[var(--accent-indigo-ink)]"
                          />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>

                    {pkg.subSpecs && (
                      <div className="mt-6 space-y-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
                        {pkg.subSpecs.map((spec) => (
                          <div key={spec.label} className="text-xs leading-relaxed">
                            <span className="font-semibold text-[var(--ink-primary)]">
                              {spec.label}:{' '}
                            </span>
                            <span className="text-[var(--ink-secondary)]">
                              {spec.detail}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="mt-9">
                    <button
                      type="button"
                      onClick={() => handleChooseItem(pkg.name)}
                      className="btn-primary w-full"
                    >
                      {isSelected ? (
                        <>
                          <Check className="h-4 w-4" aria-hidden="true" />
                          <span>Selected for discovery</span>
                        </>
                      ) : (
                        <>
                          <span>Discuss {pkg.name}</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {selectedItem && (
            <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-[1.25rem] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-6 sm:flex-row sm:items-center sm:px-8">
              <div className="flex items-start gap-3">
                <Wrench
                  className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-indigo-ink)]"
                  aria-hidden="true"
                />
                <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                  Interested in{' '}
                  <span className="font-semibold text-[var(--ink-primary)]">
                    {selectedItem}
                  </span>
                  ? Book a quick meet and greet to confirm exact inclusions, exclusions, and timing.
                </p>
              </div>
              <button
                type="button"
                onClick={goToContact}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-indigo-ink)] whitespace-nowrap shrink-0 hover:underline underline-offset-4 cursor-pointer"
              >
                <span>Go to Contact Us</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
