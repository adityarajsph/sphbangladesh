export const NAV_ITEMS = [
  { label: 'Home', href: '/' },
  {
    label: 'About',
    href: '/about',
    children: [
      { label: 'About SPH Bangladesh', href: '/about', description: 'Our story, Samara office, and parent credentials' },
      { label: 'Our Leadership & Team', href: '/about#team', description: 'Parent directors and Dhaka counselling desk' },
      { label: 'Partner With Us', href: '/partner-with-us', description: 'Associate with us across Bangladeshi districts' },
      { label: 'Career', href: '/career', description: 'Openings at our Dhaka office' },
    ],
  },
  {
    label: 'Countries',
    href: '/countries',
    isMegaCountries: true,
    children: [
      { label: 'MBBS in Russia', href: '/countries/russia', badge: 'Primary', note: '6 years · English · Public Federal Univs' },
      { label: 'MBBS in Kyrgyzstan', href: '/countries/kyrgyzstan', badge: 'Primary', note: '6 years (incl. internship) · Affordable' },
      { label: 'MBBS in Kazakhstan', href: '/countries/kazakhstan', badge: 'Primary', note: '6 years · Modern clinical campuses' },
      { label: 'MBBS in Uzbekistan', href: '/countries/uzbekistan', badge: 'Primary', note: '6 years · Heritage state medical institutes' },
      { label: 'MBBS in Georgia', href: '/countries/georgia', badge: 'Also available', note: '6 years · European credit system' },
      { label: 'Compare All 5 Countries', href: '/countries', badge: 'Overview', note: 'Side-by-side fees, climate & recognition' },
    ],
  },
  { label: 'Universities', href: '/universities' },
  { label: 'Services', href: '/services' },
  {
    label: 'Admissions',
    href: '/admission-process',
    children: [
      { label: 'Admission Process', href: '/admission-process', description: '7-step roadmap and document checklist' },
      { label: 'Eligibility Checker', href: '/eligibility', description: 'SSC & HSC GPA requirements per country' },
      { label: 'Fees & BDT Estimator', href: '/fees-and-costs', description: 'Interactive 6-year cost calculator in BDT' },
      { label: 'Student Life Abroad', href: '/student-life', description: 'Hostels, halal food, winter & community' },
    ],
  },
  {
    label: 'Resources',
    href: '/blog',
    children: [
      { label: 'Blog & Guides', href: '/blog', description: 'Country comparisons, BMDC & parent guides' },
      { label: 'Upcoming Events', href: '/events', description: 'Dhaka seminars and live parent webinars' },
      { label: 'Brochures', href: '/brochures', description: 'Download fee & university booklets' },
      { label: 'Photo & Video Gallery', href: '/gallery', description: 'Hostels, white-coat ceremonies & arrivals' },
      { label: 'Testimonials', href: '/testimonials', description: 'Stories from Bangladeshi students & parents' },
      { label: 'FAQ', href: '/faq', description: 'Clear answers on fees, halal meals & visas' },
    ],
  },
  { label: 'Contact', href: '/contact' },
];

export const FOOTER_COLUMNS = {
  quickLinks: [
    { label: 'About SPH Bangladesh', href: '/about' },
    { label: 'Our 9 Services', href: '/services' },
    { label: 'Partner Universities', href: '/universities' },
    { label: 'Admission Process', href: '/admission-process' },
    { label: 'Eligibility Checker', href: '/eligibility' },
    { label: 'Fees & BDT Estimator', href: '/fees-and-costs' },
    { label: 'Apply Online', href: '/apply' },
  ],
  destinations: [
    { label: 'MBBS in Russia', href: '/countries/russia' },
    { label: 'MBBS in Kyrgyzstan', href: '/countries/kyrgyzstan' },
    { label: 'MBBS in Kazakhstan', href: '/countries/kazakhstan' },
    { label: 'MBBS in Uzbekistan', href: '/countries/uzbekistan' },
    { label: 'MBBS in Georgia (Also available)', href: '/countries/georgia' },
    { label: 'Compare All Destinations', href: '/countries' },
  ],
  resources: [
    { label: 'Student Life & Halal Food', href: '/student-life' },
    { label: 'Student Testimonials', href: '/testimonials' },
    { label: 'Photo & Video Gallery', href: '/gallery' },
    { label: 'Blog & Guides', href: '/blog' },
    { label: 'Seminars & Events', href: '/events' },
    { label: 'University Brochures', href: '/brochures' },
    { label: 'Frequently Asked Questions', href: '/faq' },
    { label: 'Partner With Us', href: '/partner-with-us' },
    { label: 'Career at Dhaka Office', href: '/career' },
  ],
  legal: [
    { label: 'Privacy Policy', href: '/privacy-policy' },
    { label: 'Refund Policy', href: '/refund-policy' },
    { label: 'Terms & Conditions', href: '/terms' },
  ],
};
