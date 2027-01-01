export type CoinState = 'moving' | 'lost' | 'held' | 'ignored';

export type Frame = {
  at: number;
  state?: CoinState;
  /** Position of a repeated webhook travelling behind the first one. */
  repeatAt?: number;
  balance: number;
  tally: number;
  note: string;
};

export type Scenario = {
  id: string;
  label: string;
  stops: [string, string, string, string, string];
  tallyLabel: string;
  frames: Frame[];
};

const TOP_UP: Scenario['stops'] = [
  'Customer pays',
  'Webhook arrives',
  'Signature checked',
  'Wallet credited',
  'Settled',
];

export const SCENARIOS: Scenario[] = [
  {
    id: 'normal',
    label: 'Everything works',
    stops: TOP_UP,
    tallyLabel: 'Credits written',
    frames: [
      { at: 0, balance: 0, tally: 0, note: 'A customer tops up their wallet with ₦5,000.' },
      { at: 1, balance: 0, tally: 0, note: 'Paystack tells the server the charge went through.' },
      { at: 2, balance: 0, tally: 0, note: 'The signature is checked before anything is trusted.' },
      { at: 3, balance: 5000, tally: 1, note: 'The balance and the record are written together, or not at all.' },
      { at: 4, balance: 5000, tally: 1, note: 'Paid once, credited once. This is the easy case.' },
    ],
  },
  {
    id: 'repeat',
    label: 'The webhook arrives twice',
    stops: TOP_UP,
    tallyLabel: 'Credits written',
    frames: [
      { at: 0, balance: 0, tally: 0, note: 'A customer tops up their wallet with ₦5,000.' },
      { at: 2, balance: 0, tally: 0, note: 'The first webhook arrives and checks out.' },
      { at: 4, balance: 5000, tally: 1, note: 'The wallet is credited and the payment settles.' },
      { at: 4, repeatAt: 1, balance: 5000, tally: 1, note: 'Then the same webhook arrives again.' },
      { at: 4, repeatAt: 2, balance: 5000, tally: 1, note: 'Its reference has already settled, so nothing more is written.' },
    ],
  },
  {
    id: 'silent',
    label: 'The credit fails silently',
    stops: TOP_UP,
    tallyLabel: 'Credits written',
    frames: [
      { at: 0, balance: 0, tally: 0, note: 'A customer tops up their wallet with ₦5,000.' },
      { at: 2, balance: 0, tally: 0, note: 'The webhook arrives and checks out.' },
      { at: 3, state: 'lost', balance: 0, tally: 0, note: 'The server answers 200, but the credit never lands. Nobody is told.' },
      { at: 3, state: 'lost', balance: 0, tally: 0, note: 'Reconciliation compares Paystack with the wallet and finds the gap.' },
      { at: 4, balance: 5000, tally: 1, note: 'The missing credit is reviewed and put right.' },
    ],
  },
  {
    id: 'timeout',
    label: 'A provider never answers',
    stops: ['Order placed', 'Wallet charged', 'Provider called', 'No answer', 'Held for review'],
    tallyLabel: 'Refunds guessed',
    frames: [
      { at: 0, balance: 5000, tally: 0, note: 'A customer places a ₦5,000 order from their wallet.' },
      { at: 1, balance: 0, tally: 0, note: 'The wallet is charged once.' },
      { at: 2, balance: 0, tally: 0, note: 'The order goes to the supplier.' },
      { at: 3, balance: 0, tally: 0, note: 'The request times out. Did the order go through or not?' },
      { at: 4, state: 'held', balance: 0, tally: 0, note: 'Nobody knows yet, so the order is held for review instead of guessing.' },
    ],
  },
];
