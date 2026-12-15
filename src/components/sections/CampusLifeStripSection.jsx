import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PHOTO_GALLERY } from '@/data/gallery';
import SectionHeading from '@/components/ui/SectionHeading';

export default function CampusLifeStripSection() {
  const photos = PHOTO_GALLERY.slice(0, 5);

  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Campus Life & Freshers"
            title="From Dhaka Airport Goodbyes to White Coat Ceremonies"
            description="Daily routines abroad revolve around heated dormitories, South-Asian halal kitchens, clinical rotations, and annual cultural evenings organised with senior batches."
          />
          <div className="flex shrink-0 flex-wrap gap-4 text-sm font-semibold">
            <Link
              href="/student-life"
              className="inline-flex items-center gap-1.5 text-brand-green hover:underline"
            >
              <span>Student Life Guide</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-1.5 text-brand-blue hover:underline"
            >
              <span>Full Photo & Video Gallery</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Asymmetric editorial grid: 1 tall feature + 4 compact tiles */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-12">
          <figure className="group relative aspect-[16/10] overflow-hidden rounded-panel bg-navy-900 md:col-span-6 md:row-span-2 md:aspect-auto md:min-h-[380px]">
            <Image
              src={photos[0].image}
              alt={photos[0].caption}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/95 via-navy-950/70 to-transparent p-5 text-white">
              <p className="text-xs font-semibold text-brand-gold">{photos[0].location}</p>
              <p className="mt-1 font-heading text-base font-bold">{photos[0].title}</p>
              <p className="mt-1 text-xs text-slate-200">{photos[0].caption}</p>
            </figcaption>
          </figure>

          {photos.slice(1).map((item) => (
            <figure
              key={item.id}
              className="group relative aspect-[16/10] overflow-hidden rounded-panel bg-navy-900 md:col-span-3"
            >
              <Image
                src={item.image}
                alt={item.caption}
                fill
                sizes="(max-width: 768px) 100vw, 25vw"
                className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/95 via-navy-950/75 to-transparent p-3.5 text-white">
                <p className="text-[11px] font-semibold text-brand-gold">{item.category}</p>
                <p className="mt-0.5 text-sm font-bold leading-snug">{item.title}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
