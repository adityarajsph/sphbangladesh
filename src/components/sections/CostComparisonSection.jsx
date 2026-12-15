import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '@/data/site';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';

const COMPARISON_ROWS = [
  {
    track: 'Private Medical College in Bangladesh (Indicative)',
    badge: 'Domestic Benchmark',
    tuitionSixYear: 'BDT 18.0 – 25.0+ Lakh (Tuition & Admission Govt/Private ceiling + session charges)',
    livingSixYear: 'BDT 7.0 – 12.0 Lakh (Dhaka/city hostel & food)',
    totalIndicative: 'BDT 25.0 – 38.0+ Lakh (seats strictly competitive via national merit)',
    highlight: false,
  },
  {
    track: 'Kyrgyzstan & Uzbekistan Public Universities',
    badge: 'Lowest Total Budget',
    tuitionSixYear: 'BDT 21.6 – 31.7 Lakh ($18,000 – $26,400 over 6 yrs)',
    livingSixYear: 'BDT 12.2 – 15.5 Lakh (Hostel + halal meals)',
    totalIndicative: 'BDT 33.8 – 47.2 Lakh (6-year full academic + living estimate)',
    highlight: true,
  },
  {
    track: 'Russia Public Federal & State Universities',
    badge: 'Most Chosen by BD Families',
    tuitionSixYear: 'BDT 25.2 – 44.6 Lakh ($21,000 – $37,200 over 6 yrs)',
    livingSixYear: 'BDT 14.0 – 18.0 Lakh (Heated hostel + groceries)',
    totalIndicative: 'BDT 39.2 – 62.6 Lakh (varies strongly by Samara/Cherkessk vs Kazan)',
    highlight: true,
  },
  {
    track: 'Kazakhstan State Universities (Placeholder)',
    badge: 'Central Asia Option',
    tuitionSixYear: 'BDT 25.9 – 37.4 Lakh ($21,600 – $31,200 over 6 yrs)',
    livingSixYear: 'BDT 13.5 – 17.0 Lakh (Hostel + living)',
    totalIndicative: 'BDT 39.4 – 54.4 Lakh (verify 2026-27 signed contract)',
    highlight: false,
  },
  {
    track: 'Georgia European ECTS Track (Also available)',
    badge: 'Higher Budget',
    tuitionSixYear: 'BDT 34.5 – 54.0 Lakh ($28,800 – $45,000 over 6 yrs)',
    livingSixYear: 'BDT 21.0 – 27.0 Lakh (Tbilisi flat/hostel & living)',
    totalIndicative: 'BDT 55.5 – 81.0 Lakh (suited to families seeking ECTS framework)',
    highlight: false,
  },
];

export default function CostComparisonSection() {
  return (
    <section className="bg-slate-50 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="BDT Budget Planning"
            title="How Abroad MBBS Costs Compare With Private Medical Study in Bangladesh"
            description={`Indicative 6-year planning ranges calculated at BDT ${SITE_CONFIG.exchangeRateUsdToBdt} per USD. Always compare total tuition plus six years of living costs before choosing a country.`}
          />
          <Button href="/fees-and-costs" className="shrink-0">
            <span>Open BDT Fee Calculator</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>

        <div className="mt-10 overflow-x-auto rounded-panel border border-slate-200 bg-white shadow-card">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="border-b border-slate-200 bg-navy-900 text-xs uppercase tracking-wider text-slate-200">
              <tr>
                <th className="px-5 py-4 font-semibold">Study Track</th>
                <th className="px-5 py-4 font-semibold">Indicative 6-Year Tuition</th>
                <th className="px-5 py-4 font-semibold">Indicative Hostel & Living (6 Yrs)</th>
                <th className="px-5 py-4 font-semibold">Estimated Total Range (BDT)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.track} className={row.highlight ? 'bg-emerald-50/30' : 'bg-white'}>
                  <td className="px-5 py-4 align-top">
                    <div className="font-heading font-bold text-slate-900">{row.track}</div>
                    <span className="mt-1 inline-block rounded-full border border-slate-200 bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700">
                      {row.badge}
                    </span>
                  </td>
                  <td className="px-5 py-4 align-top text-slate-700">{row.tuitionSixYear}</td>
                  <td className="px-5 py-4 align-top text-slate-700">{row.livingSixYear}</td>
                  <td className="px-5 py-4 align-top font-semibold text-navy-900">
                    {row.totalIndicative}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <p>
            Disclaimer: Figures above are indicative staging estimates excluding international
            airfare, personal shopping, and bank remittance charges. Request an official university
            fee letter before making payments.
          </p>
          <Link href="/fees-and-costs" className="font-semibold text-brand-blue hover:underline">
            Calculate by specific university
          </Link>
        </div>
      </div>
    </section>
  );
}
