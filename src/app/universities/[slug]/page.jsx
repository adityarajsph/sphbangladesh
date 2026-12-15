import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { Award, Building2, CheckCircle2, ArrowRight } from 'lucide-react';
import { UNIVERSITIES, getUniversityBySlug } from '@/data/universities';
import { formatBdtFromUsd, formatUsd } from '@/lib/utils';
import { buildPageMetadata } from '@/lib/seo';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import CountryFlag from '@/components/ui/CountryFlag';
import BmdcNotice from '@/components/ui/BmdcNotice';
import Button from '@/components/ui/Button';
import LeadForm from '@/components/forms/LeadForm';

export function generateStaticParams() {
  return UNIVERSITIES.map((u) => ({ slug: u.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const uni = getUniversityBySlug(slug);
  if (!uni) return {};

  return buildPageMetadata({
    title: `${uni.name} (${uni.shortName}): MBBS Fees & Admission from Bangladesh`,
    description: `${uni.name} in ${uni.city}, ${uni.countryName}: Official Contractor admission via SPH Bangladesh. View indicative BDT & USD tuition, hostel info, and WDOMS recognition.`,
    path: `/universities/${uni.slug}`,
  });
}

export default async function UniversityDetailPage({ params }) {
  const { slug } = await params;
  const uni = getUniversityBySlug(slug);
  if (!uni) notFound();

  const sixYearTuitionUsd = uni.annualTuitionUsd * 6;
  const sixYearHostelUsd = uni.annualHostelUsd * 6;

  return (
    <>
      <section className="bg-navy-900 py-12 text-white md:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <Breadcrumbs
              items={[
                { label: 'Universities', href: '/universities' },
                { label: uni.name, href: `/universities/${uni.slug}` },
              ]}
              dark
            />

            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-gold/40 bg-navy-800 px-3 py-1 text-xs font-semibold text-brand-gold">
                <Award className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Official Contractor · Study Palace Hub</span>
              </span>
              {uni.isPlaceholderData && (
                <span className="rounded-full bg-amber-200 px-3 py-1 text-xs font-bold text-amber-950">
                  Staging Placeholder Data
                </span>
              )}
            </div>

            <h1 className="mt-4 font-heading text-3xl font-bold leading-tight sm:text-4xl">
              {uni.name}
            </h1>

            <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-slate-300">
              <span className="inline-flex items-center gap-2">
                <CountryFlag slug={uni.countrySlug} className="h-4 w-6 rounded-[2px]" />
                <span>
                  {uni.city}, {uni.countryName}
                </span>
              </span>
              <span>·</span>
              <span>Founded {uni.founded}</span>
              <span>·</span>
              <span>{uni.type}</span>
            </div>

            <p className="mt-4 text-base leading-relaxed text-slate-200">{uni.summary}</p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Button href={`/apply?country=${uni.countryName}`}>
                Apply to {uni.shortName}
              </Button>
              <Button href={`/countries/${uni.countrySlug}`} variant="secondaryDark">
                Explore {uni.countryName} Guide
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[3/2] overflow-hidden rounded-panel border border-navy-700 bg-navy-800 shadow-xl">
              <Image
                src={uni.image}
                alt={uni.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-10 lg:col-span-8">
            <div>
              <h2 className="font-heading text-2xl font-bold text-slate-900">
                University Overview
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-700">{uni.overview}</p>
            </div>

            <div>
              <h2 className="font-heading text-xl font-bold text-slate-900">
                Programme & Clinical Highlights
              </h2>
              <ul className="mt-4 space-y-2.5">
                {uni.programmeHighlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-green" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Fee Summary Table */}
            <div>
              <h2 className="font-heading text-xl font-bold text-slate-900">
                Indicative Tuition & Hostel Schedule ({uni.duration})
              </h2>
              <div className="mt-4 overflow-hidden rounded-panel border border-slate-200 bg-white">
                <table className="w-full text-left text-sm">
                  <thead className="bg-navy-900 text-xs uppercase tracking-wider text-slate-200">
                    <tr>
                      <th className="px-5 py-3.5 font-semibold">Fee Item</th>
                      <th className="px-5 py-3.5 font-semibold">Indicative USD</th>
                      <th className="px-5 py-3.5 font-semibold">Indicative BDT</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    <tr>
                      <td className="px-5 py-3.5 font-medium text-slate-900">Annual Tuition Fee</td>
                      <td className="px-5 py-3.5 text-slate-700">{formatUsd(uni.annualTuitionUsd)} / yr</td>
                      <td className="px-5 py-3.5 font-semibold text-navy-900">
                        {formatBdtFromUsd(uni.annualTuitionUsd)} / yr
                      </td>
                    </tr>
                    <tr>
                      <td className="px-5 py-3.5 font-medium text-slate-900">Annual Hostel Fee</td>
                      <td className="px-5 py-3.5 text-slate-700">{formatUsd(uni.annualHostelUsd)} / yr</td>
                      <td className="px-5 py-3.5 font-semibold text-navy-900">
                        {formatBdtFromUsd(uni.annualHostelUsd)} / yr
                      </td>
                    </tr>
                    <tr className="bg-slate-50">
                      <td className="px-5 py-3.5 font-bold text-slate-900">
                        6-Year Tuition + Hostel Subtotal
                      </td>
                      <td className="px-5 py-3.5 font-bold text-slate-900">
                        {formatUsd(sixYearTuitionUsd + sixYearHostelUsd)}
                      </td>
                      <td className="px-5 py-3.5 font-bold text-brand-green">
                        {formatBdtFromUsd(sixYearTuitionUsd + sixYearHostelUsd)}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-2 text-xs text-slate-500">
                Excludes airfare from Dhaka, visa fees, medical insurance, and monthly food/personal
                living expenses.
              </p>
            </div>

            {/* Hostel & Recognition */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-panel border border-slate-200 bg-slate-50 p-6">
                <h2 className="flex items-center gap-2 font-heading text-lg font-bold text-slate-900">
                  <Building2 className="h-4 w-4 text-brand-blue" aria-hidden="true" />
                  <span>Hostel Accommodation</span>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-700">{uni.hostelInfo}</p>
              </div>

              <div className="rounded-panel border border-slate-200 bg-slate-50 p-6">
                <h2 className="font-heading text-lg font-bold text-slate-900">
                  Recognition & Credentials
                </h2>
                <ul className="mt-3 space-y-2 text-sm text-slate-700">
                  {uni.recognition.map((rec, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-green" aria-hidden="true" />
                      <span>{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <BmdcNotice />

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6">
              <Link
                href="/universities"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue hover:underline"
              >
                <ArrowRight className="h-4 w-4 rotate-180" aria-hidden="true" />
                <span>Back to all partner universities</span>
              </Link>
              <Link
                href="/fees-and-costs"
                className="text-sm font-semibold text-brand-green hover:underline"
              >
                Compare in interactive BDT calculator
              </Link>
            </div>
          </div>

          <aside className="lg:col-span-4">
            <div className="sticky top-28 rounded-panel border border-slate-200 bg-white p-6 shadow-card">
              <p className="text-xs font-bold uppercase tracking-wider text-brand-green">
                Direct Application Desk
              </p>
              <h2 className="mt-1 font-heading text-xl font-bold text-slate-900">
                Request {uni.shortName} Seat & Fee Sheet
              </h2>
              <p className="mt-1.5 mb-5 text-xs text-slate-600">
                Get the 2026-27 official invoice template and eligibility check for {uni.name}.
              </p>
              <LeadForm
                variant="modal"
                defaultCountry={uni.countryName}
                sourceTag={`university_${uni.slug}`}
                submitLabel={`Enquire for ${uni.shortName}`}
              />
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
