import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { FAQS } from '@/data/faqs';
import { buildFaqJsonLd } from '@/lib/seo';
import SectionHeading from '@/components/ui/SectionHeading';
import Accordion from '@/components/ui/Accordion';
import BmdcNotice from '@/components/ui/BmdcNotice';

export default function FaqSection() {
  const homeFaqs = FAQS.filter((f) => f.showOnHome).slice(0, 8);
  const faqJsonLd = buildFaqJsonLd(homeFaqs);

  return (
    <section className="bg-slate-50 py-16 md:py-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow="Common Questions"
            title="Clear Answers for Parents & Applicants"
            description="Every question below reflects actual concerns raised at our Dhaka consultations regarding SSC/HSC GPA, bank remittances, halal dining, and BMDC rules."
          />
          <div className="mt-6">
            <BmdcNotice compact />
          </div>
          <div className="mt-5">
            <Link
              href="/faq"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue hover:underline"
            >
              <span>Browse all {FAQS.length} questions by category</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-7">
          <Accordion items={homeFaqs} defaultOpenIndex={0} />
        </div>
      </div>
    </section>
  );
}
