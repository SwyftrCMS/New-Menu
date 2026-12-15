export type GuidePageId =
  | 'overview'
  | 'com-au-domain'
  | 'business-email'
  | 'google-maps';

export interface GuideStep {
  id: string;
  title: string;
  description: string;
  bullets?: string[];
  providerTabs?: {
    google: {
      label: string;
      steps: string[];
    };
    microsoft: {
      label: string;
      steps: string[];
    };
  };
  note?: {
    label: string;
    text: string;
  };
}

export interface GuidePage {
  id: GuidePageId;
  navLabel: string;
  stepNumber: string;
  title: string;
  intro: string;
  estimatedTime: string;
  beforeStepsNote?: {
    label: string;
    text: string;
  };
  steps: GuideStep[];
}

export const GUIDE_PAGES: GuidePage[] = [
  {
    id: 'overview',
    navLabel: 'Start Here',
    stepNumber: 'Overview',
    title: 'Digital Business 101: Simple DIY Setup Guide',
    intro:
      'You do not need to be good with computers (or pay someone a setup fee) to get your everyday business basics online. Follow these three simple guides in order under your own name.',
    estimatedTime: 'Around 35–45 mins total',
    steps: [
      {
        id: 'what-you-need',
        title: 'Grab three things before you start',
        description:
          'Having these next to you makes signing up much faster and avoids getting stuck halfway.',
        bullets: [
          'Your ABN or ACN (Australia requires this to own a .com.au web address).',
          'A business bank card in your name.',
          'Your mobile phone for text verification codes.',
        ],
      },
      {
        id: 'do-it-in-order',
        title: 'Follow the three steps in order',
        description:
          'Each step connects to the one before it, so start at number 1 and work your way through.',
        bullets: [
          'Step 1: Get your .com.au web address (Cloudflare at wholesale if you are comfortable with tech, or a simple provider like GoDaddy).',
          'Step 2: Set up a proper business email with Google or Microsoft.',
          'Step 3: Claim your free Google Maps listing so local customers can find and call you.',
        ],
      },
      {
        id: 'keep-ownership',
        title: 'Always sign up using your own login',
        description:
          'Use an email and password you personally control when buying your domain or creating your Google/Microsoft accounts. That way nobody can ever lock you out of your own business name.',
        note: {
          label: 'Why do this yourself',
          text: 'Most businesses get charged $150+ just to have someone click through these sign-up screens. Doing it yourself takes under an hour and means you own everything.',
        },
      },
    ],
  },
  {
    id: 'com-au-domain',
    navLabel: '1. .com.au Domain',
    stepNumber: 'Guide 01',
    title: 'Get your .com.au web address',
    intro:
      'A .com.au domain is your business name on the internet (like smithplumbing.com.au). Buying it yourself takes about 10 minutes and stops anyone else from taking your name.',
    estimatedTime: '10 minutes',
    beforeStepsNote: {
      label: 'Before you buy: our recommended approach (for more tech-savvy people)',
      text: 'If you are comfortable with slightly more technical setup, we recommend purchasing or transferring your domain and site onto Cloudflare (cloudflare.com) at wholesale cost, with no yearly renewal markups or surprise upsells. If you prefer a simpler click-through setup, follow Step 1 below using GoDaddy, VentraIP, or Crazy Domains.',
    },
    steps: [
      {
        id: 'pick-registrar',
        title: 'Go to a standard Australian domain provider',
        description:
          'Open a well-known provider like GoDaddy Australia (godaddy.com/en-au), VentraIP (ventraip.com.au), or Crazy Domains (crazydomains.com.au) and search for your business name ending in .com.au.',
        bullets: [
          'Keep it short and easy to spell out loud over the phone.',
          'Avoid dashes or numbers if you can. If your exact name is taken, add your area or trade (for example, sydneyelectricians.com.au).',
        ],
      },
      {
        id: 'enter-abn',
        title: 'Enter your ABN or ACN at checkout',
        description:
          'To buy a .com.au address in Australia, the checkout page will ask for your ABN, ACN, or registered business name. Type it in and create your account using your personal email and mobile number.',
        note: {
          label: 'Skip the extras',
          text: 'Providers often offer add-ons like "website builders" or "domain privacy packs" during checkout. You only need the domain name itself, so feel free to untick or skip the extras.',
        },
      },
      {
        id: 'lock-and-renew',
        title: 'Keep auto-renew switched on',
        description:
          'Make sure Auto-Renew is turned on in your account settings so your domain never accidentally expires and takes down your email.',
      },
    ],
  },
  {
    id: 'business-email',
    navLabel: '2. Business Email',
    stepNumber: 'Guide 02',
    title: 'Set up your business email (Google or Microsoft)',
    intro:
      'Using an address like hello@yourbusiness.com.au looks far more trustworthy than @gmail.com or @bigpond.com. Both Google and Microsoft connect straight to GoDaddy automatically so you do not have to touch any tricky settings.',
    estimatedTime: '15–20 minutes',
    steps: [
      {
        id: 'choose-mail-host',
        title: 'Pick Google Workspace or Microsoft 365',
        description:
          'Choose whichever you already feel comfortable using. If you like Gmail, Calendar, and Google Drive, pick Google Workspace. If you prefer Outlook, Word, and Excel, pick Microsoft 365 Business Basic.',
        note: {
          label: 'Save on monthly licences',
          text: 'You only need to pay for one user at first (for example yourname@yourbusiness.com.au). Both Google and Microsoft let you add free extra addresses like hello@ or quotes@ that go straight into that same inbox.',
        },
      },
      {
        id: 'connect-domain-auto',
        title: 'Follow the guided setup to connect your .com.au domain',
        description:
          'During sign-up, both Google and Microsoft will ask for your domain name and give you a simple "Sign in to GoDaddy" (or your provider) button to link everything automatically.',
        providerTabs: {
          google: {
            label: 'Google Workspace Steps',
            steps: [
              'Go to workspace.google.com and click Get Started.',
              'Enter your business name, choose "Just you" (or your team size), and pick your email address (e.g. hello@yourbusiness.com.au).',
              'When asked to verify and activate email, click the button to sign into GoDaddy (or your domain host), and Google will update the settings for you automatically.',
              'Open gmail.com and sign in with your new business email to send a test message to your personal phone.',
            ],
          },
          microsoft: {
            label: 'Microsoft 365 Steps',
            steps: [
              'Go to microsoft.com/microsoft-365/business and select Microsoft 365 Business Basic.',
              'Create your admin login, then choose "Use a domain you already own" and type in your .com.au address.',
              'Click "Sign in to GoDaddy" (or follow the guided verification button), and Microsoft will connect your domain automatically.',
              'Open outlook.office.com, sign in with your new business email, and send a quick test email to your personal inbox.',
            ],
          },
        },
      },
      {
        id: 'test-deliverability',
        title: 'Send a quick test email to yourself',
        description:
          'Send an email from your new business address to your personal email (and reply back) to double-check everything lands in the normal inbox, not the junk folder.',
      },
    ],
  },
  {
    id: 'google-maps',
    navLabel: '3. Google Maps',
    stepNumber: 'Guide 03',
    title: 'Put your business on Google Maps',
    intro:
      'When locals search for what you do nearby, Google Maps listings show up right at the top, often before any websites. Setting up your Google Business Profile is completely free.',
    estimatedTime: '15 minutes',
    steps: [
      {
        id: 'claim-gbp',
        title: 'Open Google Business Profile',
        description:
          'Go to business.google.com and sign in with a Google account you control (you can use your new Google Workspace email or your main business Gmail). Search your business name first to make sure a listing is not already sitting there.',
      },
      {
        id: 'match-details',
        title: 'Fill in your real business name, phone, and hours',
        description:
          'Keep everything accurate and plain. Do not cram extra suburbs or keywords into your business name, because Google may suspend your listing for it.',
        bullets: [
          'If customers come to your shop, clinic, or office, enter your street address.',
          'If you drive out to customers (like a tradie or mobile service), choose "No" for a storefront and list the suburbs or regions you cover instead.',
          'Add your mobile or landline number, opening hours, and your new .com.au domain.',
        ],
      },
      {
        id: 'verify-listing',
        title: 'Verify that your business is real',
        description:
          'Google will ask you to confirm you own the business, usually by recording a quick 1-minute phone video showing your sign, work vehicle, or tools, or via a text/call code.',
      },
      {
        id: 'photos-and-reviews',
        title: 'Add 5 real photos and save your review link',
        description:
          'Upload a few clear photos of your team, ute, storefront, or completed work. Inside your dashboard, click "Ask for reviews" and save that short link to text to happy customers.',
      },
    ],
  },
];
