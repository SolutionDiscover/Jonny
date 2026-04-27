'use client';

import Link from 'next/link';
import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from 'react';

export type MegaMenuItem = {
  label: string;
  href: string;
  description?: string;
  badge?: string;
  icon?: ReactNode;
};

export type MegaMenuColumn = {
  heading: string;
  items: MegaMenuItem[];
};

export const DEFAULT_MEGA_MENU: MegaMenuColumn[] = [
  {
    heading: 'Products',
    items: [
      { label: 'Delivery & Takeaway', href: '/products/delivery-takeaway' },
      { label: 'Collection Point', href: '/products/collection-point' },
      { label: 'QR pay at table', href: '/products/qr-pay-at-table' },
      { label: 'Reservation system', href: '/products/reservation-system' },
      { label: 'QR Orders to table', href: '/products/qr-orders-to-table' },
      { label: 'QR online menu', href: '/products/qr-online-menu' },
      { label: 'Menu design builder', href: '/products/menu-design-builder', badge: 'Premium' },
      { label: 'Website builder', href: '/products/website-builder' },
      { label: 'Marketing tools', href: '/products/marketing-tools' },
    ],
  },
  {
    heading: 'Growth',
    items: [
      { label: 'CRM', href: '/products/crm' },
      { label: 'Loyalty system', href: '/products/loyalty-system' },
      { label: 'Reviews', href: '/products/reviews' },
    ],
  },
  {
    heading: 'Venues',
    items: [
      { label: 'Restaurants', href: '/restaurants' },
      { label: 'Cafes', href: '/cafes' },
      { label: 'Bars', href: '/bars' },
      { label: 'Hotels', href: '/hotels' },
    ],
  },
  {
    heading: 'Operators',
    items: [
      { label: 'Ghost kitchens', href: '/ghost-kitchens' },
      { label: 'Chains', href: '/chains' },
      { label: 'Pricing', href: '/pricing' },
    ],
  },
];

type ProductsMegaMenuProps = {
  columns?: MegaMenuColumn[];
  label?: string;
  variant?: 'desktop' | 'mobile';
  className?: string;
};

export function ProductsMegaMenu({
  columns = DEFAULT_MEGA_MENU,
  label = 'Products',
  variant = 'desktop',
  className = '',
}: ProductsMegaMenuProps) {
  if (variant === 'mobile') {
    return (
      <MobileMegaMenu columns={columns} label={label} className={className} />
    );
  }

  return (
    <DesktopMegaMenu columns={columns} label={label} className={className} />
  );
}

function DesktopMegaMenu({
  columns,
  label,
  className,
}: {
  columns: MegaMenuColumn[];
  label: string;
  className: string;
}) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const panelId = useId();

  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (!wrapperRef.current) return;
      if (!wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }

    if (open) document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, [open]);

  useEffect(() => {
    function onKey(e: globalThis.KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false);
    }

    if (open) document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  function scheduleClose() {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpen(false), 120);
  }

  function cancelClose() {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }

  function handleTriggerKey(e: KeyboardEvent<HTMLButtonElement>) {
    if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setOpen(true);
      requestAnimationFrame(() => {
        const panel = document.getElementById(panelId);
        const firstLink = panel?.querySelector<HTMLAnchorElement>('a[href]');
        firstLink?.focus();
      });
    }
  }

  return (
    <div
      ref={wrapperRef}
      className="relative"
      onMouseEnter={() => {
        cancelClose();
        setOpen(true);
      }}
      onMouseLeave={scheduleClose}
    >
      <button
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        onKeyDown={handleTriggerKey}
        className={[
          'inline-flex items-center gap-1 rounded-full px-3 py-1.5',
          'text-sm font-medium text-zinc-700 hover:bg-zinc-100/80 hover:text-zinc-900',
          'transition-colors',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/10 focus-visible:ring-offset-2',
          open ? 'bg-zinc-100 text-zinc-900' : '',
          className,
        ].join(' ')}
      >
        {label}
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          className={[
            'h-3.5 w-3.5 transition-transform duration-200',
            open ? 'rotate-180' : '',
          ].join(' ')}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 9l6 6 6-6" />
        </svg>
      </button>

      <div
        id={panelId}
        role="menu"
        aria-label={label}
        onMouseEnter={cancelClose}
        onMouseLeave={scheduleClose}
        className={[
          'absolute left-1/2 top-[calc(100%+0.5rem)] z-50 -translate-x-1/2',
          'w-[min(92vw,880px)]',
          'origin-top rounded-2xl bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04),0_20px_40px_-12px_rgba(24,24,27,0.18)] ring-1 ring-zinc-900/5',
          'transition-all duration-150 ease-out',
          open
            ? 'pointer-events-auto scale-100 opacity-100'
            : 'pointer-events-none scale-[0.98] opacity-0',
        ].join(' ')}
      >
        <div className="grid grid-cols-1 gap-8 p-6 sm:grid-cols-2 lg:grid-cols-4">
          {columns.map((col) => (
            <div key={col.heading} className="min-w-0">
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                {col.heading}
              </p>
              <ul className="space-y-0.5">
                {col.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      role="menuitem"
                      className="group flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm text-zinc-700 transition-colors hover:bg-zinc-50 hover:text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/10"
                    >
                      {item.icon ? (
                        <span className="inline-flex h-4 w-4 items-center justify-center text-zinc-400 group-hover:text-zinc-600">
                          {item.icon}
                        </span>
                      ) : null}
                      <span className="truncate">{item.label}</span>
                      {item.badge ? (
                        <span className="ml-auto rounded-full bg-zinc-900 px-1.5 py-0.5 text-[10px] font-semibold text-white">
                          {item.badge}
                        </span>
                      ) : null}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between gap-4 rounded-b-2xl border-t border-zinc-100 bg-zinc-50/60 px-6 py-3">
          <p className="text-xs text-zinc-500">
            One platform for every restaurant channel.
          </p>
          <Link
            href="/products/qr-orders-to-table"
            className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-900 transition-colors hover:text-zinc-700"
          >
            Start with QR ordering
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              className="h-3 w-3"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
}

function MobileMegaMenu({
  columns,
  label,
  className,
}: {
  columns: MegaMenuColumn[];
  label: string;
  className: string;
}) {
  const [open, setOpen] = useState(false);
  const [expandedSection, setExpandedSection] = useState<string | null>(
    columns[0]?.heading ?? null
  );
  const rootId = useId();

  return (
    <div className={['w-full', className].join(' ')}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={rootId}
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-800 transition-colors hover:bg-zinc-100"
      >
        <span>{label}</span>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          className={[
            'h-4 w-4 text-zinc-500 transition-transform duration-200',
            open ? 'rotate-180' : '',
          ].join(' ')}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 9l6 6 6-6" />
        </svg>
      </button>

      <div
        id={rootId}
        className={[
          'grid transition-all duration-200 ease-out',
          open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
        ].join(' ')}
      >
        <div className="overflow-hidden">
          <div className="mt-1 space-y-1 border-l border-zinc-200 pl-3">
            {columns.map((col) => {
              const isExpanded = expandedSection === col.heading;
              const sectionId = `${rootId}-${col.heading}`;
              return (
                <div key={col.heading}>
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    aria-controls={sectionId}
                    onClick={() =>
                      setExpandedSection(isExpanded ? null : col.heading)
                    }
                    className="flex w-full items-center justify-between rounded-md px-2 py-2 text-[11px] font-semibold uppercase tracking-wider text-zinc-500 transition-colors hover:bg-zinc-50"
                  >
                    <span>{col.heading}</span>
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      className={[
                        'h-3.5 w-3.5 transition-transform duration-200',
                        isExpanded ? 'rotate-180' : '',
                      ].join(' ')}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 9l6 6 6-6" />
                    </svg>
                  </button>
                  <div
                    id={sectionId}
                    className={[
                      'grid transition-all duration-200 ease-out',
                      isExpanded
                        ? 'grid-rows-[1fr] opacity-100'
                        : 'grid-rows-[0fr] opacity-0',
                    ].join(' ')}
                  >
                    <div className="overflow-hidden">
                      <ul className="space-y-0.5 pb-2">
                        {col.items.map((item) => (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              className="flex items-center gap-2 rounded-md px-2 py-2 text-sm text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-900"
                            >
                              {item.icon ? (
                                <span className="inline-flex h-4 w-4 items-center justify-center text-zinc-400">
                                  {item.icon}
                                </span>
                              ) : null}
                              <span className="truncate">{item.label}</span>
                              {item.badge ? (
                                <span className="ml-auto rounded-full bg-zinc-900 px-1.5 py-0.5 text-[10px] font-semibold text-white">
                                  {item.badge}
                                </span>
                              ) : null}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductsMegaMenu;
