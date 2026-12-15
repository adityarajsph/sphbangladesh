// Partner universities across Russia, Kyrgyzstan, Kazakhstan, Uzbekistan, and Georgia.
// Indicative USD fees are placeholders for BDT estimation; verify official university invoices before remittance.
// TODO: replace placeholder tuition/hostel numbers and Kazakhstan partner entries with signed 2026-27 university contracts.

export const UNIVERSITIES = [
  // RUSSIA (8 real parent-partner universities)
  {
    slug: 'samara-state-medical-university',
    name: 'Samara State Medical University',
    shortName: 'SamSMU',
    countrySlug: 'russia',
    countryName: 'Russia',
    city: 'Samara',
    founded: 1919,
    type: 'Public Federal Medical University',
    duration: '6 Years (English Medium)',
    annualTuitionUsd: 4600,
    annualHostelUsd: 750,
    isFeatured: true,
    officialContractor: true,
    isPlaceholderData: false,
    recognition: ['WHO / WDOMS Listed', 'Ministry of Health of Russia', 'BMDC Exam Eligible'],
    image: '/images/universities/samara-state-medical-university.jpg',
    imageAlt: 'Samara State Medical University main campus building in Samara, Russia',
    summary:
      'Over a century old public medical university in Samara, home to Study Palace Hub’s international support office and dedicated clinical simulation centres.',
    overview:
      'Founded in 1919, Samara State Medical University (SamSMU) runs its own multi-profile university clinics and digital anatomy labs. Because Study Palace Hub maintains an office directly in Samara (Proletarskaya 150/4), Bangladeshi students here have immediate local staff support for hostel maintenance, bank registration, and clinical orientation.',
    programmeHighlights: [
      '6-year full English-medium MD (Physician) degree aligned with WDOMS requirements.',
      'Own university teaching hospital with over 1,100 beds across surgery, paediatrics, and internal medicine.',
      '3D Pirogov anatomical simulation tables and VR clinical skills laboratories.',
      'Active South-Asian student community with winter and arrival support from SPH Samara desk.',
    ],
    hostelInfo:
      'Heated university dormitories within walking or short tram distance of classrooms; twin and triple-sharing rooms with shared kitchens and 24-hour security guard desks.',
  },
  {
    slug: 'ural-state-medical-university',
    name: 'Ural State Medical University',
    shortName: 'USMU',
    countrySlug: 'russia',
    countryName: 'Russia',
    city: 'Yekaterinburg',
    founded: 1930,
    type: 'Public State Medical University',
    duration: '6 Years (English Medium)',
    annualTuitionUsd: 4200,
    annualHostelUsd: 700,
    isFeatured: true,
    officialContractor: true,
    isPlaceholderData: false,
    recognition: ['WHO / WDOMS Listed', 'Ministry of Health of Russia', 'BMDC Exam Eligible'],
    image: '/images/universities/ural-state-medical-university.jpg',
    imageAlt: 'Ural State Medical University academic building in Yekaterinburg',
    summary:
      'Major public medical university in Russia’s fourth-largest city, Yekaterinburg, offering stable state tuition and wide hospital rotations.',
    overview:
      'Ural State Medical University trains doctors inside 60+ affiliated municipal and regional clinics across Yekaterinburg. Students gain hands-on exposure to high patient volume from the fourth year onward while paying government-regulated state tuition.',
    programmeHighlights: [
      'Full 6-year English-medium curriculum with structured Russian language lessons for patient bedside communication.',
      'Direct rail and flight connections from Moscow to Yekaterinburg Koltsovo Airport.',
      'Dedicated international dean’s office assisting with annual visa extensions.',
    ],
    hostelInfo:
      'State dormitory blocks featuring central heating, study lounges, and nearby halal grocery stores in Yekaterinburg.',
  },
  {
    slug: 'novosibirsk-state-university',
    name: 'Novosibirsk State University',
    shortName: 'NSU',
    countrySlug: 'russia',
    countryName: 'Russia',
    city: 'Novosibirsk (Akademgorodok)',
    founded: 1959,
    type: 'National Research Public University',
    duration: '6 Years (English Medium)',
    annualTuitionUsd: 5800,
    annualHostelUsd: 800,
    isFeatured: true,
    officialContractor: true,
    isPlaceholderData: false,
    recognition: ['WHO / WDOMS Listed', 'Ministry of Science & Higher Education of Russia', 'BMDC Exam Eligible'],
    image: '/images/universities/novosibirsk-state-university.jpg',
    imageAlt: 'Novosibirsk State University research campus in Akademgorodok',
    summary:
      'Ranked among Russia’s top national research universities inside the leafy scientific town of Akademgorodok.',
    overview:
      'Novosibirsk State University’s Institute of Medicine and Psychology blends strong biomedical research with small clinical group sizes. Located in Akademgorodok, a quiet university town south of Novosibirsk city, the campus keeps hostels, libraries, and labs within easy walking distance.',
    programmeHighlights: [
      'Compact student-to-faculty ratio compared with oversized medical colleges.',
      'Access to Siberian Branch Academy of Sciences research laboratories.',
      'Modern campus library and integrated dormitory campus.',
    ],
    hostelInfo:
      'Walking-distance campus dormitories inside Akademgorodok, well heated during Siberian winter with card-access security.',
  },
  {
    slug: 'kabardino-balkarian-state-university',
    name: 'Kabardino-Balkarian State University',
    shortName: 'KBSU',
    countrySlug: 'russia',
    countryName: 'Russia',
    city: 'Nalchik',
    founded: 1957,
    type: 'Public Classical University',
    duration: '6 Years (English Medium)',
    annualTuitionUsd: 3800,
    annualHostelUsd: 650,
    isFeatured: false,
    officialContractor: true,
    isPlaceholderData: false,
    recognition: ['WHO / WDOMS Listed', 'Ministry of Science & Higher Education of Russia', 'BMDC Exam Eligible'],
    image: '/images/universities/kabardino-balkarian-state-university.jpg',
    imageAlt: 'Kabardino-Balkarian State University medical faculty in Nalchik',
    summary:
      'Public university in the North Caucasus city of Nalchik offering milder winters and a culturally comfortable environment with wide halal food access.',
    overview:
      'Located in Nalchik at the foothills of the Caucasus mountains, Kabardino-Balkarian State University attracts families who prefer milder winter temperatures than northern Russia alongside readily available halal meat and modest tuition fees.',
    programmeHighlights: [
      'Milder winter climate in southern Russia compared with Moscow or Samara.',
      'Established South-Asian student intake and accessible halal dining.',
      '6-year General Medicine degree in English medium.',
    ],
    hostelInfo:
      'University student hostels in Nalchik with nearby South-Asian mess facilities and local halal shops.',
  },
  {
    slug: 'north-caucasian-state-academy',
    name: 'North Caucasian State Academy',
    shortName: 'NCSA',
    countrySlug: 'russia',
    countryName: 'Russia',
    city: 'Cherkessk',
    founded: 1936,
    type: 'Public Federal Academy (Exclusive Partner)',
    duration: '6 Years (English Medium)',
    annualTuitionUsd: 3600,
    annualHostelUsd: 650,
    isFeatured: true,
    officialContractor: true,
    isPlaceholderData: false,
    recognition: ['WHO / WDOMS Listed', 'Exclusive Study Palace Hub Mandate', 'BMDC Exam Eligible'],
    image: '/images/universities/north-caucasian-state-academy.jpg',
    imageAlt: 'North Caucasian State Academy Medical Institute in Cherkessk',
    summary:
      'Exclusive Study Palace Hub admission partner in southern Russia with affordable state tuition and halal-friendly city life.',
    overview:
      'North Caucasian State Academy holds a landmark exclusive admission partnership with Study Palace Hub. Located in Cherkessk, a calm green town in southern Russia, the Medical Institute keeps living costs low while providing dedicated hostel wings and halal dining.',
    programmeHighlights: [
      'Exclusive partner mandate managed directly by Study Palace Hub.',
      'One of the most budget-friendly Russian public medical fees in BDT.',
      'Muslim-friendly local community in Cherkessk with halal food options nearby.',
    ],
    hostelInfo:
      'On-campus hostels supervised by wardens, with separate accommodation wings and nearby South-Asian kitchens.',
  },
  {
    slug: 'kazan-federal-university',
    name: 'Kazan Federal University',
    shortName: 'KFU',
    countrySlug: 'russia',
    countryName: 'Russia',
    city: 'Kazan',
    founded: 1804,
    type: 'Federal Research University',
    duration: '6 Years (English Medium)',
    annualTuitionUsd: 6100,
    annualHostelUsd: 850,
    isFeatured: true,
    officialContractor: true,
    isPlaceholderData: false,
    recognition: ['WHO / WDOMS Listed', 'Federal University of Russia', 'BMDC Exam Eligible'],
    image: '/images/universities/kazan-federal-university.jpg',
    imageAlt: 'Kazan Federal University campus in Kazan, Tatarstan',
    summary:
      'Historic 1804 federal university in Kazan, Tatarstan, combining high academic reputation with abundant mosques and halal food.',
    overview:
      'Kazan Federal University is one of Russia’s oldest federal institutions. Located in the Republic of Tatarstan, Kazan offers Bangladeshi students a unique advantage: strong international academic recognition alongside widespread halal certification, mosques, and a welcoming multicultural city.',
    programmeHighlights: [
      'Institute of Fundamental Medicine and Biology with advanced wet labs and simulation centres.',
      'Modern Universiade Village student campus built for international athletes and scholars.',
      'Rich halal food scene and safe, clean public metro system in Kazan.',
    ],
    hostelInfo:
      'Universiade Village dormitories featuring modern rooms, campus polyclinic, sports complex, and grocery stores inside the campus perimeter.',
  },
  {
    slug: 'orenburg-state-medical-university',
    name: 'Orenburg State Medical University',
    shortName: 'OrSMU',
    countrySlug: 'russia',
    countryName: 'Russia',
    city: 'Orenburg',
    founded: 1944,
    type: 'Public State Medical University',
    duration: '6 Years (English Medium)',
    annualTuitionUsd: 4500,
    annualHostelUsd: 700,
    isFeatured: false,
    officialContractor: true,
    isPlaceholderData: false,
    recognition: ['WHO / WDOMS Listed', 'Ministry of Health of Russia', 'BMDC Exam Eligible'],
    image: '/images/universities/orenburg-state-medical-university.jpg',
    imageAlt: 'Orenburg State Medical University building in Orenburg',
    summary:
      'Well-established South-Asian favourite near the Ural border known for disciplined academic schedules and active student hostels.',
    overview:
      'Orenburg State Medical University has hosted large South-Asian medical cohorts for over a decade, resulting in mature English-medium faculty experience and structured clinical rotations.',
    programmeHighlights: [
      'Disciplined attendance and periodic assessment culture that keeps students exam-ready.',
      'Large Bangladeshi and South-Asian senior student network.',
      'Reasonable living costs in Orenburg city.',
    ],
    hostelInfo:
      'Multiple university hostels with dedicated Indian and Bangladeshi mess dining services.',
  },
  {
    slug: 'bashkir-state-medical-university',
    name: 'Bashkir State Medical University',
    shortName: 'BSMU',
    countrySlug: 'russia',
    countryName: 'Russia',
    city: 'Ufa',
    founded: 1932,
    type: 'Public State Medical University',
    duration: '6 Years (English Medium)',
    annualTuitionUsd: 4300,
    annualHostelUsd: 700,
    isFeatured: false,
    officialContractor: true,
    isPlaceholderData: false,
    recognition: ['WHO / WDOMS Listed', 'Ministry of Health of Russia', 'BMDC Exam Eligible'],
    image: '/images/universities/bashkir-state-medical-university.jpg',
    imageAlt: 'Bashkir State Medical University campus in Ufa, Bashkortostan',
    summary:
      'Public medical university in Ufa, Bashkortostan, offering modern robotic surgery training and easy access to halal food.',
    overview:
      'Located in Ufa, capital of the Republic of Bashkortostan, Bashkir State Medical University pairs public-university tuition with strong clinical hospital access and an environment familiar to Muslim students.',
    programmeHighlights: [
      'Modern university clinic and accreditation simulation centre in Ufa.',
      'Abundant halal meat markets and mosques across the city.',
      'Active annual intake of Bangladeshi students.',
    ],
    hostelInfo:
      'University-run hostels within Ufa with heated rooms, laundry areas, and student kitchens.',
  },

  // KYRGYZSTAN
  {
    slug: 'osh-state-university',
    name: 'Osh State University',
    shortName: 'OshSU',
    countrySlug: 'kyrgyzstan',
    countryName: 'Kyrgyzstan',
    city: 'Osh',
    founded: 1951,
    type: 'Public State University',
    duration: '6 Years (5+1 Clinical Internship)',
    annualTuitionUsd: 3400,
    annualHostelUsd: 600,
    isFeatured: true,
    officialContractor: true,
    isPlaceholderData: false,
    recognition: ['WHO / WDOMS Listed', 'Ministry of Education of Kyrgyzstan', 'BMDC Exam Eligible'],
    image: '/images/universities/osh-state-university.jpg',
    imageAlt: 'Osh State University International Medical Faculty in Osh, Kyrgyzstan',
    summary:
      'Kyrgyzstan’s flagship public medical faculty with one of Central Asia’s largest Bangladeshi student communities and accessible BDT fees.',
    overview:
      'Osh State University’s International Medical Faculty is one of the most established options for Bangladeshi families seeking a state university under a tighter budget. Halal food, Bengali-speaking senior mentors, and dedicated faculty clinics make the first-year transition smooth.',
    programmeHighlights: [
      '6-year integrated English-medium MBBS programme with final clinical rotation.',
      'Dedicated university hospital and Ak-Buura medical campus buildings.',
      'Halal food throughout Osh city plus South-Asian hostel mess options.',
    ],
    hostelInfo:
      'Separate male and female hostels near the International Medical Faculty, plus regulated private student residences.',
  },

  // KAZAKHSTAN (Flagged placeholders where exact contract details must be verified)
  {
    slug: 'al-farabi-kazakh-national-university-placeholder',
    name: 'Kazakhstan Partner Medical University (Almaty Placeholder)',
    shortName: 'Almaty Medical (Placeholder)',
    countrySlug: 'kazakhstan',
    countryName: 'Kazakhstan',
    city: 'Almaty',
    founded: 1934,
    type: 'Public National University (Placeholder)',
    duration: '6 Years (English Medium)',
    annualTuitionUsd: 4500,
    annualHostelUsd: 750,
    isFeatured: true,
    officialContractor: true,
    isPlaceholderData: true,
    recognition: ['WHO / WDOMS Listed (Verify specific faculty)', 'BMDC Parity Check Required'],
    image: '/images/universities/kazakhstan-almaty-placeholder.jpg',
    imageAlt: 'Medical faculty campus in Almaty, Kazakhstan',
    summary:
      'Placeholder listing for Almaty partner university. Replace with verified 2026-27 SPH Bangladesh Kazakhstan contract institution and fee sheet.',
    overview:
      'This entry represents a structured placeholder for Study Palace Hub’s Almaty medical faculty offerings in Kazakhstan. Before publishing final intake seats, update the university title, rector mandate code, and official USD invoice values.',
    programmeHighlights: [
      '6-year English-medium track suited to BMDC duration norms (verify specific cohort syllabus).',
      'Milder southern Kazakhstan climate in Almaty with wide halal dining.',
      'TODO: replace placeholder text with verified Almaty university contract data.',
    ],
    hostelInfo:
      'University or contracted student residence in Almaty (TODO: insert verified dormitory capacity and annual fee).',
  },
  {
    slug: 'south-kazakhstan-medical-academy-placeholder',
    name: 'Shymkent Partner Medical Academy (Placeholder)',
    shortName: 'Shymkent Academy (Placeholder)',
    countrySlug: 'kazakhstan',
    countryName: 'Kazakhstan',
    city: 'Shymkent',
    founded: 1979,
    type: 'State Medical Academy (Placeholder)',
    duration: '6 Years (English Medium)',
    annualTuitionUsd: 3900,
    annualHostelUsd: 650,
    isFeatured: false,
    officialContractor: true,
    isPlaceholderData: true,
    recognition: ['WHO / WDOMS Listed (Verify prior to enrolment)', 'BMDC Exam Eligible'],
    image: '/images/universities/kazakhstan-shymkent-placeholder.jpg',
    imageAlt: 'Clinical training building in Shymkent, Kazakhstan',
    summary:
      'Placeholder listing for Shymkent partner medical academy. Update with signed 2026-27 fee schedule and intake confirmation.',
    overview:
      'Shymkent offers warmer winters and lower living costs than northern Kazakhstan. This placeholder profile is ready to receive verified tuition, hostel, and clinical hospital data for the upcoming intake.',
    programmeHighlights: [
      'Affordable southern Kazakhstan living expenses with halal food access.',
      '6-year English-medium clinical structure.',
      'TODO: verify 2026-27 direct admission quota with Dhaka desk.',
    ],
    hostelInfo:
      'Student hostel options in Shymkent near clinical campuses (TODO: confirm official room rates).',
  },

  // UZBEKISTAN (3 real partner universities)
  {
    slug: 'bukhara-state-medical-university',
    name: 'Bukhara State Medical University',
    shortName: 'BSMI',
    countrySlug: 'uzbekistan',
    countryName: 'Uzbekistan',
    city: 'Bukhara',
    founded: 1990,
    type: 'Public State Medical Institute',
    duration: '6 Years (English Medium)',
    annualTuitionUsd: 3500,
    annualHostelUsd: 650,
    isFeatured: true,
    officialContractor: true,
    isPlaceholderData: false,
    recognition: ['WHO / WDOMS Listed', 'Ministry of Health of Uzbekistan', 'BMDC Exam Eligible'],
    image: '/images/universities/bukhara-state-medical-university.jpg',
    imageAlt: 'Bukhara State Medical University modern campus in Bukhara, Uzbekistan',
    summary:
      'Named after Abu Ali ibn Sina (Avicenna), offering a newly built clinical campus, gentle winters, and a large Bangladeshi cohort.',
    overview:
      'Bukhara State Medical Institute is one of Uzbekistan’s premier state medical institutions, housed in a newly expanded campus complex with teaching clinics, simulation suites, and modern dormitories. Its dry, mild winters and deep Islamic heritage make Bangladeshi parents feel confident about daily life.',
    programmeHighlights: [
      'New modern academic campus and university clinic opened in Bukhara.',
      'Mild winters (rarely dipping below -2°C) and short flights via Tashkent.',
      'Dedicated halal food facilities and active Bangladeshi student wing.',
    ],
    hostelInfo:
      'Newly built university dormitories on campus with furnished rooms, dining halls, and study spaces.',
  },
  {
    slug: 'andijan-state-medical-institute',
    name: 'Andijan State Medical Institute',
    shortName: 'ASMI',
    countrySlug: 'uzbekistan',
    countryName: 'Uzbekistan',
    city: 'Andijan',
    founded: 1955,
    type: 'Public State Medical Institute',
    duration: '6 Years (English Medium)',
    annualTuitionUsd: 3400,
    annualHostelUsd: 600,
    isFeatured: true,
    officialContractor: true,
    isPlaceholderData: false,
    recognition: ['WHO / WDOMS Listed', 'Ministry of Health of Uzbekistan', 'BMDC Exam Eligible'],
    image: '/images/universities/andijan-state-medical-institute.jpg',
    imageAlt: 'Andijan State Medical Institute main academic building in Fergana Valley',
    summary:
      'Established 1955 Fergana Valley state institute known for high hospital outpatient flow and low cost of living.',
    overview:
      'Serving the densely populated Fergana Valley since 1955, Andijan State Medical Institute gives clinical-year students steady bedside exposure across surgical, maternity, and internal medicine wards while keeping annual costs highly predictable in BDT.',
    programmeHighlights: [
      'Nearly 70 years of continuous medical teaching experience.',
      'Strong practical clinical exposure in regional referral hospitals.',
      'Budget-friendly living expenses and local halal cuisine.',
    ],
    hostelInfo:
      'State student hostels with heating, South-Asian meal arrangements, and warden supervision.',
  },
  {
    slug: 'kokand-university',
    name: 'Kokand University',
    shortName: 'Kokand Univ',
    countrySlug: 'uzbekistan',
    countryName: 'Uzbekistan',
    city: 'Kokand',
    founded: 2019,
    type: 'Recognised Private / International University',
    duration: '6 Years (English Medium)',
    annualTuitionUsd: 3800,
    annualHostelUsd: 700,
    isFeatured: false,
    officialContractor: true,
    isPlaceholderData: true,
    recognition: ['Ministry of Higher Education of Uzbekistan', 'Verify WDOMS & BMDC status for exact medical track'],
    image: '/images/universities/kokand-university.jpg',
    imageAlt: 'Kokand University medical education wing in Kokand, Uzbekistan',
    summary:
      'Growing modern university in Kokand with contemporary classrooms and English-speaking faculty. Confirm current WDOMS listing prior to application.',
    overview:
      'Kokand University provides modern classroom technology and small-group mentoring in Uzbekistan’s historic Fergana Valley. As a newer institution, students should verify its current WDOMS and BMDC recognition status with our Dhaka desk at the time of application.',
    programmeHighlights: [
      'Modern classrooms and English-focused student support.',
      'Safe, quiet city lifestyle with straightforward halal food access.',
      'TODO: confirm updated 2026-27 medical faculty seat allocation and WDOMS entry.',
    ],
    hostelInfo:
      'Dedicated international student housing near university buildings.',
  },

  // GEORGIA (Secondary destination - 4 real partner universities)
  {
    slug: 'east-european-university',
    name: 'East European University',
    shortName: 'EEU',
    countrySlug: 'georgia',
    countryName: 'Georgia',
    city: 'Tbilisi',
    founded: 2012,
    type: 'Accredited Private University',
    duration: '6 Years (360 ECTS MD)',
    annualTuitionUsd: 5200,
    annualHostelUsd: 1200,
    isFeatured: false,
    officialContractor: true,
    isPlaceholderData: false,
    recognition: ['WHO / WDOMS Listed', 'EQE Georgia Accredited', 'WFME Aligned'],
    image: '/images/universities/east-european-university.jpg',
    imageAlt: 'East European University new campus in Tbilisi, Georgia',
    summary:
      'Modern Tbilisi campus delivering a 360 ECTS European-standard English MD programme.',
    overview:
      'East European University (EEU) operates a purpose-built campus in Tbilisi featuring clinical simulation rooms, digital libraries, and an international medical faculty teaching entirely in English.',
    programmeHighlights: [
      '360 ECTS European-compatible medical curriculum.',
      'Modern campus infrastructure with simulation hospital units.',
      'Small clinical teaching batches in partner Tbilisi clinics.',
    ],
    hostelInfo:
      'Partner student accommodation and shared apartments arranged near public transport in Tbilisi.',
  },
  {
    slug: 'international-black-sea-university',
    name: 'International Black Sea University',
    shortName: 'IBSU',
    countrySlug: 'georgia',
    countryName: 'Georgia',
    city: 'Tbilisi',
    founded: 1995,
    type: 'Accredited Private University',
    duration: '6 Years (360 ECTS MD)',
    annualTuitionUsd: 4900,
    annualHostelUsd: 1200,
    isFeatured: false,
    officialContractor: true,
    isPlaceholderData: false,
    recognition: ['WHO / WDOMS Listed', 'EQE Georgia Accredited', 'BMDC Exam Eligible'],
    image: '/images/universities/international-black-sea-university.jpg',
    imageAlt: 'International Black Sea University campus in Tbilisi, Georgia',
    summary:
      'Established 1995 English-speaking Tbilisi university with a multicultural campus and structured student services.',
    overview:
      'Founded in 1995, International Black Sea University is one of Tbilisi’s most experienced English-medium higher education campuses, offering a calm campus environment and student support offices.',
    programmeHighlights: [
      'Nearly three decades of English-language university operations in Tbilisi.',
      'European credit transfer framework (ECTS).',
      'Multicultural campus environment with active student clubs.',
    ],
    hostelInfo:
      'Assistance placing students in verified Tbilisi hostels and nearby shared student apartments.',
  },
  {
    slug: 'university-of-georgia',
    name: 'The University of Georgia',
    shortName: 'UG Tbilisi',
    countrySlug: 'georgia',
    countryName: 'Georgia',
    city: 'Tbilisi',
    founded: 2004,
    type: 'Accredited Private University',
    duration: '6 Years (360 ECTS MD)',
    annualTuitionUsd: 6000,
    annualHostelUsd: 1300,
    isFeatured: false,
    officialContractor: true,
    isPlaceholderData: false,
    recognition: ['WHO / WDOMS Listed', 'EQE Georgia Accredited', 'WFME Aligned'],
    image: '/images/universities/university-of-georgia.jpg',
    imageAlt: 'The University of Georgia medical faculty in Saburtalo, Tbilisi',
    summary:
      'Large central-Tbilisi university in Saburtalo with simulation hospitals and a diverse international medical cohort.',
    overview:
      'Located in central Saburtalo, The University of Georgia provides strong clinical simulation facilities and easy access to Tbilisi’s halal restaurants, metro network, and partner hospitals.',
    programmeHighlights: [
      'Central Tbilisi campus location in Saburtalo district.',
      'Dedicated simulation centre and USMLE/PLAB-friendly curriculum modules.',
      'High English proficiency standards across faculty.',
    ],
    hostelInfo:
      'Students typically reside in shared apartments or private student residences across Saburtalo.',
  },
  {
    slug: 'david-tvildiani-medical-university',
    name: 'David Tvildiani Medical University',
    shortName: 'DTMU',
    countrySlug: 'georgia',
    countryName: 'Georgia',
    city: 'Tbilisi',
    founded: 1989,
    type: 'Specialised Medical University',
    duration: '6 Years (360 ECTS MD)',
    annualTuitionUsd: 7200,
    annualHostelUsd: 1300,
    isFeatured: false,
    officialContractor: true,
    isPlaceholderData: false,
    recognition: ['WHO / WDOMS Listed', 'ECFMG / WFME Recognised', 'BMDC Exam Eligible'],
    image: '/images/universities/david-tvildiani-medical-university.jpg',
    imageAlt: 'David Tvildiani Medical University teaching building in Tbilisi',
    summary:
      'Specialised medical-only university in Georgia following an intensive USMLE-style problem-based curriculum.',
    overview:
      'Founded in 1989 as AIETI Medical School, David Tvildiani Medical University focuses strictly on medicine and uses rigorous block-based testing aligned with US and UK licensing formats.',
    programmeHighlights: [
      'USMLE-oriented curriculum structure and exam assessments.',
      'Small tutorial groups led by experienced clinicians.',
      'Strong track record in international medical licensing examinations.',
    ],
    hostelInfo:
      'Managed student housing options and private apartments near Digomi and Tbilisi clinics.',
  },
];

export function getUniversityBySlug(slug) {
  return UNIVERSITIES.find((u) => u.slug === slug);
}

export function getUniversitiesByCountry(countrySlug) {
  return UNIVERSITIES.filter((u) => u.countrySlug === countrySlug);
}
