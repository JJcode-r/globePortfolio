// Single source of truth for project copy.
// The homepage reads the short fields (name, summary, screenAlt, media).
// The projects page reads the long fields (blurb, blocks) for the deep dive.

export type ProjectStatus = 'live' | 'development' | 'prelaunch';

export type ProjectBlock = {
  heading: string;
  body: string;
};

export type ProjectMedia = {
  desktopPoster: string;
  mobilePoster: string;
  desktopVideo?: string;
  mobileVideo?: string;
};

export type ProjectEntry = {
  slug: string;
  name: string;
  kind: string;
  status: ProjectStatus;
  /** Replaces the default status wording when there is something more specific to say. */
  statusLabel?: string;
  /** One line. Used on cards and in the mockup frames. */
  summary: string;
  /** Describes the preview shown when an unreleased project switches on. */
  screenAlt?: string;
  quote?: { text: string; by: string };
  /** Opening paragraph on the projects page. */
  blurb: string;
  stack: string[];
  blocks: ProjectBlock[];
  live?: string;
  media?: ProjectMedia;
  /** Only where the number is real and defensible. */
  metrics?: { value: string; label: string }[];
};

export const STATUS_LABEL: Record<ProjectStatus, string> = {
  live: 'Live in production',
  development: 'In development',
  prelaunch: 'Not launched yet',
};

const R2 = 'https://pub-b5a150bb321345d8b75dc53ad13f4d10.r2.dev';

export const PROJECTS: ProjectEntry[] = [
  {
    slug: 'gobig',
    name: 'GoBig MarketPlace',
    kind: 'Digital services platform, client project',
    status: 'live',
    summary:
      'A wallet marketplace for social media marketing, virtual numbers and eSIM data.',
    blurb:
      'Customers top up a wallet with Paystack or Flutterwave, then spend it on social media marketing, virtual numbers, eSIM data and account logs. I built the wallet, the settlement and the supplier engineering behind it.',
    stack: [
      'Cloudflare Workers',
      'Hono',
      'D1',
      'Drizzle',
      'Next.js',
      'Paystack',
      'Flutterwave',
    ],
    live: 'https://www.gobigmarketplace.com/',
    media: {
      desktopPoster: '/work/gobig-desktop.webp',
      mobilePoster: '/work/gobig-mobile.webp',
    },
    blocks: [
      {
        heading: 'Database reads, down from 753 million to 2 million',
        body: 'The cause was a scheduled job with no conditions and a broken cache key. I traced both and fixed both.',
      },
      {
        heading: 'Wallet credits that never landed',
        body: 'A webhook handler caught its own errors and still answered HTTP 200, so failed credits looked like successes. I found it, then built a Paystack reconciliation dashboard so the client could audit and repair every affected transaction.',
      },
      {
        heading: 'An order cannot pay out twice',
        body: 'Refunds go through one settlement function with a unique reference, so a retry, a double click or a repeated webhook changes nothing. When a supplier gives an unclear answer, the order is held for review instead of guessed at.',
      },
      {
        heading: 'Suppliers are allowed to fail',
        body: 'Each service runs on more than one supplier. When one listed stock it would not sell, I built a record of its refusals, so the country list learns from real orders instead of the supplier’s own numbers.',
      },
    ],
  },
  {
    slug: 'priime',
    name: 'Pri!me the Creative',
    kind: 'Artist portfolio and commissions, client project',
    status: 'live',
    summary: 'A 3D museum for a painter, body artist and musician, where every work can be commissioned.',
    blurb:
      'Pri!me paints, builds portraits from scraps of cloth, paints bodies and sings. I built him a site that visitors walk through, so the work is met one piece at a time instead of scrolled past in a grid.',
    stack: ['Next.js', 'React', 'TypeScript', 'WebGL 2', 'Tailwind CSS'],
    live: 'https://priime-five.vercel.app/',
    media: {
      desktopPoster: '/work/priime-desktop.webp',
      mobilePoster: '/work/priime-mobile.webp',
    },
    blocks: [
      {
        heading: 'A museum you can walk through',
        body: 'Each work hangs in its own room of a flooded hall, drawn in WebGL with shaders I wrote for it. Scrolling walks you forward, or the museum walks you itself.',
      },
      {
        heading: 'Made from his own materials',
        body: 'Scraps of cloth fly together into his name and portrait. Strokes of paint and a sewn thread carry you from one section to the next.',
      },
      {
        heading: 'Every work leads to a commission',
        body: 'The link beside a piece fills in the request for you. The form then opens WhatsApp with the message written and ready to send.',
      },
      {
        heading: 'Built for ordinary phones too',
        body: 'Slow devices get a lower resolution and small screens get smaller pictures. Without WebGL, the works hang on a plain wall with their text.',
      },
    ],
  },
  {
    slug: 'fortune',
    name: 'Fortune, Virtual Assistant',
    kind: 'Freelance portfolio, client project',
    status: 'prelaunch',
    summary:
      'A site that proves customer support work nobody can see, through a sample inbox you can try.',
    blurb:
      'Fortune is a customer support assistant whose best work sits in private inboxes, for an employer she cannot name. So visitors try the work instead of reading claims about it.',
    screenAlt: 'The Fortune homepage: a violet page with her ID badge and the words Virtual Assistant',
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Motion', 'Lenis'],
    media: {
      desktopPoster: '/work/fortune-desktop.webp',
      mobilePoster: '/work/fortune-mobile.webp',
    },
    blocks: [
      {
        heading: 'Proof instead of claims',
        body: 'Founders worry about discretion, judgement, reliability and having to chase. Each section answers one of them. At the centre is a sample inbox where you resolve four tickets, then read the reply and why it works.',
      },
      {
        heading: 'Designed to feel like her',
        body: 'Violet, white and one marigold accent, on a desk of paper, stamps and folders. A single thread runs from her ID badge down to the contact form as you scroll.',
      },
      {
        heading: 'Easy to keep alive',
        body: 'All the copy lives in one file, so she can change it without touching code. Menus and accordions work by keyboard and screen reader.',
      },
    ],
  },
  {
    slug: 'payconstant',
    name: 'Payconstant',
    kind: 'Webhook monitoring SaaS, Gemynd product',
    status: 'development',
    summary:
      'Payment rescue for Paystack: find the webhook that failed before a customer does.',
    blurb:
      'Small teams in Africa lose money to payment webhooks that fail without anyone noticing. Payconstant is built only for Paystack, to catch those failures first.',
    screenAlt: 'The Payconstant worker in a terminal, refusing a forged payment message and accepting a signed one',
    stack: [
      'Turborepo',
      'Hono',
      'Cloudflare Workers',
      'D1',
      'Next.js 15',
      'Resend',
    ],
    blocks: [
      {
        heading: 'What works today',
        body: 'It checks the signature on every Paystack message, stores the payload, sends an email alert when an event is marked as failed, and keeps a record of every retry.',
      },
      {
        heading: 'What is still being built',
        body: 'The check that tells a silent failure apart from a dead endpoint runs on simulated results for now.',
      },
      {
        heading: 'The public proof',
        body: 'I published paystack-wallet-teardown on GitHub, a small Cloudflare Worker that shows how to credit a wallet exactly once.',
      },
    ],
  },
  {
    slug: 'hiveos',
    name: 'HiveOS by Gemynd',
    kind: 'Community intelligence SaaS, Gemynd product',
    status: 'development',
    summary:
      'Finds the questions and ideas that get buried in a busy Discord server.',
    blurb:
      'Discord communities produce more than any manager can read. HiveOS keeps the useful messages, raises the questions nobody answered and scores the health of the server every week.',
    screenAlt: 'The HiveOS homepage, headed Know what’s actually happening in your server',
    stack: [
      'Bun',
      'Elysia',
      'Next.js 15',
      'PostgreSQL + pgvector',
      'Redis',
      'Claude API',
    ],
    media: {
      desktopPoster: '/work/hiveos-desktop.webp',
      mobilePoster: '/work/hiveos-mobile.webp',
    },
    blocks: [
      {
        heading: 'What is running',
        body: 'A Discord bot on Railway, with slash commands and live event publishing.',
      },
      {
        heading: 'What it took to deploy',
        body: 'Four failures stacked on top of each other: workspace packages that would not resolve, Prisma generating without a database URL, a wrong base directory in Sapphire and clashing exports. I worked through them one at a time.',
      },
    ],
  },
  {
    slug: 'venstore',
    name: 'Venstore',
    kind: 'Social commerce infrastructure for Nigerian vendors',
    status: 'prelaunch',
    statusLabel: 'Testing opens mid January 2027',
    summary:
      'One store link for people who sell in their DMs. Buyers see price, stock and sizes, then pay.',
    blurb:
      'Nigerian vendors on TikTok, Instagram and WhatsApp lose sales while buyers wait for a reply. Venstore gives them one link where buyers see the price, stock and sizes, then pay on Paystack at any hour.',
    screenAlt: 'The Venstore homepage, headed Stop making buyers wait for a reply',
    stack: [
      'Cloudflare Workers',
      'Hono',
      'Grammy.js',
      'Next.js',
      'D1',
      'Drizzle',
      'R2',
      'Queues',
      'Paystack',
    ],
    media: {
      desktopPoster: '/work/venstore-desktop.webp',
      mobilePoster: '/work/venstore-mobile.webp',
    },
    blocks: [
      {
        heading: 'It starts in a chat',
        body: 'Vendors already live in chat, so they set up the store and receive paid orders in Telegram. A web dashboard handles products, customers, stock and records when they want more room.',
      },
      {
        heading: 'Decisions worth asking me about',
        body: 'Stock comes down in one atomic write, so two buyers cannot take the last item. Every Paystack event is signature checked and processed once. Passwords use PBKDF2, because bcrypt does not run on the edge.',
      },
    ],
  },
  {
    slug: 'thrivewitht',
    name: 'ThriveWithT',
    kind: 'Wellness landing page, client project',
    status: 'live',
    summary:
      'A one page wellness site in Australia, with booking, forms and search from day one.',
    blurb:
      'A wellness business in Australia needed one page that books calls. I delivered the site, the Calendly booking, the forms, the domain and the search setup with no revision rounds.',
    stack: ['Static HTML', 'GSAP', 'Formspree', 'Calendly', 'Vercel'],
    quote: {
      text: 'Globe created a stunning, functional site for my wellness and sales business. I couldn’t be happier with the results and how well it converts!',
      by: 'Thrive by T, client',
    },
    live: 'https://www.thrivewitht.com.au/',
    media: {
      desktopPoster: '/work/thrivewitht-desktop.webp',
      mobilePoster: `${R2}/thrivewith-t-photo.webp`,
      desktopVideo: `${R2}/ThrivewithT-Desktop2.mp4`,
      mobileVideo: `${R2}/Thrivewitht-mobile2.mp4`,
    },
    blocks: [],
  },
];

/** Shorter engagements, listed rather than given a full case study. */
export const ADDITIONAL_WORK: {
  name: string;
  detail: string;
  link?: string;
}[] = [
  {
    name: 'Hon. Target Isaiah Segibo',
    detail:
      'Official site for the Executive Chairman of Southern Ijaw LGA, with a media gallery.',
  },
  {
    name: 'NCDMB',
    detail:
      'Government web portal for the Nigerian Content Development and Monitoring Board.',
  },
  {
    name: 'Best Western Plus Yenagoa',
    detail: 'Premium hospitality landing page.',
  },
  {
    name: 'ADC',
    detail: 'Political campaign landing page.',
  },
  {
    name: 'Wise Guys NFT',
    detail:
      'XRPL mint site with an animated mint flow and claim forms.',
    link: 'https://the-wise-guys.vercel.app/',
  },
  {
    name: 'Dogman XRPL',
    detail:
      'Live XRPL data told as a story you scroll through.',
  },
];

export const getProject = (slug: string) =>
  PROJECTS.find((p) => p.slug === slug);
