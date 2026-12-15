import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ADMISSION_STEPS } from '@/data/stats';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';

export default function AdmissionTimelineSection() {
  return (
    <section className="bg-navy-900 py-16 text-white md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            dark
            eyebrow="Admission Roadmap"
            title="Seven Clear Steps From Dhaka to Your Hostel Room"
            description="Plan 8 to 12 weeks before your September or October intake so MOFA attestations, university invitations, and bank Student Files finish smoothly."
          />
          <Button href="/admission-process" variant="secondaryDark" className="shrink-0">
            <span>View Document Checklist</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>

        <ol className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-7">
          {ADMISSION_STEPS.map((item) => (
            <li
              key={item.step}
              className="flex flex-col justify-between rounded-card border border-navy-700 bg-navy-800 p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-heading text-xl font-extrabold text-brand-gold tabular-nums">
                    {item.step}
                  </span>
                  <span className="rounded bg-navy-900 px-2 py-0.5 text-[11px] font-semibold text-slate-300">
                    {item.timing}
                  </span>
                </div>
                <h3 className="mt-3 font-heading text-sm font-bold leading-snug text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">{item.detail}</p>
              </div>
              <div className="mt-4 h-0.5 w-10 bg-brand-gradient" aria-hidden="true" />
            </li>
          ))}
        </ol>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-navy-800 pt-6 text-sm text-slate-300">
          <p>
            Need a personal timeline for the next intake?{' '}
            <Link href="/apply" className="font-semibold text-brand-gold hover:underline">
              Start your online application
            </Link>
            .
          </p>
          <p className="text-xs text-slate-400">
            Timeline estimates assume complete SSC/HSC certificates and valid passport.
          </p>
        </div>
      </div>
    </section>
  );
}
