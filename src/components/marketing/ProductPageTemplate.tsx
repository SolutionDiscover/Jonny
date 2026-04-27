import type { ReactNode } from 'react';
import { MarketingNav } from '@/components/marketing/MarketingNav';
import { MarketingFooter } from '@/components/marketing/MarketingFooter';
import {
  ProductFeatureSection,
  type FeatureBullet,
  type ProductFeatureSectionProps,
} from '@/components/marketing/ProductFeatureSection';
import {
  ComparisonSection,
  IntegrationsSection,
  KpiProofSection,
  PremiumCtaBlock,
} from '@/components/marketing/PremiumMarketingSections';

export type ProductPageFAQ = {
  q: string;
  a: string;
};

export type ProductPageTemplateProps = {
  eyebrow: string;
  title: ReactNode;
  description: ReactNode;
  heroStats?: { label: string; value: string }[];
  heroAccent?: NonNullable<ProductFeatureSectionProps['accent']>;
  /** Key features shown in the light grid under the hero */
  keyFeatures: FeatureBullet[];
  /** Dark "deep dive" section — defaults to left-media. */
  deepDive: {
    eyebrow?: string;
    title: ReactNode;
    description: ReactNode;
    bullets?: FeatureBullet[];
    accent?: NonNullable<ProductFeatureSectionProps['accent']>;
  };
  /** Optional FAQ list */
  faqs?: ProductPageFAQ[];
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
};

export function ProductPageTemplate({
  eyebrow,
  title,
  description,
  heroStats,
  heroAccent = 'indigo',
  keyFeatures,
  deepDive,
  faqs,
  primaryCta = { label: 'Get started', href: '/sign-up' },
  secondaryCta = { label: 'See pricing', href: '/pricing' },
}: ProductPageTemplateProps) {
  return (
    <div className="min-h-screen bg-white text-zinc-900">
      <MarketingNav />

      {/* Hero as a dark feature section */}
      <main className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="pt-10 lg:pt-14">
          <ProductFeatureSection
            eyebrow={eyebrow}
            title={title}
            description={description}
            accent={heroAccent}
            mediaSide="right"
            ctaLabel={primaryCta.label}
            ctaHref={primaryCta.href}
            secondaryCtaLabel={secondaryCta.label}
            secondaryCtaHref={secondaryCta.href}
          />
        </div>

        {/* Hero stats */}
        {heroStats?.length ? (
          <div className="reveal-on-scroll mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {heroStats.map((s) => (
              <div
                key={s.label}
                className="premium-card-hover rounded-2xl border border-zinc-200/80 bg-white p-5 shadow-sm hover:border-zinc-300/80"
              >
                <p className="text-2xl font-semibold tracking-tight text-zinc-900 tabular-nums">
                  {s.value}
                </p>
                <p className="mt-1 text-xs text-zinc-500">{s.label}</p>
              </div>
            ))}
          </div>
        ) : null}

        <KpiProofSection compact />

        {/* Key features grid */}
        <section className="reveal-on-scroll mt-20 lg:mt-28">
          <div className="max-w-2xl">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500">
              What&apos;s inside
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-900 leading-[1.05]">
              Everything you need, nothing you don&apos;t.
            </h2>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {keyFeatures.map((f) => (
              <div
                key={f.title}
                className="premium-card-hover group rounded-2xl border border-zinc-200/80 bg-white p-6 shadow-sm hover:border-zinc-300/80"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-900 text-white shadow-sm ring-1 ring-zinc-900/5 transition-transform group-hover:scale-105">
                  {f.icon ?? <DefaultIcon />}
                </div>
                <h3 className="mt-5 text-base font-semibold text-zinc-900 tracking-tight">
                  {f.title}
                </h3>
                {f.description ? (
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-500">
                    {f.description}
                  </p>
                ) : null}
              </div>
            ))}
          </div>
        </section>

        <section className="reveal-on-scroll mt-20 lg:mt-28">
          <div className="rounded-3xl border border-zinc-200/80 bg-zinc-50 p-5 shadow-sm sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
              <div>
                <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500">
                  Analytics layer
                </p>
                <h2 className="text-3xl font-semibold leading-[1.05] tracking-tight text-zinc-900 sm:text-4xl">
                  Prove what moved service, revenue, and repeat visits.
                </h2>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-zinc-600">
                  Every guest action feeds a practical operator view: channel
                  performance, order speed, table value, returning customers,
                  and the campaigns that bring guests back.
                </p>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {[
                  ['Revenue', 'AOV, direct sales, tips'],
                  ['Speed', 'Prep time, checkout time, table turn'],
                  ['Retention', 'Repeat guests, reviews, win-back'],
                ].map(([label, copy]) => (
                  <div
                    key={label}
                    className="premium-card-hover rounded-2xl border border-zinc-200/80 bg-white p-5 shadow-sm"
                  >
                    <p className="text-sm font-semibold text-zinc-900">{label}</p>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-500">{copy}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Deep dive dark feature section */}
        <section className="mt-20 lg:mt-28">
          <ProductFeatureSection
            eyebrow={deepDive.eyebrow}
            title={deepDive.title}
            description={deepDive.description}
            bullets={deepDive.bullets}
            mediaSide="left"
            accent={deepDive.accent ?? 'emerald'}
          />
        </section>

        <ComparisonSection compact />

        <IntegrationsSection compact />

        {/* FAQ */}
        {faqs?.length ? (
          <section className="mt-20 lg:mt-28 max-w-3xl mx-auto">
            <div className="text-center">
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500">
                FAQ
              </p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-900 leading-[1.05]">
                Questions, answered.
              </h2>
            </div>
            <dl className="mt-10 divide-y divide-zinc-200 rounded-2xl border border-zinc-200/80 bg-white shadow-sm">
              {faqs.map((f) => (
                <div key={f.q} className="px-6 py-5">
                  <dt className="text-sm font-semibold text-zinc-900">
                    {f.q}
                  </dt>
                  <dd className="mt-2 text-sm leading-relaxed text-zinc-500">
                    {f.a}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        ) : null}

        <section className="my-20 lg:my-28">
          <PremiumCtaBlock
            title="Ready to try it at your venue?"
            description="Launch a sharper guest experience in under an hour. No contracts, no hardware lock-in."
            primaryHref={primaryCta.href}
            primaryLabel={primaryCta.label}
            secondaryHref={secondaryCta.href}
            secondaryLabel={secondaryCta.label}
            showQualification
          />
        </section>
      </main>

      <MarketingFooter />
    </div>
  );
}

function DefaultIcon() {
  return (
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
        d="M5 13l4 4L19 7"
      />
    </svg>
  );
}

export default ProductPageTemplate;
