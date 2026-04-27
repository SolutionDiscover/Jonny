import type { ReactNode } from 'react';

type SectionHeaderProps = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: 'left' | 'center';
  tone?: 'light' | 'dark';
  className?: string;
};

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'center',
  tone = 'light',
  className = '',
}: SectionHeaderProps) {
  const alignCls =
    align === 'center' ? 'text-center mx-auto' : 'text-left';
  const titleCls =
    tone === 'dark' ? 'text-white' : 'text-zinc-900';
  const descCls =
    tone === 'dark' ? 'text-zinc-300' : 'text-zinc-500';
  const eyebrowCls =
    tone === 'dark' ? 'text-zinc-400' : 'text-zinc-500';

  return (
    <div className={[alignCls, 'max-w-2xl', className].join(' ')}>
      {eyebrow ? (
        <p
          className={[
            'mb-3 text-[11px] font-semibold uppercase tracking-[0.18em]',
            eyebrowCls,
          ].join(' ')}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={[
          'text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.05]',
          titleCls,
        ].join(' ')}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={[
            'mt-4 text-base sm:text-lg leading-relaxed',
            descCls,
          ].join(' ')}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}

export default SectionHeader;
