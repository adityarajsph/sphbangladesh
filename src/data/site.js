// Central configuration and clearly marked placeholders for SPH Bangladesh.
// TODO: replace placeholder contact, address, exchange-rate, and Bangladesh metric values with verified data before launch.

export const PLACEHOLDER = {
  // TODO: replace with verified Bangladesh helpline & WhatsApp numbers
  phoneDisplay: '+880 1700-000000',
  phoneHref: 'tel:+8801700000000',
  whatsappNumber: '8801700000000',
  whatsappDisplay: '+880 1700-000000',
  email: 'bangladesh@studypalacehub.com',
  // TODO: replace with verified Dhaka branch street address
  dhakaAddress: 'House 24 (Placeholder), Road 11, Banani, Dhaka 1213, Bangladesh',
  dhakaHours: 'Saturday to Thursday, 10:00 AM – 6:30 PM (BST)',
  dhakaMapLabel: 'Banani, Dhaka 1213 (Placeholder Map Embed)',
  // TODO: update exchange rate or connect to a verified feed
  usdToBdtRate: 120,
  // TODO: replace with verified Bangladesh-specific stats (non-round numbers used intentionally during staging)
  bdStudentsCounselled: 1460,
  bdActiveDoctorsAndStudents: 318,
  bdDistrictsRepresented: 38,
  bdPartnerSeminarsHeld: 112,
};

export const SITE_CONFIG = {
  brandShort: 'SPH Bangladesh',
  brandFull: 'Study Palace Hub',
  brandDomainLabel: 'Studypalacehub',
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://bd.studypalacehub.com',
  tagline: 'Official Bangladesh Counselling Desk for MBBS Abroad',
  copyright: '(c) 2026-27 Study Palace Hub. SPH Bangladesh. All rights reserved.',
  exchangeRateUsdToBdt: PLACEHOLDER.usdToBdtRate,
  contact: {
    phoneDisplay: PLACEHOLDER.phoneDisplay,
    phoneHref: PLACEHOLDER.phoneHref,
    whatsappNumber: PLACEHOLDER.whatsappNumber,
    whatsappDisplay: PLACEHOLDER.whatsappDisplay,
    whatsappUrl: `https://wa.me/${PLACEHOLDER.whatsappNumber}?text=${encodeURIComponent(
      'Assalamu Alaikum, I would like free MBBS abroad counselling from SPH Bangladesh.'
    )}`,
    email: PLACEHOLDER.email,
    dhakaOffice: {
      label: 'Bangladesh Branch Office (Dhaka)',
      address: PLACEHOLDER.dhakaAddress,
      hours: PLACEHOLDER.dhakaHours,
      mapLabel: PLACEHOLDER.dhakaMapLabel,
      isPlaceholder: true,
    },
    headOffice: {
      label: 'Parent Head Office (Delhi)',
      address: '806, KLJ Tower, Pitampura, Delhi - 110034',
    },
    internationalOffice: {
      label: 'International Support Office (Russia)',
      address: 'Office No. 831, Proletarskaya 150/4, Samara, Russia 443001',
    },
  },
  crmLinks: {
    studentLogin: 'https://crm.waytoabroad.in/',
    adminLogin: 'https://crm.waytoabroad.in/',
  },
  socials: [
    { name: 'Facebook', href: 'https://www.facebook.com/studypalacehub', handle: '@sphbangladesh' },
    { name: 'Instagram', href: 'https://www.instagram.com/studypalacehub', handle: '@sphbangladesh' },
    { name: 'LinkedIn', href: 'https://www.linkedin.com/company/studypalacehub', handle: 'Study Palace Hub' },
    { name: 'YouTube', href: 'https://www.youtube.com/@studypalacehub', handle: 'Study Palace Hub' },
  ],
  divisions: [
    'Dhaka',
    'Chattogram',
    'Rajshahi',
    'Khulna',
    'Barishal',
    'Sylhet',
    'Rangpur',
    'Mymensingh',
  ],
  medicalAuthorityNotice:
    'Medical graduates who complete an MBBS or equivalent MD degree abroad must pass the Bangladesh Medical and Dental Council (BMDC) qualifying registration examination to practise medicine in Bangladesh. Always verify the latest recognition rules, university listings, and credit requirements directly with the BMDC and WDOMS before enrolling.',
};
