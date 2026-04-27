import type { MetadataRoute } from 'next';

const siteUrl = process.env.NEXT_PUBLIC_APP_URL ?? 'https://choise.app';

const routes = [
  '',
  '/pricing',
  '/restaurants',
  '/cafes',
  '/bars',
  '/hotels',
  '/ghost-kitchens',
  '/chains',
  '/products/qr-online-menu',
  '/products/qr-orders-to-table',
  '/products/qr-pay-at-table',
  '/products/delivery-takeaway',
  '/products/reservation-system',
  '/products/collection-point',
  '/products/crm',
  '/products/loyalty-system',
  '/products/reviews',
  '/products/marketing-tools',
  '/products/website-builder',
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '' ? 'weekly' : 'monthly',
    priority: route === '' ? 1 : route === '/pricing' ? 0.9 : 0.7,
  }));
}
