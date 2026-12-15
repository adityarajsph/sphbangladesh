import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { SITE_CONFIG } from '@/data/site';
import LeadForm from '@/components/forms/LeadForm';

export default function FinalCtaSection() {
  return (
    <section className="bg-navy-900 py-16 text-white md:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-brand-gold">
            <span className="inline-block h-0.5 w-6 bg-brand-gradient" aria-hidden="true" />
            <span>Speak With SPH Bangladesh</span>
          </div>

          <h2 className="mt-3 font-heading text-3xl font-bold leading-tight text-white sm:text-4xl">
            Get a Written 6-Year University Plan Before Taking the Next Step
          </h2>

          <p className="mt-4 text-base leading-relaxed text-slate-300">
            Sit with our Dhaka counselling desk or book a family video session. We review your SSC
            and HSC marksheets, shortlist matching WHO-listed universities, and send an itemised BDT
            and USD cost breakdown with zero obligation.
          </p>

          <div className="mt-8 space-y-3.5 text-sm text-slate-200">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-gold" aria-hidden="true" />
              <div>
                <p className="font-semibold text-white">{SITE_CONFIG.contact.dhakaOffice.label}</p>
                <p className="text-slate-300">{SITE_CONFIG.contact.dhakaOffice.address}</p>
                <p className="text-xs text-slate-400">{SITE_CONFIG.contact.dhakaOffice.hours}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Phone className="h-5 w-5 shrink-0 text-emerald-400" aria-hidden="true" />
              <a href={SITE_CONFIG.contact.phoneHref} className="font-semibold hover:text-brand-gold">
                {SITE_CONFIG.contact.phoneDisplay}
              </a>
            </div>

            <div className="flex items-center gap-3">
              <Mail className="h-5 w-5 shrink-0 text-blue-300" aria-hidden="true" />
              <a href={`mailto:${SITE_CONFIG.contact.email}`} className="hover:text-brand-gold">
                {SITE_CONFIG.contact.email}
              </a>
            </div>

            <div className="pt-2">
              <a
                href={SITE_CONFIG.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-950/60 px-4 py-2 text-xs font-semibold text-emerald-300 transition-colors hover:bg-emerald-900"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Message on WhatsApp ({SITE_CONFIG.contact.whatsappDisplay})</span>
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="rounded-panel border border-slate-200 bg-white p-6 text-slate-900 shadow-2xl sm:p-8">
            <h3 className="font-heading text-xl font-bold text-slate-900">
              Request Expert Counselling
            </h3>
            <p className="mt-1 mb-5 text-xs text-slate-600">
              Fields marked with * are required. We respond during Dhaka office hours.
            </p>
            <LeadForm variant="inline" sourceTag="home_final_cta" />
          </div>
        </div>
      </div>
    </section>
  );
}
