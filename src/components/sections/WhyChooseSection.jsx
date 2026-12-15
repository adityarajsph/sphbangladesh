import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';

const REASONS = [
  {
    num: '01',
    title: 'Written BDT and USD fee schedule before you pay anything',
    detail:
      'Parents receive an itemised 6-year document showing tuition, hostel, medical insurance, and annual visa renewal charges separately so there are zero surprise requests after arriving abroad.',
  },
  {
    num: '02',
    title: 'Direct bank Student File transfers instead of informal cash channels',
    detail:
      'We help families prepare university invoices, offer letters, and attestation papers for an Authorised Dealer Student File at a Bangladeshi bank, keeping every Taka legally documented.',
  },
  {
    num: '03',
    title: 'On-ground staff inside Russia, not just an office in Dhaka',
    detail:
      'Study Palace Hub operates its own International Office in Samara (Office No. 831, Proletarskaya 150/4). When a student falls sick in January or needs visa renewal, local coordinators step in directly.',
  },
  {
    num: '04',
    title: 'Group departures from Hazrat Shahjalal International Airport',
    detail:
      'Most incoming students are flying abroad for the first time. We group October batches from Dhaka so students travel with classmates and meet our coordinators immediately upon landing.',
  },
  {
    num: '05',
    title: 'Honest guidance on WDOMS listing and BMDC registration',
    detail:
      'We explain up front that every Bangladeshi graduate from a foreign university must pass the BMDC qualifying exam upon returning home, and we only recommend universities with 6-year WDOMS-listed curricula.',
  },
];

export default function WhyChooseSection() {
  return (
    <section className="bg-slate-50 py-16 md:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              eyebrow="Why Parents Trust SPH Bangladesh"
              title="Built Around the Questions Bangladeshi Families Actually Ask"
              description="Choosing an MBBS seat abroad is a six-year financial and personal commitment. Here is how our Dhaka desk and Samara office protect your family from guesswork."
            />

            <div className="relative mt-7 aspect-[3/2] overflow-hidden rounded-panel border border-slate-200 bg-navy-900 shadow-card">
              <Image
                src="/images/hero/dhaka-consultation-brief.jpg"
                alt="Bangladeshi student and parents reviewing university fee breakdown with a Dhaka counsellor"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-4 text-sm font-semibold">
              <Link
                href="/eligibility"
                className="inline-flex items-center gap-1.5 text-brand-blue hover:underline"
              >
                <span>Check SSC/HSC Eligibility</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/fees-and-costs"
                className="inline-flex items-center gap-1.5 text-brand-green hover:underline"
              >
                <span>Estimate 6-Year BDT Budget</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ol className="divide-y divide-slate-200 border-y border-slate-200 bg-white px-5 sm:px-8 rounded-panel shadow-card">
            {REASONS.map((reason) => (
              <li key={reason.num} className="py-6 sm:py-7">
                <div className="flex items-start gap-4 sm:gap-6">
                  <span className="font-heading text-2xl font-extrabold text-brand-blue/80 tabular-nums">
                    {reason.num}
                  </span>
                  <div>
                    <h3 className="font-heading text-lg font-bold text-slate-900">
                      {reason.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-[0.95rem]">
                      {reason.detail}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
