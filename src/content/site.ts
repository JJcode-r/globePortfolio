// Site-level copy. Kept short on purpose: the homepage sells, the projects
// page proves. Depth that belongs to a specific build lives in projects.ts.

export const HERO = {
  headline: 'I build software that handles real money.',
  alias: 'Globe the Dev',
  pitch:
    "I'm Joshua Igburu, a full stack engineer in Nigeria. I take payments, platforms and products from an empty repo to live customers.",
  location: 'Based in Nigeria. Working globally.',
};

export type Service = {
  title: string;
  body: string;
};

export const SERVICES: Service[] = [
  { title: 'Payment systems', body: 'Paystack, Flutterwave, wallets, refunds and reconciliation.' },
  { title: 'Full stack products', body: 'TypeScript, Next.js, Cloudflare Workers and PostgreSQL.' },
  { title: 'SaaS architecture', body: 'Many customers on one codebase, with queues and caching.' },
  { title: 'Websites', body: 'Fast pages that lead visitors to one clear action.' },
];

export type Fluency = {
  area: string;
  body: string;
};

/** Framed as claims that can be defended in an interview, not a logo wall. */
export const TECHNICAL_FLUENCY: Fluency[] = [
  {
    area: 'Cloudflare Workers',
    body: 'Execution model, waitUntil, KV caching, D1, per-request CPU limits and how to design around them on the free plan.',
  },
  {
    area: 'Payment Infrastructure',
    body: 'HMAC webhook verification, idempotent event processing, failure classification, reconciliation tooling, Paystack and Flutterwave edge cases.',
  },
  {
    area: 'Database Design',
    body: "D1 with Drizzle, PostgreSQL with pgvector, double-entry ledger architecture, and D1's 100-parameter-per-statement limit with practical workarounds.",
  },
  {
    area: 'Financial Systems',
    body: 'Double-entry ledger design, append-only transaction tables, atomic batch writes, KYC gating, withdrawal tier enforcement.',
  },
  {
    area: 'Monorepo Architecture',
    body: 'Turborepo with pnpm workspaces, shared packages, cross-boundary type safety.',
  },
  {
    area: 'AI-Native Development',
    body: 'Claude API in production SaaS, pgvector embeddings, building features where AI is infrastructure rather than a feature flag.',
  },
];

/** Sliding logo strip under the hero CTAs. Hovering reveals the detail. */
export type StackItem = {
  name: string;
  /** Omitted where no reliable mark exists; the strip falls back to a wordmark. */
  logo?: string;
  blurb: string;
};

const DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons';

export const HERO_STACK: StackItem[] = [
  {
    name: 'Cloudflare Workers',
    logo: `${DEVICON}/cloudflare/cloudflare-original.svg`,
    blurb: 'Edge runtime for every API I ship. waitUntil, KV, and CPU limits designed around, not fought.',
  },
  {
    name: 'Next.js',
    logo: `${DEVICON}/nextjs/nextjs-original.svg`,
    blurb: 'App Router frontends, rendered for speed rather than for the framework.',
  },
  {
    name: 'TypeScript',
    logo: `${DEVICON}/typescript/typescript-original.svg`,
    blurb: 'Type safety carried across package boundaries, not stopped at the file.',
  },
  {
    name: 'Hono',
    blurb: 'The router behind my Workers APIs. Small, fast, and honest about the edge.',
  },
  {
    name: 'PostgreSQL',
    logo: `${DEVICON}/postgresql/postgresql-original.svg`,
    blurb: 'Relational modelling, pgvector embeddings, and ledgers that must always reconcile.',
  },
  {
    name: 'Cloudflare D1',
    logo: `${DEVICON}/cloudflare/cloudflare-original.svg`,
    blurb: 'SQLite at the edge. I know its 100-parameter statement limit by heart, and why.',
  },
  {
    name: 'Drizzle',
    blurb: 'Typed schema and migrations across D1 and Postgres without an ORM tax.',
  },
  {
    name: 'React',
    logo: `${DEVICON}/react/react-original.svg`,
    blurb: 'Interfaces built to stay fast once real data arrives.',
  },
  {
    name: 'Paystack',
    blurb: 'Webhook verification, idempotent crediting, and reconciliation when payments go quiet.',
  },
  {
    name: 'Tailwind CSS',
    logo: `${DEVICON}/tailwindcss/tailwindcss-original.svg`,
    blurb: 'A design system expressed in constraints rather than in a stylesheet nobody reads.',
  },
];
