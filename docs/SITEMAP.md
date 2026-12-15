# SPH Bangladesh — Sitemap & Content Architecture

This sitemap was derived by analysing the parent Study Palace Hub website (`https://studypalacehub.com/`) and adapting its hierarchy for Bangladeshi MBBS aspirants and their parents.

## Scope Decisions

- **Retained from parent site**: Home, About, Services, Countries, Universities (consolidated from 35+ "Official Contractor" pages into `/universities` and `/universities/[slug]`), Student/Campus Life, Gallery (Photo & Video), Testimonials, Blog, Events, Brochures, Partner With Us, Career, Apply/Register, Contact, Legal (Privacy Policy, Refund Policy, Terms), and external CRM Login links (`https://crm.waytoabroad.in/`).
- **Removed (India-specific or out of scope)**: MBBS in India, Nepal, China, Tajikistan, Armenia, Philippines, Ukraine, and Bangladesh as study abroad destinations; India branch locator; NMC and NEET-specific pages and references.
- **Target Destinations**:
  - **Primary (featured in order)**: Russia, Kyrgyzstan, Kazakhstan, Uzbekistan
  - **Secondary (less prominent, labelled "Also available")**: Georgia
- **Added for Bangladesh Conversion**: `/admission-process`, `/eligibility` (SSC/HSC GPA-based), `/fees-and-costs` (BDT/USD estimator & private medical comparison), and `/faq`.

## Route Inventory

| Route | Purpose | Source on Parent Site | Reason for Inclusion / Adaptation |
| --- | --- | --- | --- |
| `/` | Main landing page with hero lead capture, group & BD stats, destinations, services, admission timeline, partner universities, milestones, director note, testimonials, fresher's strip, cost comparison, blog, FAQ, and final CTA | Home | Core entry point tailored to Bangladeshi students and parents in Dhaka and across all 8 divisions |
| `/about` | Brand story, mission/vision/values, decade milestone timeline, Delhi & Samara offices, Official Contractor credentials, leadership & Bangladesh team | About Us (Overview & Team) | Builds institutional trust for parents verifying parent-group credentials |
| `/services` | Detailed 9-stage consultancy workflow from initial counselling to post-arrival hostel and BMDC guidance | About Us -> Services | Explains practical support for first-time international travellers from Bangladesh |
| `/countries` | Side-by-side comparison of Russia, Kyrgyzstan, Kazakhstan, Uzbekistan, and Georgia (secondary) | MBBS Abroad / Countries | Helps families compare tuition in BDT/USD, duration, climate, and recognition at a glance |
| `/countries/[slug]` | Dedicated destination guides (`russia`, `kyrgyzstan`, `kazakhstan`, `uzbekistan`, `georgia`) with rewrites from `/mbbs-in-[slug]` | Countries (MBBS in Russia, etc.) | Core SEO and decision pages with BD eligibility, halal food, climate, visa, and BMDC notes |
| `/universities` | Searchable, filterable directory of partner medical universities with Official Contractor badges | 35+ "Official Contractor of [University]" pages | Consolidates near-duplicate pages into one clean filterable directory |
| `/universities/[slug]` | Individual university profile: overview, duration, indicative BDT/USD fees, hostel, WHO/WDOMS listing, Official Contractor credential | Individual university & contractor pages | High-intent conversion page for shortlisted universities |
| `/admission-process` | 7-step application-to-arrival timeline, Bangladesh document checklist, and downloadable checklist | Admission flow across parent pages (New dedicated route for Bangladesh) | Clarifies embassy attestation, passport, invitation letter, and Dhaka flight milestones |
| `/eligibility` | SSC/HSC Biology-Chemistry-Physics GPA criteria, age, medical fitness, country rules, and interactive eligibility checker | New for Bangladesh | Replaces Indian NEET/NMC rules with SSC/HSC GPA self-checking |
| `/fees-and-costs` | Interactive BDT & USD cost calculator + private medical college vs abroad comparison table | New for Bangladesh | Addresses parents' #1 concern: transparent total 6-year cost in BDT |
| `/student-life` | Hostels, halal & South-Asian meals, winter preparation, safety, Bangladeshi student communities, fresher's events | Campus Life | Reassures parents on daily living conditions abroad |
| `/gallery` | Filterable Photo & Video tabs with accessible modal lightbox | Gallery (Photo, Video) | Visual proof of campuses, white-coat ceremonies, hostels, and arrivals |
| `/testimonials` | Student & parent reviews, lazy-loaded YouTube video cards, and WhatsApp/Facebook message snapshots | Web Stories / Testimonials | Social proof from real-sounding Bangladeshi districts and batches |
| `/blog` | Searchable & categorised editorial guides for Bangladeshi students and parents | Collections -> Blog | Organic search traffic and parent education |
| `/blog/[slug]` | Full article view with table of contents, reading time, related posts, and `Article` JSON-LD | Blog post template | Deep-dive answers on costs, BMDC licensing, and country selection |
| `/events` | Upcoming Dhaka/Chattogram/Sylhet seminars, online parent webinars, and education fairs with RSVP | Collections -> Upcoming Event | Offline/online event lead generation |
| `/brochures` | University and country brochures unlocked via short lead form | Collections -> Brochures | High-intent downloadable lead magnet |
| `/faq` | Searchable, categorised FAQ with `FAQPage` JSON-LD | New for Bangladesh | Answers specific questions on bKash/bank remittance, halal food, winter, and BMDC |
| `/partner-with-us` | Education associate / regional representative programme and B2B enquiry form | About Us -> Partner With Us | Expands district-level partner network across Bangladesh |
| `/career` | Open Dhaka consultancy roles and general application form | About Us -> Career | Supports local hiring in Bangladesh |
| `/apply` | Multi-step student registration form (Personal -> SSC/HSC Academics -> Country Priority -> Consent) | Register / Apply | Structured admission intake |
| `/contact` | Enquiry form, Dhaka office placeholder + map, hotline, WhatsApp, Delhi Head Office, Samara International Office | Contact Us | Direct communication and office verification |
| `/privacy-policy` | Data collection, consent, and privacy practices | Privacy Policy | Legal compliance and trust |
| `/refund-policy` | Consultancy service & registration fee refund terms | Refund Policy | Financial transparency for families |
| `/terms` | Website terms of use and advisory disclaimers | Social Awareness / Legal | Clarifies indicative fees and authority verification |
| `/not-found` (`not-found.jsx`) | Branded 404 recovery page with links to Destinations, Universities, and Counselling | System route | Prevents dead-end navigation |

## External Links (Navbar)

- **Student Login**: `https://crm.waytoabroad.in/`
- **Admin Login**: `https://crm.waytoabroad.in/`
