import { buildPageMetadata } from '@/lib/seo';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import MultiStepApplyForm from '@/components/forms/MultiStepApplyForm';
import BmdcNotice from '@/components/ui/BmdcNotice';

export const metadata = buildPageMetadata({
  title: 'Apply Online for MBBS Abroad (2026-27 Intake)',
  description:
    'Submit your SSC and HSC GPA, preferred countries in priority order, and contact details to start your MBBS abroad application with SPH Bangladesh.',
  path: '/apply',
});

export default async function ApplyPage({ searchParams }) {
  const sp = await searchParams;
  const initialCountry = sp?.country || 'Russia';

  return (
    <>
      <section className="bg-navy-900 py-14 text-white md:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Apply Online', href: '/apply' }]} dark />
          <h1 className="font-heading text-3xl font-bold sm:text-4xl">
            Apply for 2026-27 MBBS Abroad Admission
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-300">
            Submitting this registration form has zero application obligation. Our Dhaka desk uses
            these details to prepare your written university options and BDT cost schedule.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-4xl space-y-8 px-4 sm:px-6 lg:px-8">
          <MultiStepApplyForm initialCountry={initialCountry} />
          <BmdcNotice compact />
        </div>
      </section>
    </>
  );
}
