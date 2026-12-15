import { Briefcase, MapPin } from 'lucide-react';
import { CAREER_OPENINGS } from '@/data/events';
import { buildPageMetadata } from '@/lib/seo';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import LeadForm from '@/components/forms/LeadForm';

export const metadata = buildPageMetadata({
  title: 'Careers at SPH Bangladesh (Dhaka & Regional Desks)',
  description:
    'Explore open admissions counsellor, visa documentation, and regional outreach roles at SPH Bangladesh.',
  path: '/career',
});

export default function CareerPage() {
  return (
    <>
      <section className="bg-navy-900 py-14 text-white md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Career', href: '/career' }]} dark />
          <h1 className="font-heading text-3xl font-bold sm:text-4xl">
            Careers at SPH Bangladesh
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-300">
            Join our Dhaka counselling desk and student operations team. Roles listed below are
            staging openings pending HR confirmation.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-5 lg:col-span-7">
            <h2 className="font-heading text-2xl font-bold text-slate-900">
              Current Openings (Staging Placeholders)
            </h2>
            {CAREER_OPENINGS.map((job) => (
              <article
                key={job.id}
                className="rounded-panel border border-slate-200 bg-white p-6 shadow-card"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-green">
                    <Briefcase className="h-4 w-4" aria-hidden="true" />
                    <span>{job.experience}</span>
                  </span>
                  <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800">
                    Placeholder Role
                  </span>
                </div>
                <h3 className="mt-2 font-heading text-xl font-bold text-slate-900">{job.title}</h3>
                <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-slate-500">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{job.location}</span>
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{job.summary}</p>
              </article>
            ))}
          </div>

          <div className="lg:col-span-5">
            <div className="sticky top-28 rounded-panel border border-slate-200 bg-white p-6 shadow-card">
              <h2 className="font-heading text-xl font-bold text-slate-900">
                General Career Application
              </h2>
              <p className="mt-1 mb-5 text-xs text-slate-600">
                Select “Not sure yet” for destination and note the role you are applying for in the
                message box.
              </p>
              <LeadForm
                variant="inline"
                defaultCountry="Not sure yet"
                sourceTag="career_application"
                submitLabel="Submit Candidate Details"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
