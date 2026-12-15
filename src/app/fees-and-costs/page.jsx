import { buildPageMetadata } from '@/lib/seo';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import FeeEstimator from '@/components/sections/FeeEstimator';
import CostComparisonSection from '@/components/sections/CostComparisonSection';
import BmdcNotice from '@/components/ui/BmdcNotice';

export const metadata = buildPageMetadata({
  title: 'MBBS Abroad Fees in BDT & Cost Estimator (2026-27)',
  description:
    'Calculate your 6-year MBBS abroad budget in Bangladeshi Taka (BDT) and USD across Russia, Kyrgyzstan, Kazakhstan, Uzbekistan, and Georgia.',
  path: '/fees-and-costs',
});

export default async function FeesAndCostsPage({ searchParams }) {
  const sp = await searchParams;
  const initialCountrySlug = sp?.country || 'russia';

  return (
    <>
      <section className="bg-navy-900 py-14 text-white md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Fees & Costs', href: '/fees-and-costs' }]} dark />
          <h1 className="font-heading text-3xl font-bold sm:text-4xl">
            MBBS Abroad Fees in BDT & Interactive Cost Calculator
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-300">
            Select a country and partner university below to inspect realistic 6-year tuition,
            hostel, and living totals in Bangladeshi Taka before applying.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
          <FeeEstimator initialCountrySlug={initialCountrySlug} />
          <BmdcNotice />
        </div>
      </section>

      <CostComparisonSection />
    </>
  );
}
