import { SITE_CONFIG } from '@/data/site';

export function buildPageMetadata({
  title,
  description,
  path = '/',
  keywords = [],
  ogImage = '/images/og-sph-bangladesh.svg',
}) {
  const canonical = new URL(path, SITE_CONFIG.siteUrl).toString();
  const fullTitle = `${title} | ${SITE_CONFIG.brandShort} - ${SITE_CONFIG.brandDomainLabel}`;

  return {
    title,
    description,
    keywords: [
      'MBBS abroad from Bangladesh',
      'MBBS consultancy in Dhaka',
      'SPH Bangladesh',
      'Study Palace Hub',
      ...keywords,
    ],
    alternates: {
      canonical,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: canonical,
      siteName: `${SITE_CONFIG.brandShort} (${SITE_CONFIG.brandFull})`,
      locale: 'en_BD',
      type: 'website',
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${title} - ${SITE_CONFIG.brandShort}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [ogImage],
    },
  };
}

export function buildEducationalOrgJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: `${SITE_CONFIG.brandShort} (${SITE_CONFIG.brandFull})`,
    url: SITE_CONFIG.siteUrl,
    logo: `${SITE_CONFIG.siteUrl}/logo/sph-logo.png`,
    description:
      'Bangladesh branch of Study Palace Hub guiding Bangladeshi students and families with transparent MBBS abroad admissions to Russia, Kyrgyzstan, Kazakhstan, Uzbekistan, and Georgia.',
    email: SITE_CONFIG.contact.email,
    telephone: SITE_CONFIG.contact.phoneDisplay,
    parentOrganization: {
      '@type': 'Organization',
      name: SITE_CONFIG.brandFull,
      url: 'https://studypalacehub.com',
    },
    sameAs: SITE_CONFIG.socials.map((s) => s.href),
  };
}

export function buildLocalBusinessJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: `${SITE_CONFIG.brandShort} - Dhaka Counselling Centre`,
    url: `${SITE_CONFIG.siteUrl}/contact`,
    telephone: SITE_CONFIG.contact.phoneDisplay,
    email: SITE_CONFIG.contact.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE_CONFIG.contact.dhakaOffice.address,
      addressLocality: 'Dhaka',
      addressRegion: 'Dhaka Division',
      postalCode: '1213',
      addressCountry: 'BD',
    },
    openingHours: 'Sa-Th 10:00-18:30',
  };
}

export function buildBreadcrumbJsonLd(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.label,
      item: new URL(item.href, SITE_CONFIG.siteUrl).toString(),
    })),
  };
}

export function buildFaqJsonLd(faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function buildArticleJsonLd(article) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt || article.publishedAt,
    author: {
      '@type': 'Organization',
      name: `${SITE_CONFIG.brandShort} Editorial Desk`,
    },
    publisher: {
      '@type': 'Organization',
      name: `${SITE_CONFIG.brandShort} (${SITE_CONFIG.brandFull})`,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_CONFIG.siteUrl}/logo/sph-logo.png`,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${SITE_CONFIG.siteUrl}/blog/${article.slug}`,
    },
  };
}
