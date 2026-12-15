import { useState } from 'react';
import {
  ArrowRight,
  ArrowUp,
  Check,
  Copy,
  Mail,
  Phone,
  Smartphone,
  X,
} from 'lucide-react';
import { SERVICE_ITEMS, type RouteId } from '../data/navigation';

interface FooterProps {
  activeRoute: RouteId;
  onSelectRoute: (route: RouteId) => void;
}

type LegalDoc = 'privacy' | 'terms' | null;

export function Footer({ activeRoute, onSelectRoute }: FooterProps) {
  const [legalDoc, setLegalDoc] = useState<LegalDoc>(null);
  const [emailCopied, setEmailCopied] = useState(false);

  const handleNavigate = (route: RouteId) => {
    onSelectRoute(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('hello@techstacksydney.com.au');
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2000);
    } catch {
      // Ignore clipboard restrictions
    }
  };

  return (
    <footer className="relative overflow-hidden border-t border-[var(--border-subtle)] bg-[var(--bg-mock)] transition-colors duration-200">
      {/* Subtle top dot matrix echoing the site header atmosphere */}
      <div
        aria-hidden="true"
        className="hero-dot-grid pointer-events-none absolute inset-x-0 top-0 h-[320px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_0%,#000_25%,transparent_100%)]"
      />

      <div className="relative mx-auto max-w-[1240px] px-6 py-16 sm:px-8 lg:py-24">
        {/* Tier 1: Editorial Closing Statement + Interactive Direct Contact Card */}
        <div className="grid grid-cols-1 items-center gap-10 pb-16 lg:grid-cols-12 lg:gap-14 lg:pb-20">
          <div className="lg:col-span-7">
            <p className="section-eyebrow">Sydney · Serving Australia-Wide</p>
            <h2 className="section-h2 mt-3 max-w-xl">
              Clear systems,{' '}
              <span className="hero-accent-text">zero guesswork</span>
            </h2>
            <p className="section-sub mt-4 max-w-[52ch]">
              We believe every business should have a functional website, solid systems, and automations that speed up their workday. Let us map out what actually makes sense for yours.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => handleNavigate('contact')}
                className="btn-primary group"
              >
                <span>Book a 10-minute chat</span>
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                />
              </button>

              <button
                type="button"
                onClick={() => handleNavigate('pricing')}
                className="btn-secondary"
              >
                View packages &amp; pricing
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-[1.25rem] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--border-subtle)] pb-4">
                <h3 className="card-h3 text-lg">Talk straight to us</h3>
                <span className="text-xs font-medium tabular-nums text-[var(--ink-secondary)]">
                  Mon to Fri · 8:30 AM to 5:30 PM AEST
                </span>
              </div>

              <div className="divide-y divide-[var(--border-subtle)]">
                <a
                  href="tel:+61280004120"
                  className="group flex min-h-[52px] items-center justify-between gap-4 py-3.5 transition-colors"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-sky-200/80 bg-[#ebf7ff] text-[#0284c7] dark:border-sky-400/25 dark:bg-sky-500/15 dark:text-[#bae6fd]">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <span className="block text-xs font-medium text-[var(--ink-secondary)]">
                        Sydney Office
                      </span>
                      <span
                        className="block text-sm font-semibold tabular-nums text-[var(--ink-primary)] group-hover:text-[var(--accent-indigo-ink)]"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        (02) 8000 4120
                      </span>
                    </div>
                  </div>
                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 text-[var(--ink-secondary)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[var(--accent-indigo-ink)]"
                  />
                </a>

                <a
                  href="tel:+61412345678"
                  className="group flex min-h-[52px] items-center justify-between gap-4 py-3.5 transition-colors"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-orange-200/80 bg-[#fff7ed] text-[#ea580c] dark:border-orange-400/25 dark:bg-orange-500/15 dark:text-[#fdba74]">
                      <Smartphone className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <span className="block text-xs font-medium text-[var(--ink-secondary)]">
                        Direct Mobile &amp; SMS
                      </span>
                      <span
                        className="block text-sm font-semibold tabular-nums text-[var(--ink-primary)] group-hover:text-[var(--accent-indigo-ink)]"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        0412 345 678
                      </span>
                    </div>
                  </div>
                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 text-[var(--ink-secondary)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[var(--accent-indigo-ink)]"
                  />
                </a>

                <div className="flex min-h-[52px] items-center justify-between gap-3 pt-3.5">
                  <a
                    href="mailto:hello@techstacksydney.com.au"
                    className="group flex min-w-0 items-center gap-3.5"
                  >
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-amber-200/80 bg-[#fefce8] text-[#ca8a04] dark:border-amber-400/25 dark:bg-amber-400/15 dark:text-amber-300">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <span className="block text-xs font-medium text-[var(--ink-secondary)]">
                        Email
                      </span>
                      <span
                        className="block truncate text-sm font-semibold text-[var(--ink-primary)] group-hover:text-[var(--accent-indigo-ink)]"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        hello@techstacksydney.com.au
                      </span>
                    </div>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-indigo-ink)] cursor-pointer"
                  >
                    {emailCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[var(--accent-indigo-ink)]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tier 2: Structured Site Directory */}
        <div className="grid grid-cols-1 gap-10 border-t border-[var(--border-subtle)] pt-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand Summary */}
          <div className="sm:col-span-2 lg:col-span-4">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleNavigate('home');
              }}
              className="inline-flex items-center gap-2.5 text-[1.125rem] font-bold tracking-[-0.03em] text-[var(--ink-primary)] transition-colors hover:text-[var(--accent-indigo-ink)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-indigo-ink)]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="shrink-0"
              >
                <rect
                  x="2"
                  y="2"
                  width="20"
                  height="20"
                  rx="6"
                  fill="var(--accent-indigo)"
                />
                <path
                  d="M7.5 9.25L12 7L16.5 9.25M7.5 12.25L12 14.5L16.5 12.25M7.5 15.25L12 17.5L16.5 15.25"
                  stroke="white"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>TechStack Sydney</span>
            </a>

            <p className="mt-4 max-w-xs text-[15px] leading-[1.68] text-[var(--ink-secondary)]">
              Practical websites, internal software, and background automations built for Australian teams.
            </p>

            <p className="mt-4 text-xs font-medium text-[var(--ink-secondary)]">
              Sydney, NSW · Fixed written scope before build
            </p>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3">
            <h3
              className="text-sm font-bold tracking-[-0.01em] text-[var(--ink-primary)]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Services
            </h3>
            <ul className="mt-4 space-y-2.5">
              {SERVICE_ITEMS.map((service) => {
                const isCurrent = activeRoute === service.id;
                return (
                  <li key={service.id}>
                    <button
                      type="button"
                      onClick={() => handleNavigate(service.id)}
                      aria-current={isCurrent ? 'page' : undefined}
                      className={`inline-flex min-h-[32px] items-center text-left text-[15px] transition-colors duration-150 hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-indigo-ink)] cursor-pointer ${
                        isCurrent
                          ? 'font-semibold text-[var(--menu-selected-ink)]'
                          : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                      }`}
                    >
                      {service.title}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Company Column */}
          <div className="lg:col-span-2">
            <h3
              className="text-sm font-bold tracking-[-0.01em] text-[var(--ink-primary)]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Company
            </h3>
            <ul className="mt-4 space-y-2.5">
              {(
                [
                  { id: 'home', label: 'Home' },
                  { id: 'pricing', label: 'Pricing' },
                  { id: 'contact', label: 'Contact Us' },
                ] as const
              ).map((item) => {
                const isCurrent = activeRoute === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => handleNavigate(item.id)}
                      aria-current={isCurrent ? 'page' : undefined}
                      className={`inline-flex min-h-[32px] items-center text-left text-[15px] transition-colors duration-150 hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-indigo-ink)] cursor-pointer ${
                        isCurrent
                          ? 'font-semibold text-[var(--menu-selected-ink)]'
                          : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                      }`}
                    >
                      {item.label}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Guides Column */}
          <div className="lg:col-span-3">
            <h3
              className="text-sm font-bold tracking-[-0.01em] text-[var(--ink-primary)]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Guides
            </h3>
            <ul className="mt-4 space-y-2.5">
              <li>
                <button
                  type="button"
                  onClick={() => handleNavigate('digital-business-101')}
                  aria-current={
                    activeRoute === 'digital-business-101' ? 'page' : undefined
                  }
                  className={`inline-flex min-h-[32px] items-center text-left text-[15px] transition-colors duration-150 hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-indigo-ink)] cursor-pointer ${
                    activeRoute === 'digital-business-101'
                      ? 'font-semibold text-[var(--menu-selected-ink)]'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  Digital business 101
                </button>
                <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  Step-by-step DIY guide for your .com.au domain, email, and Google Maps.
                </p>
              </li>
            </ul>
          </div>
        </div>

        {/* Tier 3: Quiet Bottom Bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[var(--border-subtle)] pt-7 text-xs text-[var(--ink-secondary)] sm:flex-row sm:items-center">
          <p className="tabular-nums">
            © {new Date().getFullYear()} TechStack Sydney. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => setLegalDoc('privacy')}
              className="transition-colors hover:text-[var(--ink-primary)] hover:underline underline-offset-4 cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setLegalDoc('terms')}
              className="transition-colors hover:text-[var(--ink-primary)] hover:underline underline-offset-4 cursor-pointer"
            >
              Terms of Service
            </button>
            <button
              type="button"
              onClick={handleBackToTop}
              className="inline-flex items-center gap-1.5 font-semibold text-[var(--ink-primary)] transition-colors hover:text-[var(--accent-indigo-ink)] cursor-pointer"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Lightweight Legal Notice Modal */}
      {legalDoc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/45 p-4 backdrop-blur-xs"
          onClick={() => setLegalDoc(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-7 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4">
              <h3
                id="legal-dialog-title"
                className="card-h3 text-base"
              >
                {legalDoc === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}
              </h3>
              <button
                type="button"
                aria-label="Close dialog"
                onClick={() => setLegalDoc(null)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[var(--ink-secondary)] transition-colors hover:bg-[var(--bg-mock)] hover:text-[var(--ink-primary)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-3.5 text-sm leading-[1.7] text-[var(--ink-secondary)]">
              {legalDoc === 'privacy'
                ? 'TechStack Sydney respects your privacy and handles all business inquiry details strictly in accordance with Australian Privacy Principles. Details shared during discovery calls or audits are used solely to scope your requested solution.'
                : 'All engagements with TechStack Sydney are scoped with a written fixed quote and service agreement outlining deliverables, timelines, revision allowances, and optional post-launch support packages.'}
            </p>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setLegalDoc(null)}
                className="btn-primary !min-h-[40px] !px-4 !py-2 !text-xs"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
