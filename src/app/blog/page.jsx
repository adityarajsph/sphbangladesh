import { BLOG_POSTS } from '@/data/blogs';
import { buildPageMetadata } from '@/lib/seo';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import BlogArchive from '@/components/sections/BlogArchive';

export const metadata = buildPageMetadata({
  title: 'MBBS Abroad Guides & Articles for Bangladeshi Students',
  description:
    'In-depth guides for Bangladeshi MBBS aspirants and parents covering Russia, Kyrgyzstan, Kazakhstan, Uzbekistan, bank Student Files, MOFA attestation, and BMDC licensing.',
  path: '/blog',
});

export default function BlogIndexPage() {
  return (
    <>
      <section className="bg-navy-900 py-14 text-white md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Blog & Guides', href: '/blog' }]} dark />
          <h1 className="font-heading text-3xl font-bold sm:text-4xl">
            SPH Bangladesh Guides & Articles
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-300">
            Plain-spoken articles written for Bangladeshi science students and parents comparing
            countries, BDT costs, bank remittance rules, and post-graduation licensing.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <BlogArchive posts={BLOG_POSTS} />
        </div>
      </section>
    </>
  );
}
