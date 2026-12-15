import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Calendar, Clock } from 'lucide-react';
import { BLOG_POSTS, getBlogBySlug } from '@/data/blogs';
import { buildArticleJsonLd, buildPageMetadata } from '@/lib/seo';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import BmdcNotice from '@/components/ui/BmdcNotice';
import LeadForm from '@/components/forms/LeadForm';

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) return {};

  return buildPageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
  });
}

export default async function BlogDetailPage({ params }) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) notFound();

  const related = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);
  const articleJsonLd = buildArticleJsonLd(post);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <section className="bg-navy-900 py-12 text-white md:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: 'Blog', href: '/blog' },
              { label: post.title, href: `/blog/${post.slug}` },
            ]}
            dark
          />
          <span className="inline-block rounded-full bg-navy-800 px-3 py-1 text-xs font-semibold text-brand-gold border border-navy-700">
            {post.category}
          </span>
          <h1 className="mt-4 font-heading text-3xl font-bold leading-tight sm:text-4xl">
            {post.title}
          </h1>
          <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Published {post.publishedAt}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{post.readingTime}</span>
            </span>
          </div>
        </div>
      </section>

      <article className="py-12 md:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-8">
            <div className="relative aspect-[16/9] overflow-hidden rounded-panel bg-navy-900">
              <Image
                src={post.image}
                alt={post.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 65vw"
                className="object-cover"
              />
            </div>

            {/* Table of Contents */}
            <nav
              aria-label="Table of contents"
              className="mt-8 rounded-panel border border-slate-200 bg-slate-50 p-5"
            >
              <p className="text-xs font-bold uppercase tracking-wider text-navy-900">
                In This Guide
              </p>
              <ul className="mt-2.5 space-y-1.5 text-sm">
                {post.sections.map((sec, idx) => (
                  <li key={sec.id}>
                    <a
                      href={`#${sec.id}`}
                      className="font-medium text-brand-blue hover:underline"
                    >
                      {idx + 1}. {sec.heading}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="mt-8 space-y-8">
              {post.sections.map((sec) => (
                <section key={sec.id} id={sec.id}>
                  <h2 className="font-heading text-2xl font-bold text-slate-900">{sec.heading}</h2>
                  <div className="mt-3 space-y-3.5 text-base leading-relaxed text-slate-700">
                    {sec.paragraphs.map((para, i) => (
                      <p key={i}>{para}</p>
                    ))}
                  </div>
                </section>
              ))}
            </div>

            <div className="mt-10">
              <BmdcNotice />
            </div>

            {/* Related Posts */}
            <div className="mt-12 border-t border-slate-200 pt-8">
              <h2 className="font-heading text-xl font-bold text-slate-900">Related Guides</h2>
              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
                {related.map((r) => (
                  <Link
                    key={r.slug}
                    href={`/blog/${r.slug}`}
                    className="rounded-card border border-slate-200 bg-white p-4 shadow-sm transition-colors hover:border-brand-blue"
                  >
                    <p className="text-[11px] font-semibold text-brand-green">{r.category}</p>
                    <h3 className="mt-1 font-heading text-sm font-bold text-slate-900">
                      {r.title}
                    </h3>
                    <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-brand-blue">
                      <span>Read</span>
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <aside className="lg:col-span-4">
            <div className="sticky top-28 rounded-panel border border-slate-200 bg-white p-6 shadow-card">
              <p className="text-xs font-bold uppercase tracking-wider text-brand-green">
                Ask Our Dhaka Desk
              </p>
              <h2 className="mt-1 font-heading text-xl font-bold text-slate-900">
                Have a Question About This Topic?
              </h2>
              <p className="mt-1.5 mb-5 text-xs text-slate-600">
                Share your SSC/HSC GPA and preferred country for a personalised written answer.
              </p>
              <LeadForm variant="modal" sourceTag={`blog_${post.slug}`} />
            </div>
          </aside>
        </div>
      </article>
    </>
  );
}
