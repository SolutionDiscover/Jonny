import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Restaurant products',
  description:
    'Explore Choise products for QR menus, table ordering, pay-at-table, delivery, reservations, CRM, loyalty, reviews, marketing, and websites.',
  openGraph: {
    title: 'Choise restaurant products',
    description:
      'Digital hospitality tools for ordering, payments, delivery, reservations, loyalty, reviews, marketing, and websites.',
  },
};

export default function ProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
