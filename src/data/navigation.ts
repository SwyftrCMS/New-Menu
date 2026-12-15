export type RouteId =
  | 'home'
  | 'website-development'
  | 'app-development'
  | 'business-automations'
  | 'digitalise-your-business'
  | 'digital-business-101'
  | 'pricing'
  | 'contact';

export interface ServiceMenuItem {
  id: Exclude<RouteId, 'home' | 'pricing' | 'contact' | 'digital-business-101'>;
  title: string;
  href: string;
  description: string;
}

export const SERVICE_ITEMS: ServiceMenuItem[] = [
  {
    id: 'website-development',
    title: 'Website Development',
    href: '#website-development',
    description: 'Clean, fast websites built so customers can find and contact you.',
  },
  {
    id: 'app-development',
    title: 'App Development',
    href: '#app-development',
    description: 'Simple internal tools and client portals built around your day.',
  },
  {
    id: 'business-automations',
    title: 'Business Automations',
    href: '#business-automations',
    description: 'Missed-call texts, quote follow-ups, and automatic admin.',
  },
  {
    id: 'digitalise-your-business',
    title: 'Digitalise Your Business',
    href: '#digitalise-your-business',
    description: 'Domains, business email, Google Maps, bookings, and payments.',
  },
];

export interface RoutePreview {
  eyebrow: string;
  headlinePrefix: string;
  headlineAccent: string;
  subtitle: string;
  ctaLabel: string;
}

export const ROUTE_PREVIEWS: Record<
  Exclude<RouteId, 'digital-business-101'>,
  RoutePreview
> = {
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
    headlinePrefix: 'A Website That Actually ',
    headlineAccent: 'Brings In Work',
    subtitle:
      'Fast, straightforward websites built so local customers can find you, trust you, and pick up the phone without hassle.',
    ctaLabel: 'Talk About Your Site',
  },
  'app-development': {
    eyebrow: 'App Development',
    headlinePrefix: 'Simple Software Built Around ',
    headlineAccent: 'How You Work',
    subtitle:
      'Stop fighting messy spreadsheets or paying for bloated apps your staff barely use. Keep jobs, notes, and clients in one place.',
    ctaLabel: 'Talk About Your System',
  },
  'business-automations': {
    eyebrow: 'Business Automations',
    headlinePrefix: 'Stop Doing The Same ',
    headlineAccent: 'Admin Twice',
    subtitle:
      'Missed-call text-backs, quote check-ins, and review requests that run quietly in the background while you focus on the job.',
    ctaLabel: 'Sort Your Workflows',
  },
  'digitalise-your-business': {
    eyebrow: 'Digitalise Your Business',
    headlinePrefix: 'Your Business Set Up ',
    headlineAccent: 'Properly Online',
    subtitle:
      'Your .com.au domain, email, Google Maps listing, online bookings, and card payments, all wired up and owned by you.',
    ctaLabel: 'Get Set Up Online',
  },
  pricing: {
    eyebrow: 'Pricing & Pre-Packaged Services',
    headlinePrefix: 'Tailored Solutions Scoped Around ',
    headlineAccent: 'Your Business',
    subtitle:
      'Every bespoke build is priced after a meet and greet and discovery session, alongside transparent care plans and pre-packaged starting options.',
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
