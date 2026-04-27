import type { Metadata } from 'next';
import { ProductPageTemplate } from '@/components/marketing/ProductPageTemplate';

export const metadata: Metadata = {
  title: 'Delivery and takeaway',
  description:
    'Build a branded delivery and takeaway channel with zero marketplace commission, live tracking, scheduled orders, and customer ownership.',
};

export default function DeliveryTakeawayPage() {
  return (
    <ProductPageTemplate
      eyebrow="Delivery & Takeaway"
      title={
        <>
          Own your delivery —
          <br /> keep the margin.
        </>
      }
      description="Your branded delivery channel with zero marketplace commission. Keep the customer, keep the data, keep the profit."
      heroAccent="rose"
      heroStats={[
        { label: 'Marketplace commission', value: '0%' },
        { label: 'Margin recovered', value: '+28%' },
        { label: 'Avg. prep time', value: '12 min' },
        { label: 'Customer data', value: 'Yours' },
      ]}
      keyFeatures={[
        {
          title: 'Branded checkout',
          description: 'Your domain, your colors, your rules. Not a marketplace skin.',
        },
        {
          title: 'Courier dispatch',
          description:
            'Auto-dispatch to your fleet or integrated providers (Stuart, Uber Direct).',
        },
        {
          title: 'Scheduled orders',
          description: 'Pre-orders, time slots, and dynamic capacity windows.',
        },
        {
          title: 'Kitchen-first UX',
          description: 'Orders print on the KDS with prep timers built in.',
        },
        {
          title: 'Live tracking',
          description: 'Guests see courier ETA from pickup to doorstep.',
        },
        {
          title: 'Full customer profile',
          description: 'Email, phone, order history — yours to remarket against.',
        },
      ]}
      deepDive={{
        eyebrow: 'Growth',
        title: (
          <>
            Stop renting
            <br /> your customers.
          </>
        ),
        description:
          'Every marketplace order costs you 25–35% and hands over the customer relationship. Choise flips that.',
        bullets: [
          { title: 'Loyalty built-in', description: 'Points, tiers, and rewards per venue.' },
          { title: 'Email & SMS', description: 'Win-back, abandoned cart, VIP offers.' },
          { title: 'Commission-free', description: 'One flat subscription, not per order.' },
          { title: 'Multi-brand', description: 'Run virtual brands from one kitchen.' },
        ],
        accent: 'amber',
      }}
      faqs={[
        {
          q: 'Do I need my own drivers?',
          a: 'No. Use your own fleet, integrate with Stuart/Uber Direct, or mix both.',
        },
        {
          q: 'Can I keep using Wolt and Glovo alongside this?',
          a: 'Yes. Choise sits on top of marketplace integrations — your branded channel complements them.',
        },
        {
          q: 'What about commission fees?',
          a: 'Zero per-order commission. You pay one predictable monthly subscription.',
        },
      ]}
    />
  );
}
