import Link from 'next/link';
import type { ReactNode } from 'react';

export type FeatureBullet = {
  title: string;
  description?: string;
  icon?: ReactNode;
};

export type ProductFeatureSectionProps = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  bullets?: FeatureBullet[];
  ctaLabel?: string;
  ctaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  /** Alternate the side the phone/media sits on. */
  mediaSide?: 'left' | 'right';
  /** Optional custom media element. Defaults to a stylised phone mockup. */
  media?: ReactNode;
  /** Accent gradient tint used behind the media. */
  accent?: 'indigo' | 'emerald' | 'rose' | 'amber' | 'sky';
  className?: string;
};

const accentGlow: Record<
  NonNullable<ProductFeatureSectionProps['accent']>,
  string
> = {
  indigo:
    'bg-[radial-gradient(ellipse_65%_60%_at_24%_10%,rgba(99,102,241,0.34),transparent_66%),radial-gradient(ellipse_55%_55%_at_86%_18%,rgba(14,165,233,0.14),transparent_62%)]',
  emerald:
    'bg-[radial-gradient(ellipse_65%_60%_at_24%_10%,rgba(16,185,129,0.30),transparent_66%),radial-gradient(ellipse_55%_55%_at_86%_18%,rgba(20,184,166,0.14),transparent_62%)]',
  rose: 'bg-[radial-gradient(ellipse_65%_60%_at_24%_10%,rgba(244,63,94,0.30),transparent_66%),radial-gradient(ellipse_55%_55%_at_86%_18%,rgba(251,113,133,0.12),transparent_62%)]',
  amber:
    'bg-[radial-gradient(ellipse_65%_60%_at_24%_10%,rgba(245,158,11,0.30),transparent_66%),radial-gradient(ellipse_55%_55%_at_86%_18%,rgba(251,191,36,0.12),transparent_62%)]',
  sky: 'bg-[radial-gradient(ellipse_65%_60%_at_24%_10%,rgba(14,165,233,0.30),transparent_66%),radial-gradient(ellipse_55%_55%_at_86%_18%,rgba(99,102,241,0.14),transparent_62%)]',
};

export function ProductFeatureSection({
  eyebrow,
  title,
  description,
  bullets,
  ctaLabel,
  ctaHref,
  secondaryCtaLabel,
  secondaryCtaHref,
  mediaSide = 'right',
  media,
  accent = 'indigo',
  className = '',
}: ProductFeatureSectionProps) {
  return (
    <section
      className={[
        'reveal-on-scroll relative overflow-hidden rounded-3xl bg-zinc-950 text-white',
        'ring-1 ring-white/5',
        className,
      ].join(' ')}
    >
      {/* Ambient background */}
      <div aria-hidden className="absolute inset-0 opacity-80">
        <div className={['absolute inset-0', accentGlow[accent]].join(' ')} />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.04),rgba(0,0,0,0.46))]" />
      </div>

      {/* Subtle grid */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.07] bg-[linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] bg-[size:48px_48px]"
      />
      <div
        aria-hidden
        className="absolute -right-24 top-20 h-80 w-80 rounded-full bg-white/8 blur-3xl"
      />

      <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 px-6 sm:px-10 lg:px-14 py-14 lg:py-20 items-center">
        <div
          className={[
            'min-w-0',
            mediaSide === 'left' ? 'lg:order-2' : 'lg:order-1',
          ].join(' ')}
        >
          {eyebrow ? (
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/60">
              {eyebrow}
            </p>
          ) : null}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.05] text-white">
            {title}
          </h2>
          {description ? (
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-zinc-300 max-w-xl">
              {description}
            </p>
          ) : null}

          {bullets?.length ? (
            <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5 max-w-xl">
              {bullets.map((b) => (
                <li key={b.title} className="flex gap-3">
                  <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/15 text-white">
                    {b.icon ?? (
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2.25}
                        className="h-3.5 w-3.5"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    )}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-white">
                      {b.title}
                    </p>
                    {b.description ? (
                      <p className="mt-0.5 text-sm leading-relaxed text-zinc-400">
                        {b.description}
                      </p>
                    ) : null}
                  </div>
                </li>
              ))}
            </ul>
          ) : null}

          {(ctaLabel && ctaHref) ||
          (secondaryCtaLabel && secondaryCtaHref) ? (
            <div className="mt-9 flex flex-wrap items-center gap-3">
              {ctaLabel && ctaHref ? (
                <Link
                  href={ctaHref}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-semibold text-zinc-900 shadow-sm hover:bg-zinc-100 transition-colors"
                >
                  {ctaLabel}
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    className="h-3.5 w-3.5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 12h14M13 5l7 7-7 7"
                    />
                  </svg>
                </Link>
              ) : null}
              {secondaryCtaLabel && secondaryCtaHref ? (
                <Link
                  href={secondaryCtaHref}
                  className="inline-flex items-center rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm font-medium text-white hover:bg-white/10 transition-colors"
                >
                  {secondaryCtaLabel}
                </Link>
              ) : null}
            </div>
          ) : null}
        </div>

        <div
          className={[
            'relative min-w-0 flex items-center justify-center',
            mediaSide === 'left' ? 'lg:order-1' : 'lg:order-2',
          ].join(' ')}
        >
          {media ?? <PhoneMockup accent={accent} />}
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Default phone mockup
// ─────────────────────────────────────────────────────────────────────────────

function PhoneMockup({
  accent,
}: {
  accent: NonNullable<ProductFeatureSectionProps['accent']>;
}) {
  const ring =
    accent === 'indigo'
      ? 'from-indigo-400/40 to-violet-500/30'
      : accent === 'emerald'
      ? 'from-emerald-400/40 to-teal-500/30'
      : accent === 'rose'
      ? 'from-rose-400/40 to-pink-500/30'
      : accent === 'amber'
      ? 'from-amber-400/40 to-orange-500/30'
      : 'from-sky-400/40 to-blue-500/30';

  return (
    <div className="relative">
      <div
        aria-hidden
        className={[
          'absolute -inset-10 rounded-[56px] bg-gradient-to-br opacity-70 blur-2xl',
          ring,
        ].join(' ')}
      />
      <div className="float-soft relative mx-auto aspect-[9/19] w-[260px] rounded-[42px] bg-zinc-900 p-2 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)] ring-1 ring-white/10 sm:w-[280px]">
        <div className="relative h-full w-full overflow-hidden rounded-[34px] bg-white">
          <div className="absolute left-1/2 top-2 h-5 w-24 -translate-x-1/2 rounded-full bg-zinc-900/90" />
          <div className="flex h-full flex-col px-4 pb-4 pt-10">
            <div className="flex items-center justify-between">
              <div>
                <div className="h-2.5 w-20 rounded-full bg-zinc-200" />
                <div className="mt-2 h-4 w-32 rounded-full bg-zinc-900" />
              </div>
              <div className="h-8 w-8 rounded-full bg-emerald-100" />
            </div>
            <div className="mt-4 rounded-2xl bg-zinc-950 p-4 text-white">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/45">
                Table 12 workflow
              </p>
              <div className="mt-3 flex items-end justify-between">
                <div>
                  <p className="text-2xl font-semibold tracking-tight">GBP 42</p>
                  <p className="mt-1 text-xs text-zinc-400">Order, kitchen, payment, CRM</p>
                </div>
                <div className="rounded-full bg-emerald-400/15 px-2 py-1 text-[10px] font-semibold text-emerald-300">
                  Live
                </div>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2">
                {['Kitchen', 'Paid', 'Profile'].map((stage, index) => (
                  <div key={stage} className="rounded-xl bg-white/8 px-2 py-2">
                    <p className="text-[9px] font-medium uppercase tracking-[0.12em] text-white/35">
                      0{index + 1}
                    </p>
                    <p className="mt-1 truncate text-[11px] font-semibold text-white">{stage}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-4 space-y-2">
              {[
                ['Wild mushroom tagliatelle', 'Kitchen 1'],
                ['House spritz', 'Bar rail'],
                ['Chocolate cremeux', 'Dessert pass'],
              ].map(([name, price]) => (
                <div
                  key={name}
                  className="rounded-2xl border border-zinc-200 bg-zinc-50 p-3"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-zinc-900">{name}</p>
                      <div className="mt-1 h-1.5 w-20 rounded-full bg-zinc-200" />
                    </div>
                    <p className="text-xs font-semibold text-zinc-900">{price}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-3 rounded-2xl border border-zinc-200 bg-white p-3 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-zinc-400">
                    Analytics
                  </p>
                  <p className="mt-1 text-xs font-semibold text-zinc-900">
                    Returning guest detected
                  </p>
                </div>
                <span className="rounded-full bg-emerald-50 px-2 py-1 text-[10px] font-semibold text-emerald-700">
                  +12% repeat
                </span>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2">
                {[
                  ['AOV', '+18%'],
                  ['Prep', '12m'],
                  ['Tip', '+22%'],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-xl bg-zinc-50 p-2">
                    <p className="text-[9px] font-medium text-zinc-400">{label}</p>
                    <p className="mt-0.5 text-xs font-semibold text-zinc-900">{value}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-auto rounded-2xl bg-zinc-900 px-4 py-3 text-center text-xs font-semibold text-white">
              Send to kitchen
            </div>
          </div>
        </div>
      </div>
      <div className="float-soft-delayed absolute -left-12 top-16 hidden rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-white shadow-xl backdrop-blur-md sm:block">
        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/45">
          Order lift
        </p>
        <p className="mt-1 text-xl font-semibold tracking-tight">+18%</p>
      </div>
      <div className="float-soft absolute -right-10 bottom-20 hidden rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-white shadow-xl backdrop-blur-md sm:block">
        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/45">
          Checkout
        </p>
        <p className="mt-1 text-xl font-semibold tracking-tight">42 sec</p>
      </div>
    </div>
  );
}

export default ProductFeatureSection;
