import Image from 'next/image';
import { Award, Building2, CheckCircle2, MapPin } from 'lucide-react';
import { SITE_CONFIG } from '@/data/site';
import { GROUP_STATS } from '@/data/stats';
import { BANGLADESH_TEAM, COMPANY_MILESTONES, LEADERSHIP_TEAM } from '@/data/team';
import { buildPageMetadata } from '@/lib/seo';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';

export const metadata = buildPageMetadata({
  title: 'About SPH Bangladesh & Study Palace Hub',
  description:
    'Learn about Study Palace Hub, our decade of Official Contractor university partnerships, our Samara international office in Russia, and the SPH Bangladesh counselling team.',
  path: '/about',
});

export default function AboutPage() {
  return (
    <>
      <section className="bg-navy-900 py-14 text-white md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'About Us', href: '/about' }]} dark />
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-widest text-brand-gold">
                Study Palace Hub · Bangladesh Desk
              </p>
              <h1 className="mt-2 font-heading text-3xl font-bold leading-tight sm:text-4xl">
                Direct University Accountability From Dhaka to Samara
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                Study Palace Hub brings more than a decade of medical-admission experience, official
                contractor agreements with 50+ partner universities, a head office in Delhi, and an
                international student-support office in Samara, Russia. SPH Bangladesh extends that
                network directly to Bangladeshi students and parents with local SSC/HSC evaluation
                and transparent BDT budgeting.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button href="/universities">View Partner Universities</Button>
                <Button href="/contact" variant="secondaryDark">
                  Contact Dhaka Office
                </Button>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="relative aspect-[16/10] overflow-hidden rounded-panel border border-navy-700 bg-navy-800">
                <Image
                  src="/images/about/samara-office.jpg"
                  alt="Study Palace Hub Samara support office welcoming Bangladeshi medical students"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Group Figures Strip */}
      <section className="border-b border-slate-200 bg-slate-50 py-10">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          {GROUP_STATS.map((s) => (
            <div key={s.id} className="border-l-2 border-brand-green pl-4">
              <p className="font-heading text-3xl font-extrabold text-navy-900">
                {s.value}
                {s.suffix}
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-800">{s.label}</p>
              <p className="text-xs text-slate-500">{s.scope}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            <div className="rounded-panel border border-slate-200 bg-white p-6 shadow-card">
              <p className="text-xs font-bold uppercase tracking-wider text-brand-green">Mission</p>
              <h2 className="mt-2 font-heading text-xl font-bold text-slate-900">
                Replace Opacity With Written Facts
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Give every Bangladeshi medical aspirant and parent verified university recognition
                links, written 6-year BDT/USD fee projections, and direct bank remittance guidance
                before any commitment.
              </p>
            </div>

            <div className="rounded-panel border border-slate-200 bg-white p-6 shadow-card">
              <p className="text-xs font-bold uppercase tracking-wider text-brand-blue">Vision</p>
              <h2 className="mt-2 font-heading text-xl font-bold text-slate-900">
                Support Beyond the Airport Gate
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Maintain active regional and overseas support desks so students remain guided from
                first-year winter adaptation and hostel registration all the way to BMDC licensing
                readiness.
              </p>
            </div>

            <div className="rounded-panel border border-slate-200 bg-white p-6 shadow-card">
              <p className="text-xs font-bold uppercase tracking-wider text-navy-900">
                Core Standards
              </p>
              <ul className="mt-3 space-y-2.5 text-sm text-slate-700">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-green" aria-hidden="true" />
                  <span>Only WDOMS-listed partner universities recommended</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-green" aria-hidden="true" />
                  <span>Official bank Student File tuition transfers</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-green" aria-hidden="true" />
                  <span>Zero guaranteed admission or visa claims</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Decade Timeline */}
          <div className="mt-16">
            <SectionHeading
              eyebrow="Our Progression"
              title="Over a Decade From Delhi to Samara and Dhaka"
            />
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
              {COMPANY_MILESTONES.map((m) => (
                <div
                  key={m.year}
                  className="rounded-panel border border-slate-200 bg-slate-50 p-6"
                >
                  <span className="font-heading text-2xl font-extrabold text-brand-blue">
                    {m.year}
                  </span>
                  <h3 className="mt-2 font-heading text-base font-bold text-slate-900">
                    {m.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">{m.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Offices & Official Contractor Credentials */}
      <section className="bg-navy-900 py-14 text-white md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-panel border border-navy-700 bg-navy-800 p-6">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-gold">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                <span>Dhaka Desk (Bangladesh)</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-200">
                {SITE_CONFIG.contact.dhakaOffice.address}
              </p>
              <p className="mt-2 text-xs text-slate-400">{SITE_CONFIG.contact.dhakaOffice.hours}</p>
            </div>

            <div className="rounded-panel border border-navy-700 bg-navy-800 p-6">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-gold">
                <Building2 className="h-4 w-4" aria-hidden="true" />
                <span>Parent Head Office (India)</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-200">
                {SITE_CONFIG.contact.headOffice.address}
              </p>
              <p className="mt-2 text-xs text-slate-400">
                Central university relations & official contractor registry
              </p>
            </div>

            <div className="rounded-panel border border-navy-700 bg-navy-800 p-6">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-gold">
                <Award className="h-4 w-4" aria-hidden="true" />
                <span>International Office (Samara, Russia)</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-200">
                {SITE_CONFIG.contact.internationalOffice.address}
              </p>
              <p className="mt-2 text-xs text-slate-400">
                Airport pickup, hostel placement & 6-year student welfare
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership & Bangladesh Team */}
      <section id="team" className="py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Leadership"
            title="Study Palace Hub Management Team"
            description="Parent-company leadership governing partner university agreements, visa compliance, and student welfare."
          />

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {LEADERSHIP_TEAM.map((member) => (
              <article
                key={member.name}
                className="rounded-panel border border-slate-200 bg-white p-6 shadow-card"
              >
                <p className="text-xs font-bold uppercase tracking-wider text-brand-blue">
                  {member.role}
                </p>
                <h3 className="mt-1 font-heading text-lg font-bold text-slate-900">
                  {member.name}
                </h3>
                <p className="text-xs font-medium text-slate-500">{member.location}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{member.bio}</p>
              </article>
            ))}
          </div>

          <div className="mt-14">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <SectionHeading
                  eyebrow="Local Counselling Desk"
                  title="SPH Bangladesh Team (Staging Placeholders)"
                  description="Replace these three staging profiles with verified Dhaka branch staff names and portraits before launch."
                />
              </div>
              <div className="lg:col-span-5">
                <div className="relative aspect-[16/10] overflow-hidden rounded-panel border border-slate-200 bg-navy-900 shadow-card">
                  <Image
                    src="/images/team/team-group.jpg"
                    alt="SPH Bangladesh counselling team reviewing student files and university options"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
              {BANGLADESH_TEAM.map((member) => (
                <article
                  key={member.name}
                  className="rounded-panel border border-amber-200 bg-amber-50/40 p-6"
                >
                  <span className="inline-block rounded-full border border-amber-300 bg-amber-100 px-2.5 py-0.5 text-[10px] font-bold uppercase text-amber-900">
                    Placeholder Profile
                  </span>
                  <h3 className="mt-3 font-heading text-lg font-bold text-slate-900">
                    {member.name}
                  </h3>
                  <p className="text-xs font-semibold text-brand-green">{member.role}</p>
                  <p className="text-xs text-slate-500">{member.location}</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-700">{member.bio}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
