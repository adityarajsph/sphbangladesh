# Placeholders Inventory — SPH Bangladesh

Every staging value below must be verified and replaced by the client before launching to production.

## 1. Contact, Branch & Exchange Rate (`src/data/site.js`)

- `PLACEHOLDER.phoneDisplay` / `phoneHref`: Currently `+880 1700-000000`. Replace with verified Dhaka branch landline and mobile hotline.
- `PLACEHOLDER.whatsappNumber` / `whatsappDisplay`: Currently `8801700000000`. Replace with active official WhatsApp Business number.
- `PLACEHOLDER.email`: Currently `bangladesh@studypalacehub.com`. Confirm inbox routing or replace with official branch email.
- `PLACEHOLDER.dhakaAddress`: Currently `House 24 (Placeholder), Road 11, Banani, Dhaka 1213, Bangladesh`. Replace with signed office address and working hours (`dhakaHours`).
- Dhaka Map Embed (`/contact`, `src/app/contact/page.jsx`): Replace placeholder box with verified Google Maps `<iframe>` for the Dhaka office.
- `PLACEHOLDER.usdToBdtRate`: Currently `120` BDT per USD. Update to current commercial bank student-file rate.
- `SITE_CONFIG.socials`: Currently points to parent Study Palace Hub URLs. Update with SPH Bangladesh-specific handles once created.

## 2. Bangladesh Desk Metrics (`src/data/site.js` & `src/data/stats.js`)

Non-round numbers are intentionally staged in `PLACEHOLDER` and marked "Staging placeholders pending Dhaka audit":
- `bdStudentsCounselled`: `1,460`
- `bdActiveDoctorsAndStudents`: `318`
- `bdDistrictsRepresented`: `38`
- `bdPartnerSeminarsHeld`: `112`

## 3. Bangladesh Team Profiles (`src/data/team.js`)

- `BANGLADESH_TEAM`: Replace the three staging profiles (`Md. Tariqul Islam`, `Nusrat Jahan Chowdhury`, `Farhan Ahmed`) with real Dhaka staff names, roles, bios, and portrait photos.

## 4. Country & University Data (`src/data/countries.js`, `src/data/universities.js`)

- All annual USD tuition, hostel, and monthly living figures are **indicative staging estimates** for BDT planning. Replace with signed 2026-27 official university fee schedules.
- **Kazakhstan universities**: `al-farabi-kazakh-national-university-placeholder` and `south-kazakhstan-medical-academy-placeholder` are explicitly flagged staging listings. Replace with contracted 2026-27 Kazakh partner institutions.
- **Kokand University (`kokand-university`)**: Flagged to confirm updated 2026-27 WDOMS medical track listing and seat quota.
- **SSC/HSC GPA minimum cut-offs** (`src/data/countries.js`, `src/app/eligibility/page.jsx`, `src/components/sections/EligibilityChecker.jsx`): Currently set to a staging baseline (`7.0+ combined`, `3.5+ Biology`). Confirm against the latest Bangladesh Medical and Dental Council (BMDC) circular before launch.

## 5. Testimonials, Videos, Events, Brochures & Careers

- `TESTIMONIALS` and `MESSAGE_SNAPSHOTS` (`src/data/testimonials.js`): Staging student stories and WhatsApp/Facebook sample messages. Replace with verified signed student/parent testimonials and genuine message screenshots.
- `VIDEO_TESTIMONIALS` (`src/data/testimonials.js`): Replace `PLACEHOLDER_SAMSMU_HOSTEL`, `PLACEHOLDER_UZBEKISTAN_PARENT`, and `PLACEHOLDER_OSH_CEREMONY` with real YouTube video IDs.
- `UPCOMING_EVENTS`, `BROCHURES`, and `CAREER_OPENINGS` (`src/data/events.js`): Staging dates, Banani/Chattogram/Sylhet venues, brochure file sizes, and Dhaka job roles.
- `/public/downloads/sph-bangladesh-document-checklist.txt`: Replace with designed PDF checklist and PDF country brochures for `/admission-process` and `/brochures`.

## 6. Visual Assets (`docs/IMAGE-SHOTLIST.md`)

- All 41 SVG placeholder plates have been replaced with free `.jpg` photographs from StockSnap (CC0) and Wikimedia Commons under `/public/images/`. Replace generic StockSnap office/team/portrait photos with your own Dhaka office, staff, and Bangladeshi student batch photography when available.
- Convert `/public/images/og-sph-bangladesh.svg` to a `1200x630` PNG/JPG for full social platform compatibility (Facebook, WhatsApp, LinkedIn).
