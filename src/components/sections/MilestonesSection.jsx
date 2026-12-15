import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';

export default function MilestonesSection() {
  return (
    <section className="bg-slate-50 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Institutional Standing"
          title="Direct University Mandates & Diplomatic Recognition"
          description="For Bangladeshi parents verifying an agency’s credibility, parent-group institutional milestones show direct access at university rector and diplomatic levels."
        />

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Milestone 1 */}
          <article className="overflow-hidden rounded-panel border border-slate-200 bg-white shadow-card">
            <div className="relative aspect-[16/10] bg-navy-900">
              <Image
                src="/images/milestones/ncsa-partnership.jpg"
                alt="Study Palace Hub signing exclusive admission mandate with North Caucasian State Academy"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="p-6 sm:p-7">
              <span className="inline-block rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-brand-green">
                Exclusive Admission Mandate
              </span>
              <h3 className="mt-3 font-heading text-xl font-bold text-slate-900">
                Exclusive Partnership With North Caucasian State Academy (NCSA)
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                Study Palace Hub serves as the exclusive admission partner for North Caucasian
                State Academy in Cherkessk, Russia. For Bangladeshi students, this direct rectorate
                link removes intermediary markups and keeps tuition invoices transparent from day one.
              </p>
              <Link
                href="/universities/north-caucasian-state-academy"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue hover:underline"
              >
                <span>Inspect NCSA profile & BDT fees</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </article>

          {/* Milestone 2 */}
          <article className="overflow-hidden rounded-panel border border-slate-200 bg-white shadow-card">
            <div className="relative aspect-[16/10] bg-navy-900">
              <Image
                src="/images/milestones/samsmu-ambassador-visit.jpg"
                alt="Diplomatic visit at Samara State Medical University alongside international students"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="p-6 sm:p-7">
              <span className="inline-block rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-brand-blue">
                On-Campus Diplomatic Presence
              </span>
              <h3 className="mt-3 font-heading text-xl font-bold text-slate-900">
                Diplomatic Delegation & Indian Ambassador’s Visit at SamSMU
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                During high-level diplomatic engagements at Samara State Medical University, our
                Samara office team worked alongside university leadership and visiting embassy
                officials. For Bangladeshi parents, this reflects active on-campus oversight and
                accountability inside a century-old public Russian university.
              </p>
              <Link
                href="/universities/samara-state-medical-university"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue hover:underline"
              >
                <span>Explore Samara State Medical University</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
