// Trimmed from src/credit.ts in the public teardown repo. Keep it in step with
// the commit in SOURCE_URL.
export const REPO_URL = 'https://github.com/JJcode-r/paystack-wallet-teardown';
export const SOURCE_URL = `${REPO_URL}/blob/de3b427dc7b60bec75227f7b96b14bef1da31f6c/src/credit.ts`;

export const CODE = `try {
  await db.batch([
    db.insert(webhookEvents).values({
      eventId: input.eventId,
      reference: input.reference,
    }),
    db.insert(transactions).values({
      reference: input.reference,
      amountKobo: input.amountKobo,
    }),
    db.update(wallets).set({
      balanceKobo: sql\`\${wallets.balanceKobo} + \${input.amountKobo}\`,
    }),
  ])
} catch (err) {
  if (message.includes('UNIQUE')) {
    return { credited: false }
  }
  throw new CreditError('Batch credit failed')
}`.split('\n');

export const NOTES = [
  {
    title: 'All three writes, or none',
    body: 'A crash halfway through cannot leave the balance wrong.',
    lines: [1, 13],
  },
  {
    title: 'The database rejects repeats',
    body: 'If the same payment arrives twice, the second one fails and no money moves.',
    lines: [15, 17],
  },
  {
    title: 'Real failures stay loud',
    body: 'Anything else is thrown, never reported back as a success.',
    lines: [18, 18],
  },
];
