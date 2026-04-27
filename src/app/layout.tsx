import type { Metadata } from 'next';
import { ClerkProvider } from '@clerk/nextjs';
import { DEV_AUTH_BYPASS } from '@/lib/dev-auth';
import './globals.css';

const siteUrl = process.env.NEXT_PUBLIC_APP_URL ?? 'https://choise.app';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: 'Choise',
  title: {
    default: 'Choise | Restaurant ordering, payments, and guest growth',
    template: '%s | Choise',
  },
  description:
    'Choise helps modern restaurants run QR ordering, pay-at-table, delivery, reservations, loyalty, and guest marketing from one premium platform.',
  keywords: [
    'restaurant SaaS',
    'QR ordering',
    'pay at table',
    'restaurant reservations',
    'restaurant loyalty',
    'delivery and takeaway',
    'hospitality software',
  ],
  authors: [{ name: 'Choise' }],
  creator: 'Choise',
  publisher: 'Choise',
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
  },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: 'Choise',
    title: 'Choise | Restaurant ordering, payments, and guest growth',
    description:
      'One premium platform for QR ordering, pay-at-table, delivery, reservations, loyalty, and marketing.',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Choise restaurant operating platform',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Choise | Restaurant ordering, payments, and guest growth',
    description:
      'Run restaurant ordering, payments, reservations, delivery, loyalty, and marketing from one premium platform.',
    images: ['/opengraph-image'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const body = DEV_AUTH_BYPASS ? children : <ClerkProvider>{children}</ClerkProvider>;

  return (
    <html lang="en">
      <body>{body}</body>
    </html>
  );
}
