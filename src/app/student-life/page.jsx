import Image from 'next/image';
import { BedDouble, ShieldCheck, Snowflake, Utensils } from 'lucide-react';
import { buildPageMetadata } from '@/lib/seo';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import Button from '@/components/ui/Button';
import FinalCtaSection from '@/components/sections/FinalCtaSection';

export const metadata = buildPageMetadata({
  title: 'Student Life Abroad: Hostels, Halal Food & Safety',
  description:
    'How Bangladeshi MBBS students live abroad: heated hostels, halal meat and South-Asian kitchens, winter preparation, campus safety, and fresher celebrations.',
  path: '/student-life',
});

const LIFE_PILLARS = [
  {
    icon: BedDouble,
    title: 'Heated University Hostels & Wardens',
    image: '/images/student-life/hostel-room.jpg',
    imageAlt: 'Twin-sharing heated hostel room in Samara',
    copy:
      'Incoming students stay in twin or triple university dormitory rooms with central heating kept near 22°C throughout winter, separate male and female floors, CCTV entrances, and shared floor kitchens.',
  },
  {
    icon: Utensils,
    title: 'Halal Food & Bangladeshi Mess Kitchens',
    image: '/images/student-life/halal-mess.jpg',
    imageAlt: 'Students eating rice, lentil curry and halal chicken in mess hall',
    copy:
      'Kyrgyzstan, Uzbekistan, and Kazakhstan offer halal meat across everyday markets. In Russian hubs such as Samara, Kazan, Ufa, and Cherkessk, dedicated halal butchers and South-Asian messes serve rice, dal, chicken, and beef.',
  },
  {
    icon: Snowflake,
    title: 'Winter Clothing & Adaptation',
    image: '/images/student-life/dhaka-departure.jpg',
    imageAlt: 'Students preparing winter coats before Dhaka departure',
    copy:
      'Because Dhaka winters rarely drop below 12°C, our pre-departure checklist details which thermal layers to bring from home and where local SPH coordinators take students to buy sub-zero parkas and snow boots in week one.',
  },
  {
    icon: ShieldCheck,
    title: 'Bangladeshi Community & Fresher Events',
    image: '/images/student-life/freshers-evening.jpg',
    imageAlt: 'Bangladeshi students celebrating fresher welcome evening',
    copy:
      'Senior Bangladeshi batches organise orientation days, Eid dinners, and fresher welcome evenings so new students build study circles and practical guidance from day one.',
  },
];

export default function StudentLifePage() {
  return (
    <>
      <section className="bg-navy-900 py-14 text-white md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Student Life', href: '/student-life' }]} dark />
          <h1 className="font-heading text-3xl font-bold sm:text-4xl">
            Hostel Life, Halal Food & Bangladeshi Communities Abroad
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-300">
            Parents naturally ask how their son or daughter will eat, stay warm, and remain safe
            six thousand kilometres from Dhaka. Here is what everyday life looks like at our
            partner campuses.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href="/gallery">Explore Photo & Video Gallery</Button>
            <Button href="/testimonials" variant="secondaryDark">
              Read Student Stories
            </Button>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {LIFE_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="overflow-hidden rounded-panel border border-slate-200 bg-white shadow-card"
                >
                  <div className="relative aspect-[16/10] bg-navy-900">
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2.5 text-brand-green">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                      <h2 className="font-heading text-xl font-bold text-slate-900">
                        {item.title}
                      </h2>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.copy}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
