import Link from 'next/link';
import type { Metadata } from 'next';
import { MarketingNav } from '@/components/marketing/MarketingNav';
import { MarketingFooter } from '@/components/marketing/MarketingFooter';
import { PremiumCtaBlock } from '@/components/marketing/PremiumMarketingSections';

export const metadata: Metadata = {
  title: 'Menu design builder',
  description:
    'Turn generic QR menus into branded ordering experiences with curated templates, safe customization, and draft-safe publishing.',
  openGraph: {
    title: 'Choise menu design builder',
    description:
      'A sellable design system for restaurant QR menus, with standard templates, premium-ready looks, and a clear path to publish.',
  },
};

const TEMPLATE_TIERS = [
  {
    name: 'Standard templates',
    promise: 'The included baseline that makes every QR menu look credible.',
    details: [
      'Bistro Classic, Modern Minimal, and Cafe Light.',
      'Brand colors, typography, logo, cover image, menu cards, buttons, and section visibility.',
      'Built for venues that need a clean, fast, reliable guest menu.',
    ],
  },
  {
    name: 'Premium-ready templates',
    promise: 'The upgrade story for venues that want a more memorable brand moment.',
    details: [
      'Street Pop, Wine Room, and Hotel Polished.',
      'Designed for fast casual, tasting menus, bars, hotels, and multi-location groups.',
      'Prepared for future plan packaging without changing the product architecture.',
    ],
  },
];

const FEATURE_STEPS = [
  ['Choose a template', 'Start from a restaurant-specific look instead of a blank canvas.'],
  ['Tune the brand', 'Set colors, typography, logo, cover image, cards, and buttons.'],
  ['Preview safely', 'Compare draft and published views before guests see anything.'],
  ['Publish to menu', 'Push the approved look to the live QR ordering flow.'],
];

export default function MenuDesignBuilderProductPage() {
  return (
    <div className="min-h-screen bg-white text-zinc-900">
      <MarketingNav />

      <main>
        <section className="mx-auto max-w-7xl px-6 pb-20 pt-12 lg:px-8 lg:pb-28 lg:pt-16">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500">
                Menu design builder
              </p>
              <div className="mt-4 inline-flex items-center gap-2 bg-zinc-100 px-3 py-1 text-xs font-semibold text-zinc-700">
                Standard included. Premium-ready packaging prepared.
              </div>
              <h1 className="mt-4 max-w-3xl text-5xl font-semibold leading-[0.98] tracking-tight text-zinc-900 sm:text-6xl">
                Turn a QR menu into a branded selling surface.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-600">
                Give every venue a public menu, ordering flow, checkout, and confirmation screen that feels intentional. Operators choose a curated template, tune safe brand controls, preview the draft, and publish when ready.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/sign-up"
                  className="inline-flex items-center rounded-lg bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-zinc-800"
                >
                  Start free trial
                </Link>
                <Link
                  href="/pricing"
                  className="inline-flex items-center rounded-lg border border-zinc-200 bg-white px-5 py-2.5 text-sm font-semibold text-zinc-700 transition-colors hover:bg-zinc-50"
                >
                  Compare plans
                </Link>
                <Link
                  href="/products/qr-online-menu"
                  className="inline-flex items-center rounded-lg px-5 py-2.5 text-sm font-semibold text-zinc-700 transition-colors hover:bg-zinc-50"
                >
                  See QR menu foundation
                </Link>
              </div>
              <div className="mt-10 grid max-w-2xl grid-cols-3 gap-3">
                {[
                  ['6', 'curated looks'],
                  ['2', 'safe publish states'],
                  ['0', 'code required'],
                ].map(([value, label]) => (
                  <div key={label} className="border border-zinc-200 bg-white p-4 shadow-sm">
                    <p className="text-2xl font-semibold tracking-tight text-zinc-900">{value}</p>
                    <p className="mt-1 text-xs leading-snug text-zinc-500">{label}</p>
                  </div>
                ))}
              </div>
            </div>

            <DesignBuilderHeroMockup />
          </div>
        </section>

        <section className="border-y border-zinc-200 bg-zinc-50">
          <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500">
                Before and after
              </p>
              <h2 className="mt-3 text-4xl font-semibold leading-[1.03] tracking-tight text-zinc-900 sm:text-5xl">
                From plain utility page to branded ordering journey.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-zinc-600">
                The design builder makes the menu part of the restaurant&apos;s sales experience, not just a place to list dishes.
              </p>
            </div>
            <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-2">
              <StoryPanel
                label="Before"
                title="The menu works, but it feels interchangeable."
                copy="Guests see a plain item list. The restaurant loses atmosphere, brand memory, and confidence at the point of ordering."
                muted
              />
              <StoryPanel
                label="After"
                title="The entire ordering flow feels like the venue."
                copy="The public menu carries the logo, cover image, brand colors, typography, cards, buttons, checkout, and confirmation state."
              />
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500">
                Commercial packaging
              </p>
              <h2 className="mt-3 text-4xl font-semibold leading-[1.03] tracking-tight text-zinc-900 sm:text-5xl">
                A clean standard offer, with a premium story ready to sell.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-zinc-600">
                Standard templates make the feature valuable on day one. Premium-ready templates create an obvious upgrade path later, without enforcing billing gates today.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {TEMPLATE_TIERS.map((tier) => (
                <div key={tier.name} className="border border-zinc-200 bg-white p-6 shadow-sm">
                  <p className="text-sm font-semibold text-zinc-900">{tier.name}</p>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-500">{tier.promise}</p>
                  <ul className="mt-5 space-y-3">
                    {tier.details.map((detail) => (
                      <li key={detail} className="flex gap-2 text-sm leading-relaxed text-zinc-600">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-zinc-900" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 pb-20 lg:px-8 lg:pb-28">
          <div className="grid grid-cols-1 gap-10 border border-zinc-200 bg-white p-6 shadow-sm lg:grid-cols-[1fr_1fr] lg:p-10">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500">
                Operator workflow
              </p>
              <h2 className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-zinc-900 sm:text-4xl">
                Built for restaurant owners, not designers.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-zinc-600">
                The controls stay template-first so the result remains readable, fast, and conversion-focused on mobile.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {FEATURE_STEPS.map(([title, copy], index) => (
                <div key={title} className="border border-zinc-200 bg-zinc-50 p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-400">
                    Step {index + 1}
                  </p>
                  <p className="mt-3 text-sm font-semibold text-zinc-900">{title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-zinc-500">{copy}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 pb-20 lg:px-8 lg:pb-28">
          <PremiumCtaBlock
            title="Turn your QR menu into a branded selling surface."
            description="Launch the QR menu foundation, tune the guest experience, and publish a polished design without slowing down service."
            primaryHref="/sign-up"
            primaryLabel="Start free trial"
            secondaryHref="/pricing"
            secondaryLabel="Compare plans"
            showQualification
          />
        </section>
      </main>

      <MarketingFooter />
    </div>
  );
}

function DesignBuilderHeroMockup() {
  return (
    <div className="border border-zinc-200 bg-zinc-950 p-4 text-white shadow-sm">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-[0.95fr_1.05fr]">
        <div className="bg-white p-4 text-zinc-900">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-400">
                Builder
              </p>
              <p className="mt-1 text-sm font-semibold">Wine Room</p>
            </div>
            <span className="bg-zinc-900 px-2 py-1 text-[10px] font-semibold text-white">
              Premium-ready
            </span>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-2">
            {['#1f1f1f', '#854d0e', '#fbf7ef', '#ffffff'].map((color) => (
              <div key={color} className="h-14 border border-zinc-200" style={{ background: color }} />
            ))}
          </div>
          <div className="mt-5 space-y-2">
            {['Logo', 'Cover image', 'Menu cards', 'Button style'].map((item) => (
              <div key={item} className="flex items-center justify-between border border-zinc-200 px-3 py-2">
                <span className="text-xs font-medium text-zinc-600">{item}</span>
                <span className="h-2 w-10 bg-zinc-200" />
              </div>
            ))}
          </div>
          <div className="mt-5 flex gap-2">
            <span className="flex-1 bg-zinc-100 px-3 py-2 text-center text-xs font-semibold text-zinc-600">
              Save draft
            </span>
            <span className="flex-1 bg-zinc-900 px-3 py-2 text-center text-xs font-semibold text-white">
              Publish
            </span>
          </div>
        </div>
        <div className="relative overflow-hidden bg-[#111111]">
          <div
            role="img"
            aria-label="Warm restaurant bar interior"
            className="h-48 w-full bg-cover bg-center opacity-50"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=900&q=80')",
            }}
          />
          <div className="p-5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/50">
              Digital menu
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight">The Cellar Room</h2>
            <p className="mt-2 text-sm leading-relaxed text-zinc-300">
              Seasonal plates, careful pours, and ordering that feels part of the venue.
            </p>
            <div className="mt-5 space-y-2">
              {['Oysters and shallot vinegar', 'Roast chicken and jus', 'Chocolate tart'].map((item) => (
                <div key={item} className="border-b border-white/15 py-3">
                  <div className="flex items-center justify-between gap-4">
                    <p className="text-sm font-semibold">{item}</p>
                    <span className="border border-amber-600 px-2 py-1 text-[10px] font-semibold text-amber-500">
                      Add
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-5 bg-amber-700 px-4 py-3 text-center text-sm font-semibold">
              Review order
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StoryPanel({
  label,
  title,
  copy,
  muted = false,
}: {
  label: string;
  title: string;
  copy: string;
  muted?: boolean;
}) {
  return (
    <div className={`border p-6 shadow-sm ${muted ? 'border-zinc-200 bg-white' : 'border-zinc-900 bg-zinc-950 text-white'}`}>
      <p className={`text-[11px] font-semibold uppercase tracking-[0.18em] ${muted ? 'text-zinc-400' : 'text-amber-500'}`}>
        {label}
      </p>
      <h3 className="mt-4 text-2xl font-semibold tracking-tight">{title}</h3>
      <p className={`mt-3 text-sm leading-relaxed ${muted ? 'text-zinc-500' : 'text-zinc-300'}`}>{copy}</p>
      <div className={`mt-6 space-y-3 ${muted ? '' : 'text-zinc-900'}`}>
        {['Venue header', 'Menu cards', 'Checkout CTA'].map((item, index) => (
          <div key={item} className={`border p-3 ${muted ? 'border-zinc-200 bg-zinc-50' : 'border-white/10 bg-white'}`}>
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold">{item}</span>
              <span className={`h-3 w-12 ${muted ? 'bg-zinc-200' : index === 1 ? 'bg-amber-700' : 'bg-zinc-900'}`} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
