import Link from 'next/link';
import { cn } from '@/lib/utils';

const VARIANTS = {
  primary:
    'bg-brand-gradient hover:bg-brand-gradient-hover text-white shadow-sm hover:shadow-md border border-transparent',
  secondary:
    'bg-white text-navy-900 border border-slate-300 hover:border-navy-900 hover:bg-slate-50',
  secondaryDark:
    'bg-transparent text-white border border-white/35 hover:border-white hover:bg-white/10',
  navy: 'bg-navy-900 text-white hover:bg-navy-800 border border-transparent',
  ghost: 'bg-transparent text-navy-900 hover:bg-slate-100 border border-transparent',
};

const SIZES = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-sm md:text-base',
  lg: 'px-7 py-3.5 text-base',
};

export default function Button({
  children,
  href,
  variant = 'primary',
  size = 'md',
  className = '',
  external = false,
  ...props
}) {
  const classes = cn(
    'inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue disabled:cursor-not-allowed disabled:opacity-60',
    VARIANTS[variant] || VARIANTS.primary,
    SIZES[size] || SIZES.md,
    className
  );

  if (href) {
    if (external) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={classes} {...props}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
