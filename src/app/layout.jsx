import { Inter, Poppins } from 'next/font/google';
import './globals.css';
import { SITE_CONFIG } from '@/data/site';
import { buildEducationalOrgJsonLd, buildLocalBusinessJsonLd } from '@/lib/seo';
import LeadModalProvider from '@/components/layout/LeadModalProvider';
import TopBar from '@/components/layout/TopBar';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import FloatingCTA from '@/components/layout/FloatingCTA';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  display: 'swap',
  variable: '--font-poppins',
});

export const metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: `${SITE_CONFIG.brandShort} | MBBS Abroad Consultancy in Bangladesh - ${SITE_CONFIG.brandDomainLabel}`,
    template: `%s | ${SITE_CONFIG.brandShort} - ${SITE_CONFIG.brandDomainLabel}`,
  },
  description:
    'Trusted MBBS abroad guidance from Dhaka to WHO-listed medical universities in Russia, Kyrgyzstan, Kazakhstan, Uzbekistan, and Georgia. Transparent BDT fee sheets and support from admission to arrival.',
  openGraph: {
    type: 'website',
    locale: 'en_BD',
    siteName: `${SITE_CONFIG.brandShort} (${SITE_CONFIG.brandFull})`,
    images: [{ url: '/images/og-sph-bangladesh.svg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
  },
};

export default function RootLayout({ children }) {
  const orgJsonLd = buildEducationalOrgJsonLd();
  const localJsonLd = buildLocalBusinessJsonLd();

  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body className="min-h-screen bg-white font-sans text-slate-900 antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localJsonLd) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-navy-900 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <LeadModalProvider>
          <div className="sticky top-0 z-[100]">
            <TopBar />
            <Navbar />
          </div>
          <main id="main-content">{children}</main>
          <Footer />
          <FloatingCTA />
        </LeadModalProvider>
      </body>
    </html>
  );
}
