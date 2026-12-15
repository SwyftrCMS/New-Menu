import type { ServiceMenuItem } from './navigation';

export type ServiceId = ServiceMenuItem['id'];
export type ServiceTint = 'sky' | 'amber' | 'orange' | 'indigo';

export interface WhyItMattersPoint {
  id: string;
  title: string;
  detail: string;
}

export interface ServicePageContent {
  id: ServiceId;
  title: string;
  secondaryTint: ServiceTint;
  whatItMeans: {
    eyebrow: string;
    heading: string;
    summary: string;
    whyPoints: WhyItMattersPoint[];
    ownerImage: string;
    ownerImageAlt: string;
    ownerContext: string;
  };
  howWeWork: {
    eyebrow: string;
    heading: string;
    stance: string;
    deliverables: string[];
    ctaLabel: string;
  };
}

export const SERVICE_PAGES: Record<ServiceId, ServicePageContent> = {
  'website-development': {
    id: 'website-development',
    title: 'Website Development',
    secondaryTint: 'sky',
    whatItMeans: {
      eyebrow: 'What This Actually Means',
      heading: 'A fast, clear site that helps people hire you',
      summary:
        'A website is not a digital brochure to tick a box. It is where a local customer checks if you look reliable, sees what suburbs and jobs you cover, and calls or requests a quote on the spot.',
      whyPoints: [
        {
          id: 'mobile-first',
          title: 'Most locals look you up on their phone',
          detail:
            'If your site takes five seconds to load on 4G or hides your phone number, people hit back and ring the next business on Google.',
        },
        {
          id: 'easy-updates',
          title: 'Simple edits should never break the page',
          detail:
            'You should be able to swap a photo, adjust a service price, or update your hours without waiting two weeks and paying an agency fee.',
        },
        {
          id: 'real-enquiries',
          title: 'Enquiries must actually reach your inbox',
          detail:
            'Clean quote forms, clear suburb details, and proper email routing mean fewer tyre-kickers and zero lost leads.',
        },
      ],
      ownerImage: '/src/assets/images/aus_owner_website_1797264538109.jpg',
      ownerImageAlt:
        'Australian trades business owner in a sunlit studio reviewing a website on a laptop',
      ownerContext: 'Trades, clinics & local service businesses',
    },
    howWeWork: {
      eyebrow: 'Straight-Talking Delivery',
      heading: 'Clear-cut websites without the agency spin',
      stance:
        'We believe every business should have a functional website, solid systems, and automations that speed up their workday. We deliver clear-cut, no-nonsense solutions. We just happen to be in this line of business.',
      deliverables: [
        'Custom-coded, WordPress, or Shopify: we recommend whichever genuinely fits your budget and how your team updates content.',
        'Built on a private test link so your live website and business email never go down while we work.',
        'Full ownership handed over at launch: your domain, your hosting, and your logins stay in your name.',
      ],
      ctaLabel: 'Book a free 10-minute site review',
    },
  },

  'app-development': {
    id: 'app-development',
    title: 'App Development',
    secondaryTint: 'amber',
    whatItMeans: {
      eyebrow: 'What This Actually Means',
      heading: 'One clean tool instead of scattered spreadsheets',
      summary:
        'When your team outgrows spreadsheets and text messages, and off-the-shelf software forces clunky workarounds, a focused web app keeps your office staff, field crew, and clients aligned without steep learning curves.',
      whyPoints: [
        {
          id: 'stop-double-entry',
          title: 'Stop typing the same job details three times',
          detail:
            'Keep site photos, checklists, and job status in one place so the office and the ute always see the same information.',
        },
        {
          id: 'cut-seat-fees',
          title: 'Quit paying per-user bills for features you ignore',
          detail:
            'Pay once to build the exact screens your staff use every week, with no surprise monthly price hikes as your team grows.',
        },
        {
          id: 'fewer-status-calls',
          title: 'Cut the daily status-update phone calls',
          detail:
            'Give clients one tidy portal to approve quotes, sign variations, and upload files without ringing your desk all afternoon.',
        },
      ],
      ownerImage: '/src/assets/images/aus_team_app_1797264538036.jpg',
      ownerImageAlt:
        'Two Australian operations team members smiling in a workshop looking at a tablet schedule',
      ownerContext: 'Field crews, workshops & client portals',
    },
    howWeWork: {
      eyebrow: 'Straight-Talking Delivery',
      heading: 'Practical tools your crew will actually use',
      stance:
        'We believe every business should have a functional website, solid systems, and automations that speed up their workday. We deliver clear-cut, no-nonsense solutions. We just happen to be in this line of business.',
      deliverables: [
        'Honest advice first: if a $30/month existing tool already solves your problem, we will tell you straight up in our first chat.',
        'Built on proven templates with big tap targets and clear screens so non-technical staff can use it on a phone in bright sunlight.',
        'Wired cleanly into the accounting or job tools you already trust, like Xero, with zero forced migration.',
      ],
      ctaLabel: 'Map out your workflow in 10 minutes',
    },
  },

  'business-automations': {
    id: 'business-automations',
    title: 'Business Automations',
    secondaryTint: 'orange',
    whatItMeans: {
      eyebrow: 'What This Actually Means',
      heading: 'Cut the repetitive admin stealing your evenings',
      summary:
        'Automation simply means your everyday tools pass information to each other automatically. Enquiries get acknowledged in seconds, sent quotes get nudged politely, and you stop catching up on paperwork at 9 PM.',
      whyPoints: [
        {
          id: 'missed-call-text',
          title: 'Missed calls do not have to mean lost work',
          detail:
            'When you are on site or with a patient, an automatic polite SMS replies within seconds so the caller stays warm instead of ringing a competitor.',
        },
        {
          id: 'quote-followups',
          title: 'Quotes stop going cold when weeks get busy',
          detail:
            'Gentle 2-day and 5-day check-ins follow up sent quotes automatically without you writing awkward manual emails.',
        },
        {
          id: 'google-reviews',
          title: 'Collect Google reviews while the job is fresh',
          detail:
            'Trigger a short message with your direct review link right when a job wraps up, turning happy customers into steady local proof.',
        },
      ],
      ownerImage: '/src/assets/images/service_digital_setup_1797260811593.jpg',
      ownerImageAlt:
        'Australian small business owner smiling behind a tidy shop counter with monitor and payment terminal',
      ownerContext: 'Busy owners & small teams under 20 staff',
    },
    howWeWork: {
      eyebrow: 'Straight-Talking Delivery',
      heading: 'Quiet systems that never break silently',
      stance:
        'We believe every business should have a functional website, solid systems, and automations that speed up their workday. We deliver clear-cut, no-nonsense solutions. We just happen to be in this line of business.',
      deliverables: [
        'Connected around the tools you already rely on: your web forms, phone number, calendar, CRM, and accounting software.',
        'Written in natural, down-to-earth wording so every automated text or email sounds like it came straight from you.',
        'Built with simple error alerts so if a connected app password ever expires, you know immediately instead of missing leads.',
      ],
      ctaLabel: 'Request a free systems audit',
    },
  },

  'digitalise-your-business': {
    id: 'digitalise-your-business',
    title: 'Digitalise Your Business',
    secondaryTint: 'indigo',
    whatItMeans: {
      eyebrow: 'What This Actually Means',
      heading: 'Get the everyday basics sorted under your own name',
      summary:
        'Before spending money on ads or custom software, your core foundations need to work together: a domain registered to your ABN, business email that stays out of spam, an accurate Google Maps listing, and simple ways for clients to book and pay.',
      whyPoints: [
        {
          id: 'email-out-of-spam',
          title: 'Stop quotes and invoices landing in spam',
          detail:
            'Proper domain authentication for Google Workspace or Microsoft 365 ensures customers actually see the quotes you send.',
        },
        {
          id: 'bookings-and-deposits',
          title: 'End the back-and-forth texts to lock in a time',
          detail:
            'Let customers pick an open time slot and pay a deposit by card without ten rounds of phone tag.',
        },
        {
          id: 'own-your-accounts',
          title: 'Hold every domain and login under your own ABN',
          detail:
            'No more chasing down an old web developer just to renew your domain or update your opening hours.',
        },
      ],
      ownerImage: '/src/assets/images/aus_owner_digital_1797264536627.jpg',
      ownerImageAlt:
        'Australian cafe and retail business owner smiling behind a timber counter with a payment terminal',
      ownerContext: 'Local shops, hospitality, clinics & trades',
    },
    howWeWork: {
      eyebrow: 'Straight-Talking Delivery',
      heading: 'Everything wired together, documented, and yours',
      stance:
        'We believe every business should have a functional website, solid systems, and automations that speed up their workday. We deliver clear-cut, no-nonsense solutions. We just happen to be in this line of business.',
      deliverables: [
        'Complete setup or cleanup of your .com.au domain, Google Workspace or Microsoft 365 email, and verified Google Business Profile.',
        'Integrated online booking and upfront card payment setup handled end to end so appointments, deposits, and customer records stay synced.',
        'A plain-English handover sheet with every login and a walkthrough so your team feels confident from day one.',
      ],
      ctaLabel: 'Get your digital setup sorted',
    },
  },
};
