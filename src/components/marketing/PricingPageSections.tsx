import Link from 'next/link';
import { PricingTiers, type PricingTier } from '@/components/marketing/PricingTiers';
import { SectionHeader } from '@/components/marketing/SectionHeader';
import {
  ComparisonSection,
  IntegrationsSection,
  KpiProofSection,
  PremiumCtaBlock,
} from '@/components/marketing/PremiumMarketingSections';

export const pricingTiers: PricingTier[] = [
  {
    name: 'Starter',
    tagline: 'For new venues going digital without heavy setup.',
    monthly: 'Free',
    yearly: 'Free',
    features: [
      'QR online menu',
      'Up to 20 tables',
      'Basic analytics',
      'Menu updates anytime',
      'Community support',
    ],
    cta: { label: 'Start free', href: '/sign-up' },
  },
  {
    name: 'Growth',
    tagline: 'For busy venues ready to unify ordering, payments, and guests.',
    monthly: 49,
    yearly: 39,
    badge: 'Most popular',
    highlight: true,
    features: [
      'Unlimited tables',
      'QR orders to table',
      'QR pay at table',
      'Delivery and takeaway',
      'Reservations and deposits',
      'Priority support',
    ],
    cta: { label: 'Start 14-day trial', href: '/sign-up' },
  },
  {
    name: 'Scale',
    tagline: 'For groups, hotels, and multi-location operators.',
    monthly: 'Custom',
    yearly: 'Custom',
    features: [
      'Everything in Growth',
      'Multi-location controls',
      'CRM and loyalty',
      'Marketing automations',
      'Custom integrations',
      'Dedicated success manager',
    ],
    cta: { label: 'Start enterprise setup', href: '/sign-up' },
  },
];

const ADD_ONS = [
  {
    name: 'Website builder',
    description: 'A branded site with menus, bookings, ordering, SEO, and analytics.',
    href: '/products/website-builder',
  },
  {
    name: 'Loyalty and CRM',
    description: 'Guest profiles, segments, rewards, wallet passes, and win-back flows.',
    href: '/products/loyalty-system',
  },
  {
    name: 'Marketing tools',
    description: 'Email, SMS, vouchers, automations, audiences, and attribution.',
    href: '/products/marketing-tools',
  },
];

const QUESTIONS = [
  {
    q: 'Can I change plans later?',
    a: 'Yes. You can move between plans as your venue grows, and Scale plans can be tailored by location.',
  },
  {
    q: 'Is there a setup fee?',
    a: 'No setup fee for Starter or Growth. Scale onboarding depends on locations and integration scope.',
  },
  {
    q: 'Do you charge commission on orders?',
    a: 'No. Choise is subscription-based, so direct orders stay yours.',
  },
  {
    q: 'What happens after the trial?',
    a: 'You keep your setup, choose a plan, and continue without re-entering menus or venue details.',
  },
];

const PROOF_POINTS = [
  'No marketplace commission',
  '14-day Growth trial',
  'Cancel anytime',
];

export function PricingHero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(99,102,241,0.15),transparent_60%),radial-gradient(ellipse_60%_50%_at_90%_110%,rgba(16,185,129,0.12),transparent_60%)]"
      />
      <div className="relative mx-auto max-w-7xl px-6 pb-14 pt-20 lg:px-8 lg:pb-18 lg:pt-24">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500">
            Pricing
          </p>
          <h1 className="text-5xl font-semibold tracking-tight leading-[1.02] text-zinc-900 sm:text-6xl lg:text-7xl">
            Start lean.
            <br /> Scale when it matters.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-zinc-600 sm:text-xl">
            Transparent plans for modern hospitality teams. No marketplace commission,
            no hardware lock-in, no contracts for Starter or Growth.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            {PROOF_POINTS.map((point) => (
              <span
                key={point}
                className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-600 shadow-sm"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                {point}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function PricingPlansSection() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-14 lg:px-8 lg:py-20">
      <PricingTiers
        tiers={pricingTiers}
        currency="GBP "
        footnote="Yearly billing saves 20%. Payment processing fees are billed by your chosen provider."
      />
    </section>
  );
}

export function PricingComparisonSection() {
  return (
    <>
      <KpiProofSection />
      <ComparisonSection />
      <IntegrationsSection />
    </>
  );
}

export function PricingAddOnsSection() {
  return (
    <section className="border-y border-zinc-200 bg-zinc-50">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
        <SectionHeader
          eyebrow="Add-ons"
          title="Extend the platform when your venue is ready."
          description="Keep the core plan simple, then add deeper guest growth and brand tools as your operation matures."
        />
        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
          {ADD_ONS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group rounded-2xl border border-zinc-200/80 bg-white p-6 shadow-sm transition-all hover:border-zinc-300/80 hover:shadow-md"
            >
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-900 text-white ring-1 ring-zinc-900/5 shadow-sm">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.75}
                  className="h-5 w-5"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 5v14M5 12h14" />
                </svg>
              </div>
              <h2 className="mt-5 text-base font-semibold tracking-tight text-zinc-900">
                {item.name}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-zinc-500">
                {item.description}
              </p>
              <span className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-zinc-900 transition-colors group-hover:text-zinc-700">
                Explore
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  className="h-3 w-3 transition-transform group-hover:translate-x-0.5"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PricingFaqSection() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
        <SectionHeader
          align="left"
          eyebrow="FAQ"
          title="Simple answers before you choose."
          description="Most teams start with Growth and add deeper guest tools once direct revenue is moving."
        />
        <dl className="divide-y divide-zinc-200 rounded-2xl border border-zinc-200/80 bg-white shadow-sm">
          {QUESTIONS.map((item) => (
            <div key={item.q} className="px-6 py-5">
              <dt className="text-sm font-semibold text-zinc-900">{item.q}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-zinc-500">
                {item.a}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function PricingCtaSection() {
  return (
    <section className="mx-auto max-w-7xl px-6 pb-20 lg:px-8 lg:pb-28">
      <PremiumCtaBlock
        title="Start with the plan that matches today. Expand when the venue is ready."
        description="Choise keeps the commercial model clear while giving restaurant teams room to grow into direct ordering, payments, loyalty, marketing, and multi-location control."
        primaryLabel="Start free trial"
        secondaryLabel="Talk to sales"
        secondaryHref="/sign-up"
        showQualification
      />
    </section>
  );
}
