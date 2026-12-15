import { cn } from '@/lib/utils';

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  dark = false,
  className = '',
}) {
  const isCenter = align === 'center';
  return (
    <div className={cn(isCenter ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl', className)}>
      {eyebrow && (
        <div
          className={cn(
            'mb-3 inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.14em]',
            dark ? 'text-brand-gold' : 'text-brand-green'
          )}
        >
          <span className="inline-block h-0.5 w-6 bg-brand-gradient" aria-hidden="true" />
          <span>{eyebrow}</span>
        </div>
      )}
      <h2
        className={cn(
          'font-heading text-2xl font-bold leading-tight sm:text-3xl lg:text-[2.15rem]',
          dark ? 'text-white' : 'text-slate-900'
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            'mt-3.5 text-base leading-relaxed md:text-[1.0625rem]',
            dark ? 'text-slate-300' : 'text-slate-600'
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
