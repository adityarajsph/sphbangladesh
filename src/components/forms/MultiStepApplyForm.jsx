'use client';

import { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Loader2 } from 'lucide-react';
import { SITE_CONFIG } from '@/data/site';
import { validateLeadPayload, validatePhoneWithCode, EMAIL_REGEX } from '@/lib/validators';
import Button from '@/components/ui/Button';

const COUNTRIES = ['Russia', 'Kyrgyzstan', 'Kazakhstan', 'Uzbekistan', 'Georgia', 'Not sure yet'];

const STEPS = [
  { num: 1, title: 'Personal Details' },
  { num: 2, title: 'SSC & HSC Academics' },
  { num: 3, title: 'Country Priority' },
  { num: 4, title: 'Review & Consent' },
];

export default function MultiStepApplyForm({ initialCountry = 'Russia' }) {
  const validInitial = COUNTRIES.includes(initialCountry) ? initialCountry : 'Russia';

  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    countryCode: '+880',
    phone: '',
    email: '',
    division: '',
    sscGpa: '',
    hscGpa: '',
    biologyGpa: '',
    hscYear: '2026',
    preferredCountry: validInitial,
    secondChoice: 'Kyrgyzstan',
    thirdChoice: 'Uzbekistan',
    budgetBand: 'BDT 35 – 45 Lakh (6 years)',
    message: '',
    consent: true,
    website: '',
  });
  const [stepErrors, setStepErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [serverError, setServerError] = useState('');

  function updateField(name, value) {
    setForm((prev) => ({ ...prev, [name]: value }));
    setStepErrors((prev) => ({ ...prev, [name]: '' }));
  }

  function validateStep(currentStep) {
    const errs = {};
    if (currentStep === 1) {
      if (form.firstName.trim().length < 2) errs.firstName = 'Enter your first name.';
      if (form.lastName.trim().length < 2) errs.lastName = 'Enter your last name.';
      const phoneErr = validatePhoneWithCode(form.countryCode, form.phone);
      if (phoneErr) errs.phone = phoneErr;
      if (!EMAIL_REGEX.test(form.email.trim())) errs.email = 'Enter a valid email address.';
      if (!form.division) errs.division = 'Select your division in Bangladesh.';
    }
    if (currentStep === 2) {
      const ssc = Number(form.sscGpa);
      const hsc = Number(form.hscGpa);
      if (!form.sscGpa || Number.isNaN(ssc) || ssc < 1 || ssc > 5) {
        errs.sscGpa = 'Enter SSC GPA between 1.00 and 5.00.';
      }
      if (!form.hscGpa || Number.isNaN(hsc) || hsc < 1 || hsc > 5) {
        errs.hscGpa = 'Enter HSC GPA between 1.00 and 5.00.';
      }
    }
    if (currentStep === 3) {
      if (!form.preferredCountry) errs.preferredCountry = 'Select your first-priority country.';
    }
    if (currentStep === 4) {
      if (!form.consent) errs.consent = 'Please confirm permission before submitting.';
    }
    setStepErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function next() {
    if (validateStep(step)) {
      setStep((s) => Math.min(s + 1, 4));
    }
  }

  function back() {
    setStep((s) => Math.max(s - 1, 1));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validateStep(4)) return;

    const combinedGpa = ((Number(form.sscGpa) || 0) + (Number(form.hscGpa) || 0)).toFixed(2);
    const compiledMessage = [
      `HSC Year: ${form.hscYear}`,
      `SSC GPA: ${form.sscGpa}, HSC GPA: ${form.hscGpa}, Biology GPA: ${form.biologyGpa || 'N/A'}`,
      `Priority Order: 1) ${form.preferredCountry}, 2) ${form.secondChoice}, 3) ${form.thirdChoice}`,
      `Target Budget: ${form.budgetBand}`,
      form.message ? `Notes: ${form.message}` : '',
    ]
      .filter(Boolean)
      .join(' | ');

    const payload = {
      firstName: form.firstName,
      lastName: form.lastName,
      countryCode: form.countryCode,
      phone: form.phone,
      email: form.email,
      preferredCountry: form.preferredCountry,
      gpa: combinedGpa,
      division: form.division,
      message: compiledMessage,
      consent: form.consent,
      website: form.website,
      source: 'apply_multistep',
    };

    const fullErrors = validateLeadPayload(payload);
    if (Object.keys(fullErrors).length > 0) {
      setServerError('Please review your personal details and consent before submitting.');
      return;
    }

    setStatus('submitting');
    setServerError('');
    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setServerError(data?.error || 'Could not submit application.');
        setStatus('error');
        return;
      }
      setStatus('success');
    } catch {
      setServerError('Network error submitting application. Please try again.');
      setStatus('error');
    }
  }

  if (status === 'success') {
    return (
      <div className="rounded-panel border border-emerald-200 bg-emerald-50/70 p-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-brand-green" aria-hidden="true" />
        <h2 className="mt-4 font-heading text-2xl font-bold text-slate-900">
          Application Registered With SPH Bangladesh
        </h2>
        <p className="mx-auto mt-2.5 max-w-xl text-sm leading-relaxed text-slate-700">
          Thank you, <strong>{form.firstName} {form.lastName}</strong>. We have logged your
          preferences (1st Choice: <strong>{form.preferredCountry}</strong>, Combined GPA:{' '}
          <strong>{((Number(form.sscGpa) || 0) + (Number(form.hscGpa) || 0)).toFixed(2)}</strong>).
          Our Dhaka admissions desk will reach out on{' '}
          <strong>
            {form.countryCode} {form.phone}
          </strong>{' '}
          with matching university offer requirements and written BDT fee sheets.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button href="/universities">Browse Partner Universities</Button>
          <Button href="/admission-process" variant="secondary">
            Review Document Checklist
          </Button>
        </div>
      </div>
    );
  }

  const inputClass =
    'w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-brand-blue focus:outline-none';
  const labelClass = 'mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-700';

  return (
    <div className="rounded-panel border border-slate-200 bg-white p-6 shadow-card sm:p-8">
      {/* Progress Indicator */}
      <nav aria-label="Application progress" className="mb-8">
        <ol className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {STEPS.map((s) => {
            const active = s.num === step;
            const done = s.num < step;
            return (
              <li
                key={s.num}
                className={`rounded-card border px-3 py-2.5 text-xs ${
                  active
                    ? 'border-navy-900 bg-navy-900 text-white'
                    : done
                    ? 'border-emerald-200 bg-emerald-50 text-brand-green'
                    : 'border-slate-200 bg-slate-50 text-slate-500'
                }`}
              >
                <span className="font-bold">Step {s.num}</span>
                <p className="mt-0.5 font-semibold">{s.title}</p>
              </li>
            );
          })}
        </ol>
      </nav>

      <form onSubmit={handleSubmit} noValidate>
        {/* Honeypot */}
        <div className="sr-only" aria-hidden="true">
          <input
            type="text"
            name="website"
            tabIndex={-1}
            value={form.website}
            onChange={(e) => updateField('website', e.target.value)}
          />
        </div>

        {step === 1 && (
          <div className="space-y-4">
            <h2 className="font-heading text-xl font-bold text-slate-900">
              1. Student & Guardian Contact Details
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="app-first" className={labelClass}>
                  First Name *
                </label>
                <input
                  id="app-first"
                  type="text"
                  value={form.firstName}
                  onChange={(e) => updateField('firstName', e.target.value)}
                  className={inputClass}
                  placeholder="Student first name"
                />
                {stepErrors.firstName && (
                  <p className="mt-1 text-xs text-red-600">{stepErrors.firstName}</p>
                )}
              </div>
              <div>
                <label htmlFor="app-last" className={labelClass}>
                  Last Name *
                </label>
                <input
                  id="app-last"
                  type="text"
                  value={form.lastName}
                  onChange={(e) => updateField('lastName', e.target.value)}
                  className={inputClass}
                  placeholder="Student last name"
                />
                {stepErrors.lastName && (
                  <p className="mt-1 text-xs text-red-600">{stepErrors.lastName}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="app-phone" className={labelClass}>
                  Mobile / WhatsApp (+880) *
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    aria-label="Country code"
                    value={form.countryCode}
                    onChange={(e) => updateField('countryCode', e.target.value)}
                    className="w-20 rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-2.5 text-sm font-medium"
                  />
                  <input
                    id="app-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    placeholder="1712345678"
                    className={inputClass}
                  />
                </div>
                {stepErrors.phone && (
                  <p className="mt-1 text-xs text-red-600">{stepErrors.phone}</p>
                )}
              </div>

              <div>
                <label htmlFor="app-email" className={labelClass}>
                  Email Address *
                </label>
                <input
                  id="app-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  placeholder="student@example.com"
                  className={inputClass}
                />
                {stepErrors.email && (
                  <p className="mt-1 text-xs text-red-600">{stepErrors.email}</p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="app-division" className={labelClass}>
                Division in Bangladesh *
              </label>
              <select
                id="app-division"
                value={form.division}
                onChange={(e) => updateField('division', e.target.value)}
                className={inputClass}
              >
                <option value="">Select division</option>
                {SITE_CONFIG.divisions.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
              {stepErrors.division && (
                <p className="mt-1 text-xs text-red-600">{stepErrors.division}</p>
              )}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <h2 className="font-heading text-xl font-bold text-slate-900">
              2. Academic Record (SSC & HSC Science)
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="app-ssc" className={labelClass}>
                  SSC GPA (Out of 5.00) *
                </label>
                <input
                  id="app-ssc"
                  type="number"
                  step="0.01"
                  min="1"
                  max="5"
                  value={form.sscGpa}
                  onChange={(e) => updateField('sscGpa', e.target.value)}
                  placeholder="e.g. 4.85"
                  className={inputClass}
                />
                {stepErrors.sscGpa && (
                  <p className="mt-1 text-xs text-red-600">{stepErrors.sscGpa}</p>
                )}
              </div>

              <div>
                <label htmlFor="app-hsc" className={labelClass}>
                  HSC GPA (Out of 5.00) *
                </label>
                <input
                  id="app-hsc"
                  type="number"
                  step="0.01"
                  min="1"
                  max="5"
                  value={form.hscGpa}
                  onChange={(e) => updateField('hscGpa', e.target.value)}
                  placeholder="e.g. 4.67"
                  className={inputClass}
                />
                {stepErrors.hscGpa && (
                  <p className="mt-1 text-xs text-red-600">{stepErrors.hscGpa}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="app-bio" className={labelClass}>
                  HSC Biology GPA (Optional)
                </label>
                <input
                  id="app-bio"
                  type="number"
                  step="0.1"
                  min="1"
                  max="5"
                  value={form.biologyGpa}
                  onChange={(e) => updateField('biologyGpa', e.target.value)}
                  placeholder="e.g. 4.50"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="app-year" className={labelClass}>
                  HSC Passing Year
                </label>
                <select
                  id="app-year"
                  value={form.hscYear}
                  onChange={(e) => updateField('hscYear', e.target.value)}
                  className={inputClass}
                >
                  <option value="2026">2026</option>
                  <option value="2025">2025</option>
                  <option value="2024">2024</option>
                  <option value="Earlier">2023 or Earlier</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <h2 className="font-heading text-xl font-bold text-slate-900">
              3. Preferred Destinations in Priority Order
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label htmlFor="app-c1" className={labelClass}>
                  1st Priority Country *
                </label>
                <select
                  id="app-c1"
                  value={form.preferredCountry}
                  onChange={(e) => updateField('preferredCountry', e.target.value)}
                  className={inputClass}
                >
                  {COUNTRIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                {stepErrors.preferredCountry && (
                  <p className="mt-1 text-xs text-red-600">{stepErrors.preferredCountry}</p>
                )}
              </div>

              <div>
                <label htmlFor="app-c2" className={labelClass}>
                  2nd Priority
                </label>
                <select
                  id="app-c2"
                  value={form.secondChoice}
                  onChange={(e) => updateField('secondChoice', e.target.value)}
                  className={inputClass}
                >
                  {COUNTRIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="app-c3" className={labelClass}>
                  3rd Priority
                </label>
                <select
                  id="app-c3"
                  value={form.thirdChoice}
                  onChange={(e) => updateField('thirdChoice', e.target.value)}
                  className={inputClass}
                >
                  {COUNTRIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="app-budget" className={labelClass}>
                Estimated 6-Year Family Budget (BDT)
              </label>
              <select
                id="app-budget"
                value={form.budgetBand}
                onChange={(e) => updateField('budgetBand', e.target.value)}
                className={inputClass}
              >
                <option value="Under BDT 35 Lakh (6 years)">Under BDT 35 Lakh (6 years)</option>
                <option value="BDT 35 – 45 Lakh (6 years)">BDT 35 – 45 Lakh (6 years)</option>
                <option value="BDT 45 – 60 Lakh (6 years)">BDT 45 – 60 Lakh (6 years)</option>
                <option value="Above BDT 60 Lakh (6 years)">Above BDT 60 Lakh (6 years)</option>
              </select>
            </div>

            <div>
              <label htmlFor="app-notes" className={labelClass}>
                Specific University Preference or Notes (Optional)
              </label>
              <textarea
                id="app-notes"
                rows={3}
                value={form.message}
                onChange={(e) => updateField('message', e.target.value)}
                placeholder="e.g. SamSMU, Osh State, or girls' hostel preference..."
                className={inputClass}
              />
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-5">
            <h2 className="font-heading text-xl font-bold text-slate-900">
              4. Review Your Application & Consent
            </h2>
            <dl className="grid grid-cols-1 gap-3 rounded-card border border-slate-200 bg-slate-50 p-5 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs text-slate-500">Applicant</dt>
                <dd className="font-semibold text-slate-900">
                  {form.firstName} {form.lastName}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Contact</dt>
                <dd className="font-semibold text-slate-900">
                  {form.countryCode} {form.phone} · {form.division}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Academics</dt>
                <dd className="font-semibold text-slate-900">
                  SSC {form.sscGpa} + HSC {form.hscGpa} (HSC {form.hscYear})
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Country Priority</dt>
                <dd className="font-semibold text-slate-900">
                  1. {form.preferredCountry}, 2. {form.secondChoice}, 3. {form.thirdChoice}
                </dd>
              </div>
            </dl>

            <label className="flex items-start gap-2.5 text-sm text-slate-700">
              <input
                type="checkbox"
                checked={form.consent}
                onChange={(e) => updateField('consent', e.target.checked)}
                className="mt-1 h-4 w-4 rounded border-slate-300 text-brand-green"
              />
              <span>
                I confirm the academic details above are accurate and authorise SPH Bangladesh (Study
                Palace Hub) to evaluate university seats and contact me via phone, WhatsApp, or
                email.
              </span>
            </label>
            {stepErrors.consent && (
              <p className="text-xs font-medium text-red-600">{stepErrors.consent}</p>
            )}

            {serverError && (
              <div role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-700">
                {serverError}
              </div>
            )}
          </div>
        )}

        {/* Navigation buttons */}
        <div className="mt-8 flex items-center justify-between border-t border-slate-100 pt-5">
          {step > 1 ? (
            <Button type="button" variant="secondary" onClick={back}>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Previous Step</span>
            </Button>
          ) : (
            <span className="text-xs text-slate-500">Step 1 of 4</span>
          )}

          {step < 4 ? (
            <Button type="button" onClick={next}>
              <span>Next Step</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          ) : (
            <Button type="submit" disabled={status === 'submitting'}>
              {status === 'submitting' ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span>Submitting...</span>
                </>
              ) : (
                <span>Submit Application</span>
              )}
            </Button>
          )}
        </div>
      </form>
    </div>
  );
}
