import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
  Smartphone,
} from 'lucide-react';
import { motion } from 'motion/react';

const TOPIC_OPTIONS = [
  'Website Development',
  'App Development',
  'Business Automations',
  'Digitalise Your Business',
  'General / Not sure yet',
] as const;

type TopicOption = (typeof TOPIC_OPTIONS)[number];

interface FormValues {
  name: string;
  business: string;
  email: string;
  phone: string;
  topic: TopicOption;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

const INITIAL_FORM: FormValues = {
  name: '',
  business: '',
  email: '',
  phone: '',
  topic: 'Website Development',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const AU_PHONE_PATTERN = /^[+\d\s()-]{8,18}$/;

export function ContactPageSection() {
  const [values, setValues] = useState<FormValues>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<FormValues | null>(null);

  const validate = (data: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!data.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }

    if (!data.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!EMAIL_PATTERN.test(data.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (data.phone.trim() && !AU_PHONE_PATTERN.test(data.phone.trim())) {
      nextErrors.phone = 'Please enter a valid Australian phone number.';
    }

    if (!data.message.trim() || data.message.trim().length < 10) {
      nextErrors.message = 'Please share a brief note (at least 10 characters) so we can prepare.';
    }

    return nextErrors;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmittedData(values);
  };

  const handleReset = () => {
    setValues(INITIAL_FORM);
    setErrors({});
    setSubmittedData(null);
  };

  return (
    <section
      aria-labelledby="contact-page-heading"
      className="relative overflow-hidden bg-[var(--bg-canvas)] py-20 transition-colors duration-200 sm:py-28 lg:py-32"
    >
      {/* Subtle studio backdrop */}
      <div
        aria-hidden="true"
        className="hero-dot-grid pointer-events-none absolute inset-x-0 top-0 h-[420px] opacity-55 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_15%,#000_35%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-[#9333ea]/10 blur-3xl dark:bg-[#9333ea]/18"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-1/4 h-72 w-72 rounded-full bg-[#3b82f6]/10 blur-3xl dark:bg-[#38bdf8]/12"
      />

      <div className="relative mx-auto max-w-[1240px] px-6 sm:px-8">
        {/* Top-Centred Eyebrow, Title & Body */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium tracking-wide text-[var(--accent-indigo-ink)]">
            Sydney &amp; Australia-Wide
          </p>
          <h1
            id="contact-page-heading"
            className="mt-4 text-[clamp(2.15rem,4vw,3.35rem)] font-bold leading-[1.1] tracking-[-0.03em] text-[var(--ink-primary)]"
          >
            Start With a Focused{' '}
            <span className="hero-accent-text">10-Minute Chat</span>
          </h1>
          <p className="mx-auto mt-5 max-w-[54ch] text-base leading-[1.7] text-[var(--ink-secondary)] sm:text-[1.0625rem]">
            Call, text, or send through a quick summary of what you are looking to build or streamline. No pressure or obligation—just clear advice on scope, options, and timing.
          </p>
        </div>

        {/* Side-by-side Containers (Contact details first, Form second on mobile) */}
        <div className="mt-14 grid grid-cols-1 items-stretch gap-8 lg:mt-16 lg:grid-cols-12 lg:gap-10">
          {/* Contact Details Container — First on mobile, Left column on desktop */}
          <div className="order-1 lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-7 sm:p-9">
              <div>
                <h2 className="text-xl font-bold tracking-[-0.02em] text-[var(--ink-primary)]">
                  Direct contact details
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  Speak directly with our Sydney team by phone, SMS, or email.
                </p>

                <div className="mt-7 divide-y divide-[var(--border-subtle)] border-t border-b border-[var(--border-subtle)]">
                  {/* 02 Sydney Landline */}
                  <div className="flex items-start gap-4 py-5">
                    <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--accent-indigo-ink)]">
                      <Phone className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[var(--ink-secondary)]">
                        Sydney Office (02)
                      </p>
                      <a
                        href="tel:+61280004120"
                        className="mt-1 block text-lg font-semibold tracking-tight tabular-nums text-[var(--ink-primary)] transition-colors hover:text-[var(--accent-indigo-ink)]"
                      >
                        (02) 8000 4120
                      </a>
                      <p className="mt-0.5 text-xs text-[var(--ink-secondary)]">
                        Mon–Fri, 8:30 am – 5:30 pm AEST
                      </p>
                    </div>
                  </div>

                  {/* 04 Mobile */}
                  <div className="flex items-start gap-4 py-5">
                    <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--accent-indigo-ink)]">
                      <Smartphone className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[var(--ink-secondary)]">
                        Direct Mobile (04)
                      </p>
                      <a
                        href="tel:+61412345678"
                        className="mt-1 block text-lg font-semibold tracking-tight tabular-nums text-[var(--ink-primary)] transition-colors hover:text-[var(--accent-indigo-ink)]"
                      >
                        0412 345 678
                      </a>
                      <p className="mt-0.5 text-xs text-[var(--ink-secondary)]">
                        Calls &amp; SMS for project enquiries
                      </p>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start gap-4 py-5">
                    <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--accent-indigo-ink)]">
                      <Mail className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[var(--ink-secondary)]">
                        Email
                      </p>
                      <a
                        href="mailto:hello@techstacksydney.com.au"
                        className="mt-1 block truncate text-[15px] font-semibold tracking-tight text-[var(--ink-primary)] transition-colors hover:text-[var(--accent-indigo-ink)]"
                      >
                        hello@techstacksydney.com.au
                      </a>
                      <p className="mt-0.5 text-xs text-[var(--ink-secondary)]">
                        Replies within one business day
                      </p>
                    </div>
                  </div>

                  {/* Studio Address */}
                  <div className="flex items-start gap-4 py-5">
                    <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--accent-indigo-ink)]">
                      <MapPin className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[var(--ink-secondary)]">
                        Sydney Studio
                      </p>
                      <p className="mt-1 text-[15px] font-medium text-[var(--ink-primary)]">
                        Level 4, 180 George Street, Sydney NSW 2000
                      </p>
                      <p className="mt-0.5 text-xs text-[var(--ink-secondary)]">
                        In-person meetings by appointment
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-2.5 text-xs text-[var(--ink-secondary)]">
                <Clock className="h-4 w-4 shrink-0 text-[var(--accent-indigo-ink)]" aria-hidden="true" />
                <span>ABN 48 612 904 318 · Placeholder studio numbers</span>
              </div>
            </div>
          </div>

          {/* Enquiry Form Container — Second on mobile, Right column on desktop */}
          <div className="order-2 lg:col-span-7">
            <div className="h-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-7 sm:p-10">
              {submittedData ? (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="flex h-full flex-col justify-center py-6"
                >
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--accent-indigo-ink)]">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h2 className="mt-6 text-2xl font-bold tracking-[-0.02em] text-[var(--ink-primary)]">
                    Thanks, {submittedData.name} — enquiry received
                  </h2>
                  <p className="mt-3 max-w-[56ch] text-[15.5px] leading-[1.7] text-[var(--ink-secondary)]">
                    We have noted your enquiry regarding{' '}
                    <span className="font-semibold text-[var(--ink-primary)]">
                      {submittedData.topic}
                    </span>{' '}
                    and will reach out to{' '}
                    <span className="font-semibold text-[var(--ink-primary)]">
                      {submittedData.email}
                    </span>{' '}
                    {submittedData.phone ? `or ${submittedData.phone} ` : ''}within one business day to line up a 10-minute chat.
                  </p>

                  <div className="mt-8 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-5 text-sm text-[var(--ink-secondary)]">
                    <p className="text-xs font-semibold text-[var(--ink-primary)]">
                      Summary sent
                    </p>
                    <p className="mt-2 leading-relaxed">{submittedData.message}</p>
                  </div>

                  <div>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="mt-8 inline-flex items-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-5 py-2.5 text-sm font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-indigo)]/45 cursor-pointer"
                    >
                      Send another enquiry
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="flex h-full flex-col justify-between space-y-6">
                  <div className="space-y-6">
                    <div>
                      <h2 className="text-xl font-bold tracking-[-0.02em] text-[var(--ink-primary)]">
                        Tell us what you are looking to build or fix
                      </h2>
                      <p className="mt-1.5 text-sm text-[var(--ink-secondary)]">
                        Share a few quick details and we will come back with practical next steps.
                      </p>
                    </div>

                    {/* Topic Selector */}
                    <div>
                      <label className="block text-xs font-semibold text-[var(--ink-primary)]">
                        Area of interest
                      </label>
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {TOPIC_OPTIONS.map((topic) => {
                          const isSelected = values.topic === topic;
                          return (
                            <button
                              key={topic}
                              type="button"
                              onClick={() => setValues((prev) => ({ ...prev, topic }))}
                              className={`rounded-lg border px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                                isSelected
                                  ? 'border-[var(--accent-indigo)] bg-[var(--accent-indigo)] text-white'
                                  : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                              }`}
                            >
                              {topic}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Name & Business */}
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-semibold text-[var(--ink-primary)]"
                        >
                          Your name *
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          autoComplete="name"
                          placeholder="Alex Taylor"
                          value={values.name}
                          onChange={(e) => {
                            setValues((prev) => ({ ...prev, name: e.target.value }));
                            if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                          }}
                          className="mt-2 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-secondary)]/60 focus:border-[var(--accent-indigo)] focus:outline-none"
                        />
                        {errors.name && (
                          <p className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-business"
                          className="block text-xs font-semibold text-[var(--ink-primary)]"
                        >
                          Business name
                        </label>
                        <input
                          id="contact-business"
                          type="text"
                          autoComplete="organization"
                          placeholder="Harbour Trades Pty Ltd"
                          value={values.business}
                          onChange={(e) =>
                            setValues((prev) => ({ ...prev, business: e.target.value }))
                          }
                          className="mt-2 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-secondary)]/60 focus:border-[var(--accent-indigo)] focus:outline-none"
                        />
                      </div>
                    </div>

                    {/* Email & Phone */}
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-semibold text-[var(--ink-primary)]"
                        >
                          Email address *
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          autoComplete="email"
                          placeholder="alex@example.com.au"
                          value={values.email}
                          onChange={(e) => {
                            setValues((prev) => ({ ...prev, email: e.target.value }));
                            if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                          }}
                          className="mt-2 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-secondary)]/60 focus:border-[var(--accent-indigo)] focus:outline-none"
                        />
                        {errors.email && (
                          <p className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">
                            {errors.email}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="block text-xs font-semibold text-[var(--ink-primary)]"
                        >
                          Phone (02 or 04)
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          autoComplete="tel"
                          placeholder="0412 345 678"
                          value={values.phone}
                          onChange={(e) => {
                            setValues((prev) => ({ ...prev, phone: e.target.value }));
                            if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                          }}
                          className="mt-2 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-secondary)]/60 focus:border-[var(--accent-indigo)] focus:outline-none"
                        />
                        {errors.phone && (
                          <p className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">
                            {errors.phone}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Message */}
                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-semibold text-[var(--ink-primary)]"
                      >
                        How can we help? *
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        placeholder="Briefly describe your current setup, what is taking too long, or what you would like built..."
                        value={values.message}
                        onChange={(e) => {
                          setValues((prev) => ({ ...prev, message: e.target.value }));
                          if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                        }}
                        className="mt-2 w-full resize-y rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3 text-sm leading-relaxed text-[var(--ink-primary)] placeholder:text-[var(--ink-secondary)]/60 focus:border-[var(--accent-indigo)] focus:outline-none"
                      />
                      {errors.message && (
                        <p className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">
                          {errors.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <button
                      type="submit"
                      className="group inline-flex items-center gap-2 rounded-lg bg-[var(--accent-indigo)] px-6 py-3 text-sm font-semibold text-white shadow-xs transition-all duration-150 hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-indigo-ink)] cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <span>Send enquiry</span>
                      <ArrowRight
                        aria-hidden="true"
                        className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                      />
                    </button>
                    <p className="text-xs text-[var(--ink-secondary)]">
                      No spam — used only to respond to your enquiry.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
