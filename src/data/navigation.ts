export type RouteId =
  | 'home'
  | 'website-development'
  | 'app-development'
  | 'business-automations'
  | 'digitalise-your-business'
  | 'pricing'
  | 'contact';

export interface ServiceMenuItem {
  id: Exclude<RouteId, 'home' | 'pricing' | 'contact'>;
  title: string;
  href: string;
  description: string;
}

export const SERVICE_ITEMS: ServiceMenuItem[] = [
  {
    id: 'website-development',
    title: 'Website Development',
    href: '#website-development',
    description: 'Custom, WordPress, and Shopify sites built for speed and SEO.',
  },
  {
    id: 'app-development',
    title: 'App Development',
    href: '#app-development',
    description: 'Client portals, internal tools, and custom field service software.',
  },
  {
    id: 'business-automations',
    title: 'Business Automations',
    href: '#business-automations',
    description: 'Lead follow-ups, missed call replies, and streamlined workflows.',
  },
  {
    id: 'digitalise-your-business',
    title: 'Digitalise Your Business',
    href: '#digitalise-your-business',
    description: 'Domains, Google Business Profile, payments, bookings, and CRM.',
  },
];

export interface RoutePreview {
  eyebrow: string;
  headlinePrefix: string;
  headlineAccent: string;
  subtitle: string;
  ctaLabel: string;
}

export const ROUTE_PREVIEWS: Record<RouteId, RoutePreview> = {
  home: {
    eyebrow: 'Sydney Software & Automation Studio',
    headlinePrefix: 'Bespoke Software Solutions and Automations For ',
    headlineAccent: 'Aussie Businesses',
    subtitle:
      'We work with businesses to enhance or build their digital presence and the technology they use.',
    ctaLabel: 'Get Your Free Audit',
  },
  'website-development': {
    eyebrow: 'Website Development',
    headlinePrefix: 'Fast, Responsive Websites Built For ',
    headlineAccent: 'Real Conversions',
    subtitle:
      'Websites built around your business, from custom coded sites to WordPress and Shopify with strong SEO foundations.',
    ctaLabel: 'Request Website Quote',
  },
  'app-development': {
    eyebrow: 'App Development',
    headlinePrefix: 'Custom Business Applications & ',
    headlineAccent: 'Client Portals',
    subtitle:
      'Tailored software that solves real operational bottlenecks, from internal tools to field service systems.',
    ctaLabel: 'Discuss Your App',
  },
  'business-automations': {
    eyebrow: 'Business Automations',
    headlinePrefix: 'Streamlined Workflows That Run ',
    headlineAccent: 'Around the Clock',
    subtitle:
      'Automations shaped around how your team works, from missed call replies and review requests to lead follow-ups.',
    ctaLabel: 'Map Your Workflow',
  },
  'digitalise-your-business': {
    eyebrow: 'Digitalise Your Business',
    headlinePrefix: 'Essential Online Infrastructure & ',
    headlineAccent: 'Digital Setup',
    subtitle:
      'Everything your business needs online, including Google Business Profile, domains, email, payments, bookings, and CRM.',
    ctaLabel: 'Get Set Up Online',
  },
  pricing: {
    eyebrow: 'Pricing & Pre-Packaged Services',
    headlinePrefix: 'Tailored Solutions Scoped Around ',
    headlineAccent: 'Your Business',
    subtitle:
      'Every bespoke build is priced after a meet and greet and discovery session—alongside transparent care plans and pre-packaged starting options.',
    ctaLabel: 'Book a Meet & Greet',
  },
  contact: {
    eyebrow: 'Sydney & Australia-Wide',
    headlinePrefix: 'Start With a Focused ',
    headlineAccent: '10-Minute Chat',
    subtitle:
      'Tell us about your business and what you would like help with. We will recommend an approach that fits your budget.',
    ctaLabel: 'Book Discovery Call',
  },
};
