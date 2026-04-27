'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const links = [
  { href: '/dashboard', label: 'Overview', exact: true },
  { href: '/dashboard/menu', label: 'Menu' },
  { href: '/dashboard/design', label: 'Design' },
  { href: '/dashboard/tables', label: 'Tables' },
  { href: '/dashboard/orders', label: 'Orders' },
  { href: '/dashboard/analytics', label: 'Analytics' },
  { href: '/dashboard/billing', label: 'Billing' },
];

export function NavLinks() {
  const pathname = usePathname();

  return (
    <nav className="hidden md:flex items-center gap-0.5">
      {links.map((link) => {
        const active = link.exact
          ? pathname === link.href
          : pathname.startsWith(link.href);

        return (
          <Link
            key={link.href}
            href={link.href}
            className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
              active
                ? 'bg-zinc-100 text-zinc-900'
                : 'text-zinc-500 hover:text-zinc-900 hover:bg-zinc-50'
            }`}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
