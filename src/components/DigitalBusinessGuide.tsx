import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CalendarCheck,
  Check,
  CreditCard,
  Info,
} from 'lucide-react';
import { GUIDE_PAGES, type GuidePageId } from '../data/digitalBusinessGuide';
import type { RouteId } from '../data/navigation';

interface DigitalBusinessGuideProps {
  onSelectRoute: (route: RouteId) => void;
}

export function DigitalBusinessGuide({ onSelectRoute }: DigitalBusinessGuideProps) {
  const [activePageId, setActivePageId] = useState<GuidePageId>('overview');
  const [completedSteps, setCompletedSteps] = useState<Record<string, boolean>>({});
  const [mailProvider, setMailProvider] = useState<'google' | 'microsoft'>('google');

  const activeIndex = GUIDE_PAGES.findIndex((p) => p.id === activePageId);
  const currentPage = GUIDE_PAGES[activeIndex] ?? GUIDE_PAGES[0];
  const prevPage = activeIndex > 0 ? GUIDE_PAGES[activeIndex - 1] : null;
  const nextPage =
    activeIndex < GUIDE_PAGES.length - 1 ? GUIDE_PAGES[activeIndex + 1] : null;

  const totalSteps = GUIDE_PAGES.reduce((acc, p) => acc + p.steps.length, 0);
  const completedCount = Object.values(completedSteps).filter(Boolean).length;

  const switchGuidePage = (id: GuidePageId) => {
    setActivePageId(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleStepDone = (stepId: string) => {
    setCompletedSteps((prev) => ({ ...prev, [stepId]: !prev[stepId] }));
  };

  const navigateRoute = (route: RouteId) => {
    onSelectRoute(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToStep = (stepId: string) => {
    const el = document.getElementById(`guide-step-${stepId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="transition-colors duration-200">
      {/* Top Help Area Breadcrumb Bar */}
      <div className="border-t border-b border-[var(--border-subtle)] bg-[var(--bg-menu)]">
        <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-4 px-6 py-3.5 sm:px-8">
          <div className="flex min-w-0 items-center gap-2 text-xs text-[var(--ink-secondary)]">
            <span className="font-medium whitespace-nowrap">Guides</span>
            <span aria-hidden="true">/</span>
            <button
              type="button"
              onClick={() => switchGuidePage('overview')}
              className="font-medium whitespace-nowrap hover:text-[var(--ink-primary)] cursor-pointer"
            >
              Digital business 101
            </button>
            <span aria-hidden="true">/</span>
            <span className="truncate font-semibold text-[var(--menu-selected-ink)]">
              {currentPage.navLabel}
            </span>
          </div>

          <button
            type="button"
            onClick={() => navigateRoute('digitalise-your-business')}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--ink-secondary)] whitespace-nowrap shrink-0 transition-colors hover:text-[var(--menu-selected-ink)] cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Digitalise Your Business</span>
          </button>
        </div>
      </div>

      {/* Main Cloudflare-Inspired Help Workspace */}
      <section
        aria-labelledby="guide-page-title"
        className="bg-[var(--bg-canvas)] py-12 transition-colors duration-200 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-[1240px] px-6 sm:px-8">
          {/* Mobile Horizontal Help Page Switcher */}
          <div className="mb-8 lg:hidden">
            <p className="mb-2.5 text-xs font-semibold text-[var(--ink-secondary)]">
              Guide pages
            </p>
            <div className="flex items-center gap-1.5 overflow-x-auto rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-mock)] p-1.5">
              {GUIDE_PAGES.map((page) => {
                const isActive = page.id === activePageId;
                return (
                  <button
                    key={page.id}
                    type="button"
                    onClick={() => switchGuidePage(page.id)}
                    className={`rounded-lg px-3 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[var(--bg-surface)] text-[var(--menu-selected-ink)] shadow-xs'
                        : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    {page.navLabel}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Sidebar: Pages in the Help Area */}
            <aside
              aria-label="Guide navigation"
              className="hidden lg:block lg:col-span-3"
            >
              <div className="sticky top-24 space-y-6">
                <div>
                  <p className="section-eyebrow px-3">Digital Business 101</p>
                  <nav className="mt-3 space-y-1">
                    {GUIDE_PAGES.map((page) => {
                      const isActive = page.id === activePageId;
                      return (
                        <button
                          key={page.id}
                          type="button"
                          onClick={() => switchGuidePage(page.id)}
                          aria-current={isActive ? 'page' : undefined}
                          className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm transition-colors cursor-pointer ${
                            isActive
                              ? 'bg-[var(--menu-hover-bg)] font-semibold text-[var(--menu-selected-ink)]'
                              : 'font-medium text-[var(--ink-secondary)] hover:bg-[var(--menu-hover-bg)] hover:text-[var(--ink-primary)]'
                          }`}
                        >
                          <span className="truncate">{page.navLabel}</span>
                          <span className="ml-2 text-xs tabular-nums opacity-70">
                            {page.steps.length}
                          </span>
                        </button>
                      );
                    })}
                  </nav>
                </div>

                <div className="border-t border-[var(--border-subtle)] px-3 pt-5">
                  <p className="text-xs font-medium text-[var(--ink-secondary)]">
                    Progress checklist
                  </p>
                  <p
                    className="mt-1 text-sm font-semibold tabular-nums text-[var(--ink-primary)]"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {completedCount} of {totalSteps} steps ticked
                  </p>
                  <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-mock)]">
                    <div
                      className="h-full rounded-full bg-[var(--accent-indigo)] transition-all duration-200"
                      style={{
                        width: `${Math.round((completedCount / totalSteps) * 100)}%`,
                      }}
                    />
                  </div>
                </div>
              </div>
            </aside>

            {/* Center Column: Guide Header + Vertical Numbered Step Hierarchy + Prev/Next */}
            <div className="lg:col-span-9 xl:col-span-7">
              <div className="border-b border-[var(--border-subtle)] pb-8">
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[var(--ink-secondary)]">
                  <span className="font-semibold text-[var(--accent-indigo-ink)]">
                    {currentPage.stepNumber}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{currentPage.estimatedTime}</span>
                </div>

                <h1
                  id="guide-page-title"
                  className="mt-3 text-[1.85rem] font-bold leading-[1.18] tracking-[-0.03em] text-[var(--ink-primary)] sm:text-[2.35rem]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {currentPage.title}
                </h1>

                <p className="section-sub mt-4 max-w-[62ch]">
                  {currentPage.intro}
                </p>
              </div>

              {currentPage.beforeStepsNote && (
                <div className="mt-8 flex items-start gap-3.5 rounded-xl border border-[var(--accent-indigo)]/35 bg-[var(--bg-mock)] p-5">
                  <Info
                    className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-indigo-ink)]"
                    aria-hidden="true"
                  />
                  <div className="text-sm leading-[1.68] text-[var(--ink-secondary)]">
                    <p
                      className="font-semibold text-[var(--ink-primary)]"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {currentPage.beforeStepsNote.label}
                    </p>
                    <p className="mt-1">{currentPage.beforeStepsNote.text}</p>
                  </div>
                </div>
              )}

              {/* Cloudflare-style Vertical Step Hierarchy */}
              <ol className="mt-10 space-y-0">
                {currentPage.steps.map((step, idx) => {
                  const isLast = idx === currentPage.steps.length - 1;
                  const isDone = Boolean(completedSteps[step.id]);
                  const activeProvider = step.providerTabs?.[mailProvider];

                  return (
                    <li
                      key={step.id}
                      id={`guide-step-${step.id}`}
                      className={`relative scroll-mt-24 pl-12 ${isLast ? 'pb-2' : 'pb-10'}`}
                    >
                      {/* Vertical step rail */}
                      {!isLast && (
                        <span
                          aria-hidden="true"
                          className="absolute top-9 bottom-0 left-[15px] w-px bg-[var(--border-subtle)]"
                        />
                      )}

                      {/* Interactive step number / completion marker */}
                      <button
                        type="button"
                        onClick={() => toggleStepDone(step.id)}
                        aria-label={
                          isDone
                            ? `Mark "${step.title}" incomplete`
                            : `Mark "${step.title}" complete`
                        }
                        title={isDone ? 'Step completed (click to undo)' : 'Tick step as done'}
                        className={`absolute top-0.5 left-0 flex h-8 w-8 items-center justify-center rounded-full border text-xs font-bold tabular-nums transition-colors cursor-pointer ${
                          isDone
                            ? 'border-[var(--accent-indigo)] bg-[var(--accent-indigo)] text-white dark:border-[var(--accent-indigo-ink)] dark:bg-[var(--accent-indigo-ink)] dark:text-[var(--bg-canvas)]'
                            : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent-indigo)]'
                        }`}
                      >
                        {isDone ? (
                          <Check className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          idx + 1
                        )}
                      </button>

                      <div>
                        <div className="flex items-start justify-between gap-4">
                          <h2 className="card-h3">{step.title}</h2>
                          <button
                            type="button"
                            onClick={() => toggleStepDone(step.id)}
                            className="mt-0.5 text-xs font-medium text-[var(--ink-secondary)] whitespace-nowrap shrink-0 transition-colors hover:text-[var(--accent-indigo-ink)] cursor-pointer"
                          >
                            {isDone ? 'Done' : 'Mark done'}
                          </button>
                        </div>

                        <p className="mt-2.5 text-[15.5px] leading-[1.68] text-[var(--ink-secondary)]">
                          {step.description}
                        </p>

                        {step.bullets && (
                          <ul className="mt-4 space-y-2.5">
                            {step.bullets.map((bullet) => (
                              <li
                                key={bullet}
                                className="flex items-start gap-2.5 text-[14.5px] leading-[1.65] text-[var(--ink-primary)]"
                              >
                                <span
                                  aria-hidden="true"
                                  className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-indigo-ink)]"
                                />
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        )}

                        {step.providerTabs && activeProvider && (
                          <div className="mt-5 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
                            <div
                              role="tablist"
                              aria-label="Choose email provider instructions"
                              className="flex items-center gap-1.5 border-b border-[var(--border-subtle)] bg-[var(--bg-mock)] p-2"
                            >
                              <button
                                type="button"
                                role="tab"
                                aria-selected={mailProvider === 'google'}
                                onClick={() => setMailProvider('google')}
                                className={`rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                                  mailProvider === 'google'
                                    ? 'bg-[var(--bg-surface)] text-[var(--menu-selected-ink)] shadow-xs'
                                    : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                                }`}
                              >
                                Google Workspace
                              </button>
                              <button
                                type="button"
                                role="tab"
                                aria-selected={mailProvider === 'microsoft'}
                                onClick={() => setMailProvider('microsoft')}
                                className={`rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                                  mailProvider === 'microsoft'
                                    ? 'bg-[var(--bg-surface)] text-[var(--menu-selected-ink)] shadow-xs'
                                    : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                                }`}
                              >
                                Microsoft 365
                              </button>
                            </div>

                            <div className="p-5">
                              <p className="text-xs font-semibold text-[var(--ink-secondary)]">
                                {activeProvider.label}
                              </p>
                              <ol className="mt-3 space-y-2.5">
                                {activeProvider.steps.map((line, lineIdx) => (
                                  <li
                                    key={line}
                                    className="flex items-start gap-2.5 text-[14.5px] leading-[1.65] text-[var(--ink-primary)]"
                                  >
                                    <span className="mt-0.5 text-xs font-bold tabular-nums text-[var(--accent-indigo-ink)]">
                                      {lineIdx + 1}.
                                    </span>
                                    <span>{line}</span>
                                  </li>
                                ))}
                              </ol>
                            </div>
                          </div>
                        )}

                        {step.note && (
                          <div className="mt-5 flex items-start gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-mock)] p-4">
                            <Info
                              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-indigo-ink)]"
                              aria-hidden="true"
                            />
                            <div className="text-sm leading-[1.65] text-[var(--ink-secondary)]">
                              <span className="font-semibold text-[var(--ink-primary)]">
                                {step.note.label}:{' '}
                              </span>
                              <span>{step.note.text}</span>
                            </div>
                          </div>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ol>

              {/* Cloudflare-style Previous / Next Page Cards */}
              <div className="mt-14 grid grid-cols-1 gap-4 border-t border-[var(--border-subtle)] pt-8 sm:grid-cols-2">
                {prevPage ? (
                  <button
                    type="button"
                    onClick={() => switchGuidePage(prevPage.id)}
                    className="group flex flex-col items-start rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 text-left transition-colors hover:border-[var(--accent-indigo)]/60 cursor-pointer"
                  >
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--ink-secondary)]">
                      <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Previous</span>
                    </span>
                    <span
                      className="mt-1.5 text-base font-bold text-[var(--ink-primary)] group-hover:text-[var(--menu-selected-ink)]"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {prevPage.navLabel}
                    </span>
                  </button>
                ) : (
                  <div className="hidden sm:block" />
                )}

                {nextPage ? (
                  <button
                    type="button"
                    onClick={() => switchGuidePage(nextPage.id)}
                    className="group flex flex-col items-end rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 text-right transition-colors hover:border-[var(--accent-indigo)]/60 cursor-pointer"
                  >
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--ink-secondary)]">
                      <span>Next</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span
                      className="mt-1.5 text-base font-bold text-[var(--ink-primary)] group-hover:text-[var(--menu-selected-ink)]"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {nextPage.navLabel}
                    </span>
                  </button>
                ) : (
                  <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 text-right">
                    <span className="text-xs font-medium text-[var(--ink-secondary)]">
                      End of DIY guide
                    </span>
                    <p
                      className="mt-1.5 text-base font-bold text-[var(--ink-primary)]"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      All 3 basics covered
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Right Outline: On This Page */}
            <aside
              aria-label="On this page"
              className="hidden xl:block xl:col-span-2"
            >
              <div className="sticky top-24 border-l border-[var(--border-subtle)] pl-4">
                <p className="text-xs font-semibold text-[var(--ink-primary)]">
                  On this page
                </p>
                <ul className="mt-3 space-y-2.5">
                  {currentPage.steps.map((step, idx) => (
                    <li key={step.id}>
                      <button
                        type="button"
                        onClick={() => scrollToStep(step.id)}
                        className="text-left text-xs leading-relaxed text-[var(--ink-secondary)] transition-colors hover:text-[var(--accent-indigo-ink)] cursor-pointer"
                      >
                        <span className="tabular-nums font-semibold">
                          {idx + 1}.
                        </span>{' '}
                        {step.title}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Closing Section: Explain We Set Up Online Booking & Card Payments */}
      <section
        aria-labelledby="guide-closing-heading"
        className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] py-20 transition-colors duration-200 sm:py-24"
      >
        <div className="mx-auto max-w-[1240px] px-6 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <p className="section-eyebrow">Want Us To Connect It Properly?</p>
              <h2 id="guide-closing-heading" className="section-h2 mt-3">
                We set up online booking and card payments
              </h2>
              <p className="section-sub mt-4 max-w-[58ch]">
                Doing the domain, email, and Maps setup yourself keeps costs down and keeps your logins in your hands. When you are ready to tie online bookings directly to upfront card payments, so customers pick a time, pay a deposit by card, and sync straight into your calendar and invoicing, we set the whole system up for you.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => navigateRoute('contact')}
                  className="btn-primary group"
                >
                  <span>Get bookings &amp; payments set up</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                  />
                </button>

                <button
                  type="button"
                  onClick={() => navigateRoute('pricing')}
                  className="btn-secondary"
                >
                  See packages &amp; pricing
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="space-y-4 rounded-[1.25rem] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-7">
                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-orange-200/80 bg-[#fff7ed] text-[#ea580c] dark:border-orange-400/25 dark:bg-orange-500/15 dark:text-[#fdba74]">
                    <CalendarCheck className="h-[18px] w-[18px]" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="card-h3 text-base">Online booking flow</h3>
                    <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      Synced with your real calendar, suburb rules, and automated SMS reminders to cut no-shows.
                    </p>
                  </div>
                </div>

                <div className="border-t border-[var(--border-subtle)] pt-4 flex items-start gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sky-200/80 bg-[#ebf7ff] text-[#0284c7] dark:border-sky-400/25 dark:bg-sky-500/15 dark:text-[#bae6fd]">
                    <CreditCard className="h-[18px] w-[18px]" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="card-h3 text-base">Card payments &amp; deposits</h3>
                    <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      Let customers pay a deposit or full bill by card when they book or accept a quote.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
