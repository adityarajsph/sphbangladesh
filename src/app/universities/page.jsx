import { UNIVERSITIES } from '@/data/universities';
import { buildPageMetadata } from '@/lib/seo';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import UniversityDirectory from '@/components/sections/UniversityDirectory';
import BmdcNotice from '@/components/ui/BmdcNotice';

export const metadata = buildPageMetadata({
  title: 'Partner Medical Universities (Official Contractor Directory)',
  description:
    'Filter WHO-listed partner medical universities across Russia, Kyrgyzstan, Kazakhstan, Uzbekistan, and Georgia where Study Palace Hub holds Official Contractor mandates.',
  path: '/universities',
});

export default async function UniversitiesPage({ searchParams }) {
  const sp = await searchParams;
  const initialCountry = sp?.country || 'all';

  return (
    <>
      <section className="bg-navy-900 py-14 text-white md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Universities', href: '/universities' }]} dark />
          <h1 className="font-heading text-3xl font-bold sm:text-4xl">
            Official Contractor Partner Medical Universities
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-300">
            Study Palace Hub represents 50+ partner institutions globally. Below are our active
            medical partner profiles across the five destinations open to Bangladeshi MBBS
            applicants, each carrying direct official-contractor admission verification.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <UniversityDirectory universities={UNIVERSITIES} initialCountry={initialCountry} />
          <div className="mt-12">
            <BmdcNotice />
          </div>
        </div>
      </section>
    </>
  );
}
