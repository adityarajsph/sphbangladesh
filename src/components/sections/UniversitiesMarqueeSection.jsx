import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Award } from 'lucide-react';
import { UNIVERSITIES } from '@/data/universities';
import { formatBdtFromUsd, formatUsd } from '@/lib/utils';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';
import CountryFlag from '@/components/ui/CountryFlag';

export default function UniversitiesMarqueeSection() {
  const featuredSlugs = [
    'samara-state-medical-university',
    'kazan-federal-university',
    'osh-state-university',
    'bukhara-state-medical-university',
  ];

  const featured = featuredSlugs
    .map((slug) => UNIVERSITIES.find((u) => u.slug === slug))
    .filter(Boolean);

  const marqueeNames = UNIVERSITIES.filter((u) => !u.isPlaceholderData).map((u) => ({
    slug: u.slug,
    name: u.name,
    shortName: u.shortName,
    countryName: u.countryName,
  }));

  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Official Contractor Network"
            title="Partner Public & Accredited Medical Universities"
            description="Study Palace Hub holds official contractor and direct admission partnerships across 50+ institutions. Explore featured campuses open to Bangladeshi applicants."
          />
          <Button href="/universities" variant="secondary" className="shrink-0">
            Browse All {UNIVERSITIES.length} Partner Profiles
          </Button>
        </div>
      </div>

      {/* Continuous restrained marquee of partner institutions */}
      <div className="mt-10 overflow-hidden border-y border-slate-200 bg-slate-50 py-4">
        <div className="flex w-max animate-marquee gap-4 hover:[animation-play-state:paused]">
          {[...marqueeNames, ...marqueeNames].map((uni, idx) => (
            <Link
              key={`${uni.slug}-${idx}`}
              href={`/universities/${uni.slug}`}
              className="inline-flex shrink-0 items-center gap-2.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-800 shadow-sm transition-colors hover:border-brand-blue hover:text-brand-blue"
            >
              <span className="h-2 w-2 rounded-full bg-brand-green" aria-hidden="true" />
              <span>{uni.name}</span>
              <span className="text-slate-400">·</span>
              <span className="text-slate-500">{uni.countryName}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Featured 4 university cards */}
      <div className="mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {featured.map((uni) => (
            <Link
              key={uni.slug}
              href={`/universities/${uni.slug}`}
              className="group flex flex-col justify-between overflow-hidden rounded-panel border border-slate-200 bg-white shadow-card transition-all duration-200 hover:-translate-y-1 hover:border-brand-blue/40 hover:shadow-card-hover"
            >
              <div>
                <div className="relative aspect-[3/2] bg-navy-900">
                  <Image
                    src={uni.image}
                    alt={uni.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-navy-900/90 px-2.5 py-1 text-[11px] font-semibold text-brand-gold">
                    <Award className="h-3 w-3" aria-hidden="true" />
                    <span>Official Contractor</span>
                  </div>
                </div>

                <div className="p-5">
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                    <CountryFlag slug={uni.countrySlug} className="h-3.5 w-5 rounded-[2px]" />
                    <span>
                      {uni.city}, {uni.countryName}
                    </span>
                  </div>
                  <h3 className="mt-2 font-heading text-lg font-bold leading-snug text-slate-900 group-hover:text-brand-blue">
                    {uni.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">{uni.summary}</p>
                </div>
              </div>

              <div className="border-t border-slate-100 px-5 py-4">
                <p className="text-[11px] uppercase tracking-wide text-slate-500">
                  Indicative Annual Tuition
                </p>
                <p className="mt-0.5 text-sm font-bold text-navy-900">
                  {formatBdtFromUsd(uni.annualTuitionUsd)} / yr{' '}
                  <span className="font-normal text-slate-500">
                    ({formatUsd(uni.annualTuitionUsd)})
                  </span>
                </p>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-brand-blue">
                  <span>View University Profile</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
