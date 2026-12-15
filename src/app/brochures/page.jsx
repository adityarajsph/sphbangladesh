import { buildPageMetadata } from '@/lib/seo';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import BrochuresClient from '@/components/sections/BrochuresClient';

export const metadata = buildPageMetadata({
  title: 'Download MBBS Abroad Fee & University Brochures',
  description:
    'Access SPH Bangladesh university brochures, BDT cost booklets, and document checklists for Russia, Kyrgyzstan, Kazakhstan, Uzbekistan, and Georgia.',
  path: '/brochures',
});

export default function BrochuresPage() {
  return (
    <>
      <section className="bg-navy-900 py-14 text-white md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Brochures', href: '/brochures' }]} dark />
          <h1 className="font-heading text-3xl font-bold sm:text-4xl">
            University & Country Fee Booklets (2026-27)
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-300">
            Access our structured country guides, indicative BDT fee schedules, and Bangladesh
            applicant checklists for family review at home.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <BrochuresClient />
        </div>
      </section>
    </>
  );
}
