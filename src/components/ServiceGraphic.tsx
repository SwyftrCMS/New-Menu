import {
  CalendarCheck,
  Check,
  CreditCard,
  Globe,
  MailCheck,
  MessageSquare,
  PhoneMissed,
  Search,
  Smartphone,
  Star,
} from 'lucide-react';
import type { ServiceId } from '../data/servicePages';

interface ServiceGraphicProps {
  serviceId: ServiceId;
}

export function ServiceGraphic({ serviceId }: ServiceGraphicProps) {
  if (serviceId === 'website-development') {
    return (
      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-sm sm:p-6">
        <div className="mb-4 flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-[var(--ink-primary)]">
            <Globe className="h-4 w-4 text-sky-600 dark:text-sky-400" aria-hidden="true" />
            <span>Responsive Web &amp; Local SEO Structure</span>
          </div>
          <span className="text-xs font-medium text-amber-600 dark:text-amber-400">
            Mobile-first
          </span>
        </div>

        <div className="grid grid-cols-12 gap-3.5">
          {/* Desktop wireframe preview */}
          <div className="col-span-8 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5">
            <div className="flex items-center gap-1.5 mb-3">
              <span className="h-2 w-2 rounded-full bg-orange-400" />
              <span className="h-2 w-2 rounded-full bg-amber-400" />
              <span className="h-2 w-2 rounded-full bg-sky-400" />
            </div>
            <div className="h-2.5 w-20 rounded bg-sky-500/25 dark:bg-sky-400/25" />
            <div className="mt-2 h-4 w-4/5 rounded bg-[var(--ink-primary)]/12" />
            <div className="mt-1.5 h-3 w-3/5 rounded bg-[var(--ink-secondary)]/15" />
            <div className="mt-4 flex items-center gap-2">
              <span className="inline-flex h-6 w-20 items-center justify-center rounded-md bg-orange-500 text-[10px] font-semibold text-white">
                Get Quote
              </span>
              <span className="inline-flex h-6 w-16 items-center justify-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[10px] font-medium text-[var(--ink-secondary)]">
                Call Now
              </span>
            </div>
          </div>

          {/* Mobile preview card */}
          <div className="col-span-4 flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3">
            <div>
              <div className="mb-2 flex items-center justify-between">
                <Smartphone className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" aria-hidden="true" />
                <Search className="h-3 w-3 text-amber-500" aria-hidden="true" />
              </div>
              <div className="h-2 w-full rounded bg-sky-500/25" />
              <div className="mt-1.5 h-2 w-3/4 rounded bg-[var(--ink-primary)]/12" />
            </div>
            <div className="mt-3 rounded-md bg-amber-400/20 px-2 py-1 text-[10px] font-semibold text-amber-700 dark:text-amber-300">
              Tap to call
            </div>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2 pt-1 text-[11px] font-medium text-[var(--ink-secondary)]">
          <div className="flex items-center gap-1.5">
            <Check className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" aria-hidden="true" />
            <span>Clean SEO tags</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Check className="h-3.5 w-3.5 text-orange-500 dark:text-orange-400" aria-hidden="true" />
            <span>Fast 4G load</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Check className="h-3.5 w-3.5 text-amber-500 dark:text-amber-400" aria-hidden="true" />
            <span>Easy edits</span>
          </div>
        </div>
      </div>
    );
  }

  if (serviceId === 'app-development') {
    return (
      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-sm sm:p-6">
        <div className="mb-4 flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
          <span className="text-xs font-semibold text-[var(--ink-primary)]">
            Job &amp; Client Portal Workflow
          </span>
          <span className="text-xs font-medium text-sky-600 dark:text-sky-400">
            Office + Field Sync
          </span>
        </div>

        <div className="space-y-2.5">
          <div className="flex items-center justify-between rounded-xl border border-sky-200/80 bg-sky-50/70 px-3.5 py-2.5 dark:border-sky-500/25 dark:bg-sky-500/10">
            <div>
              <p className="text-xs font-semibold text-[var(--ink-primary)]">
                Site inspection notes uploaded
              </p>
              <p className="text-[11px] text-[var(--ink-secondary)]">
                Parramatta Workshop · Photos &amp; checklist synced
              </p>
            </div>
            <span className="text-[11px] font-semibold text-sky-700 dark:text-sky-300">
              In field
            </span>
          </div>

          <div className="flex items-center justify-between rounded-xl border border-orange-200/80 bg-orange-50/70 px-3.5 py-2.5 dark:border-orange-500/25 dark:bg-orange-500/10">
            <div>
              <p className="text-xs font-semibold text-[var(--ink-primary)]">
                Client variation approved
              </p>
              <p className="text-[11px] text-[var(--ink-secondary)]">
                Signed in portal · Xero draft updated
              </p>
            </div>
            <span className="text-[11px] font-semibold text-orange-700 dark:text-orange-300">
              Approved
            </span>
          </div>

          <div className="flex items-center justify-between rounded-xl border border-amber-200/80 bg-amber-50/70 px-3.5 py-2.5 dark:border-amber-400/25 dark:bg-amber-400/10">
            <div>
              <p className="text-xs font-semibold text-[var(--ink-primary)]">
                Crew schedule &amp; sign-off ready
              </p>
              <p className="text-[11px] text-[var(--ink-secondary)]">
                Morning run sheet assigned to two staff
              </p>
            </div>
            <span className="text-[11px] font-semibold text-amber-700 dark:text-amber-300">
              Scheduled
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (serviceId === 'business-automations') {
    return (
      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-sm sm:p-6">
        <div className="mb-4 flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
          <span className="text-xs font-semibold text-[var(--ink-primary)]">
            Everyday Enquiry &amp; Follow-Up Sequence
          </span>
          <span className="text-xs font-medium text-orange-600 dark:text-orange-400">
            Runs quietly
          </span>
        </div>

        <div className="space-y-3">
          <div className="flex items-start gap-3 rounded-xl border border-orange-200/80 bg-orange-50/60 p-3 dark:border-orange-500/25 dark:bg-orange-500/10">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-orange-500 text-white">
              <PhoneMissed className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-semibold text-[var(--ink-primary)]">
                Missed call on site → Instant polite SMS
              </p>
              <p className="mt-0.5 text-[11px] text-[var(--ink-secondary)]">
                “Sorry we missed your call — book a callback or share job details here.”
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-xl border border-sky-200/80 bg-sky-50/60 p-3 dark:border-sky-500/25 dark:bg-sky-500/10">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sky-600 text-white">
              <MessageSquare className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-semibold text-[var(--ink-primary)]">
                Enquiry logged → Quote check-in scheduled
              </p>
              <p className="mt-0.5 text-[11px] text-[var(--ink-secondary)]">
                Added to CRM automatically with a friendly 2-day follow-up reminder.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-xl border border-amber-200/80 bg-amber-50/60 p-3 dark:border-amber-400/25 dark:bg-amber-400/10">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-500 text-white">
              <Star className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-semibold text-[var(--ink-primary)]">
                Invoice paid → Google review invite sent
              </p>
              <p className="mt-0.5 text-[11px] text-[var(--ink-secondary)]">
                Direct review link sent while the completed job is fresh in mind.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-sm sm:p-6">
      <div className="mb-4 flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <span className="text-xs font-semibold text-[var(--ink-primary)]">
          Connected Local Business Foundations
        </span>
        <span className="text-xs font-medium text-amber-600 dark:text-amber-400">
          Owned by you
        </span>
      </div>

      <div className="space-y-2.5">
        <div className="flex items-center gap-3 rounded-xl border border-sky-200/80 bg-sky-50/60 p-3 dark:border-sky-500/25 dark:bg-sky-500/10">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sky-600 text-white">
            <MailCheck className="h-4 w-4" aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold text-[var(--ink-primary)]">
              .com.au Domain &amp; Email Authentication
            </p>
            <p className="text-[11px] text-[var(--ink-secondary)]">
              SPF, DKIM &amp; DMARC configured so quotes avoid spam folders
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-xl border border-orange-200/80 bg-orange-50/60 p-3 dark:border-orange-500/25 dark:bg-orange-500/10">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-orange-500 text-white">
            <CalendarCheck className="h-4 w-4" aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold text-[var(--ink-primary)]">
              Google Business Profile &amp; Online Bookings
            </p>
            <p className="text-[11px] text-[var(--ink-secondary)]">
              Verified Maps listing linked directly to available time slots
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-xl border border-amber-200/80 bg-amber-50/60 p-3 dark:border-amber-400/25 dark:bg-amber-400/10">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-500 text-white">
            <CreditCard className="h-4 w-4" aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold text-[var(--ink-primary)]">
              Card Payments &amp; Central CRM
            </p>
            <p className="text-[11px] text-[var(--ink-secondary)]">
              Upfront deposits and customer history kept in one tidy record
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
