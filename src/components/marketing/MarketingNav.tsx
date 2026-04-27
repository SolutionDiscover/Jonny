'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ProductsMegaMenu } from '@/components/ProductsMegaMenu';

export function MarketingNav() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200/80 bg-white/85 backdrop-blur-md supports-[backdrop-filter]:bg-white/70">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-6">
          {/* Brand */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-zinc-900 to-zinc-700 flex items-center justify-center shadow-sm ring-1 ring-zinc-900/5 transition-transform group-hover:scale-105">
              <span className="text-white text-sm font-bold tracking-tight">
                C
              </span>
            </div>
            <span className="font-semibold text-zinc-900 text-[15px] tracking-tight">
              Choise
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            <ProductsMegaMenu variant="desktop" />
            <Link
              href="/pricing"
              className="rounded-full px-3 py-1.5 text-sm font-medium text-zinc-700 hover:text-zinc-900 hover:bg-zinc-100/80 transition-colors"
            >
              Pricing
            </Link>
            <Link
              href="/restaurants"
              className="rounded-full px-3 py-1.5 text-sm font-medium text-zinc-700 hover:text-zinc-900 hover:bg-zinc-100/80 transition-colors"
            >
              Restaurants
            </Link>
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-2">
            <Link
              href="/sign-in"
              className="hidden sm:inline-flex rounded-full px-3 py-1.5 text-sm font-medium text-zinc-700 hover:text-zinc-900 hover:bg-zinc-100/80 transition-colors"
            >
              Sign in
            </Link>
            <Link
              href="/sign-up"
              className="hidden sm:inline-flex items-center rounded-full bg-zinc-900 px-3.5 py-1.5 text-sm font-semibold text-white shadow-sm hover:bg-zinc-800 transition-colors"
            >
              Get started
            </Link>
            <button
              type="button"
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((v) => !v)}
              className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-lg text-zinc-700 hover:bg-zinc-100"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                className="h-5 w-5"
              >
                {mobileOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 6l12 12M18 6L6 18"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile panel */}
        {mobileOpen ? (
          <div className="md:hidden border-t border-zinc-200 py-3">
            <ProductsMegaMenu variant="mobile" />
            <div className="mt-2 space-y-1 border-l border-zinc-200 pl-3">
              <Link
                href="/pricing"
                className="block rounded-md px-2 py-2 text-sm text-zinc-800 hover:bg-zinc-100"
              >
                Pricing
              </Link>
              <Link
                href="/restaurants"
                className="block rounded-md px-2 py-2 text-sm text-zinc-800 hover:bg-zinc-100"
              >
                Restaurants
              </Link>
            </div>
            <div className="mt-3 flex gap-2">
              <Link
                href="/sign-in"
                className="flex-1 rounded-full border border-zinc-200 px-3.5 py-2 text-center text-sm font-medium text-zinc-700 hover:bg-zinc-50"
              >
                Sign in
              </Link>
              <Link
                href="/sign-up"
                className="flex-1 rounded-full bg-zinc-900 px-3.5 py-2 text-center text-sm font-semibold text-white hover:bg-zinc-800"
              >
                Get started
              </Link>
            </div>
          </div>
        ) : null}
      </div>
    </header>
  );
}

export default MarketingNav;
