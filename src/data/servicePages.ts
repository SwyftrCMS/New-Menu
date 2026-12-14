import type { ServiceMenuItem } from './navigation';

export type ServiceId = ServiceMenuItem['id'];
export type AccentTone = 'blue' | 'orange' | 'yellow';

export interface PainPointHook {
  id: string;
  tone: AccentTone;
  headline: string;
  solutionSummary: string;
}

export interface EducationalIssue {
  id: string;
  issue: string;
  whyItExists: string;
  businessImpact: string;
}

export interface ServicePageContent {
  id: ServiceId;
  title: string;
  spotlight: {
    eyebrow: string;
    heading: string;
    body: string;
    ownerImage: string;
    ownerImageAlt: string;
    ownerContext: string;
  };
  painHooksIntro: {
    eyebrow: string;
    heading: string;
    subtext: string;
  };
  painHooks: PainPointHook[];
  educationalIntro: {
    eyebrow: string;
    heading: string;
    subtext: string;
  };
  educationalIssues: EducationalIssue[];
  implementationPitch: {
    eyebrow: string;
    heading: string;
    approachSummary: string;
    implementationSteps: string[];
    problemsWeFix: string[];
    disclaimerNote: string;
    ctaLabel: string;
  };
}

export const SERVICE_PAGES: Record<ServiceId, ServicePageContent> = {
  'website-development': {
    id: 'website-development',
    title: 'Website Development',
    spotlight: {
      eyebrow: 'Built For Local Trust',
      heading: 'Turn mobile searches into real conversations',
      body: 'Australian customers decide within seconds whether a business feels reliable. We pair crisp layout design with fast performance so visitors can call, book, or request a quote without friction.',
      ownerImage: '/src/assets/images/aus_owner_website_1797264538109.jpg',
      ownerImageAlt:
        'Smiling Australian builder and business owner in a sunlit Sydney studio reviewing a website on a laptop',
      ownerContext: 'Sydney trades & local service studios',
    },
    painHooksIntro: {
      eyebrow: 'Solving Real Website Bottlenecks',
      heading: 'A website should win work, not create extra maintenance',
      subtext:
        'Most small business websites look acceptable on an office monitor while quietly leaking mobile enquiries. We build fast, structured sites designed around how local customers actually search and enquire.',
    },
    painHooks: [
      {
        id: 'mobile-dropoffs',
        tone: 'blue',
        headline: 'Enquiries dropping off on mobile phones',
        solutionSummary:
          'We design mobile-first layouts with lightweight assets, legible typography, and clear tap targets so visitors on 4G connections can call, book, or request a quote within seconds.',
      },
      {
        id: 'search-visibility',
        tone: 'orange',
        headline: 'Hard to find in local Australian search results',
        solutionSummary:
          'Instead of bolting on SEO plugins after launch, we build clean heading hierarchies, structured metadata, fast page loads, and clear local service pages from the ground up.',
      },
      {
        id: 'rigid-templates',
        tone: 'yellow',
        headline: 'Fragile templates that break during simple edits',
        solutionSummary:
          'Whether custom-coded, WordPress, or Shopify, we structure editable sections cleanly so your team can update pricing, photos, or services without breaking the layout.',
      },
    ],
    educationalIntro: {
      eyebrow: 'Why Websites Underperform',
      heading: 'Common issues behind slow, low-converting business sites',
      subtext:
        'Understanding why an existing website struggles helps you avoid paying for another surface-level redesign that repeats the same underlying mistakes.',
    },
    educationalIssues: [
      {
        id: 'bloat-builders',
        issue: 'Bloated page-builder themes and stacked plugins',
        whyItExists:
          'Many agencies assemble sites rapidly using heavy drag-and-drop themes loaded with dozens of third-party scripts, sliders, and unused CSS.',
        businessImpact:
          'Pages take four to six seconds to become interactive on mobile, driving potential customers back to Google before your phone number even appears—and lowering Google Ads quality scores.',
      },
      {
        id: 'unclear-journeys',
        issue: 'Vague messaging and buried next steps',
        whyItExists:
          'Sites are often written around internal company jargon rather than the specific services, suburbs, and questions a hurried customer has.',
        businessImpact:
          'Visitors cannot quickly tell if you service their area or handle their job size, so they hesitate and move on to a competitor with clearer scope and enquiry options.',
      },
      {
        id: 'broken-foundations',
        issue: 'Missing technical SEO and conversion tracking',
        whyItExists:
          'Visual design is frequently prioritised over clean URL structures, image sizing, schema markup, and proper form tracking.',
        businessImpact:
          'You end up guessing which marketing channels actually bring in work, while search engines struggle to index your core services accurately.',
      },
    ],
    implementationPitch: {
      eyebrow: 'How We Implement It',
      heading: 'Practical web builds tailored to your stage of growth',
      approachSummary:
        'Every business needs something slightly different. We start by reviewing your current site, customer journey, and editing needs, then recommend either a lean custom build, WordPress, or Shopify—with a clear written scope before work starts.',
      implementationSteps: [
        'Audit your current site speed, mobile layout, and enquiry flow to pinpoint what is actually holding enquiries back.',
        'Build on a private staging link alongside your live site so your business email and current pages stay completely uninterrupted.',
        'Test across real mobile devices, verify form notifications and analytics, and complete agreed revisions prior to launch.',
      ],
      problemsWeFix: [
        'Slow mobile load times caused by heavy themes and unoptimised media',
        'Confusing navigation that hides phone numbers, booking links, and quote forms',
        'Broken contact forms or enquiry emails landing in spam',
        'Disorganised WordPress or Shopify setups that feel risky to edit in-house',
      ],
      disclaimerNote:
        'Good web engineering removes technical friction and presents your offer clearly—though real enquiry volume still depends on your market, pricing, and ongoing marketing.',
      ctaLabel: 'Request a website review',
    },
  },

  'app-development': {
    id: 'app-development',
    title: 'App Development',
    spotlight: {
      eyebrow: 'Designed For Australian Teams',
      heading: 'Keep field crews, office staff, and clients on the same page',
      body: 'Whether it is a job-tracking dashboard in the workshop or a simple client portal, tailored software turns scattered notes into calm, predictable daily operations.',
      ownerImage: '/src/assets/images/aus_team_app_1797264538036.jpg',
      ownerImageAlt:
        'Two Australian field operations team members smiling in a sunlit workshop looking at a tablet schedule',
      ownerContext: 'Field operations & internal business tools',
    },
    painHooksIntro: {
      eyebrow: 'Software Around Your Operations',
      heading: 'Replace messy workarounds with tools built for your team',
      subtext:
        'When your business outgrows spreadsheets but off-the-shelf software forces clunky compromises, purpose-built web apps keep jobs, staff, and clients aligned in one place.',
    },
    painHooks: [
      {
        id: 'spreadsheet-sprawl',
        tone: 'blue',
        headline: 'Critical job details scattered across spreadsheets and texts',
        solutionSummary:
          'We build central internal dashboards and field tools so office staff and on-site teams work from the same live job status, notes, and checklists.',
      },
      {
        id: 'per-seat-creep',
        tone: 'orange',
        headline: 'Rising per-user software bills for features you never touch',
        solutionSummary:
          'Instead of paying recurring seat licences for five bloated platforms, custom portals focus strictly on the workflows your team actually uses every week.',
      },
      {
        id: 'client-chasing',
        tone: 'yellow',
        headline: 'Constant phone calls asking for quotes, files, or status updates',
        solutionSummary:
          'A clean client portal lets customers log in to check milestones, approve variations, upload documents, and view invoices without tying up your admin staff.',
      },
    ],
    educationalIntro: {
      eyebrow: 'Understanding Custom Software',
      heading: 'Common operational software issues and why they linger',
      subtext:
        'Small teams rarely plan to build fragile processes—they evolve piece by piece as workload grows.',
    },
    educationalIssues: [
      {
        id: 'double-handling',
        issue: 'Double-handling data across disconnected tools',
        whyItExists:
          'Teams start with spreadsheets, add a separate quoting doc, track field photos in messaging apps, and re-type totals into accounting software.',
        businessImpact:
          'Manual re-entry eats hours each week, introduces quoting errors, and means only one or two key staff know where a job truly stands.',
      },
      {
        id: 'rigid-off-the-shelf',
        issue: 'Forcing unique local workflows into generic SaaS templates',
        whyItExists:
          'Off-the-shelf software is designed to serve thousands of industries broadly, leaving edge cases—like multi-stage approvals or custom compliance forms—unsupported.',
        businessImpact:
          'Staff invent shadow spreadsheets and workarounds outside the paid system, resulting in low adoption and incomplete reporting.',
      },
      {
        id: 'overbuilt-scopes',
        issue: 'Over-engineered software projects that take too long to ship',
        whyItExists:
          'Businesses are often sold massive multi-month builds packed with speculative features before testing the core workflow with actual staff.',
        businessImpact:
          'Budgets blow out, team momentum stalls, and the final product feels overwhelming for non-technical users on the ground.',
      },
    ],
    implementationPitch: {
      eyebrow: 'How We Implement It',
      heading: 'Focused internal tools and portals shipped in clear stages',
      approachSummary:
        'We do not build software for the sake of complexity. We map out the exact bottleneck slowing down your team or clients, scope the smallest useful version first, and integrate cleanly with the accounting or CRM tools you already trust.',
      implementationSteps: [
        'Walk through your current spreadsheet, paperwork, or SaaS workaround step by step to identify where time is lost.',
        'Scope a practical first release with a fixed quote, clear user roles, and clean mobile-ready screens for field or office staff.',
        'Run a live testing phase with your team so feedback and revisions are built in before full rollout.',
      ],
      problemsWeFix: [
        'Manual copy-pasting between intake forms, job sheets, and invoicing',
        'Field staff struggling with overly complex mobile software on site',
        'Clients lacking a single tidy place to view updates, files, and approvals',
        'Scattered compliance checklists, job photos, and sign-off records',
      ],
      disclaimerNote:
        'Custom software is an operational investment—we will tell you honestly in our first chat if an existing off-the-shelf tool would solve your problem more cost-effectively.',
      ctaLabel: 'Discuss your app idea',
    },
  },

  'business-automations': {
    id: 'business-automations',
    title: 'Business Automations',
    spotlight: {
      eyebrow: 'Reclaim Your Evenings',
      heading: 'Let everyday follow-ups run smoothly while you work',
      body: 'From instant missed-call replies on site to review requests after an invoice is paid, thoughtful automations keep customers looked after without stealing your evenings.',
      ownerImage: '/src/assets/images/service_digital_setup_1797260811593.jpg',
      ownerImageAlt:
        'Smiling Australian small business owner standing behind a tidy shop counter with monitor and payment terminal',
      ownerContext: 'Australian service & boutique businesses',
    },
    painHooksIntro: {
      eyebrow: 'Quietly Eliminating Busywork',
      heading: 'Stop losing leads and evenings to repetitive manual admin',
      subtext:
        'Most small teams lose hours every week to follow-ups, data entry, and missed enquiries—not from lack of effort, but because nothing connects automatically.',
    },
    painHooks: [
      {
        id: 'missed-call-textback',
        tone: 'orange',
        headline: 'Losing jobs when calls go unanswered on site or in meetings',
        solutionSummary:
          'Automated missed-call SMS replies acknowledge callers within seconds and share a clean link to book a callback or submit job details while you finish up.',
      },
      {
        id: 'manual-followups',
        tone: 'blue',
        headline: 'Enquiries and quotes going cold because nobody had time to chase',
        solutionSummary:
          'Scheduled SMS and email check-ins follow up politely on sent quotes and web enquiries so opportunities do not silently slip away.',
      },
      {
        id: 'review-requests',
        tone: 'yellow',
        headline: 'Happy clients forgetting to leave Google reviews',
        solutionSummary:
          'Triggered post-job messages send your direct Google review link right when work wraps up, turning everyday completions into steady local credibility.',
      },
    ],
    educationalIntro: {
      eyebrow: 'Where Time & Leads Leak',
      heading: 'Why repetitive admin compounds as a small team grows',
      subtext:
        'A workflow that takes five minutes per job feels harmless at three jobs a week—and overwhelming at twenty.',
    },
    educationalIssues: [
      {
        id: 'slow-response-times',
        issue: 'Slow response times on inbound calls and web forms',
        whyItExists:
          'When business owners and key staff are on the tools or with clients, replying to every enquiry manually within five minutes is unrealistic.',
        businessImpact:
          'Local buyers often contact two or three providers at once; the business that responds clearly first usually wins the conversation.',
      },
      {
        id: 'inbox-bottlenecks',
        issue: 'Critical tasks trapped inside a single person’s inbox',
        whyItExists:
          'Website leads, calendar requests, and invoice updates arrive as unstructured emails that depend on someone remembering to act on them.',
        businessImpact:
          'Quotes get delayed until 9 PM, onboarding steps get missed during busy weeks, and taking leave feels impossible without things piling up.',
      },
      {
        id: 'brittle-zaps',
        issue: 'Half-finished DIY automations that break silently',
        whyItExists:
          'Quick no-code triggers are often stitched together without error handling, fallback notifications, or clean data formatting.',
        businessImpact:
          'When an API token expires or a field changes, leads quietly stop syncing for weeks before anyone notices.',
      },
    ],
    implementationPitch: {
      eyebrow: 'How We Implement It',
      heading: 'Reliable workflows built around the tools you already use',
      approachSummary:
        'Automation only helps when it is dependable and easy for your team to understand. We connect your forms, phone system, calendar, CRM, and accounting software with clear safeguards and human-friendly notifications.',
      implementationSteps: [
        'Identify the highest-friction manual steps—usually missed calls, quote follow-ups, onboarding, or review collection.',
        'Build clean, documented workflows with failure alerts so nothing drops silently if an external app changes.',
        'Test edge cases alongside your staff and refine message wording so every automated touchpoint still sounds genuinely like your business.',
      ],
      problemsWeFix: [
        'Unanswered phone calls turning into lost local leads',
        'Manual copy-pasting from website contact forms into your CRM or job tool',
        'Inconsistent follow-ups on sent quotes and unpaid invoices',
        'Missing Google review requests and slow client onboarding handoffs',
      ],
      disclaimerNote:
        'Automations support your team rather than replacing genuine customer care—we focus on routine admin so you have more bandwidth for real conversations.',
      ctaLabel: 'Map your workflows',
    },
  },

  'digitalise-your-business': {
    id: 'digitalise-your-business',
    title: 'Digitalise Your Business',
    spotlight: {
      eyebrow: 'Ready For Local Customers',
      heading: 'Give customers an effortless way to find, book, and pay you',
      body: 'From verified Google Business listings and properly authenticated emails to tap-and-go payments and a tidy CRM, we bring your everyday online tools together under your own name.',
      ownerImage: '/src/assets/images/aus_owner_digital_1797264536627.jpg',
      ownerImageAlt:
        'Friendly Australian shop and cafe owner smiling behind a sunlit Sydney timber counter with payment terminal',
      ownerContext: 'Local hospitality, retail & clinics',
    },
    painHooksIntro: {
      eyebrow: 'Solid Online Foundations',
      heading: 'Get the core digital tools working properly under your own name',
      subtext:
        'Before scaling marketing or custom software, your business needs reliable domains, email delivery, Google visibility, bookings, payments, and a tidy CRM all pulling in the same direction.',
    },
    painHooks: [
      {
        id: 'email-deliverability',
        tone: 'blue',
        headline: 'Important quotes and invoices landing in customer spam folders',
        solutionSummary:
          'We configure proper SPF, DKIM, and DMARC authentication on your business domain so emails from your workspace and invoicing tools arrive reliably.',
      },
      {
        id: 'booking-payment-friction',
        tone: 'orange',
        headline: 'Back-and-forth texts just to lock in a time or take a deposit',
        solutionSummary:
          'Connecting online calendar scheduling and streamlined card payments lets customers book available slots and pay deposits without chasing.',
      },
      {
        id: 'fragmented-ownership',
        tone: 'yellow',
        headline: 'Domains, listings, and logins scattered across old suppliers',
        solutionSummary:
          'We bring your .com.au domain, Google Business Profile, workspace email, and CRM neatly under accounts owned directly by your business.',
      },
    ],
    educationalIntro: {
      eyebrow: 'Why Foundations Break',
      heading: 'Common digital setup gaps and how they affect everyday operations',
      subtext:
        'Many Australian small businesses launch quickly with personal emails and ad-hoc tools, then run into hidden roadblocks once enquiries pick up.',
    },
    educationalIssues: [
      {
        id: 'unauthenticated-dns',
        issue: 'Missing DNS and email authentication records',
        whyItExists:
          'Domain registrars rarely enable full SPF, DKIM, and DMARC records automatically when you connect email, websites, and accounting software.',
        businessImpact:
          'Major inbox providers increasingly block or junk unauthenticated senders—meaning clients never see quotes you worked hard to prepare.',
      },
      {
        id: 'neglected-gbp',
        issue: 'Incomplete Google Business Profile and inconsistent contact details',
        whyItExists:
          'Profiles are set up once at launch and left without accurate service areas, categories, booking links, or regular updates.',
        businessImpact:
          'Local customers searching nearby struggle to verify what you do, when you are open, or how to contact you quickly on Maps.',
      },
      {
        id: 'personal-gmail-limits',
        issue: 'Running operations from free personal inboxes and paper notes',
        whyItExists:
          'Early on it is the fastest way to start trading, but there is no shared visibility when a second or third staff member joins.',
        businessImpact:
          'Client history disappears when someone is away, quotes lack brand credibility, and there is no central CRM record to follow up from.',
      },
    ],
    implementationPitch: {
      eyebrow: 'How We Implement It',
      heading: 'A clean, end-to-end digital foundation without the jargon',
      approachSummary:
        'We handle the technical setup across your domain, email, Google Business Profile, online payments, bookings, and CRM—leaving you with clear logins, tidy documentation, and full ownership.',
      implementationSteps: [
        'Audit where your domain, DNS, email, listings, and payment accounts currently sit and secure ownership under your ABN.',
        'Configure Microsoft 365 or Google Workspace, email authentication, booking links, payment gateways, and a practical CRM setup.',
        'Verify live mail routing, test bookings and payments end to end, and walk your team through day-to-day usage.',
      ],
      problemsWeFix: [
        'Emails and quotes bouncing or triggering spam warnings',
        'Outdated or unverified Google Business Profile listings',
        'Manual phone-tag for routine appointment and quote bookings',
        'Scattered customer contacts with no central CRM history',
      ],
      disclaimerNote:
        'We configure proven platforms you own directly rather than locking you into proprietary hosting—so you stay in control long after handover.',
      ctaLabel: 'Get your digital setup sorted',
    },
  },
};
