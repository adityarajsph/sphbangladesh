import { CheckCircle2 } from 'lucide-react';
import { SERVICES } from '@/data/services';
import { buildPageMetadata } from '@/lib/seo';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import Button from '@/components/ui/Button';
import FinalCtaSection from '@/components/sections/FinalCtaSection';

export const metadata = buildPageMetadata({
  title: 'Our 9 MBBS Abroad Services in Bangladesh',
  description:
    'Detailed overview of SPH Bangladesh services: one-to-one counselling, university selection, admission letters, MOFA & visa support, Dhaka departure, hostel placement, halal food, and 6-year care.',
  path: '/services',
});

export default function ServicesPage() {
  return (
    <>
      <section className="bg-navy-900 py-14 text-white md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Services', href: '/services' }]} dark />
          <h1 className="font-heading text-3xl font-bold sm:text-4xl">
            End-to-End Support From Dhaka Counselling to Campus Graduation
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-300">
            Every stage below is structured around practical problems Bangladeshi families face
            when sending a student abroad for six years: documentation, legal bank remittance,
            cold-weather preparation, halal meals, and on-arrival care.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href="/apply">Start Application</Button>
            <Button href="/admission-process" variant="secondaryDark">
              View 7-Step Timeline
            </Button>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6 lg:px-8">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              id={service.id}
              className="grid grid-cols-1 gap-6 rounded-panel border border-slate-200 bg-white p-6 shadow-card lg:grid-cols-12 lg:p-8"
            >
              <div className="lg:col-span-4">
                <span className="inline-block rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-brand-blue">
                  Service {service.stepNumber}
                </span>
                <h2 className="mt-3 font-heading text-xl font-bold text-slate-900 sm:text-2xl">
                  {service.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {service.shortDesc}
                </p>
              </div>

              <div className="lg:col-span-5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  How It Works In Practice
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {service.details.map((d, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-brand-green"
                        aria-hidden="true"
                      />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col justify-center rounded-card border border-emerald-200 bg-emerald-50/60 p-5 lg:col-span-3">
                <p className="text-xs font-bold uppercase tracking-wider text-brand-green">
                  Key Outcome
                </p>
                <p className="mt-1.5 text-sm font-semibold leading-relaxed text-slate-900">
                  {service.outcome}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
