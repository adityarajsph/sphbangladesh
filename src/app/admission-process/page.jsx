import { CheckSquare, Download, FileCheck2 } from 'lucide-react';
import { ADMISSION_STEPS } from '@/data/stats';
import { buildPageMetadata } from '@/lib/seo';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import BmdcNotice from '@/components/ui/BmdcNotice';
import Button from '@/components/ui/Button';
import FinalCtaSection from '@/components/sections/FinalCtaSection';

export const metadata = buildPageMetadata({
  title: 'MBBS Abroad Admission Process From Bangladesh',
  description:
    'Step-by-step 7-stage MBBS abroad admission process from Dhaka, including Board and MOFA attestations, bank Student File remittance, and downloadable document checklist.',
  path: '/admission-process',
});

const CHECKLIST_GROUPS = [
  {
    heading: 'Academic & Identity Files',
    items: [
      'Valid Bangladeshi passport with 18+ months validity',
      'Original SSC & HSC certificates and marksheets (Science)',
      'Education Board equivalence (for O/A Level or foreign board applicants)',
      'English Birth Certificate and Guardian NID copy',
      '10 white-background matte passport photographs (35x45 mm)',
    ],
  },
  {
    heading: 'Attestation, Medical & Financial Files',
    items: [
      'Education Board verification + Ministry of Foreign Affairs (MOFA) attestation',
      'Medical fitness certificate including HIV and chest X-ray screening',
      'Guardian bank solvency certificate and 6-month bank statement',
      'Official University Offer Letter & Fee Invoice for bank Student File opening',
      'Returned flight itinerary and travel health insurance before visa collection',
    ],
  },
];

export default function AdmissionProcessPage() {
  return (
    <>
      <section className="bg-navy-900 py-14 text-white md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[{ label: 'Admission Process', href: '/admission-process' }]}
            dark
          />
          <h1 className="font-heading text-3xl font-bold sm:text-4xl">
            7-Step Admission Process & Bangladesh Document Checklist
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-300">
            Start preparing documents 8 to 12 weeks before your target September or October intake
            so attestations, university invitations, and embassy visas stay on schedule.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="/downloads/sph-bangladesh-document-checklist.txt"
              download
              className="inline-flex items-center gap-2 rounded-full bg-brand-gradient px-6 py-3 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-95"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Document Checklist (Placeholder TXT)</span>
            </a>
            <Button href="/apply" variant="secondaryDark">
              Begin Online Application
            </Button>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-slate-900">
            Step-by-Step Timeline
          </h2>

          <ol className="mt-8 space-y-4">
            {ADMISSION_STEPS.map((item) => (
              <li
                key={item.step}
                className="flex flex-col gap-3 rounded-panel border border-slate-200 bg-white p-6 shadow-card sm:flex-row sm:items-start sm:gap-6"
              >
                <div className="flex shrink-0 items-center gap-3 sm:w-36 sm:flex-col sm:items-start sm:gap-1">
                  <span className="font-heading text-2xl font-extrabold text-brand-blue">
                    Step {item.step}
                  </span>
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
                    {item.timing}
                  </span>
                </div>
                <div>
                  <h3 className="font-heading text-lg font-bold text-slate-900">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{item.detail}</p>
                </div>
              </li>
            ))}
          </ol>

          {/* Checklist */}
          <div className="mt-14">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h2 className="flex items-center gap-2 font-heading text-2xl font-bold text-slate-900">
                  <FileCheck2 className="h-6 w-6 text-brand-green" aria-hidden="true" />
                  <span>Documents Checklist for Bangladeshi Applicants</span>
                </h2>
                <p className="mt-1.5 text-sm text-slate-600">
                  Ensure spellings across passport, SSC, and HSC match identically before starting
                  MOFA attestation.
                </p>
              </div>
              <a
                href="/downloads/sph-bangladesh-document-checklist.txt"
                download
                className="inline-flex items-center gap-2 text-sm font-semibold text-brand-blue hover:underline"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Save printable checklist</span>
              </a>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              {CHECKLIST_GROUPS.map((grp) => (
                <div
                  key={grp.heading}
                  className="rounded-panel border border-slate-200 bg-slate-50 p-6"
                >
                  <h3 className="font-heading text-lg font-bold text-slate-900">{grp.heading}</h3>
                  <ul className="mt-4 space-y-2.5">
                    {grp.items.map((text, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <CheckSquare
                          className="mt-0.5 h-4 w-4 shrink-0 text-brand-green"
                          aria-hidden="true"
                        />
                        <span>{text}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10">
            <BmdcNotice />
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
