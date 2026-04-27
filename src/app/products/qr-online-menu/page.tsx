import type { Metadata } from 'next';
import { ProductPageTemplate } from '@/components/marketing/ProductPageTemplate';

export const metadata: Metadata = {
  title: 'QR online menu',
  description:
    'A fast, branded QR online menu with real-time updates, rich media, allergens, multi-language support, and no app download.',
};

export default function QROnlineMenuPage() {
  return (
    <ProductPageTemplate
      eyebrow="QR online menu"
      title={
        <>
          The menu guests actually
          <br /> enjoy browsing.
        </>
      }
      description="A lightning-fast digital menu that loads instantly, updates in real time, and looks exactly like your brand."
      heroAccent="indigo"
      heroStats={[
        { label: 'Avg. load time', value: '<0.6s' },
        { label: 'Uptime SLA', value: '99.99%' },
        { label: 'Supported languages', value: '32' },
        { label: 'Devices', value: 'Any' },
      ]}
      keyFeatures={[
        {
          title: 'Real-time updates',
          description:
            'Edit a price or hide an out-of-stock dish — live in under a second.',
        },
        {
          title: 'Rich media',
          description:
            'High-res photos, allergens, calories, and chef notes per item.',
        },
        {
          title: 'Multi-language',
          description:
            'Auto-translate with manual overrides for tone and accuracy.',
        },
        {
          title: 'Zero app download',
          description: 'Guests scan and browse — no installs, no friction.',
        },
        {
          title: 'Branded, not generic',
          description:
            'Your colors, fonts, and imagery — not a cookie-cutter template.',
        },
        {
          title: 'Offline tolerant',
          description: 'Cached menus stay readable even on spotty Wi-Fi.',
        },
      ]}
      deepDive={{
        eyebrow: 'Content control',
        title: (
          <>
            Curate your menu
            <br /> like a product.
          </>
        ),
        description:
          'A powerful menu manager with categories, variants, modifiers, and scheduling — built for the pace of a real kitchen.',
        bullets: [
          { title: 'Scheduled availability', description: 'Brunch 10–14, dinner 17–22.' },
          { title: 'Smart out-of-stock', description: 'Hide instantly when POS is empty.' },
          { title: 'Per-location menus', description: 'Group or venue-specific variants.' },
          { title: 'Bulk import', description: 'CSV or sync from your POS.' },
        ],
        accent: 'emerald',
      }}
      faqs={[
        {
          q: 'Do guests need to install anything?',
          a: 'No. The menu opens in any mobile browser the moment they scan the QR code.',
        },
        {
          q: 'Can I update prices without republishing?',
          a: 'Yes. Every change propagates to live menus in under a second.',
        },
        {
          q: 'Does it support multiple languages?',
          a: 'Yes — 32 out of the box, with manual overrides where you want precise wording.',
        },
      ]}
    />
  );
}
