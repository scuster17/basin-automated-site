export type IndustrySlug = 'industrial' | 'home-services' | 'restaurants-hospitality';

export const siteConfig = {
  name: 'Basin Automated',
  domain: 'basinautomated.com',
  city: 'Gillette',
  state: 'Wyoming',
  region: 'Powder River Basin',
  tagline: 'Digital systems • Gillette, WY',
  contactName: 'Brittaney Clapp',
  email: 'bclapp@basinautomated.com',
  phone: '307.299.8490',
  phoneHref: '+13072998490',
  ctaPrimary: 'Book a build consult',
  ctaSecondary: 'See sector playbooks',
  socialProof: [
    'Programmatic SEO built for local intent',
    'HubSpot and Make lead routing from day one',
    'Industrial, trades, and hospitality playbooks',
  ],
};

export const stack = [
  'HubSpot',
  'Notion',
  'Make',
  'WordPress',
  'Vercel v0',
  'Supabase',
  'Cursor',
  'QuickBooks',
  'Google Workspace',
];

export const services = [
  {
    title: 'High-performance websites',
    description:
      'Fast, modern sites with sharper positioning, stronger trust signals, and conversion paths built for serious buyers.',
  },
  {
    title: 'Programmatic local SEO',
    description:
      'Town, service, and industry page systems designed to win local intent and show Basin Automated can do the same for clients.',
  },
  {
    title: 'Internal tools that replace spreadsheets',
    description:
      'Custom dashboards, intake apps, and operational systems that clean up handoffs and reduce manual work.',
  },
  {
    title: 'Lead routing and CRM automation',
    description:
      'Forms, enrichment, routing, alerts, and follow-up systems wired into HubSpot, Make, and the rest of your stack.',
  },
];

export const processSteps = [
  {
    number: '01',
    title: 'Position the offer',
    description:
      'Clarify the buyer, the pain, the proof, and the action you want a visitor to take.',
  },
  {
    number: '02',
    title: 'Build the pages',
    description:
      'Launch a clean conversion path with sector-specific messaging, proof blocks, and calls to action.',
  },
  {
    number: '03',
    title: 'Wire the automation',
    description:
      'Push leads into HubSpot, trigger Make scenarios, and notify Brittaney and the team in real time.',
  },
  {
    number: '04',
    title: 'Expand the footprint',
    description:
      'Roll out additional service, industry, and location pages to grow organic demand over time.',
  },
];

export const featureChecklist = [
  'Responsive design for mobile-first visitors',
  'Branded layout tied to the Basin Automated logo and color palette',
  'Custom lead form wired for HubSpot and Make',
  'SEO foundation with metadata, sitemap, and robots',
  'Sector landing pages for industrial, home service, and hospitality',
  'Deployment-ready structure for Vercel',
];

export const faqs = [
  {
    question: 'Can this site send every lead straight into HubSpot?',
    answer:
      'Yes. The included route handler is built to submit form leads to HubSpot and can also fire a Make webhook for downstream notifications and tasks.',
  },
  {
    question: 'Where can new lead notifications go?',
    answer:
      'Make can route new submissions into email, text, chat, Notion, or any other alerting path you want so Brittaney and the team get notified immediately.',
  },
  {
    question: 'Can we expand this into a bigger SEO system later?',
    answer:
      'Yes. The structure is ready for additional service-area, industry, and offer pages as you scale programmatic SEO.',
  },
];

export const industries = [
  {
    slug: 'industrial',
    label: 'Industrial',
    headline: 'Digital systems for shops, field crews, and industrial operators.',
    summary:
      'For heavy machinery, fabrication, logistics, energy support, and operation-heavy businesses that need a serious web presence without the agency theater.',
    painPoints: [
      'Quote requests buried in email inboxes',
      'Operational info split across spreadsheets and manual handoffs',
      'Generic websites that do not reflect real capability',
      'No clean system for routing new opportunities to the right person',
    ],
    solutions: [
      'Landing pages built for high-intent service searches',
      'HubSpot-ready forms and qualification logic',
      'Internal request intake tools for jobs, service, or parts',
      'Automation flows that cut down manual admin work',
    ],
  },
  {
    slug: 'home-services',
    label: 'Home Services',
    headline: 'Lead-gen systems for HVAC, plumbing, electrical, roofing, and trades.',
    summary:
      'When someone searches for a contractor, speed and clarity matter. This playbook is designed to turn local search traffic into booked calls and cleaner pipelines.',
    painPoints: [
      'Slow contact forms and poor mobile experience',
      'No follow-up automation after a lead comes in',
      'Weak service pages that do not rank or convert',
      'Teams chasing inbound requests manually',
    ],
    solutions: [
      'Fast local landing pages with service-specific CTAs',
      'Structured forms that route new jobs into HubSpot',
      'Make scenarios for notifications, scheduling, and handoff tasks',
      'SEO content architecture ready for town and service expansion',
    ],
  },
  {
    slug: 'restaurants-hospitality',
    label: 'Restaurants & Hospitality',
    headline: 'Sharper digital operations for venues that live on timing and reputation.',
    summary:
      'For restaurants, hotels, event spaces, and hospitality operators that need better booking paths, cleaner inquiry handling, and a polished online presence.',
    painPoints: [
      'Inquiry forms that disappear into a shared inbox',
      'Menus, events, and updates that are hard to maintain',
      'No automation for private event or group booking leads',
      'Website experiences that feel dated on mobile',
    ],
    solutions: [
      'Modern pages for reservations, events, and private bookings',
      'Lead capture connected to HubSpot and notifications',
      'Internal dashboards and simple admin tools for team updates',
      'Conversion-focused messaging that balances polish and speed',
    ],
  },
] as const;

export function getIndustry(slug: string) {
  return industries.find((industry) => industry.slug === slug);
}

export const industryLinks = industries.map((industry) => ({
  href: `/industries/${industry.slug}` as const,
  label: industry.label,
}));
