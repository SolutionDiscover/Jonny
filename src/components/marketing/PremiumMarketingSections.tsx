import Link from 'next/link';
import { SectionHeader } from '@/components/marketing/SectionHeader';

const COMPARISON_ROWS = [
  {
    label: 'Guest journey',
    choise: 'One branded flow from scan to order, pay, review, and return visit.',
    patchwork: 'Separate tools for menu, ordering, payments, loyalty, and email.',
  },
  {
    label: 'Operations',
    choise: 'Live orders, table status, pickup, and guest context in one view.',
    patchwork: 'Managers reconcile tabs, exports, and support tickets manually.',
  },
  {
    label: 'Customer data',
    choise: 'Direct guest profiles with consent, spend, feedback, and preferences.',
    patchwork: 'Marketplaces and point tools keep the relationship fragmented.',
  },
  {
    label: 'Commercial model',
    choise: 'Predictable subscription with direct revenue and no marketplace rent.',
    patchwork: 'Commission, add-ons, and overlapping subscriptions compound quietly.',
  },
];

const MARKETPLACE_ECOSYSTEM = [
  { name: 'Wolt', label: 'Marketplace orders', status: 'Live', accent: 'from-sky-500 to-cyan-300' },
  { name: 'Glovo', label: 'Marketplace orders', status: 'Live', accent: 'from-amber-500 to-yellow-300' },
  { name: 'Uber Direct', label: 'Courier dispatch', status: 'Live', accent: 'from-zinc-900 to-emerald-500' },
  { name: 'Deliveroo', label: 'Delivery channel', status: 'Roadmap', accent: 'from-teal-500 to-emerald-300' },
];

const POS_ECOSYSTEM = [
  { name: 'Square', label: 'POS sync', status: 'Live', accent: 'from-zinc-800 to-zinc-500' },
  { name: 'Lightspeed', label: 'POS sync', status: 'Live', accent: 'from-rose-500 to-pink-400' },
  { name: 'Toast', label: 'POS roadmap', status: 'Roadmap', accent: 'from-blue-500 to-indigo-400' },
  { name: 'Oracle Simphony', label: 'Enterprise POS', status: 'Roadmap', accent: 'from-red-500 to-orange-400' },
];

const CORE_ECOSYSTEM = [
  { name: 'Stripe', label: 'Payments', status: 'Live', accent: 'from-indigo-500 to-sky-400' },
  { name: 'Adyen', label: 'Enterprise PSP', status: 'Live', accent: 'from-emerald-500 to-teal-400' },
  { name: 'Mailchimp', label: 'Campaigns', status: 'Live', accent: 'from-violet-500 to-indigo-400' },
  { name: 'Meta', label: 'Audience sync', status: 'Roadmap', accent: 'from-sky-600 to-blue-400' },
];

const OPERATING_LAYERS = [
  {
    title: 'Guest layer',
    description: 'Menus, ordering, checkout, loyalty, reviews, and campaigns.',
  },
  {
    title: 'Service layer',
    description: 'Tables, statuses, kitchen flow, pickup, deposits, and pacing.',
  },
  {
    title: 'Growth layer',
    description: 'CRM, direct delivery, segments, automations, and attribution.',
  },
];

const KPI_METRICS = [
  {
    value: '18%',
    label: 'higher average ticket',
    description: 'Smart modifiers, ordering prompts, and faster repeat purchase loops lift direct revenue.',
  },
  {
    value: '42 sec',
    label: 'median guest checkout',
    description: 'Pay-at-table and wallet-first flows remove the slowest part of the visit.',
  },
  {
    value: '9 min',
    label: 'saved per table turn',
    description: 'Live order status, payment visibility, and fewer staff handoffs keep service moving.',
  },
];

export function HeroProductVisual() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute bottom-6 right-0 hidden w-[52rem] translate-x-1/4 lg:block xl:translate-x-10"
    >
      <div className="relative">
        <div className="absolute -inset-12 rounded-[3rem] bg-[radial-gradient(ellipse_70%_65%_at_35%_20%,rgba(99,102,241,0.24),transparent_65%),radial-gradient(ellipse_55%_55%_at_72%_74%,rgba(16,185,129,0.18),transparent_62%),radial-gradient(ellipse_40%_40%_at_90%_10%,rgba(244,63,94,0.10),transparent_64%)] blur-2xl" />
        <div className="float-soft relative rounded-[2rem] border border-zinc-200/80 bg-white/85 p-3 shadow-[0_32px_90px_-45px_rgba(24,24,27,0.55)] backdrop-blur">
          <div className="rounded-[1.5rem] border border-zinc-200 bg-zinc-50 p-4">
            <div className="flex items-center justify-between border-b border-zinc-200 pb-4">
              <div>
                <div className="h-2.5 w-24 rounded-full bg-zinc-300" />
                <div className="mt-2 h-5 w-44 rounded-full bg-zinc-900" />
              </div>
              <div className="flex gap-2">
                <div className="h-9 w-24 rounded-full bg-zinc-900" />
                <div className="h-9 w-9 rounded-full bg-emerald-100" />
              </div>
            </div>
            <div className="mt-4 grid grid-cols-[1.05fr_0.95fr] gap-4">
              <div className="space-y-3">
                {[
                  ['Table 12', 'Preparing', 'GBP 42.80', 'bg-rose-50 text-rose-700'],
                  ['Table 4', 'Ready', 'GBP 31.40', 'bg-emerald-50 text-emerald-700'],
                  ['Pickup A7', 'Confirmed', 'GBP 28.90', 'bg-sky-50 text-sky-700'],
                ].map(([title, status, amount, cls]) => (
                  <div key={title} className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="h-3 w-20 rounded-full bg-zinc-900" />
                        <p className="mt-2 text-xs font-medium text-zinc-500">{title}</p>
                      </div>
                      <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${cls}`}>
                        {status}
                      </span>
                    </div>
                    <div className="mt-4 flex items-end justify-between">
                      <div className="space-y-1">
                        <div className="h-2 w-36 rounded-full bg-zinc-200" />
                        <div className="h-2 w-28 rounded-full bg-zinc-100" />
                      </div>
                      <p className="text-sm font-semibold text-zinc-900">{amount}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="rounded-2xl bg-zinc-950 p-5 text-white">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/45">
                  Live analytics
                </p>
                <p className="mt-3 text-4xl font-semibold tracking-tight">GBP 4,820</p>
                <p className="mt-1 text-sm text-zinc-400">direct revenue</p>
                <div className="mt-8 space-y-3">
                  {['QR orders', 'Pay at table', 'Delivery', 'Reservations'].map((item, index) => (
                    <div key={item}>
                      <div className="flex justify-between text-xs">
                        <span className="text-zinc-300">{item}</span>
                        <span className="text-white">{[78, 64, 52, 44][index]}%</span>
                      </div>
                      <div className="mt-1 h-2 rounded-full bg-white/10">
                        <div
                          className="h-2 rounded-full bg-white"
                          style={{ width: `${[78, 64, 52, 44][index]}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 grid grid-cols-3 gap-2 border-t border-white/10 pt-4">
                  {[
                    ['AOV', '+18%'],
                    ['Repeat', '+12%'],
                    ['Speed', '-9m'],
                  ].map(([label, value]) => (
                    <div key={label} className="rounded-xl bg-white/5 p-2">
                      <p className="text-[10px] font-medium text-white/40">{label}</p>
                      <p className="mt-1 text-sm font-semibold text-white">{value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="float-soft-delayed absolute -left-8 top-16 rounded-2xl border border-white/70 bg-white/85 px-4 py-3 shadow-[0_18px_46px_-35px_rgba(24,24,27,0.50)] backdrop-blur">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-400">
            Table turn
          </p>
          <p className="mt-1 text-xl font-semibold tracking-tight text-zinc-900">-9 min</p>
        </div>
        <div className="float-soft absolute -right-4 bottom-16 rounded-2xl border border-white/70 bg-zinc-950/90 px-4 py-3 text-white shadow-[0_18px_46px_-35px_rgba(24,24,27,0.60)] backdrop-blur">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/45">
            Direct orders
          </p>
          <p className="mt-1 text-xl font-semibold tracking-tight">+28%</p>
        </div>
      </div>
    </div>
  );
}

export function KpiProofSection({ compact = false }: { compact?: boolean }) {
  return (
    <section
      className={
        compact
          ? 'reveal-on-scroll mt-20 lg:mt-28'
          : 'reveal-on-scroll mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28'
      }
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
        <SectionHeader
          align="left"
          eyebrow="Measured impact"
          title="Credibility restaurant owners can feel in the shift."
          description="Choise turns daily guest activity into practical commercial signals: what moves revenue, what slows service, and where the next visit comes from."
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {KPI_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="premium-card-hover rounded-3xl border border-zinc-200/80 bg-white p-6 shadow-sm hover:border-zinc-300/80"
            >
              <p className="text-4xl font-semibold tracking-tight text-zinc-900 tabular-nums">
                {metric.value}
              </p>
              <h3 className="mt-4 text-sm font-semibold tracking-tight text-zinc-900">
                {metric.label}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-500">
                {metric.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function OperatingSystemSection() {
  return (
    <section className="reveal-on-scroll mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
        <SectionHeader
          align="left"
          eyebrow="Operating system"
          title="A restaurant stack that behaves like one product."
          description="Choise is built around the full commercial loop: win the guest, serve the guest, learn from the guest, bring them back."
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {OPERATING_LAYERS.map((layer, index) => (
            <div
              key={layer.title}
              className="premium-card-hover rounded-3xl border border-zinc-200/80 bg-white p-6 shadow-sm"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-zinc-900 to-zinc-700 text-sm font-semibold text-white shadow-sm">
                0{index + 1}
              </div>
              <h3 className="mt-6 text-base font-semibold tracking-tight text-zinc-900">
                {layer.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-500">
                {layer.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ComparisonSection({ compact = false }: { compact?: boolean }) {
  return (
    <section className={compact ? 'reveal-on-scroll mt-20 lg:mt-28' : 'reveal-on-scroll mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28'}>
      <div className="rounded-3xl border border-zinc-200/80 bg-white p-5 shadow-sm sm:p-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <SectionHeader
            align="left"
            eyebrow="Comparison"
            title="Built to replace the patchwork."
            description="The expensive part is not software. It is the operational drag of disconnected systems that do not share context."
          />
          <div className="overflow-hidden rounded-2xl border border-zinc-200 shadow-sm">
            <div className="grid grid-cols-[0.7fr_1fr_1fr] bg-zinc-950 text-xs font-semibold uppercase tracking-[0.16em] text-white/60">
              <div className="p-4">Area</div>
              <div className="border-l border-white/10 p-4 text-white">Choise</div>
              <div className="border-l border-white/10 p-4">Patchwork tools</div>
            </div>
            {COMPARISON_ROWS.map((row) => (
              <div key={row.label} className="grid grid-cols-1 border-t border-zinc-200 sm:grid-cols-[0.7fr_1fr_1fr]">
                <div className="bg-zinc-50 p-4 text-sm font-semibold text-zinc-900">{row.label}</div>
                <div className="border-t border-zinc-100 p-4 text-sm leading-relaxed text-zinc-700 sm:border-l sm:border-t-0">
                  {row.choise}
                </div>
                <div className="border-t border-zinc-100 p-4 text-sm leading-relaxed text-zinc-500 sm:border-l sm:border-t-0">
                  {row.patchwork}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function IntegrationsSection({ compact = false }: { compact?: boolean }) {
  return (
    <section className={compact ? 'reveal-on-scroll mt-20 lg:mt-28' : 'reveal-on-scroll border-y border-zinc-200 bg-white'}>
      <div className={compact ? '' : 'mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28'}>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:items-center">
          <SectionHeader
            align="left"
            eyebrow="Ecosystem"
            title="Built around the restaurant stack you already run."
            description="Connect payments, marketplaces, POS systems, couriers, and marketing tools while Choise keeps the guest journey and analytics layer coherent."
          />
          <div className="space-y-4">
            <EcosystemStrip
              title="Marketplace and delivery ecosystem"
              items={MARKETPLACE_ECOSYSTEM}
            />
            <EcosystemStrip
              title="POS integrations"
              items={POS_ECOSYSTEM}
            />
            <EcosystemStrip
              title="Payments and growth"
              items={CORE_ECOSYSTEM}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function EcosystemStrip({
  title,
  items,
}: {
  title: string;
  items: {
    name: string;
    label: string;
    status: string;
    accent: string;
  }[];
}) {
  return (
    <div className="rounded-3xl border border-zinc-200/80 bg-zinc-50 p-3 shadow-sm">
      <div className="mb-3 flex items-center justify-between px-2 pt-1">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-500">
          {title}
        </p>
        <span className="hidden rounded-full bg-white px-2.5 py-1 text-[10px] font-semibold text-zinc-500 ring-1 ring-zinc-200 sm:inline-flex">
          live + roadmap
        </span>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {items.map((integration) => (
          <div
            key={integration.name}
            className="premium-card-hover group rounded-2xl border border-zinc-200/80 bg-white p-4 shadow-sm hover:border-zinc-300/80"
          >
            <div className="flex items-start justify-between gap-2">
              <div className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${integration.accent} text-xs font-bold text-white shadow-sm transition-transform group-hover:scale-105`}>
                {integration.name.slice(0, 2).toUpperCase()}
              </div>
              <span
                className={[
                  'rounded-full px-2 py-0.5 text-[10px] font-semibold',
                  integration.status === 'Live'
                    ? 'bg-emerald-50 text-emerald-700'
                    : 'bg-zinc-100 text-zinc-500',
                ].join(' ')}
              >
                {integration.status}
              </span>
            </div>
            <p className="mt-4 text-sm font-semibold tracking-tight text-zinc-900">
              {integration.name}
            </p>
            <p className="mt-1 text-xs text-zinc-500">{integration.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function PremiumCtaBlock({
  title = 'Run a sharper restaurant stack.',
  description = 'Launch direct ordering, faster payments, guest memory, and growth tools without stitching together another fragile set of apps.',
  primaryHref = '/sign-up',
  primaryLabel = 'Start free trial',
  secondaryHref = '/pricing',
  secondaryLabel = 'See pricing',
  showQualification = false,
}: {
  title?: string;
  description?: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  showQualification?: boolean;
}) {
  return (
    <div className="reveal-on-scroll mesh-dark relative overflow-hidden rounded-3xl p-8 text-white ring-1 ring-white/5 sm:p-10 lg:p-14">
      <div
        aria-hidden
        className="absolute inset-0 opacity-90"
      />
      <div
        aria-hidden
        className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/8 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute -bottom-28 left-16 h-72 w-72 rounded-full bg-emerald-400/12 blur-3xl"
      />
      <div
        className={[
          'relative grid grid-cols-1 gap-8 lg:items-center',
          showQualification ? 'lg:grid-cols-[1fr_26rem]' : 'lg:grid-cols-[1fr_auto]',
        ].join(' ')}
      >
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/50">
            Next step
          </p>
          <h2 className="mt-3 max-w-2xl text-3xl font-semibold leading-[1.05] tracking-tight sm:text-4xl">
            {title}
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-300">
            {description}
          </p>
        </div>
        <div
          className={
            showQualification
              ? 'rounded-3xl border border-white/10 bg-white/8 p-4 shadow-2xl shadow-black/20 backdrop-blur'
              : 'flex flex-wrap gap-3 lg:justify-end'
          }
        >
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Link
              href={primaryHref}
              className="inline-flex items-center rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-zinc-900 shadow-sm transition-colors hover:bg-zinc-100"
            >
              {primaryLabel}
            </Link>
            <Link
              href={secondaryHref}
              className="inline-flex items-center rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
            >
              {secondaryLabel}
            </Link>
          </div>
          {showQualification ? (
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <QualificationField label="Orders/day" value="100-500" />
              <QualificationField label="Locations" value="2-5" />
              <QualificationField label="Primary channel" value="Dine-in + delivery" />
              <QualificationField label="Current stack" value="POS, payments, delivery apps" />
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

function QualificationField({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-zinc-950/35 px-3 py-2.5">
      <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/40">
        {label}
      </p>
      <p className="mt-1 truncate text-sm font-semibold text-white">{value}</p>
    </div>
  );
}
