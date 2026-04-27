import type { Metadata } from 'next';
import { ProductPageTemplate } from '@/components/marketing/ProductPageTemplate';

export const metadata: Metadata = {
  title: 'QR orders to table',
  description:
    'Let guests scan, browse, and send orders straight to the kitchen while staff focus on hospitality.',
};

export default function QROrdersToTablePage() {
  return (
    <ProductPageTemplate
      eyebrow="QR Orders to table"
      title={
        <>
          Every table becomes
          <br /> a self-serve counter.
        </>
      }
      description="Guests scan, browse, and send orders straight to the kitchen. Staff focus on service — not taking orders."
      heroAccent="sky"
      heroStats={[
        { label: 'Avg. ticket lift', value: '+18%' },
        { label: 'Order time', value: '−42%' },
        { label: 'Staff hours saved', value: '12 / wk' },
        { label: 'Customer rating', value: '4.9' },
      ]}
      keyFeatures={[
        {
          title: 'Straight to the kitchen',
          description: 'Orders route to the correct station the second they hit send.',
        },
        {
          title: 'Smart upsells',
          description:
            'Recommendations on modifiers and sides lift average ticket size.',
        },
        {
          title: 'Split & group',
          description: 'One table, many orders — consolidated on one bill.',
        },
        {
          title: 'Allergen controls',
          description: 'Filter the menu to what each guest can actually eat.',
        },
        {
          title: 'Live kitchen sync',
          description: 'Real-time status for prep, ready, and served states.',
        },
        {
          title: 'Works offline-tolerant',
          description: 'Queues orders locally and retries when back online.',
        },
      ]}
      deepDive={{
        eyebrow: 'Service flow',
        title: (
          <>
            Faster service,
            <br /> happier floor staff.
          </>
        ),
        description:
          'Your team stops repeating specials and starts doing what they do best: making guests feel welcome.',
        bullets: [
          { title: 'Course pacing', description: 'Hold and fire courses intelligently.' },
          { title: 'Staff call', description: 'One-tap call-server from any table.' },
          { title: 'Tab control', description: 'Open tabs for long dwell, auto-charge on leave.' },
          { title: 'KDS-ready', description: 'Integrates with all major kitchen displays.' },
        ],
        accent: 'indigo',
      }}
      faqs={[
        {
          q: 'Will this replace my waitstaff?',
          a: 'No — it frees them. Most venues see the same staff serve more tables with less stress.',
        },
        {
          q: 'Can I disable it during busy slots?',
          a: 'Yes. Pause ordering per-table, per-section, or globally with one toggle.',
        },
        {
          q: 'Does it integrate with my POS?',
          a: 'We ship native integrations with all major restaurant POS systems.',
        },
      ]}
    />
  );
}
