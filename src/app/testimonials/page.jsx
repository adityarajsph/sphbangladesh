import { TESTIMONIALS } from '@/data/testimonials';
import { buildPageMetadata } from '@/lib/seo';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import FinalCtaSection from '@/components/sections/FinalCtaSection';

export const metadata = buildPageMetadata({
  title: 'Student & Parent Testimonials: SPH Bangladesh',
  description:
    'Read experiences and message logs from Bangladeshi MBBS students and parents across Bogura, Sylhet, Cumilla, and Chattogram.',
  path: '/testimonials',
});

export default function TestimonialsPage() {
  return (
    <>
      <section className="bg-navy-900 py-14 text-white md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Testimonials', href: '/testimonials' }]} dark />
          <h1 className="font-heading text-3xl font-bold sm:text-4xl">
            Student & Parent Testimonials
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-300">
            Stories and arrival feedback from Bangladeshi families across Russia, Kyrgyzstan, and
            Uzbekistan (staging profiles marked for verified video and screenshot replacement).
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-panel border border-slate-200 bg-white p-6 shadow-card"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="rounded-full bg-emerald-50 px-3 py-1 font-semibold text-brand-green">
                    {item.country}
                  </span>
                  <span className="font-medium text-slate-500">{item.batch}</span>
                </div>
                <blockquote className="mt-4 text-base leading-relaxed text-slate-800">
                  “{item.quote}”
                </blockquote>
              </div>
              <div className="mt-6 border-t border-slate-100 pt-4">
                <p className="font-heading text-base font-bold text-navy-900">
                  {item.studentName}
                </p>
                <p className="text-xs font-semibold text-brand-blue">
                  {item.district} · {item.university}
                </p>
                <p className="mt-1 text-xs text-slate-500">{item.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <TestimonialsSection showFullHeader={false} />
      <FinalCtaSection />
    </>
  );
}
