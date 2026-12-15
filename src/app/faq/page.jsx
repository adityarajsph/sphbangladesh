import { FAQS } from '@/data/faqs';
import { buildFaqJsonLd, buildPageMetadata } from '@/lib/seo';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import FaqDirectory from '@/components/sections/FaqDirectory';
import BmdcNotice from '@/components/ui/BmdcNotice';
import FinalCtaSection from '@/components/sections/FinalCtaSection';

export const metadata = buildPageMetadata({
  title: 'Frequently Asked Questions: MBBS Abroad From Bangladesh',
  description:
    'Search answers on SSC/HSC GPA, 6-year BDT fees, Student File bank transfers, halal food, winter safety, Dhaka departures, and BMDC registration.',
  path: '/faq',
});

export default function FaqPage() {
  const faqJsonLd = buildFaqJsonLd(FAQS);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <section className="bg-navy-900 py-14 text-white md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'FAQ', href: '/faq' }]} dark />
          <h1 className="font-heading text-3xl font-bold sm:text-4xl">
            Frequently Asked Questions
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-300">
            Search or filter by category for clear, concrete answers tailored to Bangladeshi
            students and parents.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-5xl space-y-10 px-4 sm:px-6 lg:px-8">
          <FaqDirectory faqs={FAQS} />
          <BmdcNotice />
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
