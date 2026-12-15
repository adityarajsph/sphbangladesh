import { SITE_CONFIG } from '@/data/site';
import { buildPageMetadata } from '@/lib/seo';
import Breadcrumbs from '@/components/layout/Breadcrumbs';

export const metadata = buildPageMetadata({
  title: 'Refund Policy',
  description:
    'Transparent refund terms covering SPH Bangladesh consultancy charges, university tuition remitted via bank Student Files, and non-refundable third-party embassy fees.',
  path: '/refund-policy',
});

export default function RefundPolicyPage() {
  return (
    <>
      <section className="bg-navy-900 py-12 text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Refund Policy', href: '/refund-policy' }]} dark />
          <h1 className="font-heading text-3xl font-bold sm:text-4xl">Refund Policy</h1>
          <p className="mt-2 text-sm text-slate-300">
            Clear financial terms for Bangladeshi families · {SITE_CONFIG.brandShort} ({SITE_CONFIG.brandFull})
          </p>
        </div>
      </section>

      <article className="mx-auto max-w-4xl space-y-6 px-4 py-12 text-sm leading-relaxed text-slate-700 sm:px-6 sm:text-base lg:px-8">
        <section>
          <h2 className="font-heading text-xl font-bold text-slate-900">1. Written Fee Agreement First</h2>
          <p className="mt-2">
            SPH Bangladesh issues a written fee summary detailing university tuition, hostel fees,
            and applicable local documentation or consultancy charges before accepting any
            registration deposit. Always request and retain a signed copy of this schedule.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-xl font-bold text-slate-900">2. University Tuition Remitted via Bank</h2>
          <p className="mt-2">
            Tuition transferred directly by parents through an authorised Bangladeshi bank Student
            File is governed by the respective foreign university’s official refund statutes. SPH
            Bangladesh assists families in submitting formal withdrawal and SWIFT return requests
            should an applicant withdraw prior to registration.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-xl font-bold text-slate-900">3. Third-Party & Embassy Expenses</h2>
          <p className="mt-2">
            Government attestation charges (Education Board, MOFA), certified translations,
            medical tests, embassy visa application fees, and airline ticket cancellation penalties
            paid to third parties are non-refundable once incurred.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-xl font-bold text-slate-900">4. Visa Refusal & Cancellation</h2>
          <p className="mt-2">
            In the event of an academic rejection by the university or documented visa refusal
            unrelated to forged or inaccurate applicant papers, refundable service portions are
            processed in accordance with the signed Dhaka service agreement within 30 working days.
          </p>
        </section>
      </article>
    </>
  );
}
