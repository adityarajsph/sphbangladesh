// Realistic student and parent testimonials reflecting Bangladeshi districts, concrete specifics, and varied formats.
// TODO: replace staging testimonials and video IDs with signed Bangladeshi student video stories and verified WhatsApp screenshots.

export const TESTIMONIALS = [
  {
    id: 't1',
    studentName: 'Mahmudul Hasan Nafis',
    district: 'Bogura',
    university: 'Samara State Medical University',
    country: 'Russia',
    batch: '2023 Batch (3rd Year)',
    format: 'quote',
    quote:
      'My father was worried about sending tuition abroad safely. Having a proper student file at Islami Bank in Bogura with official SamSMU invoices made every BDT accounted for, and the Samara SPH team picked six of us up straight from Kurumoch Airport at 2 AM.',
    detail: 'Arrived October 2023 · Lives in Hostel No. 3 near Pirogov lab',
    isPlaceholder: true,
  },
  {
    id: 't2',
    studentName: 'Tasnim Tabassum Orpa',
    district: 'Sylhet',
    university: 'Bukhara State Medical University',
    country: 'Uzbekistan',
    batch: '2024 Batch (2nd Year)',
    format: 'quote',
    quote:
      'I wanted a place without sub-zero Siberian cold. Bukhara stays sunny most of the year, our girls’ hostel wing has strict entry cards, and getting halal beef and chicken curry near campus takes five minutes.',
    detail: 'Sylhet Govt. Women’s College alumna · Combined GPA 9.40',
    isPlaceholder: true,
  },
  {
    id: 't3',
    studentName: 'Dr. Rafiul Karim (Parent: Anwarul Karim)',
    district: 'Cumilla',
    university: 'Ural State Medical University',
    country: 'Russia',
    batch: 'Parent Review · 2022 Intake',
    format: 'quote',
    quote:
      'Two agencies in Dhaka quoted us completely different hidden charges before we sat with Study Palace Hub. Everything was written down in BDT and USD before we submitted the passport, and my son has finished three clinical years without a single surprise bill.',
    detail: 'Father of 4th-year USMU student from Kandirpar, Cumilla',
    isPlaceholder: true,
  },
  {
    id: 't4',
    studentName: 'Sadia Afrin Mitu',
    district: 'Chattogram',
    university: 'Osh State University',
    country: 'Kyrgyzstan',
    batch: '2024 Batch (2nd Year)',
    format: 'quote',
    quote:
      'Private medical college in Chattogram was beyond our family budget after HSC. At Osh State we pay directly per semester, eat familiar rice and lentil meals in the mess, and study alongside over forty other Bangladeshi students in our batch.',
    detail: 'Halishahar, Chattogram · Preparing early for BMDC clinical standards',
    isPlaceholder: true,
  },
];

export const MESSAGE_SNAPSHOTS = [
  {
    id: 'msg-1',
    platform: 'WhatsApp',
    sender: 'Nafis’s Mother (Bogura)',
    timestamp: '14 Oct · 11:42 PM BST',
    tag: 'Arrival Confirmation',
    message:
      'Alhamdulillah, Nafis just video-called from his room in Samara hostel. Heater is working and the coordinator gave him a Russian SIM card and hot chicken biryani. Thank you for keeping us updated from Dhaka airport till hostel gate.',
    isPlaceholder: true,
  },
  {
    id: 'msg-2',
    platform: 'Facebook',
    sender: 'Tanvir Ahmed · 2023 Batch',
    timestamp: '22 Nov · Osh, Kyrgyzstan',
    tag: 'Exam Update',
    message:
      'Passed my first anatomy viva today. Anyone coming from Dhaka next month, pack two good thermals and definitely bring mustard oil and dry shutki if you miss home food, though halal chicken and beef are super cheap here.',
    isPlaceholder: true,
  },
  {
    id: 'msg-3',
    platform: 'WhatsApp',
    sender: 'Guardian Desk · Rajshahi',
    timestamp: '03 Feb · 04:15 PM BST',
    tag: 'Bank Remittance',
    message:
      'Submitted the university fee invoice at Sonali Bank Rajshahi branch today. Swift copy received in two working days and Samara office confirmed semester clearance on portal.',
    isPlaceholder: true,
  },
];

export const VIDEO_TESTIMONIALS = [
  {
    id: 'vid-1',
    title: 'First Winter & Hostel Tour at SamSMU Russia',
    student: 'Tariq & Imran (Dhaka & Khulna)',
    duration: '04:18',
    youtubeId: 'PLACEHOLDER_SAMSMU_HOSTEL', // TODO: replace with verified Study Palace Hub Bangladeshi student YouTube video ID
    thumbnail: '/images/student-life/hostel-room.jpg',
    summary: 'Inside twin-sharing heated dorm rooms, monthly grocery expenses in Rubles, and tram route to anatomy labs.',
    isPlaceholder: true,
  },
  {
    id: 'vid-2',
    title: 'Parent Talk: Why We Chose Uzbekistan Over Private Medical',
    student: 'Mrs. Farhana Yasmin (Mother, Uttara Dhaka)',
    duration: '05:06',
    youtubeId: 'PLACEHOLDER_UZBEKISTAN_PARENT', // TODO: replace with verified parent video testimonial YouTube ID
    thumbnail: '/images/student-life/halal-mess.jpg',
    summary: 'Comparing BDT 6-year cost, halal campus meals in Bukhara, and flying out from Hazrat Shahjalal Airport.',
    isPlaceholder: true,
  },
  {
    id: 'vid-3',
    title: 'Clinical Ward Rotation & White Coat Ceremony in Osh',
    student: 'Sadia Afrin (Chattogram)',
    duration: '03:45',
    youtubeId: 'PLACEHOLDER_OSH_CEREMONY', // TODO: replace with verified student campus clip YouTube ID
    thumbnail: '/images/student-life/white-coat-ceremony.jpg',
    summary: 'Walking through morning lectures, hospital wards, and preparing notes for future BMDC licensing.',
    isPlaceholder: true,
  },
];
