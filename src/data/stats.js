import { PLACEHOLDER } from '@/data/site';

export const GROUP_STATS = [
  {
    id: 'branches',
    value: 45,
    suffix: '+',
    label: 'Partner & Regional Branches',
    scope: 'Study Palace Hub group',
  },
  {
    id: 'team',
    value: 150,
    suffix: '+',
    label: 'Counsellors & Field Staff',
    scope: 'Study Palace Hub group',
  },
  {
    id: 'universities',
    value: 50,
    suffix: '+',
    label: 'Affiliated Universities',
    scope: 'Study Palace Hub group',
  },
  {
    id: 'doctors',
    value: 2000,
    suffix: '+',
    label: 'Doctors & Graduates Helped',
    scope: 'Study Palace Hub group',
  },
];

// Clearly flagged Bangladesh staging metrics (non-round figures intentionally used; replace with audited Dhaka desk numbers)
export const BANGLADESH_STATS = [
  {
    id: 'bd-counselled',
    value: PLACEHOLDER.bdStudentsCounselled,
    suffix: '',
    label: 'Bangladeshi Families Counselled (Staging)',
    isPlaceholder: true,
  },
  {
    id: 'bd-enrolled',
    value: PLACEHOLDER.bdActiveDoctorsAndStudents,
    suffix: '',
    label: 'Active Students & Alumni Tracked (Staging)',
    isPlaceholder: true,
  },
  {
    id: 'bd-districts',
    value: PLACEHOLDER.bdDistrictsRepresented,
    suffix: '',
    label: 'Home Districts Represented (Staging)',
    isPlaceholder: true,
  },
  {
    id: 'bd-seminars',
    value: PLACEHOLDER.bdPartnerSeminarsHeld,
    suffix: '',
    label: 'Admission Briefings Hosted (Staging)',
    isPlaceholder: true,
  },
];

export const ADMISSION_STEPS = [
  {
    step: '01',
    title: 'Free Profile Review & Shortlisting',
    timing: 'Week 1',
    detail:
      'Share SSC and HSC marksheets with our Dhaka desk. Receive a transparent BDT cost sheet for 2 to 3 eligible universities.',
  },
  {
    step: '02',
    title: 'Document Verification & Application',
    timing: 'Weeks 1 – 2',
    detail:
      'Submit passport scan, academic transcripts, and photos. SPH Bangladesh files your university application and schedules any entrance interview.',
  },
  {
    step: '03',
    title: 'University Admission Letter',
    timing: 'Weeks 2 – 3',
    detail:
      'Once cleared, the university issues a formal Admission Offer Letter confirming your English-medium MD / MBBS seat.',
  },
  {
    step: '04',
    title: 'Ministry Invitation & Attestation',
    timing: 'Weeks 4 – 8',
    detail:
      'Education Board and Ministry of Foreign Affairs attestations are completed in Bangladesh while the university processes your Ministry Invitation.',
  },
  {
    step: '05',
    title: 'Student Visa & Bank Tuition Remittance',
    timing: 'Weeks 8 – 10',
    detail:
      'Embassy visa submission (or e-Visa approval) alongside opening your official Student File at a Bangladeshi bank for direct tuition transfer.',
  },
  {
    step: '06',
    title: 'Pre-Departure Briefing & Dhaka Flight',
    timing: 'September – October',
    detail:
      'Collect winter packing guidance, meet your batchmates in Dhaka, and fly together from Hazrat Shahjalal International Airport.',
  },
  {
    step: '07',
    title: 'Airport Pickup & Hostel Check-In',
    timing: 'Arrival Week',
    detail:
      'Local SPH coordinators greet you at the destination airport, complete hostel check-in, SIM setup, and university registration.',
  },
];
