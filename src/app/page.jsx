import dynamic from 'next/dynamic';
import { buildPageMetadata } from '@/lib/seo';
import HeroSection from '@/components/sections/HeroSection';
import TrustStatsSection from '@/components/sections/TrustStatsSection';
import DestinationsSection from '@/components/sections/DestinationsSection';
import WhyChooseSection from '@/components/sections/WhyChooseSection';
import ServicesSection from '@/components/sections/ServicesSection';
import AdmissionTimelineSection from '@/components/sections/AdmissionTimelineSection';
import UniversitiesMarqueeSection from '@/components/sections/UniversitiesMarqueeSection';
import MilestonesSection from '@/components/sections/MilestonesSection';
import DirectorMessageSection from '@/components/sections/DirectorMessageSection';
import CampusLifeStripSection from '@/components/sections/CampusLifeStripSection';
import CostComparisonSection from '@/components/sections/CostComparisonSection';
import LatestBlogsSection from '@/components/sections/LatestBlogsSection';
import FaqSection from '@/components/sections/FaqSection';
import FinalCtaSection from '@/components/sections/FinalCtaSection';

const TestimonialsSection = dynamic(
  () => import('@/components/sections/TestimonialsSection'),
  {
    loading: () => (
      <div className="bg-navy-900 py-20 text-center text-sm text-slate-300">
        Loading student stories...
      </div>
    ),
  }
);

export const metadata = buildPageMetadata({
  title: 'MBBS Abroad Consultancy in Bangladesh',
  description:
    'SPH Bangladesh (Study Palace Hub) guides Bangladeshi SSC & HSC Science students into WHO-listed medical universities in Russia, Kyrgyzstan, Kazakhstan, Uzbekistan, and Georgia with transparent BDT fees.',
  path: '/',
  keywords: [
    'MBBS in Russia from Bangladesh',
    'MBBS in Kyrgyzstan from Bangladesh',
    'MBBS in Uzbekistan from Bangladesh',
    'MBBS in Kazakhstan from Bangladesh',
  ],
});

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustStatsSection />
      <DestinationsSection />
      <WhyChooseSection />
      <ServicesSection />
      <AdmissionTimelineSection />
      <UniversitiesMarqueeSection />
      <MilestonesSection />
      <DirectorMessageSection />
      <TestimonialsSection />
      <CampusLifeStripSection />
      <CostComparisonSection />
      <LatestBlogsSection />
      <FaqSection />
      <FinalCtaSection />
    </>
  );
}
