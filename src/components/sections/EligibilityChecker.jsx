'use client';

import { useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, AlertTriangle, ArrowRight } from 'lucide-react';
import Button from '@/components/ui/Button';

export default function EligibilityChecker() {
  const [stream, setStream] = useState('science-pcb');
  const [sscGpa, setSscGpa] = useState('4.50');
  const [hscGpa, setHscGpa] = useState('4.50');
  const [bioGpa, setBioGpa] = useState('4.00');
  const [ageOk, setAgeOk] = useState('yes');
  const [hasPassport, setHasPassport] = useState('yes');
  const [checked, setChecked] = useState(false);

  const combined = (parseFloat(sscGpa) || 0) + (parseFloat(hscGpa) || 0);
  const bio = parseFloat(bioGpa) || 0;

  let verdict = 'eligible';
  const notes = [];

  if (stream !== 'science-pcb') {
    verdict = 'ineligible';
    notes.push(
      'MBBS abroad and BMDC registration rules require SSC and HSC (or equivalent) with Physics, Chemistry, and Biology.'
    );
  }
  if (combined < 7.0) {
    verdict = verdict === 'ineligible' ? 'ineligible' : 'borderline';
    notes.push(
      `Combined SSC + HSC GPA (${combined.toFixed(2)}) sits below our 7.00 staging baseline. Verify current BMDC equivalence circulars directly before applying.`
    );
  }
  if (bio < 3.5) {
    verdict = verdict === 'ineligible' ? 'ineligible' : 'borderline';
    notes.push(
      `Biology GPA (${bio.toFixed(2)}) is below the 3.50 recommended threshold for several public universities and BMDC norms.`
    );
  }
  if (ageOk !== 'yes') {
    verdict = verdict === 'ineligible' ? 'ineligible' : 'borderline';
    notes.push('Applicants generally must turn 17 years old by 31 December of the admission year.');
  }
  if (hasPassport !== 'yes') {
    notes.push(
      'Apply for your Bangladeshi e-Passport immediately, as university invitations require passport details.'
    );
  }

  return (
    <div className="rounded-panel border border-slate-200 bg-white p-6 shadow-card sm:p-8">
      <h2 className="font-heading text-xl font-bold text-slate-900">
        Interactive Eligibility Quick-Check (Staging Rules)
      </h2>
      <p className="mt-1.5 text-sm text-slate-600">
        Enter your SSC and HSC Science grades to see an immediate indicative assessment. Minimum
        cut-offs shown here are staging placeholders and must be verified with BMDC.
      </p>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <label htmlFor="elig-stream" className="mb-1 block text-xs font-semibold uppercase text-slate-700">
            Academic Background
          </label>
          <select
            id="elig-stream"
            value={stream}
            onChange={(e) => {
              setStream(e.target.value);
              setChecked(false);
            }}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm"
          >
            <option value="science-pcb">SSC & HSC Science (Biology, Chemistry, Physics)</option>
            <option value="o-a-level">O & A Level (with Bio, Chem, Physics)</option>
            <option value="non-science">Arts / Commerce (No Biology)</option>
          </select>
        </div>

        <div>
          <label htmlFor="elig-ssc" className="mb-1 block text-xs font-semibold uppercase text-slate-700">
            SSC GPA (out of 5.00)
          </label>
          <input
            id="elig-ssc"
            type="number"
            step="0.05"
            min="1"
            max="5"
            value={sscGpa}
            onChange={(e) => {
              setSscGpa(e.target.value);
              setChecked(false);
            }}
            className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm"
          />
        </div>

        <div>
          <label htmlFor="elig-hsc" className="mb-1 block text-xs font-semibold uppercase text-slate-700">
            HSC GPA (out of 5.00)
          </label>
          <input
            id="elig-hsc"
            type="number"
            step="0.05"
            min="1"
            max="5"
            value={hscGpa}
            onChange={(e) => {
              setHscGpa(e.target.value);
              setChecked(false);
            }}
            className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm"
          />
        </div>

        <div>
          <label htmlFor="elig-bio" className="mb-1 block text-xs font-semibold uppercase text-slate-700">
            HSC Biology GPA (out of 5.00)
          </label>
          <input
            id="elig-bio"
            type="number"
            step="0.1"
            min="1"
            max="5"
            value={bioGpa}
            onChange={(e) => {
              setBioGpa(e.target.value);
              setChecked(false);
            }}
            className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm"
          />
        </div>

        <div>
          <label htmlFor="elig-age" className="mb-1 block text-xs font-semibold uppercase text-slate-700">
            Age 17+ by 31 Dec?
          </label>
          <select
            id="elig-age"
            value={ageOk}
            onChange={(e) => {
              setAgeOk(e.target.value);
              setChecked(false);
            }}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm"
          >
            <option value="yes">Yes, 17 or older</option>
            <option value="no">Under 17</option>
          </select>
        </div>

        <div>
          <label htmlFor="elig-passport" className="mb-1 block text-xs font-semibold uppercase text-slate-700">
            Valid Bangladeshi Passport?
          </label>
          <select
            id="elig-passport"
            value={hasPassport}
            onChange={(e) => {
              setHasPassport(e.target.value);
              setChecked(false);
            }}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm"
          >
            <option value="yes">Yes, valid 18+ months</option>
            <option value="no">Not yet / expiring soon</option>
          </select>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <Button type="button" onClick={() => setChecked(true)}>
          Check My Eligibility
        </Button>
        <span className="text-xs text-slate-500">
          Combined SSC + HSC GPA calculated: <strong>{combined.toFixed(2)}</strong> / 10.00
        </span>
      </div>

      {checked && (
        <div
          className={`mt-6 rounded-card border p-5 ${
            verdict === 'eligible'
              ? 'border-emerald-200 bg-emerald-50/70'
              : 'border-amber-200 bg-amber-50/80'
          }`}
        >
          <div className="flex items-start gap-3">
            {verdict === 'eligible' ? (
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-green" aria-hidden="true" />
            ) : (
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" aria-hidden="true" />
            )}
            <div>
              <h3 className="font-heading text-base font-bold text-slate-900">
                {verdict === 'eligible'
                  ? 'Indicative Result: Profile Matches Primary Destination Criteria'
                  : verdict === 'borderline'
                  ? 'Indicative Result: Manual Counsellor & BMDC Circular Review Needed'
                  : 'Indicative Result: Missing Mandatory Science (PCB) Requirement'}
              </h3>
              {verdict === 'eligible' && (
                <p className="mt-1 text-sm text-slate-700">
                  With a combined GPA of {combined.toFixed(2)} and Biology GPA {bio.toFixed(2)},
                  your profile meets our staging criteria for Russia, Kyrgyzstan, Kazakhstan,
                  Uzbekistan, and Georgia (university interview rules still apply).
                </p>
              )}
              {notes.length > 0 && (
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700">
                  {notes.map((n, i) => (
                    <li key={i}>{n}</li>
                  ))}
                </ul>
              )}
              <div className="mt-4 flex flex-wrap gap-4 text-sm font-semibold">
                <Link href="/apply" className="inline-flex items-center gap-1 text-brand-blue hover:underline">
                  <span>Proceed to Application Form</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link href="/fees-and-costs" className="text-brand-green hover:underline">
                  Estimate BDT Tuition Costs
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
