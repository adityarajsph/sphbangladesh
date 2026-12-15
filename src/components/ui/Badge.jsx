import { cn } from '@/lib/utils';

const TONES = {
  green: 'bg-emerald-50 text-brand-green border-emerald-200',
  blue: 'bg-blue-50 text-brand-blue border-blue-200',
  gold: 'bg-brand-gold/25 text-navy-900 border-brand-gold-deep/50',
  navy: 'bg-navy-900 text-brand-gold border-navy-700',
  neutral: 'bg-slate-100 text-slate-700 border-slate-200',
  amber: 'bg-amber-50 text-amber-900 border-amber-300',
};

export default function Badge({ children, tone = 'neutral', className = '' }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold tracking-wide',
        TONES[tone] || TONES.neutral,
        className
      )}
    >
      {children}
    </span>
  );
}
