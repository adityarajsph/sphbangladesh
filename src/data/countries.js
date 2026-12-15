// Country guides ordered strictly: Russia, Kyrgyzstan, Kazakhstan, Uzbekistan (Primary), then Georgia (Secondary).
// Fees are indicative estimates in USD for calculation into BDT using SITE_CONFIG.exchangeRateUsdToBdt.
// TODO: verify exact annual university tuition and embassy fees for the 2026-27 intake before publishing.

export const COUNTRIES = [
  {
    slug: 'russia',
    name: 'Russia',
    shortLabel: 'MBBS in Russia',
    priority: 'primary',
    order: 1,
    flagCode: 'RU',
    flagColors: ['#FFFFFF', '#0039A6', '#D52B1E'],
    capital: 'Moscow',
    duration: '6 Years (5+1 clinical rotation)',
    durationYears: 6,
    medium: 'English',
    annualTuitionUsdMin: 3500,
    annualTuitionUsdMax: 6200,
    annualHostelUsd: 750,
    monthlyLivingUsd: 160,
    intakeMonth: 'September / October',
    climateSummary: 'Four distinct seasons; cold winters (-5°C to -20°C) with central heating across all hostels and lecture halls.',
    recognitionSummary: 'WHO / WDOMS listed public federal and state medical universities; graduates sit for the BMDC exam in Bangladesh.',
    bestSuitedFor: 'Students seeking long-established public federal universities, strong clinical volume, and predictable hostel facilities.',
    oneLineSummary: 'Public federal universities with decades of international MBBS teaching and Samara-based SPH student support.',
    image: '/images/countries/russia.jpg',
    imageAlt: 'Russian public medical university main facade in winter morning light',
    overview:
      'Russia remains the first choice for Bangladeshi families who want a government-run medical university with transparent tuition receipts and established South-Asian hostels. Study Palace Hub operates its own international support office in Samara, giving Bangladeshi students direct local staff on the ground from airport pickup through graduation.',
    reasons: [
      'Direct admission into 6-year English-medium MD (equivalent to MBBS) programmes at federal and state medical universities.',
      'Study Palace Hub maintains an active international office in Samara (Office No. 831, Proletarskaya 150/4) for student assistance.',
      'Government-subsidised tuition paid directly to university bank accounts via authorised foreign exchange remittance from Bangladesh.',
      'Separate, heated university hostels with CCTV security and South-Asian halal kitchen options at major partner campuses.',
    ],
    eligibilityNotes: [
      'SSC and HSC (or O/A Level equivalent) passed in Science stream with Physics, Chemistry, and Biology.',
      'Minimum GPA requirement varies by university and BMDC circular (placeholder baseline: combined GPA 7.0+ with Biology 3.5+ recommended; verify latest BMDC rules).',
      'Minimum age 17 years on or before 31 December of the admission year.',
      'No separate national admission test in Bangladesh is mandatory for university entry, though some Russian universities conduct an online Chemistry/Biology interview.',
    ],
    documents: [
      'Valid Bangladeshi passport (minimum 18 months validity remaining)',
      'SSC and HSC marksheets and certificates (Board attested)',
      'Birth certificate (English version) and NID copy of student/guardian',
      '10 passport-size photographs on white matte background (35x45 mm)',
      'Medical fitness certificate with HIV and chest X-ray clearance',
      'Bank solvency / parent income statement for visa filing',
    ],
    feeBreakdown: [
      { item: 'Annual Tuition Fee (Indicative)', usdRange: '$3,500 – $6,200 / year' },
      { item: 'University Hostel Accommodation', usdRange: '$600 – $1,000 / year' },
      { item: 'Medical Insurance & Visa Extension', usdRange: '$180 – $250 / year' },
      { item: 'Monthly Food & Personal Expenses', usdRange: '$140 – $200 / month' },
    ],
    foodAndClimate:
      'Winter temperatures drop below freezing between November and March, so students receive a packing list for thermal layers and snow boots before leaving Dhaka. Inside hostels and lecture buildings, central heating keeps rooms around 22°C. Halal meat, Bangladeshi spices, and mess facilities are available near Samara, Kazan, Ufa, and Orenburg campuses.',
    visaProcess:
      'After the university issues an official Ministry of Foreign Affairs / Federal Migration invitation letter (usually 30 to 45 days), files are submitted to the Russian Embassy in Dhaka for a single-entry 90-day student visa, which the university international desk extends annually in Russia.',
    licensingNote:
      'Russian state medical universities issue the MD (Physician) degree, recognised as equivalent to MBBS when listed in WDOMS. To practise in Bangladesh, graduates must clear the BMDC registration examination and comply with any internship rules current at the time of graduation.',
    faqs: [
      {
        q: 'How do Bangladeshi parents pay tuition fees to Russian universities?',
        a: 'Parents open a student file at an authorised dealer bank in Bangladesh and remit tuition directly to the university bank account in USD or Rubles, keeping official receipts for every semester.',
      },
      {
        q: 'Is Russian language required in the hospital wards?',
        a: 'Lectures and exams are conducted in English throughout the 6 years, while universities teach basic conversational Russian during the first three years so students can speak with patients during clinical rotations.',
      },
      {
        q: 'Are winter clothes available in Dhaka or better bought in Russia?',
        a: 'Thermal base layers can be bought in Dhaka, while heavy sub-zero winter parkas and snow boots are better purchased after arrival in Russia where winter gear is built for local temperatures.',
      },
    ],
  },
  {
    slug: 'kyrgyzstan',
    name: 'Kyrgyzstan',
    shortLabel: 'MBBS in Kyrgyzstan',
    priority: 'primary',
    order: 2,
    flagCode: 'KG',
    flagColors: ['#E4002B', '#FFEF00'],
    capital: 'Bishkek',
    duration: '6 Years (5 years academic + 1 year internship)',
    durationYears: 6,
    medium: 'English',
    annualTuitionUsdMin: 3000,
    annualTuitionUsdMax: 4200,
    annualHostelUsd: 600,
    monthlyLivingUsd: 130,
    intakeMonth: 'September / October',
    climateSummary: 'Mild summers and crisp, dry winters (-2°C to -10°C in Bishkek and Osh); less extreme than northern Russia.',
    recognitionSummary: 'WHO / WDOMS listed state universities including Osh State University; eligible for BMDC licensing pathway.',
    bestSuitedFor: 'Families working within a tighter 6-year budget who still want a large state university and nearby halal food culture.',
    oneLineSummary: 'One of the lowest overall BDT budgets with large Bangladeshi cohorts and readily available halal cuisine.',
    image: '/images/countries/kyrgyzstan.jpg',
    imageAlt: 'Medical campus and mountain backdrop in Osh, Kyrgyzstan',
    overview:
      'Kyrgyzstan is widely chosen by families from Chattogram, Sylhet, Cumilla, and Dhaka looking for an affordable English-medium medical degree in a Muslim-majority country. Osh State University, one of our key partner institutions, hosts hundreds of South-Asian students with structured hostel supervision.',
    reasons: [
      'Manageable annual tuition and living costs compared with private medical colleges in Bangladesh.',
      'Muslim-majority local culture where halal meat, mosques, and familiar rice-based dishes are available across campus neighbourhoods.',
      'Short flight routing from Dhaka (typically one transit via Tashkent, Almaty, or Dubai).',
      'Established senior batches from Bangladesh who help newcomers settle in during the first month.',
    ],
    eligibilityNotes: [
      'SSC and HSC (Science) with Biology, Chemistry, and Physics.',
      'Placeholder baseline: minimum 60% marks / GPA 3.5+ in Biology and combined GPA 7.0 recommended to align with BMDC guidelines (verify current circular).',
      'Age 17+ by 31 December of admission year.',
      'Valid passport and Ministry of Education attestation on academic transcripts.',
    ],
    documents: [
      'Bangladeshi passport (18+ months validity)',
      'SSC & HSC certificates and transcripts (Education Board & Foreign Ministry attested)',
      'Passport-size colour photographs (white background)',
      'Medical fitness and negative HIV report',
      'Guardian consent and financial support letter',
    ],
    feeBreakdown: [
      { item: 'Annual Tuition Fee (Indicative)', usdRange: '$3,000 – $4,200 / year' },
      { item: 'Hostel Accommodation', usdRange: '$500 – $700 / year' },
      { item: 'Visa, Registration & Insurance', usdRange: '$200 – $300 / year' },
      { item: 'Monthly Halal Mess & Living', usdRange: '$110 – $150 / month' },
    ],
    foodAndClimate:
      'Bishkek and Osh experience dry, sunny autumns and moderate mountain winters. Halal dining is the norm locally, and dedicated South-Asian hostel kitchens serve Bangladeshi-style chicken, fish, dal, and vegetables.',
    visaProcess:
      'Students apply for a Kyrgyz electronic student visa (e-Visa) backed by the university admission and Ministry invitation, making pre-departure processing predictable once documents are attested.',
    licensingNote:
      'Graduates from WDOMS-listed Kyrgyz state universities apply for the BMDC qualifying exam upon returning to Bangladesh. Confirm the latest 6-year curriculum structure (including the clinical internship year) before confirming admission.',
    faqs: [
      {
        q: 'Is halal food easily available outside the hostel in Kyrgyzstan?',
        a: 'Yes. Kyrgyzstan is predominantly Muslim, so halal meat, poultry, and restaurants are widely available in both Osh and Bishkek.',
      },
      {
        q: 'Why do families compare Kyrgyzstan with private medical colleges in Bangladesh?',
        a: 'Because total 6-year tuition and living expenses often come out lower than private medical college donation and tuition fees in Bangladesh, while remaining inside a state university system.',
      },
      {
        q: 'Does Kyrgyzstan teach in English for the full course?',
        a: 'Yes, the international faculty delivers classroom instruction and exams in English, paired with basic Kyrgyz or Russian classes for patient interaction.',
      },
    ],
  },
  {
    slug: 'kazakhstan',
    name: 'Kazakhstan',
    shortLabel: 'MBBS in Kazakhstan',
    priority: 'primary',
    order: 3,
    flagCode: 'KZ',
    flagColors: ['#00AFCA', '#FEC50C'],
    capital: 'Astana',
    duration: '6 Years (5+1 structure for international recognition)',
    durationYears: 6,
    medium: 'English',
    annualTuitionUsdMin: 3600,
    annualTuitionUsdMax: 5200,
    annualHostelUsd: 700,
    monthlyLivingUsd: 150,
    intakeMonth: 'September',
    climateSummary: 'Continental climate; warm summers and cold, dry winters (-8°C to -22°C in northern cities, milder in Almaty and Shymkent).',
    recognitionSummary: 'WHO / WDOMS listed national and state medical universities; verify 6-year track for BMDC parity.',
    bestSuitedFor: 'Students seeking clean modern cities, structured English-medium cohorts, and Central Asian hospitality.',
    oneLineSummary: 'Modern clinical infrastructure across Almaty, Shymkent, and Astana with growing Bangladeshi student communities.',
    image: '/images/countries/kazakhstan.jpg',
    imageAlt: 'Modern medical teaching hospital in Kazakhstan',
    overview:
      'Kazakhstan combines Central Asia’s strongest university infrastructure with straightforward travel routes and predictable tuition bands. Cities like Almaty and Shymkent offer mild-to-moderate winters compared with Siberia and wide access to halal food.',
    reasons: [
      'Clean, well-connected cities with modern teaching hospitals and simulation labs.',
      '6-year MD / MBBS programmes aligned with international clinical-hour expectations.',
      'Straightforward e-Visa / invitation processing with strong Bangladeshi student associations.',
      'Halal food widely available across major university cities.',
    ],
    eligibilityNotes: [
      'SSC and HSC (Science) with Physics, Chemistry, and Biology.',
      'Placeholder baseline: minimum combined GPA 7.0+ and Biology 3.5+ advised for BMDC eligibility alignment (verify latest BMDC notice).',
      'Minimum age 17 years in admission calendar year.',
      'Online admission interview conducted by university faculty.',
    ],
    documents: [
      'Valid Bangladeshi passport',
      'Attested SSC and HSC certificates and marksheets',
      'Medical clearance report and vaccination history',
      'Passport photographs and birth certificate',
      'Bank solvency certificate from guardian',
    ],
    feeBreakdown: [
      { item: 'Annual Tuition Fee (Indicative Placeholder)', usdRange: '$3,600 – $5,200 / year' },
      { item: 'University Hostel (Indicative)', usdRange: '$600 – $850 / year' },
      { item: 'Visa & Medical Insurance', usdRange: '$200 – $300 / year' },
      { item: 'Monthly Living & Food', usdRange: '$130 – $180 / month' },
    ],
    foodAndClimate:
      'Southern cities like Shymkent and Almaty enjoy pleasant springs and manageable winters, while Astana sees colder steppe winds. Halal groceries, Central Asian rice dishes, and South-Asian messes are common.',
    visaProcess:
      'University invitation letters are processed through the Kazakh migration service, followed by visa stamping or e-Visa issuance depending on current bilateral rules for Bangladeshi passport holders.',
    licensingNote:
      'Ensure you enrol in the full 6-year English-medium programme (not an older 5-year track) to meet BMDC duration equivalence rules.',
    faqs: [
      {
        q: 'Are the Kazakhstan university fee figures final or indicative?',
        a: 'Figures shown for Kazakhstan are indicative placeholders for budgeting in BDT. Verified fee letters from the specific university are issued before you pay any tuition.',
      },
      {
        q: 'Which city in Kazakhstan is warmer for Bangladeshi students?',
        a: 'Shymkent and Almaty in the south have noticeably milder winters than northern cities like Astana.',
      },
      {
        q: 'Can parents transfer fees directly from Bangladesh?',
        a: 'Yes, through a student file opened at an authorised Bangladeshi commercial bank against the university admission offer and invoice.',
      },
    ],
  },
  {
    slug: 'uzbekistan',
    name: 'Uzbekistan',
    shortLabel: 'MBBS in Uzbekistan',
    priority: 'primary',
    order: 4,
    flagCode: 'UZ',
    flagColors: ['#0099B5', '#FFFFFF', '#1EB53A'],
    capital: 'Tashkent',
    duration: '6 Years (5+1 clinical rotation)',
    durationYears: 6,
    medium: 'English',
    annualTuitionUsdMin: 3200,
    annualTuitionUsdMax: 4400,
    annualHostelUsd: 650,
    monthlyLivingUsd: 135,
    intakeMonth: 'September / October',
    climateSummary: 'Dry continental climate; mild winters (0°C to 8°C in Bukhara and Andijan) and warm summers.',
    recognitionSummary: 'WHO / WDOMS listed state institutes including Bukhara State Medical Institute and Andijan State Medical Institute.',
    bestSuitedFor: 'Students preferring mild Central Asian winters, historic academic cities, and direct cultural comfort.',
    oneLineSummary: 'Historic state medical institutes in Bukhara, Andijan, and Kokand with mild winters and affordable hostels.',
    image: '/images/countries/uzbekistan.jpg',
    imageAlt: 'Bukhara State Medical Institute courtyard with medical students',
    overview:
      'Uzbekistan has grown rapidly for Bangladeshi medical aspirants because its winters are far gentler than Russia’s, its tuition remains accessible, and its cities share deep cultural and halal dining traditions. Study Palace Hub partners directly with Bukhara State Medical University, Andijan State Medical Institute, and Kokand University.',
    reasons: [
      'Direct partnership with Bukhara State Medical University, Andijan State Medical Institute, and Kokand University.',
      'Gentle winters compared with northern Russia, easing the transition for students from Bangladesh.',
      'Competitive 6-year total cost with transparent semester fee options.',
      'Halal food culture and welcoming local communities across Bukhara and Andijan.',
    ],
    eligibilityNotes: [
      'SSC and HSC with Science (Physics, Chemistry, Biology).',
      'Placeholder baseline: GPA 3.5+ in Biology and strong SSC/HSC aggregate aligned with BMDC requirements.',
      'Minimum age 17 years on or before 31 December of admission year.',
      'University admission interview on foundational science.',
    ],
    documents: [
      'Valid Bangladeshi passport',
      'SSC and HSC transcripts and certificates (attested)',
      'Passport-size photographs',
      'Medical fitness certificate',
      'Guardian financial sponsorship declaration',
    ],
    feeBreakdown: [
      { item: 'Annual Tuition Fee (Indicative)', usdRange: '$3,200 – $4,400 / year' },
      { item: 'Hostel Accommodation', usdRange: '$550 – $800 / year' },
      { item: 'Registration & Medical Insurance', usdRange: '$180 – $260 / year' },
      { item: 'Monthly Food & Living', usdRange: '$120 – $160 / month' },
    ],
    foodAndClimate:
      'Bukhara and Andijan have dry, sunny weather for much of the year and only light snow in mid-winter. Fresh produce, halal meat, rice plov, and Bangladeshi student messes keep monthly food costs reasonable.',
    visaProcess:
      'Admissions are confirmed with an official university telex/invitation approved by Uzbekistan’s Ministry of Foreign Affairs, followed by student visa issuance for Bangladeshi citizens.',
    licensingNote:
      'All listed partner state institutes appear in WDOMS. Graduates return to Bangladesh to sit the BMDC licensing examination.',
    faqs: [
      {
        q: 'How cold does Uzbekistan get in winter compared to Russia?',
        a: 'Winters in Bukhara and Andijan typically sit between -2°C and 8°C, making adaptation much easier than in northern Russian cities.',
      },
      {
        q: 'Is Kokand University or Bukhara State Medical Institute better for Bangladeshi students?',
        a: 'Bukhara is a long-standing state medical institute, while Kokand offers modern private facilities. Our counsellors help compare clinical bed capacity and fees for both.',
      },
      {
        q: 'Are flights from Dhaka to Tashkent convenient?',
        a: 'Yes, Tashkent is a 4 to 5 hour direct or one-stop flight hub from Dhaka depending on seasonal airline schedules.',
      },
    ],
  },
  {
    slug: 'georgia',
    name: 'Georgia',
    shortLabel: 'MBBS in Georgia',
    priority: 'secondary',
    order: 5,
    flagCode: 'GE',
    flagColors: ['#FFFFFF', '#FF0000'],
    capital: 'Tbilisi',
    duration: '6 Years (360 ECTS European MD curriculum)',
    durationYears: 6,
    medium: 'English',
    annualTuitionUsdMin: 4800,
    annualTuitionUsdMax: 7500,
    annualHostelUsd: 1200,
    monthlyLivingUsd: 240,
    intakeMonth: 'September / March',
    climateSummary: 'Mild Black Sea and Caucasus climate; winters in Tbilisi average 2°C to 8°C with occasional light snow.',
    recognitionSummary: 'WHO / WDOMS listed European-framework MD universities; compliant with 360 ECTS credits.',
    bestSuitedFor: 'Students with higher budgets targeting European ECTS credits and USMLE/PLAB-oriented clinical curricula.',
    oneLineSummary: 'Also available: European-framework 360 ECTS English MD programmes in Tbilisi with higher living costs.',
    image: '/images/countries/georgia.jpg',
    imageAlt: 'Medical lecture seminar at a university in Tbilisi, Georgia',
    overview:
      'Also available through SPH Bangladesh for families who prefer a European credit framework: Georgia’s medical universities teach in English under the Bologna 360 ECTS system. Tuition and Tbilisi living expenses are noticeably higher than in Kyrgyzstan, Uzbekistan, or regional Russian universities, so we recommend Georgia specifically when budget and European mobility goals match.',
    reasons: [
      'Full 6-year (360 ECTS) English-medium MD curriculum aligned with European Bologna standards.',
      'Mild climate in Tbilisi compared with Russia and Kazakhstan.',
      'Partner options including East European University, International Black Sea University, University of Georgia, and David Tvildiani Medical University.',
      'Small clinical group ratios in modern private and university clinics.',
    ],
    eligibilityNotes: [
      'SSC and HSC Science with Biology, Chemistry, and Physics.',
      'Higher English fluency expectation (university conducts a mandatory English & Biology video interview).',
      'Minimum age 17 years.',
      'Stronger financial documentation required for Georgian D3 student visa.',
    ],
    documents: [
      'Valid Bangladeshi passport',
      'Apostilled/attested SSC & HSC certificates and marksheets',
      'University EQE (National Center for Educational Quality Enhancement) recognition application',
      'Bank statement showing sufficient funds for tuition and living',
      'Accommodation proof in Tbilisi and travel health insurance',
    ],
    feeBreakdown: [
      { item: 'Annual Tuition Fee (Indicative)', usdRange: '$4,800 – $7,500 / year' },
      { item: 'Hostel / Shared Apartment', usdRange: '$1,100 – $1,600 / year' },
      { item: 'Insurance & Residence Permit', usdRange: '$250 – $350 / year' },
      { item: 'Monthly Living in Tbilisi', usdRange: '$220 – $300 / month' },
    ],
    foodAndClimate:
      'Tbilisi has mild winters and warm summers. Most Georgian universities use private student hostels or shared apartments rather than subsidised state dormitories, and halal restaurants and Bangladeshi grocery stores exist in Saburtalo and Didube districts.',
    visaProcess:
      'Georgian student visa (D3) processing for Bangladeshi citizens requires strict financial solvency, university EQE approval, and embassy/consular submission (currently routed via designated missions). Begin at least 4 months prior to intake.',
    licensingNote:
      'Graduates earn an MD (Medical Doctor) degree. Confirm WDOMS listing and BMDC parity rules before finalising admission.',
    faqs: [
      {
        q: 'Why is Georgia listed as "Also available" instead of primary?',
        a: 'Total 6-year costs in Tbilisi are higher and visa documentation for Bangladeshi students takes longer than in Russia, Kyrgyzstan, or Uzbekistan, so fewer families choose it unless they specifically want an ECTS curriculum.',
      },
      {
        q: 'Do Georgian universities provide on-campus hostels?',
        a: 'Some partner universities arrange partner hostels, while many students move into shared 2- or 3-bedroom apartments in Tbilisi near metro lines.',
      },
      {
        q: 'Are there two intakes in Georgia?',
        a: 'Yes, several Georgian universities accept students in both September/October and February/March intakes.',
      },
    ],
  },
];

export function getCountryBySlug(slug) {
  return COUNTRIES.find((c) => c.slug === slug);
}
