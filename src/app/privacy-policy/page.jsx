import { SITE_CONFIG } from '@/data/site';
import { buildPageMetadata } from '@/lib/seo';
import Breadcrumbs from '@/components/layout/Breadcrumbs';

export const metadata = buildPageMetadata({
  title: 'Privacy Policy',
  description:
    'How SPH Bangladesh and Study Palace Hub collect, protect, and process applicant enquiry details and academic records.',
  path: '/privacy-policy',
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <section className="bg-navy-900 py-12 text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Privacy Policy', href: '/privacy-policy' }]} dark />
          <h1 className="font-heading text-3xl font-bold sm:text-4xl">Privacy Policy</h1>
          <p className="mt-2 text-sm text-slate-300">
            Last updated: 2026-27 Academic Intake · {SITE_CONFIG.brandShort} ({SITE_CONFIG.brandFull})
          </p>
        </div>
      </section>

      <article className="mx-auto max-w-4xl space-y-6 px-4 py-12 text-sm leading-relaxed text-slate-700 sm:px-6 sm:text-base lg:px-8">
        <section>
          <h2 className="font-heading text-xl font-bold text-slate-900">1. Information We Collect</h2>
          <p className="mt-2">
            When you submit an enquiry, brochure request, event RSVP, or online application on SPH
            Bangladesh, we collect the student or parent name, phone/WhatsApp number, email address,
            division in Bangladesh, SSC/HSC GPA details, and preferred study destinations.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-xl font-bold text-slate-900">2. Purpose of Processing</h2>
          <p className="mt-2">
            Your details are used strictly to evaluate university eligibility, share written BDT and
            USD fee schedules, assist with university invitation and student visa filings, and
            provide arrival support updates to families. We never sell student contact lists to
            third-party marketers.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-xl font-bold text-slate-900">3. Document Handling & CRM Access</h2>
          <p className="mt-2">
            Confirmed applicants receive secure portal tracking via Study Palace Hub’s CRM system.
            Academic transcripts and passport copies are shared solely with selected partner
            universities, translation services, and authorised visa offices required for your
            admission.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-xl font-bold text-slate-900">4. Deletion & Correction Requests</h2>
          <p className="mt-2">
            You may request updates or removal of your counselling enquiry data at any time by
            emailing{' '}
            <a href={`mailto:${SITE_CONFIG.contact.email}`} className="font-semibold text-brand-blue hover:underline">
              {SITE_CONFIG.contact.email}
            </a>{' '}
            or contacting our Dhaka office.
          </p>
        </section>
      </article>
    </>
  );
}
