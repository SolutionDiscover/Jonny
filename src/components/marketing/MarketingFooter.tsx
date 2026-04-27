import Link from 'next/link';

const COLS = [
  {
    heading: 'Products',
    links: [
      { label: 'QR online menu', href: '/products/qr-online-menu' },
      { label: 'QR Orders to table', href: '/products/qr-orders-to-table' },
      { label: 'QR pay at table', href: '/products/qr-pay-at-table' },
      { label: 'Delivery & Takeaway', href: '/products/delivery-takeaway' },
      { label: 'Reservations', href: '/products/reservation-system' },
      { label: 'Website builder', href: '/products/website-builder' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'Pricing', href: '/pricing' },
      { label: 'Restaurants', href: '/restaurants' },
      { label: 'Cafes', href: '/cafes' },
      { label: 'Bars', href: '/bars' },
      { label: 'Hotels', href: '/hotels' },
      { label: 'Chains', href: '/chains' },
    ],
  },
  {
    heading: 'Start',
    links: [
      { label: 'Start free trial', href: '/sign-up' },
      { label: 'Sign in', href: '/sign-in' },
      { label: 'View pricing', href: '/pricing' },
    ],
  },
];

export function MarketingFooter() {
  return (
    <footer className="border-t border-zinc-200 bg-zinc-50">
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-8">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-5">
          <div className="col-span-2 lg:col-span-2">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-zinc-900 to-zinc-700 shadow-sm ring-1 ring-zinc-900/5">
                <span className="text-sm font-bold tracking-tight text-white">
                  C
                </span>
              </div>
              <span className="text-[15px] font-semibold tracking-tight text-zinc-900">
                Choise
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-zinc-500">
              One platform to run your restaurant - orders, payments, delivery
              and loyalty.
            </p>
          </div>

          {COLS.map((col) => (
            <div key={col.heading}>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500">
                {col.heading}
              </p>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-sm text-zinc-600 transition-colors hover:text-zinc-900"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-zinc-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-zinc-500">
            (c) {new Date().getFullYear()} Choise. All rights reserved.
          </p>
          <p className="text-xs text-zinc-400">
            Made for restaurants, cafes, and bars.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default MarketingFooter;
