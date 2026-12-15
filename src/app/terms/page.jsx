import { SITE_CONFIG } from '@/data/site';
import { buildPageMetadata } from '@/lib/seo';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import BmdcNotice from '@/components/ui/BmdcNotice';

export const metadata = buildPageMetadata({
  title: 'Terms & Conditions',
  description:
    'Terms of use, indicative BDT fee disclaimers, and regulatory verification obligations for SPH Bangladesh applicants.',
  path: '/terms',
});

export default function TermsPage() {
  return (
    <>
      <section className="bg-navy-900 py-12 text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Terms & Conditions', href: '/terms' }]} dark />
          <h1 className="font-heading text-3xl font-bold sm:text-4xl">Terms & Conditions</h1>
          <p className="mt-2 text-sm text-slate-300">
            {SITE_CONFIG.brandShort} ({SITE_CONFIG.brandFull}) · Bangladesh Counselling Desk
          </p>
        </div>
      </section>

      <article className="mx-auto max-w-4xl space-y-6 px-4 py-12 text-sm leading-relaxed text-slate-700 sm:px-6 sm:text-base lg:px-8">
        <BmdcNotice />

        <section>
          <h2 className="font-heading text-xl font-bold text-slate-900">1. Advisory Nature & No Guarantees</h2>
          <p className="mt-2">
            SPH Bangladesh provides academic counselling, document coordination, and official
            partner university submission services. Final admission decisions rest solely with the
            university rectorate, and student visa issuance rests solely with the respective
            foreign embassy or migration ministry.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-xl font-bold text-slate-900">2. Indicative BDT Currency Estimates</h2>
          <p className="mt-2">
            All BDT figures published across this site are converted from USD estimates for initial
            budget planning. Foreign universities invoice tuition in USD or local currency (such as
            Russian Rubles), so actual BDT costs depend on prevailing commercial bank exchange rates
            at the time of transfer.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-xl font-bold text-slate-900">3. Applicant Accuracy</h2>
          <p className="mt-2">
            Students and guardians must supply genuine academic transcripts, passports, and medical
            certificates. Any submission found to contain altered documents leads to immediate
            cancellation of services without refund.
          </p>
        </section>
      </article>
    </>
  );
}
