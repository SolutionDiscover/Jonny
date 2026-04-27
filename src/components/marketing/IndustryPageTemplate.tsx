import Link from 'next/link';
import type { ReactNode } from 'react';
import { MarketingNav } from '@/components/marketing/MarketingNav';
import { MarketingFooter } from '@/components/marketing/MarketingFooter';
import {
  ProductFeatureSection,
  type ProductFeatureSectionProps,
} from '@/components/marketing/ProductFeatureSection';
import { SectionHeader } from '@/components/marketing/SectionHeader';

export type IndustryPageTemplateProps = {
  eyebrow: string;
  title: ReactNode;
  description: ReactNode;
  heroStats?: { label: string; value: string }[];
  heroAccent?: NonNullable<ProductFeatureSectionProps['accent']>;
  /** Relevant products for this industry */
  relevantProducts: {
    title: string;
    description: string;
    href: string;
  }[];
  /** Dark deep-dive block */
  deepDive: {
    eyebrow?: string;
    title: ReactNode;
    description: ReactNode;
    bullets?: { title: string; description?: string }[];
    accent?: NonNullable<ProductFeatureSectionProps['accent']>;
  };
  /** Optional customer quote */
  quote?: {
    body: string;
    name: string;
    role: string;
  };
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
};

export function IndustryPageTemplate({
  eyebrow,
  title,
  description,
  heroStats,
  heroAccent = 'sky',
  relevantProducts,
  deepDive,
  quote,
  primaryCta = { label: 'Start free trial', href: '/sign-up' },
  secondaryCta = { label: 'Compare pricing', href: '/pricing' },
}: IndustryPageTemplateProps) {
  return (
    <div className="min-h-screen bg-white text-zinc-900">
      <MarketingNav />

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

        {heroStats?.length ? (
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {heroStats.map((s) => (
              <div
                key={s.label}
                className="rounded-2xl border border-zinc-200/80 bg-white p-5 shadow-sm"
              >
                <p className="text-2xl font-semibold tracking-tight text-zinc-900 tabular-nums">
                  {s.value}
                </p>
                <p className="mt-1 text-xs text-zinc-500">{s.label}</p>
              </div>
            ))}
          </div>
        ) : null}

        {/* Relevant products */}
        <section className="mt-20 lg:mt-28">
          <SectionHeader
            align="left"
            eyebrow="What you'll use"
            title="The tools purpose-built for your floor."
            description="Every feature below is included, tuned to the way this industry actually works day to day."
          />
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {relevantProducts.map((p) => (
              <Link
                key={p.href}
                href={p.href}
                className="group relative flex flex-col rounded-2xl border border-zinc-200/80 bg-white p-6 shadow-sm hover:shadow-md hover:border-zinc-300/80 transition-all"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-900 text-white ring-1 ring-zinc-900/5 shadow-sm">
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
                <span className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-zinc-900 group-hover:text-zinc-700 transition-colors">
                  Learn more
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

        {/* Deep-dive */}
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

        {/* Customer quote */}
        {quote ? (
          <section className="mt-20 lg:mt-28">
            <figure className="mx-auto max-w-3xl text-center">
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="mx-auto h-7 w-7 text-zinc-300"
              >
                <path d="M7.17 7C4.87 7 3 8.87 3 11.17V17h6v-5.83H5.17c0-1.1.9-2 2-2V7zm10 0c-2.3 0-4.17 1.87-4.17 4.17V17h6v-5.83h-3.83c0-1.1.9-2 2-2V7z" />
              </svg>
              <blockquote className="mt-4 text-xl sm:text-2xl font-medium leading-relaxed tracking-tight text-zinc-900">
                &ldquo;{quote.body}&rdquo;
              </blockquote>
              <figcaption className="mt-6 text-sm text-zinc-500">
                <span className="font-semibold text-zinc-900">
                  {quote.name}
                </span>{' '}
                · {quote.role}
              </figcaption>
            </figure>
          </section>
        ) : null}

        {/* Bottom CTA */}
        <section className="my-20 lg:my-28">
          <div className="relative overflow-hidden rounded-3xl bg-zinc-950 p-10 lg:p-14 text-center ring-1 ring-white/5">
            <div
              aria-hidden
              className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_20%,rgba(99,102,241,0.35),transparent_70%)]"
            />
            <div className="relative">
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white leading-[1.05]">
                Ready to run it your way?
              </h2>
              <p className="mt-4 text-base sm:text-lg text-zinc-300 max-w-xl mx-auto">
                Launch in under an hour. No contracts, no hardware lock-in.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <Link
                  href={primaryCta.href}
                  className="inline-flex items-center rounded-full bg-white px-4 py-2 text-sm font-semibold text-zinc-900 shadow-sm hover:bg-zinc-100 transition-colors"
                >
                  {primaryCta.label}
                </Link>
                <Link
                  href={secondaryCta.href}
                  className="inline-flex items-center rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm font-medium text-white hover:bg-white/10 transition-colors"
                >
                  {secondaryCta.label}
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <MarketingFooter />
    </div>
  );
}

export default IndustryPageTemplate;
