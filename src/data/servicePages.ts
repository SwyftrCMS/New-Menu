import type { ServiceMenuItem } from './navigation';

export type ServiceId = ServiceMenuItem['id'];
export type AccentTone = 'blue' | 'orange' | 'yellow';

export interface WhyItMattersPoint {
  id: string;
  tone: AccentTone;
  title: string;
  detail: string;
}

export interface ServicePageContent {
  id: ServiceId;
  title: string;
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
    whatItMeans: {
      eyebrow: 'What This Actually Means',
      heading: 'A fast, clear site that helps people hire you',
      summary:
        'A website is not a brochure to tick a box. It is where a local customer checks if you look legit, sees what you do, and calls or asks for a quote.',
      whyPoints: [
        {
          id: 'mobile-first',
          tone: 'blue',
          title: 'Most locals look you up on their phone',
          detail:
            'If your site takes 5 seconds to load or buries your phone number, people hit back and ring the next business.',
        },
        {
          id: 'easy-updates',
          tone: 'orange',
          title: 'Simple edits should not break the layout',
          detail:
            'You should be able to swap a photo, adjust a price, or update hours without paying an agency every time.',
        },
        {
          id: 'real-enquiries',
          tone: 'yellow',
          title: 'Enquiries must actually reach your inbox',
          detail:
            'Clean forms, working email routing, and clear suburb/service info mean fewer wasted calls and fewer missed leads.',
        },
      ],
      ownerImage: '/src/assets/images/aus_owner_website_1797264538109.jpg',
      ownerImageAlt:
        'Australian business owner in a sunlit studio reviewing a website on a laptop',
      ownerContext: 'Trades, clinics & local service businesses',
    },
    howWeWork: {
      eyebrow: 'Straight-Talking Delivery',
      heading: 'Clear-cut websites without the agency spin',
      stance:
        'We believe every business should have a functional website, good systems, and automations that speed up their workday. We deliver clear-cut, no-nonsense solutions. We just happen to be in this line of business.',
      deliverables: [
        'Custom-coded, WordPress, or Shopify. We pick whichever fits your budget and how you edit content.',
        'Built on a private test link so your live site and business email stay untouched while we work.',
        'Full ownership handed over at launch: your domain, your hosting, and your logins.',
      ],
      ctaLabel: 'Chat about your website',
    },
  },

  'app-development': {
    id: 'app-development',
    title: 'App Development',
    whatItMeans: {
      eyebrow: 'What This Actually Means',
      heading: 'One clean tool instead of messy spreadsheets',
      summary:
        'When your team outgrows spreadsheets and sticky notes, and off-the-shelf software is overpriced and clunky, we build a simple web app shaped around your actual workday.',
      whyPoints: [
        {
          id: 'stop-double-entry',
          tone: 'blue',
          title: 'Stop typing the same job details three times',
          detail:
            'Keep job notes, photos, checklists, and client updates in one place so office staff and field crews see the same thing.',
        },
        {
          id: 'cut-seat-fees',
          tone: 'orange',
          title: 'Quit paying per-user fees for features you ignore',
          detail:
            'You only pay to build what your staff actually use, with no bloated menus or surprise monthly price hikes per seat.',
        },
        {
          id: 'fewer-status-calls',
          tone: 'yellow',
          title: 'Give clients one place to check progress',
          detail:
            'A simple client portal lets customers upload files, approve quotes, and check status without ringing your desk all day.',
        },
      ],
      ownerImage: '/src/assets/images/aus_team_app_1797264538036.jpg',
      ownerImageAlt:
        'Two Australian operations team members smiling in a workshop looking at a tablet schedule',
      ownerContext: 'Field crews, workshops & client portals',
    },
    howWeWork: {
      eyebrow: 'Straight-Talking Delivery',
      heading: 'Practical tools your team will actually open',
      stance:
        'We believe every business should have a functional website, good systems, and automations that speed up their workday. We deliver clear-cut, no-nonsense solutions. We just happen to be in this line of business.',
      deliverables: [
        'If an existing $30/month tool already solves your problem, we will tell you straight up in our first call.',
        'Built on proven templates with clear screens so non-technical staff can use it on a phone in bright sunlight.',
        'Wired directly into the accounting or job tools you already rely on, with no forced migration.',
      ],
      ctaLabel: 'Chat about your workflow',
    },
  },

  'business-automations': {
    id: 'business-automations',
    title: 'Business Automations',
    whatItMeans: {
      eyebrow: 'What This Actually Means',
      heading: 'Cut the repetitive admin stealing your evenings',
      summary:
        'Automation simply means your tools pass information to each other automatically, so missed calls get an SMS reply, sent quotes get followed up, and you stop catching up at 9 PM.',
      whyPoints: [
        {
          id: 'missed-call-text',
          tone: 'orange',
          title: 'Missed calls should not mean lost jobs',
          detail:
            'When you are on site or with a client, an instant polite SMS replies within seconds so the caller does not ring a competitor.',
        },
        {
          id: 'quote-followups',
          tone: 'blue',
          title: 'Quotes go cold when nobody has time to chase',
          detail:
            'Simple automated 2-day check-ins nudge prospects politely without you having to remember or write manual emails.',
        },
        {
          id: 'google-reviews',
          tone: 'yellow',
          title: 'Ask for Google reviews while the job is fresh',
          detail:
            'When an invoice is paid or a job wraps up, your direct Google review link goes out automatically.',
        },
      ],
      ownerImage: '/src/assets/images/service_digital_setup_1797260811593.jpg',
      ownerImageAlt:
        'Australian small business owner smiling behind a shop counter with monitor and payment terminal',
      ownerContext: 'Busy owners & small teams under 20 staff',
    },
    howWeWork: {
      eyebrow: 'Straight-Talking Delivery',
      heading: 'Quiet background systems that do not break silently',
      stance:
        'We believe every business should have a functional website, good systems, and automations that speed up their workday. We deliver clear-cut, no-nonsense solutions. We just happen to be in this line of business.',
      deliverables: [
        'Connected cleanly across your forms, phone, calendar, CRM, and Xero or job software.',
        'Written in plain, natural wording so every automated SMS or email sounds like a real person from your team.',
        'Built with error alerts so you know right away if an external app password or token ever expires.',
      ],
      ctaLabel: 'Chat about automations',
    },
  },

  'digitalise-your-business': {
    id: 'digitalise-your-business',
    title: 'Digitalise Your Business',
    whatItMeans: {
      eyebrow: 'What This Actually Means',
      heading: 'Get the everyday basics sorted under your own name',
      summary:
        'Before spending money on ads or fancy software, your fundamentals need to work: your .com.au domain, proper business email, Google Maps listing, online bookings, and card payments.',
      whyPoints: [
        {
          id: 'email-out-of-spam',
          tone: 'blue',
          title: 'Stop your quotes landing in customer spam',
          detail:
            'We set up proper DNS records (SPF, DKIM, DMARC) so emails from your workspace and invoicing app actually arrive.',
        },
        {
          id: 'bookings-and-deposits',
          tone: 'orange',
          title: 'End the back-and-forth texts to lock in a time',
          detail:
            'Let customers pick an available slot and pay a deposit online in two taps instead of ten text messages.',
        },
        {
          id: 'own-your-accounts',
          tone: 'yellow',
          title: 'Hold all your own domains and logins',
          detail:
            'No more tracking down an old web person just to renew your domain. Everything sits cleanly under your ABN.',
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
        'We believe every business should have a functional website, good systems, and automations that speed up their workday. We deliver clear-cut, no-nonsense solutions. We just happen to be in this line of business.',
      deliverables: [
        'Full cleanup of your .com.au domain, Microsoft 365 or Google Workspace email, and Google Business Profile.',
        'Online booking calendar, card payments, and a simple central customer list connected without lock-in.',
        'Clear handover sheet with every login and a walkthrough so your team knows how to use it day one.',
      ],
      ctaLabel: 'Get your basics sorted',
    },
  },
};
