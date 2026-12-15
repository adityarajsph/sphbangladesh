'use client';

import { ArrowRight, Check } from 'lucide-react';
import Button from '@/components/ui/Button';
import LeadForm from '@/components/forms/LeadForm';
import { useLeadModal } from '@/components/layout/LeadModalProvider';

export default function HeroSection() {
  const { openLeadModal } = useLeadModal();

  return (
    <section className="relative overflow-hidden bg-navy-900 py-14 text-white md:py-20">
      {/* Restrained editorial route-map motif from Dhaka (DAC) to destination regions */}
      <svg
        viewBox="0 0 1440 680"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20"
        aria-hidden="true"
      >
        <defs>
          <pattern id="gridLines" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#2B4A8E" strokeWidth="0.6" />
          </pattern>
        </defs>
        <rect width="1440" height="680" fill="url(#gridLines)" />
        {/* Arcs radiating from Dhaka coordinates toward Samara, Bishkek, Almaty, Bukhara, Tbilisi */}
        <g fill="none" stroke="#F1DF9C" strokeWidth="1.2" strokeDasharray="5 5">
          <path d="M 920 520 Q 680 280 390 190" />
          <path d="M 920 520 Q 790 360 660 270" />
          <path d="M 920 520 Q 840 340 760 230" />
          <path d="M 920 520 Q 740 380 590 305" />
          <path d="M 920 520 Q 590 370 340 330" />
        </g>
        <circle cx="920" cy="520" r="5" fill="#00923F" />
        <circle cx="390" cy="190" r="4" fill="#F1DF9C" />
        <circle cx="660" cy="270" r="4" fill="#F1DF9C" />
        <circle cx="760" cy="230" r="4" fill="#F1DF9C" />
        <circle cx="590" cy="305" r="4" fill="#F1DF9C" />
        <circle cx="340" cy="330" r="3.5" fill="#94A3B8" />
      </svg>

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-navy-700 bg-navy-800 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-brand-gold">
            <span className="h-2 w-2 rounded-full bg-brand-green" aria-hidden="true" />
            <span>Study Palace Hub · Bangladesh Counselling Desk</span>
          </div>

          <h1 className="mt-5 font-heading text-3xl font-bold leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-[2.85rem]">
            Earn Your MBBS Degree Abroad With Written Fees and Ground Support
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
            SPH Bangladesh guides SSC and HSC Science students from Dhaka and across all eight
            divisions into WHO-listed public medical universities in Russia, Kyrgyzstan, Kazakhstan,
            Uzbekistan, and Georgia.
          </p>

          <ul className="mt-6 space-y-2.5 text-sm text-slate-100 sm:text-[0.95rem]">
            <li className="flex items-start gap-2.5">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
              <span>
                WHO / WDOMS-listed partner universities structured for BMDC licensing readiness
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
              <span>
                Written 6-year fee sheet in BDT & USD before application, paid directly via bank Student File
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
              <span>
                Dhaka airport group departures with on-arrival hostel and halal mess placement
              </span>
            </li>
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Button onClick={() => openLeadModal()} size="lg">
              Free Counselling
            </Button>
            <Button href="/countries" variant="secondaryDark" size="lg">
              <span>Explore Countries</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-panel border border-slate-200 bg-white p-5 text-slate-900 shadow-2xl sm:p-6">
            <div className="mb-4 border-b border-slate-100 pb-3">
              <p className="text-xs font-bold uppercase tracking-wider text-brand-green">
                2026-27 Admission Desk
              </p>
              <h2 className="mt-1 font-heading text-xl font-bold text-slate-900">
                Request Your BDT Fee Sheet
              </h2>
              <p className="mt-1 text-xs text-slate-600">
                Speak with a Dhaka counsellor based on your SSC/HSC GPA and budget.
              </p>
            </div>
            <LeadForm
              variant="hero"
              sourceTag="home_hero"
              submitLabel="Get Free Counselling"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
