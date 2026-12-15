import { buildPageMetadata } from '@/lib/seo';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import GalleryExplorer from '@/components/sections/GalleryExplorer';

export const metadata = buildPageMetadata({
  title: 'Photo & Video Gallery: Campus, Hostels & Dhaka Departures',
  description:
    'Browse SPH Bangladesh photo plates and student video stories covering Dhaka departures, white coat ceremonies, heated hostels, and halal mess dining.',
  path: '/gallery',
});

export default function GalleryPage() {
  return (
    <>
      <section className="bg-navy-900 py-14 text-white md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Gallery', href: '/gallery' }]} dark />
          <h1 className="font-heading text-3xl font-bold sm:text-4xl">
            Photo & Video Gallery
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-300">
            Photographs and student video previews covering Dhaka airport departures, medical
            orientations, student housing, clinical wards, and cultural gatherings.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GalleryExplorer />
        </div>
      </section>
    </>
  );
}
