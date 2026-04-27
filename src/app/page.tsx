import Link from 'next/link';
import type { Metadata } from 'next';
import { MarketingNav } from '@/components/marketing/MarketingNav';
import { MarketingFooter } from '@/components/marketing/MarketingFooter';
import { ProductFeatureSection } from '@/components/marketing/ProductFeatureSection';
import { SectionHeader } from '@/components/marketing/SectionHeader';
import { IndustryCard } from '@/components/marketing/IndustryCard';
import {
  ComparisonSection,
  HeroProductVisual,
  IntegrationsSection,
  KpiProofSection,
  OperatingSystemSection,
  PremiumCtaBlock,
} from '@/components/marketing/PremiumMarketingSections';

export const metadata: Metadata = {
  title: 'Restaurant ordering, payments, and guest growth',
  description:
    'Run QR ordering, pay-at-table, delivery, reservations, loyalty, and restaurant marketing from one premium hospitality platform.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Choise | Restaurant ordering, payments, and guest growth',
    description:
      'A premium operating platform for modern restaurants, cafes, bars, hotels, ghost kitchens, and chains.',
    url: '/',
  },
};

const PRODUCTS = [
  {
    title: 'QR online menu',
    description:
      'Instantly accessible digital menu, updated in real time across every table.',
    href: '/products/qr-online-menu',
  },
  {
    title: 'Menu design builder',
    description:
      'Turn generic QR ordering into a branded guest experience.',
    href: '/products/menu-design-builder',
  },
  {
    title: 'QR Orders to table',
    description:
      'Guests scan, order, and the kitchen sees it before the water is poured.',
    href: '/products/qr-orders-to-table',
  },
  {
    title: 'QR pay at table',
    description:
      'Split the bill, tip, and leave without waiting for the card machine.',
    href: '/products/qr-pay-at-table',
  },
  {
    title: 'Delivery and Takeaway',
    description:
      'Your own branded delivery channel with zero commission to marketplaces.',
    href: '/products/delivery-takeaway',
  },
  {
    title: 'Reservations',
    description:
      'Modern booking flow with floor plan, deposits, and no-show protection.',
    href: '/products/reservation-system',
  },
  {
    title: 'Website builder',
    description:
      'Launch a fast, mobile-first restaurant site in minutes, not months.',
    href: '/products/website-builder',
  },
];

const HERO_METRICS = [
  { value: '18%', label: 'avg. ticket lift' },
  { value: '9 min', label: 'faster table turns' },
  { value: '0%', label: 'marketplace commission' },
];

const INDUSTRIES = [
  {
    title: 'Restaurants',
    description:
      'Full-service venues with table ordering, payments, and reservations.',
    href: '/restaurants',
    accent: 'indigo' as const,
  },
  {
    title: 'Cafes and bakeries',
    description:
      'Morning rush? Skip the queue with QR orders and collection flows.',
    href: '/cafes',
    accent: 'amber' as const,
  },
  {
    title: 'Bars and pubs',
    description:
      'Tab clarity, event demand, and pay-at-table for busy nights.',
    href: '/bars',
    accent: 'rose' as const,
  },
  {
    title: 'Hotels',
    description:
      'Room service, all-day dining, and unified reporting for every outlet.',
    href: '/hotels',
    accent: 'emerald' as const,
  },
  {
    title: 'Ghost kitchens',
    description:
      'Delivery-first operations with multi-brand menus and smart dispatch.',
    href: '/ghost-kitchens',
    accent: 'sky' as const,
  },
  {
    title: 'Chains',
    description:
      'Multi-location control with local menus, reporting, and guest growth.',
    href: '/chains',
    accent: 'zinc' as const,
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-zinc-900 antialiased">
      <MarketingNav />

      <section className="mesh-light relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-90"
        />
        <HeroProductVisual />
        <div className="reveal-on-scroll relative mx-auto max-w-7xl px-6 pb-24 pt-20 lg:px-8 lg:pb-36 lg:pt-28">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-1 text-xs font-medium text-zinc-600 ring-1 ring-zinc-200 backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              New: reservations + deposits are live
            </div>
            <h1 className="mt-6 max-w-4xl text-5xl font-semibold leading-[0.98] tracking-tight text-zinc-900 sm:text-6xl lg:text-7xl">
              The restaurant stack that feels like one product.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-600 sm:text-xl">
              Choise unifies QR ordering, pay-at-table, delivery, reservations,
              loyalty, reviews, and guest marketing into a premium operating
              layer for modern hospitality teams.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Link
                href="/sign-up"
                className="inline-flex items-center gap-1.5 rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-zinc-800"
              >
                Start free trial
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  className="h-4 w-4"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 12h14M13 5l7 7-7 7"
                  />
                </svg>
              </Link>
              <Link
                href="/pricing"
                className="inline-flex items-center rounded-full border border-zinc-200 bg-white px-5 py-2.5 text-sm font-semibold text-zinc-700 shadow-sm transition-colors hover:bg-zinc-50"
              >
                See pricing
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-zinc-500">
              {['No setup fee', 'Cancel anytime', 'Direct guest data'].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-zinc-900" />
                  {item}
                </div>
              ))}
            </div>

            <div className="mt-12 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3">
              {HERO_METRICS.map((metric) => (
                <div
                  key={metric.label}
                  className="premium-card-hover rounded-2xl border border-zinc-200/80 bg-white/80 p-4 shadow-sm backdrop-blur"
                >
                  <p className="text-2xl font-semibold tracking-tight text-zinc-900 tabular-nums">
                    {metric.value}
                  </p>
                  <p className="mt-1 text-xs leading-snug text-zinc-500">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <OperatingSystemSection />

      <KpiProofSection />

      <DesignBuilderMarketingSection />

      <section className="reveal-on-scroll relative mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
        <SectionHeader
          eyebrow="Platform"
          title="One platform. Every channel."
          description="Replace the patchwork of apps running your venue with one coherent system designed around the whole guest relationship."
        />
        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map((p) => (
            <Link
              key={p.href}
              href={p.href}
              className="premium-card-hover group relative flex flex-col rounded-2xl border border-zinc-200/80 bg-white p-6 shadow-sm hover:border-zinc-300/80"
            >
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-900 text-white shadow-sm ring-1 ring-zinc-900/5">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.75}
                  className="h-5 w-5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 6h16M4 12h16M4 18h10"
                  />
                </svg>
              </div>
              <h3 className="mt-5 text-base font-semibold tracking-tight text-zinc-900">
                {p.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-zinc-500">
                {p.description}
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
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 12h14M13 5l7 7-7 7"
                  />
                </svg>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl space-y-6 px-6 pb-20 lg:px-8 lg:pb-28">
        <ProductFeatureSection
          eyebrow="QR Orders to table"
          title={
            <>
              Turn every table into
              <br /> a self-serve checkout.
            </>
          }
          description="Guests scan a QR code, browse your menu, and send orders straight to the kitchen. No app download, no waiting."
          bullets={[
            {
              title: 'Ticket-to-kitchen in seconds',
              description:
                'Items route to the correct station the moment the order is placed.',
            },
            {
              title: 'Upsell on autopilot',
              description:
                'Smart modifiers and recommendations lift average ticket size.',
            },
            {
              title: 'Works on every device',
              description: 'Progressive web app with fast, offline-tolerant flows.',
            },
            {
              title: 'Branded, not generic',
              description: 'Your colors, logo, typography, and direct guest data.',
            },
          ]}
          ctaLabel="Explore QR ordering"
          ctaHref="/products/qr-orders-to-table"
          accent="indigo"
          mediaSide="right"
        />
        <ProductFeatureSection
          eyebrow="QR pay at table"
          title={
            <>
              Checkout faster than
              <br /> your staff can walk.
            </>
          }
          description="One scan to pay, split, or tip. Tables turn faster and staff spend time on service, not chasing card machines."
          bullets={[
            { title: 'Split any way', description: 'By item, by seat, or evenly.' },
            { title: 'Apple Pay and Google Pay', description: 'One-tap checkout.' },
            { title: 'Smart tipping', description: 'Configurable tip presets.' },
            {
              title: 'Reconciliation-ready',
              description: 'Every payment links back to a table and shift.',
            },
          ]}
          ctaLabel="Explore QR pay"
          ctaHref="/products/qr-pay-at-table"
          accent="emerald"
          mediaSide="left"
        />
        <ProductFeatureSection
          eyebrow="Delivery and Takeaway"
          title={
            <>
              Own your delivery.
              <br /> Keep the margin.
            </>
          }
          description="A branded delivery channel that plugs into your kitchen and couriers. Zero marketplace commission, full customer ownership."
          bullets={[
            {
              title: 'Direct to your kitchen',
              description: 'Orders print automatically on the KDS.',
            },
            {
              title: 'Courier-ready',
              description: 'Dispatch through your fleet or integrated providers.',
            },
            {
              title: 'Keep the customer',
              description: 'Email, phone, and order history stay yours.',
            },
            {
              title: 'Scheduled orders',
              description: 'Pre-orders, time slots, and capacity windows.',
            },
          ]}
          ctaLabel="Explore delivery"
          ctaHref="/products/delivery-takeaway"
          accent="rose"
          mediaSide="right"
        />
      </section>

      <ComparisonSection />

      <IntegrationsSection />

      <section className="reveal-on-scroll relative border-y border-zinc-200 bg-zinc-50">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
          <SectionHeader
            eyebrow="Industries"
            title="Built for every kind of kitchen."
            description="Whether you are a single cafe or a group of 40 venues, Choise adapts to how you actually operate."
          />
          <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES.map((i) => (
              <IndustryCard
                key={i.title}
                title={i.title}
                description={i.description}
                href={i.href}
                accent={i.accent}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="reveal-on-scroll mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
        <SectionHeader
          eyebrow="Pricing"
          title="Clear plans for every stage of growth."
          description="Start with the digital basics, then expand into direct revenue, guest data, and multi-location control."
        />
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {[
            {
              name: 'Starter',
              price: 'Free',
              tagline: 'For new venues finding their feet.',
              features: [
                'QR online menu',
                'Up to 20 tables',
                'Basic analytics',
                'Community support',
              ],
              cta: 'Start free',
              href: '/sign-up',
              highlight: false,
            },
            {
              name: 'Growth',
              price: 'GBP 49',
              period: '/ month',
              tagline: 'For venues ready to scale service.',
              features: [
                'QR orders and pay at table',
                'Unlimited tables',
                'Delivery and takeaway',
                'Priority support',
              ],
              cta: 'Start 14-day trial',
              href: '/sign-up',
              highlight: true,
            },
            {
              name: 'Scale',
              price: 'Custom',
              tagline: 'For groups and multi-location operators.',
              features: [
                'Everything in Growth',
                'Multi-location',
                'Dedicated success manager',
                'Custom integrations',
              ],
              cta: 'Start enterprise setup',
              href: '/sign-up',
              highlight: false,
            },
          ].map((tier) => (
            <div
              key={tier.name}
              className={[
                'premium-card-hover relative flex flex-col rounded-3xl p-8 shadow-sm',
                tier.highlight
                  ? 'mesh-dark text-white ring-1 ring-white/10'
                  : 'border border-zinc-200/80 bg-white text-zinc-900 hover:border-zinc-300/80',
              ].join(' ')}
            >
              {tier.highlight ? (
                <span className="absolute right-6 top-6 inline-flex items-center rounded-full bg-white/10 px-2 py-0.5 text-[11px] font-medium text-white ring-1 ring-white/15">
                  Most popular
                </span>
              ) : null}
              <p
                className={[
                  'text-[11px] font-semibold uppercase tracking-[0.18em]',
                  tier.highlight ? 'text-zinc-400' : 'text-zinc-500',
                ].join(' ')}
              >
                {tier.name}
              </p>
              <div className="mt-4 flex items-end gap-1">
                <span className="text-4xl font-semibold tracking-tight">
                  {tier.price}
                </span>
                {tier.period ? (
                  <span
                    className={[
                      'pb-1 text-sm',
                      tier.highlight ? 'text-zinc-400' : 'text-zinc-500',
                    ].join(' ')}
                  >
                    {tier.period}
                  </span>
                ) : null}
              </div>
              <p
                className={[
                  'mt-2 text-sm',
                  tier.highlight ? 'text-zinc-300' : 'text-zinc-500',
                ].join(' ')}
              >
                {tier.tagline}
              </p>
              <ul className="mt-6 space-y-2.5">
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
                        'h-4 w-4',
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
                href={tier.href}
                className={[
                  'mt-8 inline-flex w-full items-center justify-center rounded-full px-4 py-2.5 text-sm font-semibold transition-colors',
                  tier.highlight
                    ? 'bg-white text-zinc-900 hover:bg-zinc-100'
                    : 'bg-zinc-900 text-white hover:bg-zinc-800',
                ].join(' ')}
              >
                {tier.cta}
              </Link>
            </div>
          ))}
        </div>
        <p className="mt-10 text-center text-sm text-zinc-500">
          All plans include unlimited menu updates and 99.9% uptime SLA.{' '}
          <Link href="/pricing" className="font-semibold text-zinc-900 hover:text-zinc-700">
            Compare plans
          </Link>
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20 lg:px-8 lg:pb-28">
        <PremiumCtaBlock
          title="Give your venue a sharper digital spine."
          description="Launch a premium guest experience and a cleaner operator workflow without another collection of disconnected restaurant apps."
          secondaryHref="/pricing"
          secondaryLabel="Compare plans"
          showQualification
        />
      </section>

      <MarketingFooter />
    </div>
  );
}

function DesignBuilderMarketingSection() {
  return (
    <section className="reveal-on-scroll mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500">
            Menu design builder
          </p>
          <h2 className="mt-3 max-w-2xl text-4xl font-semibold leading-[1.03] tracking-tight text-zinc-900 sm:text-5xl">
            Sell the experience before guests add the first item.
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-600">
            The menu design builder turns QR ordering from a plain utility page into a branded selling surface. Operators choose a curated look, add brand details, preview safely, and publish to the live guest flow.
          </p>
          <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {[
              ['Standard templates', 'Included looks for fast, polished restaurant branding.'],
              ['Premium-ready looks', 'More art-directed styles that create a clear upgrade story.'],
              ['Draft-safe publishing', 'Preview changes privately before guests see the new experience.'],
              ['Checkout consistency', 'Carry the brand from menu browsing through order confirmation.'],
            ].map(([title, copy]) => (
              <div key={title} className="border border-zinc-200 bg-white p-4 shadow-sm">
                <p className="text-sm font-semibold text-zinc-900">{title}</p>
                <p className="mt-1 text-sm leading-relaxed text-zinc-500">{copy}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/products/menu-design-builder"
              className="inline-flex items-center rounded-lg bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-zinc-800"
            >
              See the design builder
            </Link>
            <Link
              href="/pricing"
              className="inline-flex items-center rounded-lg border border-zinc-200 bg-white px-5 py-2.5 text-sm font-semibold text-zinc-700 transition-colors hover:bg-zinc-50"
            >
              Compare plans
            </Link>
            <Link
              href="/sign-up"
              className="inline-flex items-center rounded-lg px-5 py-2.5 text-sm font-semibold text-zinc-700 transition-colors hover:bg-zinc-50"
            >
              Start free trial
            </Link>
          </div>
        </div>

        <div className="relative">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <BeforeAfterMenuCard
              label="Before"
              title="Anonymous menu page"
              copy="Guests see a plain list, weak brand memory, and little confidence at the moment they order."
              tone="muted"
            />
            <BeforeAfterMenuCard
              label="After"
              title="Branded ordering journey"
              copy="The venue identity carries through the header, menu cards, order review, checkout, and confirmation."
              tone="branded"
            />
          </div>
          <div className="mt-4 border border-zinc-200 bg-zinc-950 p-4 text-white shadow-sm">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-[0.85fr_1.15fr] sm:items-center">
              <div
                role="img"
                aria-label="Restaurant dining room prepared for service"
                className="h-44 w-full bg-cover bg-center"
                style={{
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=900&q=80')",
                }}
              />
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/50">
                  Template-first, never chaotic
                </p>
                <p className="mt-3 text-2xl font-semibold leading-tight tracking-tight">
                  Six curated looks create a clear standard-to-premium sales path.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                  Standard templates make every QR menu feel credible. Premium-ready looks add stronger art direction for venues that want a more distinctive brand moment.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function BeforeAfterMenuCard({
  label,
  title,
  copy,
  tone,
}: {
  label: string;
  title: string;
  copy: string;
  tone: 'muted' | 'branded';
}) {
  const branded = tone === 'branded';
  return (
    <div className={`border p-4 shadow-sm ${branded ? 'border-zinc-900 bg-[#fbf7ef]' : 'border-zinc-200 bg-white'}`}>
      <p className={`text-[11px] font-semibold uppercase tracking-[0.18em] ${branded ? 'text-red-700' : 'text-zinc-400'}`}>
        {label}
      </p>
      <div className={`mt-4 overflow-hidden border ${branded ? 'border-red-900/20 bg-white' : 'border-zinc-200 bg-zinc-50'}`}>
        <div className={`p-4 ${branded ? 'bg-zinc-950 text-white' : 'bg-zinc-100 text-zinc-900'}`}>
          <div className="flex items-center justify-between">
            <span className={`h-8 w-8 ${branded ? 'bg-red-700' : 'bg-zinc-300'}`} />
            <span className={`h-5 w-16 ${branded ? 'bg-white/20' : 'bg-zinc-300'}`} />
          </div>
          <p className="mt-6 text-lg font-semibold tracking-tight">{title}</p>
          <p className={`mt-1 text-xs leading-relaxed ${branded ? 'text-zinc-300' : 'text-zinc-500'}`}>{copy}</p>
        </div>
        <div className="space-y-2 p-3">
          {['Seasonal plate', 'House favourite', 'Dessert'].map((item, index) => (
            <div key={item} className={`border p-3 ${branded ? 'border-zinc-200 bg-white' : 'border-zinc-200 bg-white'}`}>
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-zinc-900">{item}</p>
                  <div className={`mt-2 h-1.5 rounded-full ${branded ? 'bg-red-100' : 'bg-zinc-200'}`} style={{ width: `${68 - index * 12}%` }} />
                </div>
                <span className={`px-2 py-1 text-[10px] font-semibold ${branded ? 'bg-red-700 text-white' : 'bg-zinc-200 text-zinc-500'}`}>
                  Add
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
