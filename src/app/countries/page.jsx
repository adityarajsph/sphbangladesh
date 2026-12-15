import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { COUNTRIES } from '@/data/countries';
import { SITE_CONFIG } from '@/data/site';
import { formatBdtFromUsd, usdRangeToBdtLabel } from '@/lib/utils';
import { buildPageMetadata } from '@/lib/seo';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import CountryFlag from '@/components/ui/CountryFlag';
import BmdcNotice from '@/components/ui/BmdcNotice';
import Button from '@/components/ui/Button';

export const metadata = buildPageMetadata({
  title: 'MBBS Abroad Destinations from Bangladesh',
  description:
    'Side-by-side comparison of MBBS in Russia, Kyrgyzstan, Kazakhstan, Uzbekistan, and Georgia for Bangladeshi students: duration, indicative BDT tuition, living cost, climate, and BMDC recognition.',
  path: '/countries',
});

export default function CountriesIndexPage() {
  const primary = COUNTRIES.filter((c) => c.priority === 'primary');
  const secondary = COUNTRIES.find((c) => c.priority === 'secondary');

  return (
    <>
      <section className="bg-navy-900 py-14 text-white md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Countries', href: '/countries' }]} dark />
          <h1 className="font-heading text-3xl font-bold sm:text-4xl">
            Compare MBBS Abroad Destinations From Bangladesh
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-300">
            Russia, Kyrgyzstan, Kazakhstan, and Uzbekistan are our four primary destinations because
            they offer strong public-university clinical training within reachable BDT budgets.
            Georgia is available as a secondary option for families specifically targeting a 360
            ECTS European framework.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Primary 4 Cards */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {primary.map((c) => (
              <article
                key={c.slug}
                className="flex flex-col overflow-hidden rounded-panel border border-slate-200 bg-white shadow-card"
              >
                <div className="relative aspect-[16/9] bg-navy-900">
                  <Image
                    src={c.image}
                    alt={c.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <CountryFlag slug={c.slug} />
                        <h2 className="font-heading text-xl font-bold text-slate-900">
                          {c.shortLabel}
                        </h2>
                      </div>
                      <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-brand-green">
                        Primary #{c.order}
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">{c.overview}</p>
                    <dl className="mt-4 grid grid-cols-2 gap-3 rounded-card bg-slate-50 p-3.5 text-xs">
                      <div>
                        <dt className="text-slate-500">Annual Tuition</dt>
                        <dd className="mt-0.5 font-bold text-navy-900">
                          {usdRangeToBdtLabel(c.annualTuitionUsdMin, c.annualTuitionUsdMax)}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-slate-500">Duration & Medium</dt>
                        <dd className="mt-0.5 font-semibold text-slate-900">
                          {c.durationYears} Yrs · {c.medium}
                        </dd>
                      </div>
                    </dl>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                    <Link
                      href={`/countries/${c.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue hover:underline"
                    >
                      <span>Open Full {c.name} Guide</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <Link
                      href={`/universities?country=${c.slug}`}
                      className="text-xs font-semibold text-slate-600 hover:text-navy-900"
                    >
                      Universities
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Side-by-side comparison table across all 5 */}
          <div className="mt-14">
            <h2 className="font-heading text-2xl font-bold text-slate-900">
              Side-by-Side Country Comparison (Indicative 2026-27)
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              BDT figures assume an indicative conversion rate of BDT{' '}
              {SITE_CONFIG.exchangeRateUsdToBdt} per USD.
            </p>

            <div className="mt-6 overflow-x-auto rounded-panel border border-slate-200 bg-white shadow-card">
              <table className="w-full min-w-[920px] text-left text-xs sm:text-sm">
                <thead className="bg-navy-900 text-xs uppercase tracking-wider text-slate-200">
                  <tr>
                    <th className="px-4 py-3.5 font-semibold">Country</th>
                    <th className="px-4 py-3.5 font-semibold">Duration</th>
                    <th className="px-4 py-3.5 font-semibold">Medium</th>
                    <th className="px-4 py-3.5 font-semibold">Annual Tuition (Indicative)</th>
                    <th className="px-4 py-3.5 font-semibold">Est. Living / Month</th>
                    <th className="px-4 py-3.5 font-semibold">Climate & Recognition</th>
                    <th className="px-4 py-3.5 font-semibold">Best Suited For</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {COUNTRIES.map((c) => (
                    <tr
                      key={c.slug}
                      className={c.priority === 'secondary' ? 'bg-slate-50/80' : 'bg-white'}
                    >
                      <td className="px-4 py-4 align-top">
                        <Link
                          href={`/countries/${c.slug}`}
                          className="inline-flex items-center gap-2 font-heading font-bold text-navy-900 hover:text-brand-blue"
                        >
                          <CountryFlag slug={c.slug} className="h-3.5 w-5 shrink-0 rounded-[2px]" />
                          <span>{c.name}</span>
                        </Link>
                        {c.priority === 'secondary' && (
                          <span className="mt-1 block text-[11px] font-semibold text-slate-500">
                            Also available
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-4 align-top text-slate-700">{c.duration}</td>
                      <td className="px-4 py-4 align-top text-slate-700">{c.medium}</td>
                      <td className="px-4 py-4 align-top font-semibold text-slate-900">
                        {usdRangeToBdtLabel(c.annualTuitionUsdMin, c.annualTuitionUsdMax)}
                        <span className="block text-xs font-normal text-slate-500">
                          (${c.annualTuitionUsdMin.toLocaleString()}–$
                          {c.annualTuitionUsdMax.toLocaleString()}/yr)
                        </span>
                      </td>
                      <td className="px-4 py-4 align-top text-slate-700">
                        {formatBdtFromUsd(c.monthlyLivingUsd)}
                        <span className="block text-xs text-slate-500">
                          (~${c.monthlyLivingUsd}/mo)
                        </span>
                      </td>
                      <td className="px-4 py-4 align-top text-slate-600">
                        <p>{c.climateSummary}</p>
                        <p className="mt-1 text-xs font-medium text-slate-800">
                          {c.recognitionSummary}
                        </p>
                      </td>
                      <td className="px-4 py-4 align-top text-slate-700">{c.bestSuitedFor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Secondary Georgia callout card */}
          {secondary && (
            <div className="mt-10 rounded-panel border border-slate-200 bg-slate-50 p-6">
              <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                <div>
                  <span className="rounded-full border border-slate-300 bg-white px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-slate-700">
                    Also available
                  </span>
                  <h3 className="mt-2 font-heading text-xl font-bold text-slate-900">
                    {secondary.shortLabel} (360 ECTS European Track)
                  </h3>
                  <p className="mt-1.5 max-w-3xl text-sm text-slate-600">{secondary.overview}</p>
                </div>
                <Button href={`/countries/${secondary.slug}`} variant="secondary" className="shrink-0">
                  View Georgia Page
                </Button>
              </div>
            </div>
          )}

          <div className="mt-10">
            <BmdcNotice />
          </div>
        </div>
      </section>
    </>
  );
}
