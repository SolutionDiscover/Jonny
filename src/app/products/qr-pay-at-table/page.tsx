import type { Metadata } from 'next';
import { ProductPageTemplate } from '@/components/marketing/ProductPageTemplate';

export const metadata: Metadata = {
  title: 'QR pay at table',
  description:
    'Let guests split, tip, and pay from the table with fast mobile wallet checkout and clean reconciliation.',
};

export default function QRPayAtTablePage() {
  return (
    <ProductPageTemplate
      eyebrow="QR pay at table"
      title={
        <>
          Checkout in seconds,
          <br /> not minutes.
        </>
      }
      description="One scan to split, tip, and pay. Tables turn over faster and the card machine becomes optional."
      heroAccent="emerald"
      heroStats={[
        { label: 'Avg. table turn', value: '−9 min' },
        { label: 'Tip lift', value: '+22%' },
        { label: 'Fraud rate', value: '<0.02%' },
        { label: 'Payment methods', value: '20+' },
      ]}
      keyFeatures={[
        {
          title: 'Split any way',
          description: 'By item, by seat, or evenly — guests choose at checkout.',
        },
        {
          title: 'Apple & Google Pay',
          description: 'One-tap mobile wallet payments, Face ID authenticated.',
        },
        {
          title: 'Smart tipping',
          description: 'Configurable presets that lift average tip by 22%.',
        },
        {
          title: 'Fraud protection',
          description: '3-D Secure enforced — chargebacks stay at the processor.',
        },
        {
          title: 'Instant receipts',
          description: 'Emailed automatically, downloadable as PDF.',
        },
        {
          title: 'Works with your PSP',
          description: 'Stripe, Adyen, Square, Worldpay — or bring your own.',
        },
      ]}
      deepDive={{
        eyebrow: 'Operations',
        title: (
          <>
            Reconciliation that
            <br /> actually reconciles.
          </>
        ),
        description:
          'Every transaction links back to a table, a server, and a shift — so nightly cash-up takes minutes, not hours.',
        bullets: [
          { title: 'Per-server attribution', description: 'Tips by staff, not by total.' },
          { title: 'Automatic refunds', description: 'Partial or full, audit-logged.' },
          { title: 'Tax-compliant', description: 'VAT handled automatically per region.' },
          { title: 'Live dashboard', description: 'Revenue in real time per venue.' },
        ],
        accent: 'rose',
      }}
      faqs={[
        {
          q: 'Do I need to replace my current payment provider?',
          a: 'No. We work with Stripe, Adyen, Square, and Worldpay — or your in-house PSP.',
        },
        {
          q: 'Can guests still pay with a card at the till?',
          a: 'Absolutely. QR pay is an additional option, not a replacement.',
        },
        {
          q: 'How are tips distributed to staff?',
          a: 'Tips link to the server of record and appear in your payroll export automatically.',
        },
      ]}
    />
  );
}
