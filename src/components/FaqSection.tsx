import { useState } from 'react';
import { ArrowRight, Minus, Plus } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { RouteId } from '../data/navigation';

interface FaqSectionProps {
  onSelectRoute: (route: RouteId) => void;
  surface?: 'canvas' | 'surface';
}

type FaqCategory = 'All' | 'Websites & Leads' | 'Automations & Admin' | 'Tools & Ownership';

interface FaqItem {
  id: string;
  category: Exclude<FaqCategory, 'All'>;
  topic: string;
  question: string;
  answer: string;
}

const FAQ_CATEGORIES: FaqCategory[] = [
  'All',
  'Websites & Leads',
  'Automations & Admin',
  'Tools & Ownership',
];

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'website-platforms',
    category: 'Websites & Leads',
    topic: 'Websites & SEO',
    question: 'Custom-coded website, WordPress, or Shopify — which suits an Australian business best?',
    answer:
      'It depends on how your team updates content and takes orders. Shopify is ideal for retail and local pickup or AusPost shipping workflows; WordPress works well when your staff publish regular articles or service pages; and custom-coded sites excel when page speed, Core Web Vitals, and clean conversion funnels matter most without ongoing plugin bloat.',
  },
  {
    id: 'when-custom-app',
    category: 'Tools & Ownership',
    topic: 'Custom Software',
    question: 'When does a business outgrow spreadsheets and actually need a custom app?',
    answer:
      'The usual tipping point is double-handling—when field teams, office staff, and clients are copying job notes across emails, PDFs, and spreadsheets, or paying steep per-seat fees for software you barely use. A lightweight client portal or internal operations app puts quoting, job tracking, and approvals in one system shaped around your exact workflow.',
  },
  {
    id: 'daily-automation',
    category: 'Automations & Admin',
    topic: 'Automations',
    question: 'What does practical business automation look like day to day?',
    answer:
      'Good automation handles repetitive admin quietly in the background. For local trades, clinics, and service firms, that often means an instant SMS reply when a call is missed on site, automatic Google review requests once an invoice is paid, calendar booking reminders that cut no-shows, and web enquiries flowing straight into your CRM without manual data entry.',
  },
  {
    id: 'digital-foundations',
    category: 'Websites & Leads',
    topic: 'Digital Foundations',
    question: 'Why do domains, email authentication, and Google Business Profile setup matter so much?',
    answer:
      'Even a great website loses work if quotes land in spam or locals cannot find you on Maps. Configuring your .com.au domain with proper SPF, DKIM, and DMARC records keeps business emails deliverable, while an accurate Google Business Profile connected to online bookings and payments makes it effortless for local customers to choose and book you.',
  },
  {
    id: 'keep-existing-tools',
    category: 'Tools & Ownership',
    topic: 'Integrations',
    question: 'Do we have to replace tools like Xero, ServiceM8, or Square to work together?',
    answer:
      'No. Most Australian businesses already have accounting, POS, or job-management software they rely on every day. Rather than forcing a disruptive migration, we connect your website, forms, and automated workflows directly to your existing tools so data stays synced without changing how your team works.',
  },
  {
    id: 'ownership-and-quotes',
    category: 'Tools & Ownership',
    topic: 'Pricing & Ownership',
    question: 'How do fixed quotes, Australian performance, and ongoing ownership work?',
    answer:
      'Every project starts with a 10-minute chat and moves into a clear written scope with a fixed quote—50% upfront to begin and 50% after testing and revisions before launch. You retain full ownership of your domains, code, and accounts, hosted on fast Sydney-region infrastructure, with optional Standard, Growth, or Priority support afterwards.',
  },
  {
    id: 'missed-calls-leakage',
    category: 'Websites & Leads',
    topic: 'Lead Capture',
    question: 'Why do we lose jobs when we miss phone calls during busy hours or on site?',
    answer:
      'When someone searches locally and hits voicemail, most move straight to the next listing on Google within two minutes. Setting up an automated missed-call SMS that replies politely within seconds—with a link to book a callback or request a quote—keeps the enquiry warm until you are free.',
  },
  {
    id: 'subscription-bloat',
    category: 'Tools & Ownership',
    topic: 'Software Costs',
    question: 'We pay for five or six apps that barely talk to each other — how do we cut the bloat?',
    answer:
      'Small teams often stack separate tools for forms, bookings, quotes, email, and tracking, paying per-user fees on each. Auditing your stack usually reveals two or three overlapping subscriptions you can retire by connecting a core CRM and a simple custom portal or workflow.',
  },
  {
    id: 'after-hours-admin',
    category: 'Automations & Admin',
    topic: 'Owner Time',
    question: 'I spend my evenings writing quotes and chasing invoices — what can be taken off my plate?',
    answer:
      'Evening admin usually comes from unstructured enquiries and manual follow-ups. Smart intake forms capture job photos, suburb, and scope upfront; templated quotes go out in minutes; and Xero payment links plus gentle invoice reminders handle chasing automatically without awkward phone calls.',
  },
  {
    id: 'non-technical-team',
    category: 'Automations & Admin',
    topic: 'Team Adoption',
    question: 'My crew is not tech-savvy — what happens if we build something and nobody uses it?',
    answer:
      'Staff abandon tools that feel clunky or require ten steps on a phone in bright sunlight. We design internal tools around the way your team already works—big tap targets, minimal typing, clear checklists, and automatic syncing back to the office so using the tool is faster than texting or calling.',
  },
  {
    id: 'ghosted-quotes',
    category: 'Websites & Leads',
    topic: 'Sales Follow-Up',
    question: 'Why do prospects go quiet after receiving a quote, and how do we improve conversion?',
    answer:
      'Often customers are simply busy or comparing options, and one manual email gets buried. Sending a clean mobile-friendly quote alongside a polite automated 2-day and 5-day SMS or email check-in—with one-click acceptance—regularly recovers jobs that would otherwise drift away.',
  },
  {
    id: 'missing-agency-access',
    category: 'Tools & Ownership',
    topic: 'Account Control',
    question: 'Our previous web developer disappeared or holds our domain — can we regain control?',
    answer:
      'Yes, it is a very common problem for businesses under 20 staff. Because Australian .com.au domains are registered against your ABN, we can guide you through auDA domain recovery, transfer DNS and email records cleanly into accounts under your own business name, and rebuild without losing your search history.',
  },
  {
    id: 'mobile-site-conversions',
    category: 'Websites & Leads',
    topic: 'Mobile Experience',
    question: 'Our site looks fine on a desktop monitor, so why are mobile enquiries still low?',
    answer:
      'Over 70% of local Australian service searches happen on mobile, often on patchy 4G connections. Heavy page-builder themes take several seconds to load, push phone numbers below the fold, and make enquiry forms frustrating to type—causing high bounce rates even when you pay for Google Ads.',
  },
  {
    id: 'client-onboarding-time',
    category: 'Automations & Admin',
    topic: 'Client Onboarding',
    question: 'Every new client takes half an hour of emails, files, and setup — can that happen in one step?',
    answer:
      'Yes. Once a client accepts a quote or pays a deposit, an automated onboarding flow can create their project folder, send a single welcome link to collect documents or IDs, schedule their kickoff call, and notify your team in Slack, Teams, or email.',
  },
  {
    id: 'google-reviews-gap',
    category: 'Websites & Leads',
    topic: 'Local Reputation',
    question: 'Customers are happy with our work, so why do competitors have far more Google reviews?',
    answer:
      'Even delighted customers forget to leave a review once they get back to their day. Triggering a short, personal SMS with your direct Google review link right when a job finishes—when satisfaction is highest—turns everyday completed work into steady, authentic social proof.',
  },
  {
    id: 'zero-downtime-upgrades',
    category: 'Tools & Ownership',
    topic: 'Risk & Continuity',
    question: 'We cannot afford broken email or downtime during business hours — how do upgrades stay safe?',
    answer:
      'Website hosting and business email are separate DNS records, so upgrading your site never needs to touch your Microsoft 365 or Google Workspace inbox. We build and test everything on a private staging link first, verify email routing before launch, and switch DNS cleanly outside peak hours.',
  },
];

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export function FaqSection({ onSelectRoute, surface = 'canvas' }: FaqSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<FaqCategory>('All');
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const visibleItems =
    selectedCategory === 'All'
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((item) => item.category === selectedCategory);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const handleCategoryChange = (category: FaqCategory) => {
    setSelectedCategory(category);
    const firstMatch =
      category === 'All'
        ? FAQ_ITEMS[0]
        : FAQ_ITEMS.find((item) => item.category === category);
    setOpenId(firstMatch ? firstMatch.id : null);
  };

  const handleContactClick = () => {
    onSelectRoute('contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section
      aria-labelledby="faq-heading"
      className={`border-t border-[var(--border-subtle)] py-24 transition-colors duration-200 sm:py-32 lg:py-40 ${
        surface === 'surface' ? 'bg-[var(--bg-surface)]' : 'bg-[var(--bg-canvas)]'
      }`}
    >
      <div className="mx-auto max-w-[1240px] px-6 sm:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-20">
          {/* Left Column: Spacious Sticky Intro */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
            <p className="text-sm font-medium tracking-wide text-[var(--accent-indigo-ink)]">
              Practical Guide &amp; FAQ
            </p>
            <h2
              id="faq-heading"
              className="mt-3 text-[clamp(1.75rem,3vw,2.35rem)] font-bold leading-[1.15] tracking-[-0.025em] text-[var(--ink-primary)]"
            >
              Real answers for growing Australian teams
            </h2>
            <p className="mt-5 text-[15.5px] leading-[1.7] text-[var(--ink-secondary)]">
              Plain-English guidance on the everyday technology bottlenecks facing Australian businesses with under 20 staff—from missed calls and quote follow-ups to software ownership.
            </p>
            <button
              type="button"
              onClick={handleContactClick}
              className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent-indigo-ink)] transition-colors hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-indigo-ink)] cursor-pointer"
            >
              <span>Talk through your setup in 10 minutes</span>
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
              />
            </button>
          </div>

          {/* Right Column: Filter Tabs + Airy Hairline Accordion */}
          <div className="lg:col-span-8">
            <div
              role="tablist"
              aria-label="Filter FAQ topics"
              className="mb-10 flex flex-wrap items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-mock)] p-1.5"
            >
              {FAQ_CATEGORIES.map((category) => {
                const isSelected = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleCategoryChange(category)}
                    className={`rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-indigo-ink)] cursor-pointer ${
                      isSelected
                        ? 'bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-xs'
                        : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="divide-y divide-[var(--border-subtle)] border-t border-b border-[var(--border-subtle)]">
              {visibleItems.map((item) => {
                const isOpen = openId === item.id;
                const panelId = `faq-panel-${item.id}`;

                return (
                  <div key={item.id}>
                    <h3>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleItem(item.id)}
                        className="group flex w-full items-start justify-between gap-6 py-7 sm:py-8 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--accent-indigo-ink)] cursor-pointer"
                      >
                        <div className="space-y-1.5">
                          <span className="block text-xs font-medium text-[var(--ink-secondary)]">
                            {item.topic}
                          </span>
                          <span
                            className={`block text-[1.0625rem] font-semibold leading-[1.35] tracking-[-0.01em] transition-colors duration-150 sm:text-[1.15rem] ${
                              isOpen
                                ? 'text-[var(--menu-selected-ink)]'
                                : 'text-[var(--ink-primary)] group-hover:text-[var(--accent-indigo-ink)]'
                            }`}
                          >
                            {item.question}
                          </span>
                        </div>

                        <span
                          aria-hidden="true"
                          className="mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[var(--ink-secondary)] transition-colors group-hover:bg-[var(--bg-mock)] group-hover:text-[var(--accent-indigo-ink)]"
                        >
                          {isOpen ? (
                            <Minus className="h-4 w-4 text-[var(--menu-selected-ink)]" />
                          ) : (
                            <Plus className="h-4 w-4" />
                          )}
                        </span>
                      </button>
                    </h3>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.26, ease: EASE_OUT }}
                          className="overflow-hidden"
                        >
                          <p className="max-w-[65ch] pb-8 pr-8 text-[15.5px] leading-[1.72] text-[var(--ink-secondary)]">
                            {item.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
