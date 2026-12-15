import { CheckCircle2, Handshake } from 'lucide-react';
import { buildPageMetadata } from '@/lib/seo';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import LeadForm from '@/components/forms/LeadForm';

export const metadata = buildPageMetadata({
  title: 'Partner With Us: Regional Associates Across Bangladesh',
  description:
    'Collaborate with SPH Bangladesh and Study Palace Hub as an authorised regional counselling associate in Chattogram, Rajshahi, Sylhet, Khulna, or other districts.',
  path: '/partner-with-us',
});

const BENEFITS = [
  'Access to Study Palace Hub’s Official Contractor agreements across 50+ partner institutions.',
  'Direct training on Bangladesh SSC/HSC eligibility screening, MOFA attestation, and bank Student File compliance.',
  'Real-time student application tracking through the Study Palace Hub CRM portal.',
  'Co-branded district admission seminars in Chattogram, Sylhet, Rajshahi, Khulna, Rangpur, and Cumilla.',
  'Samara international support office backup once your referred students land abroad.',
];

export default function PartnerWithUsPage() {
  return (
    <>
      <section className="bg-navy-900 py-14 text-white md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Partner With Us', href: '/partner-with-us' }]} dark />
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-gold">
            <Handshake className="h-4 w-4" aria-hidden="true" />
            <span>B2B & District Associate Network</span>
          </div>
          <h1 className="mt-2 font-heading text-3xl font-bold sm:text-4xl">
            Partner With SPH Bangladesh
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-300">
            We collaborate with principled education counsellors, coaching centres, and regional
            advisors across Bangladesh who want direct university access without middleman fee
            inflation.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-6 lg:col-span-6">
            <h2 className="font-heading text-2xl font-bold text-slate-900">
              What Regional Associates Receive
            </h2>
            <ul className="space-y-3.5">
              {BENEFITS.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-sm leading-relaxed text-slate-700 sm:text-base">
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-brand-green" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="rounded-panel border border-slate-200 bg-slate-50 p-6">
              <h3 className="font-heading text-base font-bold text-slate-900">
                Strict Associate Standards
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Every partner must agree to our written fee-sheet policy, refrain from promising
                guaranteed visas or unverified discounts, and route tuition transfers strictly
                through official commercial bank channels.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-panel border border-slate-200 bg-white p-6 shadow-card sm:p-8">
              <h2 className="font-heading text-xl font-bold text-slate-900">
                Associate Partnership Enquiry
              </h2>
              <p className="mt-1 mb-5 text-xs text-slate-600">
                Tell us your district and counselling background in the message box below.
              </p>
              <LeadForm
                variant="inline"
                defaultCountry="Not sure yet"
                sourceTag="partner_with_us"
                submitLabel="Submit Partnership Request"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
