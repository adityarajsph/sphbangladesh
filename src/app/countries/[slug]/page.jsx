import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, CheckCircle2, FileText, Plane, Thermometer } from 'lucide-react';
import { COUNTRIES, getCountryBySlug } from '@/data/countries';
import { getUniversitiesByCountry } from '@/data/universities';
import { formatBdtFromUsd, formatUsd, usdRangeToBdtLabel } from '@/lib/utils';
import { buildPageMetadata } from '@/lib/seo';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import CountryFlag from '@/components/ui/CountryFlag';
import BmdcNotice from '@/components/ui/BmdcNotice';
import Accordion from '@/components/ui/Accordion';
import Button from '@/components/ui/Button';
import LeadForm from '@/components/forms/LeadForm';

export function generateStaticParams() {
  return COUNTRIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const country = getCountryBySlug(slug);
  if (!country) return {};

  return buildPageMetadata({
    title: `${country.shortLabel} for Bangladeshi Students (2026-27)`,
    description: `Study ${country.shortLabel} from Bangladesh: indicative tuition in BDT & USD, SSC/HSC eligibility, top WHO-listed universities, halal food, winter climate, visa process, and BMDC notes.`,
    path: `/countries/${country.slug}`,
    keywords: [
      `${country.shortLabel} for Bangladeshi students`,
      `${country.shortLabel} fees in BDT`,
      `Study MBBS in ${country.name} from Dhaka`,
    ],
  });
}

export default async function CountryDetailPage({ params }) {
  const { slug } = await params;
  const country = getCountryBySlug(slug);
  if (!country) notFound();

  const universities = getUniversitiesByCountry(country.slug);
  const isSecondary = country.priority === 'secondary';
  const annualBdt = usdRangeToBdtLabel(country.annualTuitionUsdMin, country.annualTuitionUsdMax);

  return (
    <>
      {/* Hero (lighter neutral/slate hero for secondary Georgia; full navy for primary 4) */}
      <section
        className={
          isSecondary
            ? 'border-b border-slate-200 bg-slate-100 py-12 text-slate-900 md:py-16'
            : 'bg-navy-900 py-12 text-white md:py-16'
        }
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <Breadcrumbs
              items={[
                { label: 'Countries', href: '/countries' },
                { label: country.name, href: `/countries/${country.slug}` },
              ]}
              dark={!isSecondary}
            />

            <div className="flex flex-wrap items-center gap-3">
              <CountryFlag slug={country.slug} className="h-6 w-9 rounded-[3px] border border-slate-300" />
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  isSecondary
                    ? 'border border-slate-300 bg-white text-slate-700'
                    : 'bg-navy-800 text-brand-gold border border-navy-700'
                }`}
              >
                {isSecondary ? 'Also available' : `Primary Destination #${country.order}`}
              </span>
            </div>

            <h1 className="mt-4 font-heading text-3xl font-bold leading-tight sm:text-4xl">
              {country.shortLabel} for Bangladeshi Students
            </h1>
            <p
              className={`mt-3 text-base leading-relaxed sm:text-lg ${
                isSecondary ? 'text-slate-600' : 'text-slate-300'
              }`}
            >
              {country.overview}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Button href={`/apply?country=${country.name}`}>
                Apply for {country.name}
              </Button>
              <Button
                href={`/fees-and-costs?country=${country.slug}`}
                variant={isSecondary ? 'secondary' : 'secondaryDark'}
              >
                Calculate 6-Year BDT Cost
              </Button>
            </div>
          </div>

          {/* Quick-Facts Card */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-panel border border-slate-200 bg-white text-slate-900 shadow-card">
              <div className="relative aspect-[16/9] bg-navy-900">
                <Image
                  src={country.image}
                  alt={country.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
              <div className="p-5 sm:p-6">
                <h2 className="font-heading text-base font-bold text-navy-900">
                  {country.name} Quick Facts
                </h2>
                <dl className="mt-3 divide-y divide-slate-100 text-sm">
                  <div className="flex justify-between gap-4 py-2">
                    <dt className="text-slate-500">Duration</dt>
                    <dd className="text-right font-semibold text-slate-900">{country.duration}</dd>
                  </div>
                  <div className="flex justify-between gap-4 py-2">
                    <dt className="text-slate-500">Medium of Study</dt>
                    <dd className="text-right font-semibold text-slate-900">{country.medium}</dd>
                  </div>
                  <div className="flex justify-between gap-4 py-2">
                    <dt className="text-slate-500">Indicative Tuition</dt>
                    <dd className="text-right font-semibold text-brand-green">{annualBdt}/yr</dd>
                  </div>
                  <div className="flex justify-between gap-4 py-2">
                    <dt className="text-slate-500">Main Intake</dt>
                    <dd className="text-right font-semibold text-slate-900">{country.intakeMonth}</dd>
                  </div>
                  <div className="flex justify-between gap-4 py-2">
                    <dt className="text-slate-500">Monthly Living Est.</dt>
                    <dd className="text-right font-semibold text-slate-900">
                      {formatBdtFromUsd(country.monthlyLivingUsd)} (~${country.monthlyLivingUsd})
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main content */}
      <section className="py-14 md:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-12 lg:col-span-8">
            {/* Reasons */}
            <div>
              <h2 className="font-heading text-2xl font-bold text-slate-900">
                Why Bangladeshi Students Choose {country.name}
              </h2>
              <ul className="mt-4 space-y-3">
                {country.reasons.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm leading-relaxed text-slate-700 sm:text-base">
                    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-brand-green" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Eligibility & Documents */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-panel border border-slate-200 bg-slate-50 p-6">
                <h2 className="font-heading text-lg font-bold text-slate-900">
                  Bangladesh Eligibility (SSC & HSC)
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
                  {country.eligibilityNotes.map((note, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-blue" />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/eligibility"
                  className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-brand-blue hover:underline"
                >
                  <span>Test your GPA on our Eligibility Checker</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>

              <div className="rounded-panel border border-slate-200 bg-slate-50 p-6">
                <h2 className="flex items-center gap-2 font-heading text-lg font-bold text-slate-900">
                  <FileText className="h-4 w-4 text-brand-green" aria-hidden="true" />
                  <span>Required Documents</span>
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
                  {country.documents.map((doc, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-green" />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Fee Breakdown Table */}
            <div>
              <h2 className="font-heading text-2xl font-bold text-slate-900">
                Indicative Annual Cost Breakdown ({country.name})
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Shown in USD (typical university invoice currency) alongside indicative BDT planning
                notes.
              </p>
              <div className="mt-4 overflow-hidden rounded-panel border border-slate-200 bg-white">
                <table className="w-full text-left text-sm">
                  <thead className="bg-navy-900 text-xs uppercase tracking-wider text-slate-200">
                    <tr>
                      <th className="px-5 py-3.5 font-semibold">Expense Category</th>
                      <th className="px-5 py-3.5 font-semibold">Indicative Range</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {country.feeBreakdown.map((row) => (
                      <tr key={row.item}>
                        <td className="px-5 py-3.5 font-medium text-slate-900">{row.item}</td>
                        <td className="px-5 py-3.5 font-semibold text-navy-900">{row.usdRange}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Top Universities in this Country */}
            <div>
              <h2 className="font-heading text-2xl font-bold text-slate-900">
                Partner Universities in {country.name} ({universities.length})
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {universities.map((uni) => (
                  <Link
                    key={uni.slug}
                    href={`/universities/${uni.slug}`}
                    className="group rounded-panel border border-slate-200 bg-white p-5 shadow-card transition-all hover:-translate-y-0.5 hover:border-brand-blue/40"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-brand-green">{uni.city}</span>
                      <span className="rounded-full bg-navy-900 px-2.5 py-0.5 text-[10px] font-semibold text-brand-gold">
                        Official Contractor
                      </span>
                    </div>
                    <h3 className="mt-2 font-heading text-lg font-bold text-slate-900 group-hover:text-brand-blue">
                      {uni.name}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{uni.summary}</p>
                    <p className="mt-3 text-xs font-bold text-navy-900">
                      Tuition: {formatBdtFromUsd(uni.annualTuitionUsd)} / yr ({formatUsd(uni.annualTuitionUsd)})
                    </p>
                  </Link>
                ))}
              </div>
            </div>

            {/* Climate, Halal Food, Visa & BMDC */}
            <div className="space-y-5">
              <div className="rounded-panel border border-slate-200 bg-white p-6">
                <h2 className="flex items-center gap-2 font-heading text-xl font-bold text-slate-900">
                  <Thermometer className="h-5 w-5 text-brand-blue" aria-hidden="true" />
                  <span>Climate, Living Cost & Halal Food</span>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-700">
                  {country.foodAndClimate}
                </p>
              </div>

              <div className="rounded-panel border border-slate-200 bg-white p-6">
                <h2 className="flex items-center gap-2 font-heading text-xl font-bold text-slate-900">
                  <Plane className="h-5 w-5 text-brand-green" aria-hidden="true" />
                  <span>Student Visa Process From Bangladesh</span>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-700">{country.visaProcess}</p>
              </div>

              <div className="rounded-panel border border-slate-200 bg-slate-50 p-6">
                <h2 className="font-heading text-xl font-bold text-slate-900">
                  Licensing & Career Pathway (BMDC)
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
                  {country.licensingNote}
                </p>
              </div>
            </div>

            <BmdcNotice />

            {/* Country FAQs */}
            <div>
              <h2 className="mb-4 font-heading text-2xl font-bold text-slate-900">
                Frequently Asked Questions About {country.name}
              </h2>
              <Accordion items={country.faqs} />
            </div>
          </div>

          {/* Sticky Sidebar Lead Form */}
          <aside className="lg:col-span-4">
            <div className="sticky top-28 rounded-panel border border-slate-200 bg-white p-6 shadow-card">
              <p className="text-xs font-bold uppercase tracking-wider text-brand-green">
                Free {country.name} Assessment
              </p>
              <h2 className="mt-1 font-heading text-xl font-bold text-slate-900">
                Get Written {country.name} University Options
              </h2>
              <p className="mt-1.5 mb-5 text-xs leading-relaxed text-slate-600">
                Receive verified 2026-27 seat availability and a 6-year BDT fee sheet tailored to
                your SSC/HSC GPA.
              </p>
              <LeadForm
                variant="modal"
                defaultCountry={country.name}
                sourceTag={`country_${country.slug}`}
                submitLabel={`Request ${country.name} Fee Sheet`}
              />
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
