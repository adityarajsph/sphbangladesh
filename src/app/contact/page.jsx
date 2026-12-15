import { Building2, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { SITE_CONFIG } from '@/data/site';
import { buildPageMetadata } from '@/lib/seo';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import LeadForm from '@/components/forms/LeadForm';

export const metadata = buildPageMetadata({
  title: 'Contact SPH Bangladesh: Dhaka Desk, Helpline & Offices',
  description:
    'Contact SPH Bangladesh in Dhaka for free MBBS abroad counselling, or verify Study Palace Hub offices in Delhi and Samara, Russia.',
  path: '/contact',
});

export default function ContactPage() {
  return (
    <>
      <section className="bg-navy-900 py-14 text-white md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Contact Us', href: '/contact' }]} dark />
          <h1 className="font-heading text-3xl font-bold sm:text-4xl">
            Contact SPH Bangladesh
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-300">
            Visit our Dhaka counselling centre, call our Bangladesh helpline, or message us on
            WhatsApp to arrange an in-person or family video session.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Left Office Details + Map Placeholder */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-panel border border-slate-200 bg-slate-50 p-6">
              <span className="inline-block rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800">
                Dhaka Address & Phone Staging Placeholders
              </span>
              <h2 className="mt-3 font-heading text-xl font-bold text-slate-900">
                {SITE_CONFIG.contact.dhakaOffice.label}
              </h2>

              <div className="mt-4 space-y-3 text-sm text-slate-700">
                <p className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-green" aria-hidden="true" />
                  <span>{SITE_CONFIG.contact.dhakaOffice.address}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Clock className="h-4 w-4 shrink-0 text-brand-blue" aria-hidden="true" />
                  <span>{SITE_CONFIG.contact.dhakaOffice.hours}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-brand-green" aria-hidden="true" />
                  <a href={SITE_CONFIG.contact.phoneHref} className="font-semibold hover:underline">
                    {SITE_CONFIG.contact.phoneDisplay}
                  </a>
                </p>
                <p className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-brand-blue" aria-hidden="true" />
                  <a href={`mailto:${SITE_CONFIG.contact.email}`} className="hover:underline">
                    {SITE_CONFIG.contact.email}
                  </a>
                </p>
                <div className="pt-2">
                  <a
                    href={SITE_CONFIG.contact.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-brand-green px-4 py-2 text-xs font-semibold text-white hover:bg-brand-green-dark"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>WhatsApp Desk ({SITE_CONFIG.contact.whatsappDisplay})</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Map Embed Placeholder */}
            <div className="rounded-panel border border-dashed border-slate-300 bg-slate-100 p-6 text-center">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-600">
                Dhaka Office Map Embed Placeholder
              </p>
              <p className="mt-1.5 text-sm text-slate-600">
                {SITE_CONFIG.contact.dhakaOffice.mapLabel}
              </p>
              <p className="mt-2 text-xs text-slate-500">
                Insert verified Google Maps iframe embed once final Banani/Dhanmondi office suite
                is signed.
              </p>
            </div>

            {/* Parent Group Offices */}
            <div className="space-y-3 rounded-panel border border-slate-200 bg-white p-6 text-sm">
              <h3 className="flex items-center gap-2 font-heading text-base font-bold text-slate-900">
                <Building2 className="h-4 w-4 text-navy-900" aria-hidden="true" />
                <span>Parent Company Offices</span>
              </h3>
              <div>
                <p className="font-semibold text-slate-900">{SITE_CONFIG.contact.headOffice.label}</p>
                <p className="text-slate-600">{SITE_CONFIG.contact.headOffice.address}</p>
              </div>
              <div>
                <p className="font-semibold text-slate-900">
                  {SITE_CONFIG.contact.internationalOffice.label}
                </p>
                <p className="text-slate-600">{SITE_CONFIG.contact.internationalOffice.address}</p>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7">
            <div className="rounded-panel border border-slate-200 bg-white p-6 shadow-card sm:p-8">
              <h2 className="font-heading text-2xl font-bold text-slate-900">
                Send an Enquiry to Our Dhaka Desk
              </h2>
              <p className="mt-1.5 mb-6 text-sm text-slate-600">
                Share your SSC/HSC GPA and questions below. Our counsellors reply during Saturday
                to Thursday office hours.
              </p>
              <LeadForm variant="full" sourceTag="contact_page" submitLabel="Send Enquiry" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
