import { buildPageMetadata } from '@/lib/seo';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import EventsClient from '@/components/sections/EventsClient';

export const metadata = buildPageMetadata({
  title: 'Seminars, Parent Webinars & Education Fairs in Bangladesh',
  description:
    'Register for SPH Bangladesh in-person admission briefings in Dhaka, Chattogram, and Sylhet plus live Zoom parent Q&A webinars.',
  path: '/events',
});

export default function EventsPage() {
  return (
    <>
      <section className="bg-navy-900 py-14 text-white md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Events', href: '/events' }]} dark />
          <h1 className="font-heading text-3xl font-bold sm:text-4xl">
            Upcoming Admission Seminars & Parent Webinars
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-300">
            Meet our Dhaka counselling desk in person or join an evening Zoom Q&A with parents and
            enrolled Bangladeshi medical students.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <EventsClient />
        </div>
      </section>
    </>
  );
}
