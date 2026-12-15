# SPH Bangladesh — Study Palace Hub Bangladesh Website

Production-ready Next.js (App Router, JavaScript) + Tailwind CSS website for **SPH Bangladesh**, the Bangladesh country branch of **Study Palace Hub** (`https://studypalacehub.com/`).

## Tech Stack

- **Framework**: Next.js 15 (App Router, `.jsx` / `.js` JavaScript only)
- **Styling**: Tailwind CSS v3 with custom theme tokens (`brand-green`, `brand-blue`, `brand-gold`, `navy-900`, `bg-brand-gradient`)
- **Fonts**: `Poppins` (headings) and `Inter` (body) via `next/font/google`
- **Icons**: `lucide-react` + `react-icons` (brand/social icons)

## Getting Started

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000` in your browser.

### Scripts

- `npm run dev` — Start local development server
- `npm run build` — Create production build
- `npm run start` — Serve production build
- `npm run lint` — Run ESLint checks
- `npm run format` — Format source files with Prettier

## Project Structure

```text
src/
  app/                # App Router pages, API routes, sitemap.js, robots.js, manifest.js
  components/
    forms/            # LeadForm.jsx, MultiStepApplyForm.jsx
    layout/           # TopBar, Navbar, Footer, FloatingCTA, LeadModalProvider, Breadcrumbs
    sections/         # Home and feature-page interactive & server sections
    ui/               # Button, Badge, Accordion, Modal, AnimatedCounter, CountryFlag, BmdcNotice
  data/               # Centralised copy, universities, countries, FAQs, blogs, team, site config
  lib/                # Currency/BDT formatters, form validators, SEO/JSON-LD builders
docs/
  SITEMAP.md          # Complete sitemap mapped against parent Study Palace Hub
  IMAGE-SHOTLIST.md   # Art-direction specifications for every placeholder image
public/
  downloads/          # Applicant checklist download asset
  images/             # Art-directed tonal SVG placeholder plates
  logo/               # Light & dark SPH Bangladesh wordmarks
PLACEHOLDERS.md       # Complete checklist of staging values to replace before go-live
```

## Editing Content & Replacing Placeholders

1. **Site-wide contact details, Dhaka address, WhatsApp number, and USD-to-BDT exchange rate**: Edit `src/data/site.js`.
2. **Countries, universities, fees, FAQs, blogs, testimonials, events, team**: Edit the corresponding module under `src/data/`. No component edits are needed for copy updates, which keeps future Bangla (`bn`) localisation clean.
3. **Photos & brochures**: See `docs/IMAGE-SHOTLIST.md` and `PLACEHOLDERS.md` for every file to replace.

## Environment Variables

Copy `.env.example` to `.env.local`:

- `NEXT_PUBLIC_SITE_URL`: Canonical production URL (used for OpenGraph, canonicals, `sitemap.xml`, and `robots.txt`).
- `LEAD_WEBHOOK_URL`: Optional HTTPS webhook endpoint receiving validated JSON payloads from `POST /api/lead`. When left empty, submissions are validated and logged to the server console.

## Deployment (Vercel)

1. Push the repository to GitHub/GitLab and import it into Vercel.
2. Set `NEXT_PUBLIC_SITE_URL` and `LEAD_WEBHOOK_URL` in Vercel Project Settings -> Environment Variables.
3. Country shorthand URLs (`/mbbs-in-russia`, `/mbbs-in-kyrgyzstan`, `/mbbs-in-kazakhstan`, `/mbbs-in-uzbekistan`, `/mbbs-in-georgia`) are configured via Next.js `rewrites()` in `next.config.js` and require no extra host rules.
