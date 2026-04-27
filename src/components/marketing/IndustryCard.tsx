import Link from 'next/link';
import type { ReactNode } from 'react';

export type IndustryCardProps = {
  title: string;
  description: string;
  href?: string;
  icon?: ReactNode;
  accent?: 'zinc' | 'emerald' | 'amber' | 'indigo' | 'rose' | 'sky';
};

const accentMap: Record<NonNullable<IndustryCardProps['accent']>, string> = {
  zinc: 'from-zinc-100 to-zinc-200 text-zinc-700',
  emerald: 'from-emerald-50 to-emerald-100 text-emerald-700',
  amber: 'from-amber-50 to-amber-100 text-amber-700',
  indigo: 'from-indigo-50 to-indigo-100 text-indigo-700',
  rose: 'from-rose-50 to-rose-100 text-rose-700',
  sky: 'from-sky-50 to-sky-100 text-sky-700',
};

export function IndustryCard({
  title,
  description,
  href,
  icon,
  accent = 'zinc',
}: IndustryCardProps) {
  const content = (
    <>
      <div
        className={[
          'inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ring-1 ring-zinc-900/5 shadow-sm',
          accentMap[accent],
        ].join(' ')}
      >
        {icon ?? (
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
              d="M4 7h16M4 12h16M4 17h10"
            />
          </svg>
        )}
      </div>
      <h3 className="mt-5 text-base font-semibold text-zinc-900 tracking-tight">
        {title}
      </h3>
      <p className="mt-1.5 text-sm leading-relaxed text-zinc-500">
        {description}
      </p>
      {href ? (
        <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-zinc-900 group-hover:text-zinc-700 transition-colors">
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
      ) : null}
    </>
  );

  const baseCls =
    'group relative flex flex-col rounded-2xl border border-zinc-200/80 bg-white p-6 shadow-sm hover:shadow-md hover:border-zinc-300/80 transition-all';

  if (href) {
    return (
      <Link href={href} className={baseCls}>
        {content}
      </Link>
    );
  }
  return <div className={baseCls}>{content}</div>;
}

export default IndustryCard;
