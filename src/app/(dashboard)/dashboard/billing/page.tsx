'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { PLANS } from '@/lib/plans';

interface Subscription {
  id: string;
  plan: string;
  status: string;
  currentPeriodEnd: string;
  cancelAtPeriodEnd: boolean;
}

const PLAN_HIGHLIGHTS: Record<string, { color: string; badge?: string }> = {
  starter: { color: 'border-zinc-200' },
  pro: { color: 'border-indigo-300 ring-1 ring-indigo-200', badge: 'Most popular' },
};

function BillingContent() {
  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState<{ text: string; ok: boolean } | null>(null);
  const [includeOnboarding, setIncludeOnboarding] = useState(false);
  const [checkingOut, setCheckingOut] = useState<string | null>(null);
  const searchParams = useSearchParams();

  useEffect(() => {
    fetch('/api/billing/subscription')
      .then(r => r.ok ? r.json() : null)
      .then(setSubscription)
      .catch(() => {})
      .finally(() => setLoading(false));

    if (searchParams.get('success')) setMessage({ text: 'Payment successful! Your plan is now active.', ok: true });
    if (searchParams.get('canceled')) setMessage({ text: 'Checkout was cancelled. No charge was made.', ok: false });
  }, [searchParams]);

  const checkout = async (planType: string) => {
    setCheckingOut(planType);
    setMessage(null);
    try {
      const res = await fetch('/api/billing/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ planType, includeOnboardingFee: includeOnboarding }),
      });
      if (res.ok) {
        const { url } = await res.json();
        window.location.href = url;
      } else {
        const body = await res.json().catch(() => ({}));
        setMessage({ text: body?.error || 'Checkout could not be started.', ok: false });
      }
    } catch {
      setMessage({ text: 'Checkout could not be started. Please check Stripe configuration.', ok: false });
    }
    finally { setCheckingOut(null); }
  };

  const managePortal = async () => {
    setMessage(null);
    try {
      const res = await fetch('/api/billing/portal', { method: 'POST' });
      if (res.ok) {
        const { url } = await res.json();
        window.location.href = url;
      } else {
        const body = await res.json().catch(() => ({}));
        setMessage({ text: body?.error || 'Billing portal could not be opened.', ok: false });
      }
    } catch {
      setMessage({ text: 'Billing portal could not be opened.', ok: false });
    }
  };

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-8 w-32 bg-zinc-200 rounded" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[0,1].map(i => <div key={i} className="h-64 bg-zinc-200 rounded-xl" />)}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">Billing</h1>
        <p className="mt-1 text-sm text-zinc-500">Manage your subscription and plan</p>
      </div>

      {message && (
        <div className={`rounded-xl border px-4 py-3 text-sm font-medium ${message.ok ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 'bg-amber-50 border-amber-200 text-amber-800'}`}>
          {message.text}
        </div>
      )}

      {subscription ? (
        <div className="space-y-6">
          <div className="bg-white rounded-xl border border-zinc-200 p-6">
            <div className="flex items-start justify-between mb-6">
              <div>
                <p className="text-xs font-medium text-zinc-500 uppercase tracking-wide mb-1">Current plan</p>
                <p className="text-2xl font-bold text-zinc-900 capitalize">{subscription.plan}</p>
              </div>
              <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ring-1 ring-inset ${
                subscription.status === 'active' ? 'bg-emerald-50 text-emerald-700 ring-emerald-200' : 'bg-amber-50 text-amber-700 ring-amber-200'
              }`}>
                {subscription.status === 'active' ? '● Active' : subscription.status}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-4 pb-6 border-b border-zinc-100">
              <div>
                <p className="text-xs text-zinc-400">Next billing</p>
                <p className="text-sm font-medium text-zinc-900 mt-0.5">
                  {new Date(subscription.currentPeriodEnd).toLocaleDateString('en-GB', { dateStyle: 'medium' })}
                </p>
              </div>
              <div>
                <p className="text-xs text-zinc-400">Auto-renewal</p>
                <p className={`text-sm font-medium mt-0.5 ${subscription.cancelAtPeriodEnd ? 'text-amber-600' : 'text-zinc-900'}`}>
                  {subscription.cancelAtPeriodEnd ? 'Cancels at period end' : 'Active'}
                </p>
              </div>
            </div>
            <div className="pt-4">
              <button
                onClick={managePortal}
                className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-zinc-800 transition-colors"
              >
                Manage billing
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="rounded-xl bg-zinc-50 border border-zinc-200 px-5 py-4">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 h-5 w-5 rounded-full bg-indigo-600 flex items-center justify-center shrink-0">
                <svg className="h-3 w-3 text-white" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-semibold text-zinc-900">14-day free trial included</p>
                <p className="text-xs text-zinc-500 mt-0.5">Start with any plan — no charge until trial ends. Cancel anytime.</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {Object.entries(PLANS).map(([key, plan]) => {
              const highlight = PLAN_HIGHLIGHTS[key] ?? { color: 'border-zinc-200' };
              return (
                <div key={key} className={`bg-white rounded-xl border-2 ${highlight.color} p-6 relative`}>
                  {highlight.badge && (
                    <div className="absolute -top-3 left-6">
                      <span className="inline-flex items-center rounded-full bg-indigo-600 px-3 py-1 text-xs font-semibold text-white">
                        {highlight.badge}
                      </span>
                    </div>
                  )}

                  <div className="mb-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-1">{plan.name}</p>
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-bold tracking-tight text-zinc-900">£{(plan.price / 100).toFixed(0)}</span>
                      <span className="text-sm text-zinc-400">/month</span>
                    </div>
                  </div>

                  <ul className="space-y-2.5 mb-6">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2.5 text-sm text-zinc-600">
                        <svg className="h-4 w-4 text-emerald-500 shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={() => checkout(key)}
                    disabled={!!checkingOut}
                    className={`w-full rounded-lg py-2.5 text-sm font-semibold transition-colors disabled:opacity-50 ${
                      key === 'pro'
                        ? 'bg-indigo-600 text-white hover:bg-indigo-700'
                        : 'bg-zinc-900 text-white hover:bg-zinc-800'
                    }`}
                  >
                    {checkingOut === key ? 'Redirecting…' : 'Start free trial'}
                  </button>
                </div>
              );
            })}
          </div>

          <div className="rounded-xl border border-zinc-200 bg-white p-5">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={includeOnboarding}
                onChange={e => setIncludeOnboarding(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-zinc-300 text-indigo-600 focus:ring-indigo-500"
              />
              <div>
                <p className="text-sm font-medium text-zinc-900">Add priority onboarding — £50 one-time</p>
                <p className="text-xs text-zinc-400 mt-0.5">Dedicated setup call, menu configuration, and staff training session included.</p>
              </div>
            </label>
          </div>
        </div>
      )}
    </div>
  );
}

export default function BillingPage() {
  return (
    <Suspense fallback={<div className="h-64 animate-pulse bg-zinc-100 rounded-xl" />}>
      <BillingContent />
    </Suspense>
  );
}
