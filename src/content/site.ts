export const HERO = {
  headline: 'I find the quiet failures in software that moves money.',
  pitch:
    "I'm Joshua, a full stack engineer in Nigeria, also known as Globe the Dev. I build payment integrations, product infrastructure and client platforms, from zero to production, for teams anywhere.",
};

export const ABOUT = {
  lead: "I'm a computer science student at Federal University Otuoke who builds production software in the same hours other people study it.",
  body: [
    'My instinct is to go deeper, not around. Problems get understood before they get closed.',
    'I work under two names. GlobeTheDev handles client work: websites, web apps and platforms for businesses across Nigeria and internationally. Gemynd is where I build the products I want to exist, from webhook monitoring to community intelligence.',
    'I am available now for engineering roles and freelance work.',
  ],
};

/** Production problems from the GoBig case study, paired with what they became. */
export const LEDGER = [
  {
    broke: 'The webhook said OK. The customer\'s money never arrived.',
    became: 'A reconciliation dashboard that lets the client audit and put right every affected payment.',
  },
  {
    broke: 'A supplier listed stock it would not sell.',
    became: 'A system that remembers refusals and learns from real orders, not supplier statistics.',
  },
  {
    broke: 'Providers time out without saying what happened.',
    became: 'Orders held for review with the charge kept, instead of a guess.',
  },
];

export type Service = {
  title: string;
  body: string;
  tools: string[];
};

export const SERVICES: Service[] = [
  {
    title: 'Payment systems',
    body: "Webhook verification, idempotent crediting, retry logic and reconciliation dashboards. I've debugged wallet credits that never landed and built the admin tooling to catch them before support tickets arrive.",
    tools: ['Paystack', 'Flutterwave', 'HMAC verification', 'double entry ledgers'],
  },
  {
    title: 'Full stack products',
    body: 'APIs at the edge, relational data modelling and the frontend on top. Systems designed for production, not demos.',
    tools: ['Cloudflare Workers', 'Hono', 'D1', 'Drizzle', 'PostgreSQL', 'Next.js', 'TypeScript'],
  },
  {
    title: 'SaaS architecture',
    body: 'Shared packages, multi tenant design, background jobs and caching: the boring decisions that let products scale without rewrites.',
    tools: ['Turborepo', 'pnpm workspaces', 'KV', 'Queues', 'Redis', 'Claude API'],
  },
  {
    title: 'Websites and landing pages',
    body: 'Editorial layouts and considered motion, built to load fast and lead visitors to one clear action.',
    tools: ['React', 'Tailwind CSS', 'GSAP', 'Motion'],
  },
];

export const CONTACT_EMAIL = 'globetechwrld@gmail.com';

export const SOCIALS = [
  { label: 'GitHub', href: 'https://github.com/JJcode-r/' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/globe-the-dev-7b178919a/' },
  { label: 'X', href: 'https://x.com/globe_the_dev' },
];
