import { BANGLADESH_STATS, GROUP_STATS } from '@/data/stats';
import AnimatedCounter from '@/components/ui/AnimatedCounter';

export default function TrustStatsSection() {
  return (
    <section className="border-b border-slate-200 bg-slate-50 py-12 md:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-2 border-b border-slate-200 pb-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-brand-green">
              Study Palace Hub Group
            </p>
            <h2 className="mt-1 font-heading text-lg font-bold text-slate-900 sm:text-xl">
              Over a Decade of Direct University Partnerships
            </h2>
          </div>
          <p className="text-xs text-slate-500">
            Parent group figures across Delhi head office, Samara desk, and regional centres
          </p>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-6 lg:grid-cols-4">
          {GROUP_STATS.map((stat) => (
            <div key={stat.id} className="border-l-2 border-brand-blue pl-4">
              <div className="font-heading text-3xl font-extrabold text-navy-900 sm:text-4xl">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <p className="mt-1 text-sm font-semibold text-slate-800">{stat.label}</p>
              <p className="text-xs text-slate-500">{stat.scope}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-card border border-slate-200 bg-white p-5 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-bold uppercase tracking-wider text-navy-900">
              SPH Bangladesh Desk Activity
            </p>
            <span className="rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-[11px] font-medium text-amber-800">
              Staging placeholders pending Dhaka audit
            </span>
          </div>
          <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
            {BANGLADESH_STATS.map((item) => (
              <div key={item.id}>
                <div className="font-heading text-2xl font-bold text-brand-green sm:text-3xl">
                  <AnimatedCounter value={item.value} suffix={item.suffix} />
                </div>
                <p className="mt-1 text-xs font-medium text-slate-600 sm:text-sm">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
