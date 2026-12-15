import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Clock } from 'lucide-react';
import { BLOG_POSTS } from '@/data/blogs';
import SectionHeading from '@/components/ui/SectionHeading';

export default function LatestBlogsSection() {
  const posts = BLOG_POSTS.slice(0, 3);

  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Parent & Student Guides"
            title="Practical Articles Before You Apply"
            description="Straightforward notes on BDT fee planning, MOFA attestation, Russian winter prep, and BMDC licensing rules."
          />
          <Link
            href="/blog"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-brand-blue hover:underline"
          >
            <span>Read all 6 guides</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-3">
          {posts.map((post) => (
            <article
              key={post.slug}
              className="group flex flex-col justify-between overflow-hidden rounded-panel border border-slate-200 bg-white shadow-card transition-all duration-200 hover:-translate-y-1 hover:shadow-card-hover"
            >
              <div>
                <Link href={`/blog/${post.slug}`} className="relative block aspect-[16/10] bg-navy-900">
                  <Image
                    src={post.image}
                    alt={post.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </Link>
                <div className="p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-brand-green">{post.category}</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {post.readingTime}
                    </span>
                  </div>
                  <h3 className="mt-2.5 font-heading text-lg font-bold leading-snug text-slate-900 group-hover:text-brand-blue">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{post.excerpt}</p>
                </div>
              </div>

              <div className="border-t border-slate-100 px-5 py-3.5 sm:px-6">
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-blue hover:underline"
                >
                  <span>Read Full Article</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
