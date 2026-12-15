import { useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { SERVICE_ITEMS, type RouteId } from '../data/navigation';

interface FooterProps {
  activeRoute: RouteId;
  onSelectRoute: (route: RouteId) => void;
}

type LegalDoc = 'privacy' | 'terms' | null;

export function Footer({ activeRoute, onSelectRoute }: FooterProps) {
  const [legalDoc, setLegalDoc] = useState<LegalDoc>(null);

  const handleNavigate = (route: RouteId) => {
    onSelectRoute(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-mock)] transition-colors duration-200">
      <div className="mx-auto max-w-[1240px] px-6 py-16 sm:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-[1.35fr_1.15fr_0.8fr_0.95fr_1.35fr] lg:gap-8">
          {/* Brand & Regional Summary */}
          <div className="sm:col-span-2 lg:col-span-1">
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
                width="22"
                height="22"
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

            <p className="mt-4 max-w-xs text-sm leading-[1.7] text-[var(--ink-secondary)]">
              Bespoke websites, custom apps, and practical business automations for Australian businesses.
            </p>

            <p className="mt-5 text-xs font-medium text-[var(--ink-secondary)]">
              Sydney, NSW · Serving Australia-wide
            </p>
          </div>

          {/* Services Column */}
          <div>
            <h2 className="text-xs font-semibold tracking-wide text-[var(--ink-primary)]">
              Services
            </h2>
            <ul className="mt-4 space-y-3">
              {SERVICE_ITEMS.map((service) => {
                const isCurrent = activeRoute === service.id;
                return (
                  <li key={service.id}>
                    <button
                      type="button"
                      onClick={() => handleNavigate(service.id)}
                      className={`text-sm transition-colors duration-150 hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-indigo-ink)] cursor-pointer text-left ${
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

          {/* Company Pages Column */}
          <div>
            <h2 className="text-xs font-semibold tracking-wide text-[var(--ink-primary)]">
              Company
            </h2>
            <ul className="mt-4 space-y-3">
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
                      className={`text-sm transition-colors duration-150 hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-indigo-ink)] cursor-pointer text-left ${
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
          <div>
            <h2 className="text-xs font-semibold tracking-wide text-[var(--ink-primary)]">
              Guides
            </h2>
            <ul className="mt-4 space-y-3">
              <li>
                <button
                  type="button"
                  onClick={() => handleNavigate('digital-business-101')}
                  className={`text-sm transition-colors duration-150 hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-indigo-ink)] cursor-pointer text-left ${
                    activeRoute === 'digital-business-101'
                      ? 'font-semibold text-[var(--menu-selected-ink)]'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  Digital business 101
                </button>
              </li>
            </ul>
          </div>

          {/* Get Started Column */}
          <div className="sm:col-span-2 lg:col-span-1">
            <h2 className="text-xs font-semibold tracking-wide text-[var(--ink-primary)]">
              Get Started
            </h2>
            <p className="mt-4 text-sm leading-[1.7] text-[var(--ink-secondary)]">
              Keep the tools you love while we upgrade the rest. Start with a 10-minute chat.
            </p>
            <div className="mt-5 flex flex-col items-start gap-3">
              <button
                type="button"
                onClick={() => handleNavigate('contact')}
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-indigo-ink)] transition-colors hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-indigo-ink)] cursor-pointer"
              >
                <span>Get your free audit</span>
                <ArrowRight
                  aria-hidden="true"
                  className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                />
              </button>
              <div className="flex flex-col gap-1.5 pt-1 text-xs text-[var(--ink-secondary)]">
                <a
                  href="tel:+61280004120"
                  className="tabular-nums transition-colors hover:text-[var(--ink-primary)] hover:underline underline-offset-4"
                >
                  (02) 8000 4120
                </a>
                <a
                  href="tel:+61412345678"
                  className="tabular-nums transition-colors hover:text-[var(--ink-primary)] hover:underline underline-offset-4"
                >
                  0412 345 678
                </a>
                <a
                  href="mailto:hello@techstacksydney.com.au"
                  className="transition-colors hover:text-[var(--ink-primary)] hover:underline underline-offset-4"
                >
                  hello@techstacksydney.com.au
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Quiet Bottom Legal Bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[var(--border-subtle)] pt-7 text-xs text-[var(--ink-secondary)] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} TechStack Sydney. All rights reserved.</p>
          <div className="flex items-center gap-6">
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
                className="text-base font-semibold text-[var(--ink-primary)]"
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
