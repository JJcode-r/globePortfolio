export const HERO = {
  headline: 'I build software that handles real money.',
  pitch:
    "I'm Joshua Igburu, a full stack engineer in Nigeria. I take payments, platforms and products from an empty repo to live customers.",
};

/** Told while the sun crosses the sky. `from` and `to` are points in the opening scene. */
export const DAY_STORY = [
  { from: 0.19, to: 0.37, text: "I'm a computer science student at Federal University Otuoke." },
  { from: 0.4, to: 0.58, text: 'I build production software in the same hours other people study it.' },
  { from: 0.76, to: 1.05, text: 'Still working.' },
];

/** What each live project says while its screen is lit. One thought per line. */
export const SCENES: Record<string, string[]> = {
  gobig: [
    'A marketplace where customers pay from a wallet, so every naira has to add up.',
    'Then its database reads exploded to 753 million rows.',
    'I traced it to a scheduled job with no conditions and a broken cache key.',
    'I fixed both. The reads fell to 2 million.',
  ],
  thrivewitht: [
    'A wellness business in Australia needed one page that books calls.',
    'Booking, forms and search worked from day one. No revision rounds.',
    '“I couldn’t be happier with the results and how well it converts!”',
  ],
};

export const ABOUT = {
  lead: 'My instinct is to go deeper, not around. Problems get understood before they get closed.',
  body: [
    'I work under two names. GlobeTheDev handles client work: websites, web apps and platforms for businesses across Nigeria and internationally. Gemynd is where I build the products I want to exist, from webhook monitoring to community intelligence.',
    'I am available now for engineering roles and freelance work.',
  ],
};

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
