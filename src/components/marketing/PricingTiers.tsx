'use client';

import Link from 'next/link';
import { useState } from 'react';
import type { ReactNode } from 'react';

export type PricingTier = {
  name: string;
  tagline: string;
  monthly: number | 'Free' | 'Custom';
  yearly?: number | 'Free' | 'Custom';
  currency?: string;
  badge?: string;
  highlight?: boolean;
  features: string[];
  cta: { label: string; href: string };
};

export type PricingTiersProps = {
  tiers: PricingTier[];
  currency?: string;
  showBillingToggle?: boolean;
  footnote?: ReactNode;
};

export function PricingTiers({
  tiers,
  currency = 'GBP ',
  showBillingToggle = true,
  footnote,
}: PricingTiersProps) {
  const [cycle, setCycle] = useState<'monthly' | 'yearly'>('monthly');

  return (
    <div>
      {showBillingToggle ? (
        <div className="mb-10 flex justify-center">
          <div
            role="tablist"
            aria-label="Billing cycle"
            className="inline-flex items-center rounded-full bg-zinc-100 p-1 ring-1 ring-inset ring-zinc-200"
          >
            {(['monthly', 'yearly'] as const).map((c) => (
              <button
                key={c}
                role="tab"
                aria-selected={cycle === c}
                onClick={() => setCycle(c)}
                className={[
                  'rounded-full px-4 py-1.5 text-sm font-medium transition-all',
                  cycle === c
                    ? 'bg-white text-zinc-900 shadow-sm'
                    : 'text-zinc-500 hover:text-zinc-900',
                ].join(' ')}
              >
                {c === 'monthly' ? 'Monthly' : 'Yearly'}
                {c === 'yearly' ? (
                  <span className="ml-1.5 inline-flex items-center rounded-full bg-emerald-100 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700">
                    -20%
                  </span>
                ) : null}
              </button>
            ))}
          </div>
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {tiers.map((tier) => {
          const price = cycle === 'yearly' && tier.yearly !== undefined ? tier.yearly : tier.monthly;
          const isNumeric = typeof price === 'number';
          return (
            <div
              key={tier.name}
              className={[
                'premium-card-hover relative flex flex-col overflow-hidden rounded-3xl p-8 shadow-sm',
                tier.highlight
                  ? 'mesh-dark text-white ring-1 ring-white/10'
                  : 'border border-zinc-200/80 bg-white text-zinc-900 hover:border-zinc-300/80',
              ].join(' ')}
            >
              {tier.highlight ? (
                <div
                  aria-hidden
                  className="absolute -right-24 -top-20 h-56 w-56 rounded-full bg-white/10 blur-3xl"
                />
              ) : null}
              {tier.badge ? (
                <span
                  className={[
                    'absolute right-6 top-6 inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium',
                    tier.highlight
                      ? 'bg-white/10 text-white ring-1 ring-white/15'
                      : 'bg-zinc-100 text-zinc-700',
                  ].join(' ')}
                >
                  {tier.badge}
                </span>
              ) : null}

              <p
                className={[
                  'relative text-[11px] font-semibold uppercase tracking-[0.18em]',
                  tier.highlight ? 'text-zinc-400' : 'text-zinc-500',
                ].join(' ')}
              >
                {tier.name}
              </p>

              <div className="relative mt-4 flex items-end gap-1">
                {isNumeric ? (
                  <>
                    <span className="pb-1.5 text-xl font-medium">{currency}</span>
                    <span className="text-5xl font-semibold leading-none tracking-tight tabular-nums">
                      {price}
                    </span>
                    <span
                      className={[
                        'pb-1.5 text-sm',
                        tier.highlight ? 'text-zinc-400' : 'text-zinc-500',
                      ].join(' ')}
                    >
                      / {cycle === 'yearly' ? 'mo, billed yearly' : 'month'}
                    </span>
                  </>
                ) : (
                  <span className="text-4xl font-semibold tracking-tight">
                    {price}
                  </span>
                )}
              </div>

              <p
                className={[
                  'relative mt-3 text-sm',
                  tier.highlight ? 'text-zinc-300' : 'text-zinc-500',
                ].join(' ')}
              >
                {tier.tagline}
              </p>

              <ul className="relative mt-6 space-y-2.5">
                {tier.features.map((f) => (
                  <li
                    key={f}
                    className={[
                      'flex items-center gap-2 text-sm',
                      tier.highlight ? 'text-zinc-200' : 'text-zinc-700',
                    ].join(' ')}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2.25}
                      className={[
                        'h-4 w-4 shrink-0',
                        tier.highlight ? 'text-emerald-400' : 'text-emerald-600',
                      ].join(' ')}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>

              <Link
                href={tier.cta.href}
                className={[
                  'relative mt-8 inline-flex w-full items-center justify-center rounded-full px-4 py-2.5 text-sm font-semibold transition-colors',
                  tier.highlight
                    ? 'bg-white text-zinc-900 hover:bg-zinc-100'
                    : 'bg-zinc-900 text-white hover:bg-zinc-800',
                ].join(' ')}
              >
                {tier.cta.label}
              </Link>
            </div>
          );
        })}
      </div>

      {footnote ? (
        <p className="mt-10 text-center text-sm text-zinc-500">{footnote}</p>
      ) : null}
    </div>
  );
}

export default PricingTiers;
