import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { COUNTRIES } from '@/data/countries';
import { usdRangeToBdtLabel } from '@/lib/utils';
import SectionHeading from '@/components/ui/SectionHeading';
import CountryFlag from '@/components/ui/CountryFlag';
import Button from '@/components/ui/Button';

export default function DestinationsSection() {
  const primary = COUNTRIES.filter((c) => c.priority === 'primary');
  const secondary = COUNTRIES.find((c) => c.priority === 'secondary');

  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Study Destinations"
            title="Four Primary Destinations Focused on Budget and Recognition"
            description="We focus on Russia, Kyrgyzstan, Kazakhstan, and Uzbekistan because their 6-year English-medium state universities give Bangladeshi families predictable BDT budgets and verified WDOMS listings."
          />
          <Button href="/countries" variant="secondary" className="shrink-0">
            Compare All 5 Countries
          </Button>
        </div>

        {/* Primary 4 destinations: featured Russia wide card + 3 asymmetric columns */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {primary.map((country, index) => {
            const isRussiaLead = index === 0;
            const bdtLabel = usdRangeToBdtLabel(
              country.annualTuitionUsdMin,
              country.annualTuitionUsdMax
            );

            return (
              <Link
                key={country.slug}
                href={`/countries/${country.slug}`}
                className={`group overflow-hidden rounded-panel border border-slate-200 bg-white shadow-card transition-all duration-200 hover:-translate-y-1 hover:border-brand-blue/40 hover:shadow-card-hover ${
                  isRussiaLead
                    ? 'lg:col-span-12 lg:grid lg:grid-cols-12'
                    : 'lg:col-span-4 flex flex-col'
                }`}
              >
                <div
                  className={`relative overflow-hidden bg-navy-900 ${
                    isRussiaLead ? 'aspect-[16/10] lg:col-span-5 lg:aspect-auto' : 'aspect-[16/10]'
                  }`}
                >
                  <Image
                    src={country.image}
                    alt={country.imageAlt}
                    fill
                    sizes={isRussiaLead ? '(max-width: 1024px) 100vw, 42vw' : '(max-width: 1024px) 100vw, 33vw'}
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>

                <div
                  className={`flex flex-1 flex-col justify-between p-6 ${
                    isRussiaLead ? 'lg:col-span-7 lg:p-8' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <CountryFlag slug={country.slug} />
                        <h3 className="font-heading text-xl font-bold text-slate-900 group-hover:text-brand-blue">
                          {country.shortLabel}
                        </h3>
                      </div>
                      <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-brand-green">
                        {isRussiaLead ? 'Most Popular' : `0${country.order} Primary`}
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {country.oneLineSummary}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-slate-100 pt-4">
                    <dl className="grid grid-cols-2 gap-3 text-xs">
                      <div>
                        <dt className="text-slate-500">Course Duration</dt>
                        <dd className="mt-0.5 font-semibold text-slate-900">{country.duration}</dd>
                      </div>
                      <div>
                        <dt className="text-slate-500">Indicative Annual Tuition</dt>
                        <dd className="mt-0.5 font-semibold text-navy-900">
                          {bdtLabel}{' '}
                          <span className="font-normal text-slate-500">
                            (${country.annualTuitionUsdMin.toLocaleString()}–$
                            {country.annualTuitionUsdMax.toLocaleString()})
                          </span>
                        </dd>
                      </div>
                    </dl>
                    <div className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue">
                      <span>Read {country.name} Guide</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Secondary Destination: Georgia (Smaller, visually understated, labelled "Also available") */}
        {secondary && (
          <div className="mt-8 rounded-card border border-slate-200 bg-slate-50 p-5 sm:p-6">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
              <div className="flex items-start gap-3.5">
                <CountryFlag slug={secondary.slug} className="mt-1 h-5 w-8 shrink-0 rounded-[3px] border border-slate-300" />
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-slate-300 bg-white px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-slate-700">
                      Also available
                    </span>
                    <h3 className="font-heading text-lg font-bold text-slate-900">
                      {secondary.shortLabel}
                    </h3>
                  </div>
                  <p className="mt-1.5 max-w-2xl text-sm text-slate-600">
                    {secondary.oneLineSummary} Annual tuition:{' '}
                    <span className="font-semibold text-slate-800">
                      {usdRangeToBdtLabel(
                        secondary.annualTuitionUsdMin,
                        secondary.annualTuitionUsdMax
                      )}
                    </span>{' '}
                    (${secondary.annualTuitionUsdMin.toLocaleString()}–$
                    {secondary.annualTuitionUsdMax.toLocaleString()}/yr).
                  </p>
                </div>
              </div>

              <Link
                href={`/countries/${secondary.slug}`}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-navy-900 transition-colors hover:border-navy-900"
              >
                <span>View Georgia Details</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
