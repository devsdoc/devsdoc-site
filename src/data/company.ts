// Single source of truth for public company facts.
// Every number, link and contact detail shown on the site should come from here,
// so the site never contradicts itself. Only publish figures you can back up.

export const company = {
  name: 'DevsDoc',
  url: 'https://devsdoc.com',
  email: 'contact@devsdoc.com',
  phone: '+44 7769 222161',
  phoneHref: 'tel:+447769222161',
  address: {
    street: '13 S Park Drive',
    locality: 'Ilford',
    region: 'England',
    postalCode: 'IG3 9AA',
    country: 'GB',
  },
  linkedin: 'https://www.linkedin.com/company/devsdoc-technologies/',
};

// Headline stats. Keep these honest and identical everywhere.
export const stats = {
  yearsExperience: 8,
  clients: 40,
  projectsDelivered: 150,
};

// Booking link for "Schedule a call" buttons (Cal.com, Calendly, HubSpot, ...).
// Set PUBLIC_BOOKING_URL in the environment. Until it is set, buttons fall back
// to a pre-filled email so no visitor lands on a broken link.
export const bookingUrl: string =
  import.meta.env.PUBLIC_BOOKING_URL ||
  `mailto:${company.email}?subject=${encodeURIComponent('Call request')}&body=${encodeURIComponent('Hi DevsDoc team,\n\nI would like to book a call about my project.\nA few times that suit me:\n\nThanks,')}`;
export const hasBookingUrl = Boolean(import.meta.env.PUBLIC_BOOKING_URL);

export interface Testimonial {
  quote: string;
  name: string; // real person's name
  role: string; // e.g. "CTO"
  company: string; // real company name
  companyUrl?: string;
  photo?: string; // path under /public
}

// Only add testimonials from real clients who agreed to be named.
// The testimonial section stays hidden while this list is empty.
// Anonymous or invented reviews are a legal risk (FTC rule in the US,
// DMCC Act in the UK) and buyers read them as fake.
export const testimonials: Testimonial[] = [];

// ---------------------------------------------------------------------------
// Homepage content (redesign). Optional fields render only when filled in,
// so the live site never shows a placeholder.
// ---------------------------------------------------------------------------

export type ServiceIcon = 'rocket' | 'sparkles' | 'pulse' | 'team';

export interface Service {
  id: string;
  icon: ServiceIcon;
  badge?: string;
  featured?: boolean;
  title: string;
  summary: string;
  points: string[];
  priceFrom?: string; // e.g. "£12,000". Leave empty to show "Fixed quote" instead
  priceSuffix?: string; // e.g. "/month"
  priceLabel?: string; // e.g. "Audit from"
  cta: string;
}

export const services: Service[] = [
  {
    id: 'mvp',
    icon: 'rocket',
    badge: 'Most popular',
    featured: true,
    title: 'AI MVP Sprint',
    summary: 'Go from idea to a launch-ready product in 2–8 weeks, with AI built in from day one.',
    points: ['Fixed scope, fixed price', 'Web, iOS & Android', 'Investor-ready, built to scale'],
    cta: 'Plan my MVP',
  },
  {
    id: 'ai',
    icon: 'sparkles',
    title: 'AI Features & Agents',
    summary: 'Add LLM-powered features to the product you already have, without a rewrite.',
    points: ['AI assistants & search over your data', 'Agents that automate real workflows', 'Guardrails, evals & cost control'],
    cta: 'Add AI',
  },
  {
    id: 'rescue',
    icon: 'pulse',
    badge: 'The Doc is in',
    title: 'App Rescue & Scale',
    summary: "Built it fast with Lovable, Bolt or Cursor and now it's cracking? We make it production-grade.",
    points: ['Code, security & performance audit', 'Tests, CI/CD & monitoring', 'Cloud cost and scaling fixes'],
    priceLabel: 'Audit from',
    cta: 'Get an audit',
  },
  {
    id: 'team',
    icon: 'team',
    title: 'Dedicated Engineering Team',
    summary: 'Senior, AI-augmented engineers who join your standups and ship inside your codebase.',
    points: ['Engineers, designers & QA', 'Overlap with UK & US hours', 'Scale up or down monthly'],
    priceSuffix: '/month',
    cta: 'Build my team',
  },
];

export interface Engagement {
  title: string;
  featured?: boolean;
  price?: string; // e.g. "£4,500". Empty shows "Fixed quote"
  priceNote: string; // "fixed", "from", "/month"
  summary: string;
  points: string[];
  cta: string;
}

export const engagements: Engagement[] = [
  {
    title: 'Rescue Audit',
    priceNote: 'fixed',
    summary: 'A deep review of your app with a prioritised fix plan you can use with any team.',
    points: ['Security & code review', 'Performance & cost report', 'Walkthrough call'],
    cta: 'Book an audit',
  },
  {
    title: 'MVP Sprint',
    featured: true,
    priceNote: 'from',
    summary: 'A launch-ready product in 2–8 weeks, with fixed scope and milestone payments.',
    points: ['Product design & build', 'AI features included', '30 days post-launch support'],
    cta: 'Plan my MVP',
  },
  {
    title: 'Dedicated Team',
    priceNote: '/month',
    summary: 'Senior engineers embedded in your team, on a rolling monthly plan.',
    points: ['Full-time, dedicated people', 'Your tools, your rituals', "Cancel with 30 days' notice"],
    cta: 'Talk to us',
  },
];

export const processSteps = [
  { when: 'Day 1', title: 'Discovery call', text: "30 minutes on your goals, users and constraints. Honest advice, even if we're not the right fit." },
  { when: 'Week 1', title: 'Scope & fixed quote', text: 'A written plan with milestones, timeline and price. Nothing starts until you sign off.' },
  { when: 'Weeks 2–8', title: 'Build in sprints', text: 'Weekly demos, a shared Slack channel and a live staging link from week one.' },
  { when: 'Ongoing', title: 'Launch & care', text: 'We ship to production, hand over docs, and stay on with an optional care plan.' },
];

// Commitments shown on the homepage. Only keep what your contracts actually say.
export const guarantees = [
  'You own 100% of the code & IP',
  'NDA before you share details',
  'UK company, English-law contract',
  'GDPR-ready data handling',
  'Pay per milestone',
];

// Homepage FAQ: the worries a buyer has before booking a call.
// Every answer must match the services, prices and guarantees above.
export const faqs = [
  {
    group: 'Before you start',
    items: [
      {
        q: "I only have an idea, no spec or designs. Is that enough?",
        a: "Yes. Start with a 30-minute call about your goals, users and constraints. After it you get a written plan with milestones, timeline and price, and nothing starts until you sign off. Product design is part of the MVP sprint.",
      },
      {
        q: "What should I bring to the first call?",
        a: "Just three things: what you are building or fixing, who it is for, and what success looks like. If you already have an app, tell us what is going wrong. If you want an NDA first, we can sign one before you share details.",
      },
      {
        q: "My app was built with Lovable, Bolt or Cursor and it keeps breaking. Can you fix it?",
        a: "Yes, that is what App Rescue is for. We start with an audit of the code, security, performance and cloud costs, and give you a prioritised fix plan. You can use that plan with us or with any other team.",
      },
      {
        q: "Can you add AI to our product without rebuilding it?",
        a: "Yes. We add assistants, search over your own data and workflow agents to the product you already have, with guardrails, evaluations and cost control so the answers and the bill stay predictable.",
      },
    ],
  },
  {
    group: 'Time and money',
    items: [
      {
        q: "How long will it take to launch?",
        a: "An MVP sprint takes 2 to 8 weeks, depending on scope. You get your own timeline in writing before work starts.",
      },
      {
        q: "How much will it cost, and do I pay upfront?",
        a: "It depends on what you need, so the 30-minute call ends with a price range and the written plan gives a fixed price. You pay per milestone. A dedicated team is a rolling monthly plan instead.",
      },
    ],
  },
  {
    group: 'During and after the build',
    items: [
      {
        q: "How will I know it is on track?",
        a: "You see it working. There is a live staging link from week one, a demo every week and a shared Slack channel, with working hours that overlap both the UK and the US.",
      },
      {
        q: "What if I want to take the project elsewhere?",
        a: "You can. You own 100% of the code and IP, we hand over documentation so another team can carry on, and a dedicated team plan can be cancelled with 30 days' notice.",
      },
      {
        q: "What happens if something breaks after launch?",
        a: "The MVP sprint includes 30 days of post-launch support. After that you can add an optional care plan for updates, security patches and monitoring.",
      },
    ],
  },
];

export const team = [
  { name: 'Saim', role: 'CEO · Product & delivery', photo: '' },
  { name: 'Zagham', role: 'CTO · Architecture & AI', photo: '' },
  { name: 'Hashim', role: 'Lead Engineer', photo: '' },
  { name: 'Salman', role: 'Data & AI Engineer', photo: '' },
];

export interface CaseStudy {
  client: string;
  title: string; // what you built, one line
  summary: string;
  tags: string[];
  logo: string; // path under /public
  panel: 'light' | 'dark' | 'white'; // background behind the logo
  logoHeight: number; // px, inside the 220px panel
  website?: string;
  metrics: { value: string; label: string }[];
}

// Show or hide the "Selected work" section and the client logo strip.
// Turning these off also hides the Work menu link, footer link and hero "See our work" button.
export const showCaseStudies = false;
export const showClientLogos = false;

// Real clients only. The section stays hidden while empty or switched off.
const allCaseStudies: CaseStudy[] = [
  {
    client: 'Eagle Brand',
    title: 'one system from raw material to invoice',
    summary:
      'A custom ERP for an engineering manufacturer: furnace heats, bolt production, finished stock, orders, invoicing, payments and payroll.',
    tags: ['Custom ERP', 'Manufacturing'],
    logo: '/assets/images/clients/eagle-brand.webp',
    panel: 'light',
    logoHeight: 150,
    website: 'https://eaglebrandeng.com',
    metrics: [
      { value: '30+', label: 'workflows in one system' },
      { value: '12+ mo', label: 'ongoing partnership' },
    ],
  },
  {
    client: 'VED Finance Group',
    title: 'website for an Australian mortgage broker',
    summary:
      'A fast, responsive site presenting every loan product, from home and SMSF loans to commercial lending, with a clear path to enquire.',
    tags: ['Web platform', 'Financial services'],
    logo: '/assets/images/clients/ved-finance-group-white.webp',
    panel: 'dark',
    logoHeight: 130,
    website: 'https://www.vedfinancegroup.com',
    metrics: [
      { value: '11', label: 'loan product pages' },
      { value: 'AU', label: 'market served' },
    ],
  },
  {
    client: 'Devsloop',
    title: 'senior engineers on startup product builds',
    summary: "We extend Devsloop's AI-augmented delivery teams with senior engineers for MVP and product work.",
    tags: ['Dedicated Team', 'Software studio'],
    logo: '/assets/images/clients/devsloop.webp',
    panel: 'white',
    logoHeight: 56,
    website: 'https://devslooptech.com',
    metrics: [], // add real numbers when you have them
  },
];

// Real client logos (path under /public) you have permission to show.
// The logo strip stays hidden while empty. height = display height in px.
const allClientLogos: { name: string; src: string; height: number }[] = [
  { name: 'Devsloop', src: '/assets/images/clients/devsloop.webp', height: 34 },
  { name: 'VED Finance Group', src: '/assets/images/clients/ved-finance-group.webp', height: 60 },
  { name: 'Eagle Brand', src: '/assets/images/clients/eagle-brand.webp', height: 68 },
];

export const caseStudies = showCaseStudies ? allCaseStudies : [];
export const clientLogos = showClientLogos ? allClientLogos : [];
