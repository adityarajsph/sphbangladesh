'use client';

import { useMemo, useState } from 'react';
import { Calculator } from 'lucide-react';
import { COUNTRIES } from '@/data/countries';
import { UNIVERSITIES } from '@/data/universities';
import { SITE_CONFIG } from '@/data/site';
import { formatBdtFromUsd, formatUsd } from '@/lib/utils';
import Button from '@/components/ui/Button';

export default function FeeEstimator({ initialCountrySlug = 'russia' }) {
  const validInitial = COUNTRIES.some((c) => c.slug === initialCountrySlug)
    ? initialCountrySlug
    : 'russia';

  const [countrySlug, setCountrySlug] = useState(validInitial);
  const countryUniversities = useMemo(
    () => UNIVERSITIES.filter((u) => u.countrySlug === countrySlug),
    [countrySlug]
  );

  const [uniSlug, setUniSlug] = useState(countryUniversities[0]?.slug || '');
  const [durationYears, setDurationYears] = useState(6);
  const [includeLiving, setIncludeLiving] = useState(true);

  const selectedCountry = COUNTRIES.find((c) => c.slug === countrySlug) || COUNTRIES[0];
  const selectedUni =
    countryUniversities.find((u) => u.slug === uniSlug) || countryUniversities[0];

  function handleCountryChange(nextSlug) {
    setCountrySlug(nextSlug);
    const nextList = UNIVERSITIES.filter((u) => u.countrySlug === nextSlug);
    setUniSlug(nextList[0]?.slug || '');
  }

  const annualTuition = selectedUni ? selectedUni.annualTuitionUsd : selectedCountry.annualTuitionUsdMin;
  const annualHostel = selectedUni ? selectedUni.annualHostelUsd : selectedCountry.annualHostelUsd;
  const annualLiving = includeLiving ? selectedCountry.monthlyLivingUsd * 12 : 0;

  const totalTuitionUsd = annualTuition * durationYears;
  const totalHostelUsd = annualHostel * durationYears;
  const totalLivingUsd = annualLiving * durationYears;
  const grandTotalUsd = totalTuitionUsd + totalHostelUsd + totalLivingUsd;

  return (
    <div className="rounded-panel border border-slate-200 bg-white p-6 shadow-card sm:p-8">
      <div className="flex items-center gap-2.5 text-brand-green">
        <Calculator className="h-5 w-5" aria-hidden="true" />
        <h2 className="font-heading text-xl font-bold text-slate-900">
          Interactive 6-Year MBBS Fee & Living Cost Estimator (BDT & USD)
        </h2>
      </div>
      <p className="mt-1.5 text-sm text-slate-600">
        Using staging conversion rate: <strong>1 USD = BDT {SITE_CONFIG.exchangeRateUsdToBdt}</strong>{' '}
        (editable centrally in <code>src/data/site.js</code>).
      </p>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-6">
          <div>
            <label htmlFor="calc-country" className="mb-1 block text-xs font-semibold uppercase text-slate-700">
              1. Destination Country
            </label>
            <select
              id="calc-country"
              value={countrySlug}
              onChange={(e) => handleCountryChange(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium"
            >
              {COUNTRIES.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name} {c.priority === 'secondary' ? '(Also available)' : ''}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="calc-uni" className="mb-1 block text-xs font-semibold uppercase text-slate-700">
              2. Partner University
            </label>
            <select
              id="calc-uni"
              value={selectedUni?.slug || ''}
              onChange={(e) => setUniSlug(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium"
            >
              {countryUniversities.map((u) => (
                <option key={u.slug} value={u.slug}>
                  {u.name} ({u.city}) · {formatUsd(u.annualTuitionUsd)}/yr
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="calc-duration" className="mb-1 block text-xs font-semibold uppercase text-slate-700">
              3. Calculation Duration
            </label>
            <select
              id="calc-duration"
              value={durationYears}
              onChange={(e) => setDurationYears(Number(e.target.value))}
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium"
            >
              <option value={1}>1 Year (First-year budget check)</option>
              <option value={5}>5 Years (Academic portion)</option>
              <option value={6}>6 Years (Full MD/MBBS programme)</option>
            </select>
          </div>

          <label className="flex items-center gap-2.5 text-sm text-slate-700">
            <input
              type="checkbox"
              checked={includeLiving}
              onChange={(e) => setIncludeLiving(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-brand-green"
            />
            <span>
              Include estimated monthly food & living (~${selectedCountry.monthlyLivingUsd}/month)
            </span>
          </label>
        </div>

        <div className="flex flex-col justify-between rounded-panel border border-navy-700 bg-navy-900 p-6 text-white lg:col-span-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-brand-gold">
              Indicative {durationYears}-Year Estimate · {selectedUni?.shortName}
            </p>
            <div className="mt-4 space-y-2.5 text-sm">
              <div className="flex justify-between gap-4 border-b border-navy-800 pb-2">
                <span className="text-slate-300">Tuition ({durationYears} yrs)</span>
                <span className="font-semibold">
                  {formatBdtFromUsd(totalTuitionUsd)} ({formatUsd(totalTuitionUsd)})
                </span>
              </div>
              <div className="flex justify-between gap-4 border-b border-navy-800 pb-2">
                <span className="text-slate-300">University Hostel ({durationYears} yrs)</span>
                <span className="font-semibold">
                  {formatBdtFromUsd(totalHostelUsd)} ({formatUsd(totalHostelUsd)})
                </span>
              </div>
              {includeLiving && (
                <div className="flex justify-between gap-4 border-b border-navy-800 pb-2">
                  <span className="text-slate-300">Estimated Food & Living</span>
                  <span className="font-semibold">
                    {formatBdtFromUsd(totalLivingUsd)} ({formatUsd(totalLivingUsd)})
                  </span>
                </div>
              )}
            </div>

            <div className="mt-5">
              <p className="text-xs uppercase tracking-wider text-slate-400">
                Estimated Total Package
              </p>
              <p className="mt-1 font-heading text-3xl font-extrabold text-brand-gold">
                {formatBdtFromUsd(grandTotalUsd)}
              </p>
              <p className="text-sm text-slate-300">Approx. {formatUsd(grandTotalUsd)} USD</p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-navy-800 pt-4">
            <p className="text-[11px] text-slate-400">
              Excludes Dhaka airfare, insurance, visa & documentation charges.
            </p>
            <Button href={`/apply?country=${selectedCountry.name}`} size="sm">
              Get Official Fee Sheet
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
