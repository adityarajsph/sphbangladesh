import { COUNTRIES } from '@/data/countries';
import { UNIVERSITIES } from '@/data/universities';
import { BLOG_POSTS } from '@/data/blogs';
import { SITE_CONFIG } from '@/data/site';

export default function sitemap() {
  const baseUrl = SITE_CONFIG.siteUrl;
  const now = new Date();

  const staticRoutes = [
    '/',
    '/about',
    '/services',
    '/countries',
    '/universities',
    '/admission-process',
    '/eligibility',
    '/fees-and-costs',
    '/student-life',
    '/gallery',
    '/testimonials',
    '/blog',
    '/events',
    '/brochures',
    '/faq',
    '/partner-with-us',
    '/career',
    '/apply',
    '/contact',
    '/privacy-policy',
    '/refund-policy',
    '/terms',
  ];

  const staticEntries = staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: route === '/' ? 'weekly' : 'monthly',
    priority: route === '/' ? 1.0 : 0.8,
  }));

  const countryEntries = COUNTRIES.map((c) => ({
    url: `${baseUrl}/countries/${c.slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: c.priority === 'primary' ? 0.9 : 0.7,
  }));

  const universityEntries = UNIVERSITIES.map((u) => ({
    url: `${baseUrl}/universities/${u.slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.75,
  }));

  const blogEntries = BLOG_POSTS.map((p) => ({
    url: `${baseUrl}/blog/${p.slug}`,
    lastModified: new Date(p.publishedAt),
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  return [...staticEntries, ...countryEntries, ...universityEntries, ...blogEntries];
}
