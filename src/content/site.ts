export const HERO = {
  headline: 'I build software that handles real money.',
  pitch:
    "I'm Joshua Igburu, a full stack engineer in Nigeria. I take payments, platforms and products from an empty repo to live customers.",
};

/** What each live project says while its screen is lit. One thought per line. */
export const SCENES: Record<string, string[]> = {
  gobig: [
    'A marketplace where customers pay from a wallet, so every naira has to add up.',
    'Then its database reads exploded to 753 million rows.',
    'I traced it to a scheduled job with no conditions and a broken cache key.',
    'I fixed both. The reads fell to 2 million.',
  ],
  priime: [
    'Pri!me is a painter, a body artist and a musician. One site had to hold all of it.',
    'So I built him a 3D museum. You scroll, and you walk through his work.',
    'Scraps of his cloth fly together to spell his name.',
    'Like a piece? One tap starts a commission.',
  ],
  thrivewitht: [
    'A wellness business in Australia needed one page that books calls.',
    'Booking, forms and search worked from day one. No revision rounds.',
    '“I couldn’t be happier with the results and how well it converts!”',
  ],
};

export const ABOUT =
  "I'm a computer science student at Federal University Otuoke. I build production software in the same hours other people study it.";

export const SERVICES = [
  { title: 'Payment systems', line: 'Paystack, Flutterwave, wallets, refunds and reconciliation.' },
  { title: 'Full stack products', line: 'TypeScript, Next.js, Cloudflare Workers and PostgreSQL.' },
  { title: 'SaaS architecture', line: 'Many customers on one codebase, with queues and caching.' },
  { title: 'Websites', line: 'Fast pages that lead visitors to one clear action.' },
];

/** Client quotes carried over from the first version of this site, with spelling tidied. */
export const TESTIMONIALS = [
  {
    quote:
      'We had very few leads from our previous website until Globe created our recent website and now we are making sales like never before.',
    name: 'Jireh Priime',
    role: 'Artist',
  },
  {
    quote: 'Wow. This is an amazing job you did with the Wise Guys website.',
    name: 'Aloha Shawn',
    role: 'Founder, AperunnerBTC Ecosystem',
  },
  {
    quote:
      'A true craftsman. Love the detail and the time spent into crafting my portfolio into something memorable.',
    name: 'Barr. Temedie Peter-Grate',
    role: 'Legal practitioner',
  },
];

export const CONTACT_EMAIL = 'globetechwrld@gmail.com';

export const SOCIALS = [
  { label: 'GitHub', href: 'https://github.com/JJcode-r/' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/globe-the-dev-7b178919a/' },
  { label: 'X', href: 'https://x.com/globe_the_dev' },
];
