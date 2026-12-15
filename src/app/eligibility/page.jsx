import { buildPageMetadata } from '@/lib/seo';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import EligibilityChecker from '@/components/sections/EligibilityChecker';
import BmdcNotice from '@/components/ui/BmdcNotice';
import FinalCtaSection from '@/components/sections/FinalCtaSection';

export const metadata = buildPageMetadata({
  title: 'MBBS Abroad Eligibility From Bangladesh (SSC & HSC GPA)',
  description:
    'Check SSC and HSC GPA requirements with Biology, Chemistry, and Physics, age limits, passport validity, and country entrance rules for Bangladeshi MBBS abroad aspirants.',
  path: '/eligibility',
});

const COUNTRY_RULES = [
  {
    country: 'Russia',
    gpaPlaceholder: 'Combined 7.0+ · Biology 3.5+ (Placeholder baseline)',
    entrance: 'University online Biology/Chemistry screening at select federal universities',
  },
  {
    country: 'Kyrgyzstan',
    gpaPlaceholder: 'Combined 7.0+ · Biology 3.5+ (Placeholder baseline)',
    entrance: 'Document review & basic English readiness check',
  },
  {
    country: 'Kazakhstan',
    gpaPlaceholder: 'Combined 7.0+ · Biology 3.5+ (Placeholder baseline)',
    entrance: 'Online faculty science interview',
  },
  {
    country: 'Uzbekistan',
    gpaPlaceholder: 'Combined 7.0+ · Biology 3.5+ (Placeholder baseline)',
    entrance: 'Online science & English interview by state institute',
  },
  {
    country: 'Georgia (Also available)',
    gpaPlaceholder: 'Strong HSC Science aggregate + strong spoken English',
    entrance: 'Mandatory video interview (Biology & English fluency) + EQE review',
  },
];

export default function EligibilityPage() {
  return (
    <>
      <section className="bg-navy-900 py-14 text-white md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Eligibility', href: '/eligibility' }]} dark />
          <h1 className="font-heading text-3xl font-bold sm:text-4xl">
            Bangladesh Eligibility Criteria & Interactive GPA Checker
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-300">
            Admission to foreign medical universities for Bangladeshi citizens is based on SSC and
            HSC (or O/A Level) Science results with Physics, Chemistry, and Biology, alongside
            compliance with current BMDC equivalency notices.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
          <EligibilityChecker />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-panel border border-slate-200 bg-slate-50 p-6">
              <h2 className="font-heading text-lg font-bold text-slate-900">Age Requirement</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Students must have completed 17 years of age on or before 31 December of the
                admission year. Most state universities also enforce an upper age guide around 25
                years (check university policy for gap years).
              </p>
            </div>
            <div className="rounded-panel border border-slate-200 bg-slate-50 p-6">
              <h2 className="font-heading text-lg font-bold text-slate-900">Passport & Medical</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                A Bangladeshi e-Passport with at least 18 months validity is required before visa
                invitation filing, plus a clean medical fitness report (HIV negative and clear chest
                X-ray).
              </p>
            </div>
            <div className="rounded-panel border border-slate-200 bg-slate-50 p-6">
              <h2 className="font-heading text-lg font-bold text-slate-900">O / A Level Applicants</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Cambridge or Edexcel students must obtain grade equivalency certificates from the
                Dhaka Education Board / BMDC showing Biology, Chemistry, and Physics parity.
              </p>
            </div>
          </div>

          <div>
            <h2 className="font-heading text-2xl font-bold text-slate-900">
              Country-Wise Entrance & GPA Position
            </h2>
            <div className="mt-4 overflow-x-auto rounded-panel border border-slate-200 bg-white shadow-card">
              <table className="w-full min-w-[680px] text-left text-sm">
                <thead className="bg-navy-900 text-xs uppercase tracking-wider text-slate-200">
                  <tr>
                    <th className="px-5 py-3.5 font-semibold">Country</th>
                    <th className="px-5 py-3.5 font-semibold">Indicative Academic Baseline</th>
                    <th className="px-5 py-3.5 font-semibold">University Admission Check</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {COUNTRY_RULES.map((row) => (
                    <tr key={row.country}>
                      <td className="px-5 py-3.5 font-bold text-slate-900">{row.country}</td>
                      <td className="px-5 py-3.5 text-slate-700">{row.gpaPlaceholder}</td>
                      <td className="px-5 py-3.5 text-slate-700">{row.entrance}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <BmdcNotice />
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
