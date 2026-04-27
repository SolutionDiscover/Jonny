import type { Metadata } from 'next';
import { MarketingFooter } from '@/components/marketing/MarketingFooter';
import { MarketingNav } from '@/components/marketing/MarketingNav';
import {
  PricingAddOnsSection,
  PricingComparisonSection,
  PricingCtaSection,
  PricingFaqSection,
  PricingHero,
  PricingPlansSection,
} from '@/components/marketing/PricingPageSections';

export const metadata: Metadata = {
  title: 'Pricing',
  description:
    'Simple Choise pricing for restaurant QR ordering, pay-at-table, delivery, reservations, loyalty, and guest marketing.',
  alternates: {
    canonical: '/pricing',
  },
  openGraph: {
    title: 'Choise pricing',
    description:
      'Start with a free restaurant menu plan, then scale into ordering, payments, delivery, reservations, loyalty, and marketing.',
    url: '/pricing',
  },
};

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-white text-zinc-900 antialiased">
      <MarketingNav />
      <main>
        <PricingHero />
        <PricingPlansSection />
        <PricingComparisonSection />
        <PricingAddOnsSection />
        <PricingFaqSection />
        <PricingCtaSection />
      </main>
      <MarketingFooter />
    </div>
  );
}
