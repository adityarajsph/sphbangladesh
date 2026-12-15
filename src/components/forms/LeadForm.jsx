'use client';

import { useId, useState } from 'react';
import { CheckCircle2, Loader2, ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '@/data/site';
import { validateLeadPayload, validatePhoneWithCode, EMAIL_REGEX } from '@/lib/validators';
import Button from '@/components/ui/Button';

const COUNTRY_OPTIONS = [
  'Russia',
  'Kyrgyzstan',
  'Kazakhstan',
  'Uzbekistan',
  'Georgia',
  'Not sure yet',
];

const COUNTRY_CODES = [
  { code: '+880', label: 'BD (+880)' },
  { code: '+91', label: 'IN (+91)' },
  { code: '+7', label: 'RU (+7)' },
  { code: '+996', label: 'KG (+996)' },
  { code: '+998', label: 'UZ (+998)' },
  { code: '+995', label: 'GE (+995)' },
];

export default function LeadForm({
  variant = 'inline',
  defaultCountry = '',
  sourceTag = 'website',
  submitLabel = 'Request Free Counselling',
  onSuccess,
}) {
  const uid = useId();
  const isCompact = variant === 'hero' || variant === 'modal';

  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    countryCode: '+880',
    phone: '',
    email: '',
    preferredCountry: defaultCountry || '',
    gpa: '',
    division: '',
    message: '',
    consent: true,
    website: '', // honeypot
  });

  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [serverError, setServerError] = useState('');

  function validateField(name, value, nextForm) {
    const snapshot = nextForm || { ...form, [name]: value };
    const allErrors = validateLeadPayload(snapshot);
    return allErrors[name] || '';
  }

  function handleChange(e) {
    const { name, type, value, checked } = e.target;
    const nextValue = type === 'checkbox' ? checked : value;
    const nextForm = { ...form, [name]: nextValue };
    setForm(nextForm);

    if (touched[name] || status === 'error') {
      if (name === 'phone' || name === 'countryCode') {
        const phoneErr = validatePhoneWithCode(nextForm.countryCode, nextForm.phone);
        setErrors((prev) => ({ ...prev, phone: phoneErr }));
      } else if (name === 'email') {
        setErrors((prev) => ({
          ...prev,
          email: EMAIL_REGEX.test(nextValue.trim()) ? '' : 'Please enter a valid email address.',
        }));
      } else {
        const fieldErr = validateField(name, nextValue, nextForm);
        setErrors((prev) => ({ ...prev, [name]: fieldErr }));
      }
    }
  }

  function handleBlur(e) {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const fieldErr = validateField(name, form[name]);
    setErrors((prev) => ({ ...prev, [name]: fieldErr }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError('');

    const validationErrors = validateLeadPayload(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setTouched({
        firstName: true,
        lastName: true,
        phone: true,
        email: true,
        preferredCountry: true,
        division: true,
        gpa: true,
        consent: true,
      });
      return;
    }

    setStatus('submitting');
    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          source: sourceTag,
          variant,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        if (data?.errors) {
          setErrors(data.errors);
        }
        setServerError(data?.error || 'Could not submit your enquiry. Please check your details.');
        setStatus('error');
        return;
      }

      setStatus('success');
      if (typeof onSuccess === 'function') {
        onSuccess(data);
      }
    } catch {
      setServerError('Network error while sending your request. Please try again or call our Dhaka helpline.');
      setStatus('error');
    }
  }

  if (status === 'success') {
    return (
      <div className="rounded-card border border-emerald-200 bg-emerald-50/70 p-6 text-slate-900">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-brand-green" aria-hidden="true" />
          <div>
            <h3 className="font-heading text-lg font-bold text-slate-900">
              Counselling Request Received
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
              Thank you, {form.firstName}. An SPH Bangladesh admissions counsellor will contact you on{' '}
              <span className="font-semibold">
                {form.countryCode} {form.phone}
              </span>{' '}
              during working hours with a written BDT fee sheet.
            </p>
            <button
              type="button"
              onClick={() => {
                setStatus('idle');
                setForm({
                  firstName: '',
                  lastName: '',
                  countryCode: '+880',
                  phone: '',
                  email: '',
                  preferredCountry: defaultCountry || '',
                  gpa: '',
                  division: '',
                  message: '',
                  consent: true,
                  website: '',
                });
                setTouched({});
                setErrors({});
              }}
              className="mt-4 text-sm font-semibold text-brand-blue underline-offset-4 hover:underline"
            >
              Submit another enquiry
            </button>
          </div>
        </div>
      </div>
    );
  }

  const inputBase =
    'w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-brand-blue focus:outline-none';
  const labelBase = 'mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-700';

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
      {/* Honeypot spam trap */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor={`${uid}-website`}>Leave this field blank</label>
        <input
          id={`${uid}-website`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={handleChange}
        />
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor={`${uid}-firstName`} className={labelBase}>
            First Name <span className="text-red-600">*</span>
          </label>
          <input
            id={`${uid}-firstName`}
            name="firstName"
            type="text"
            required
            autoComplete="given-name"
            placeholder="e.g. Tahmid"
            value={form.firstName}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.firstName)}
            aria-describedby={errors.firstName ? `${uid}-firstName-err` : undefined}
            className={`${inputBase} ${errors.firstName ? 'border-red-500' : ''}`}
          />
          {errors.firstName && (
            <p id={`${uid}-firstName-err`} className="mt-1 text-xs font-medium text-red-600">
              {errors.firstName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`${uid}-lastName`} className={labelBase}>
            Last Name <span className="text-red-600">*</span>
          </label>
          <input
            id={`${uid}-lastName`}
            name="lastName"
            type="text"
            required
            autoComplete="family-name"
            placeholder="e.g. Rahman"
            value={form.lastName}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.lastName)}
            aria-describedby={errors.lastName ? `${uid}-lastName-err` : undefined}
            className={`${inputBase} ${errors.lastName ? 'border-red-500' : ''}`}
          />
          {errors.lastName && (
            <p id={`${uid}-lastName-err`} className="mt-1 text-xs font-medium text-red-600">
              {errors.lastName}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor={`${uid}-phone`} className={labelBase}>
          Mobile / WhatsApp Number <span className="text-red-600">*</span>
        </label>
        <div className="flex gap-2">
          <select
            aria-label="Country dialling code"
            name="countryCode"
            value={form.countryCode}
            onChange={handleChange}
            className="w-28 shrink-0 rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-2.5 text-sm font-medium text-slate-800 focus:border-brand-blue focus:outline-none"
          >
            {COUNTRY_CODES.map((c) => (
              <option key={c.code} value={c.code}>
                {c.label}
              </option>
            ))}
          </select>
          <input
            id={`${uid}-phone`}
            name="phone"
            type="tel"
            required
            autoComplete="tel-national"
            placeholder={form.countryCode === '+880' ? '1712345678' : 'Phone number'}
            value={form.phone}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? `${uid}-phone-err` : undefined}
            className={`${inputBase} ${errors.phone ? 'border-red-500' : ''}`}
          />
        </div>
        {errors.phone && (
          <p id={`${uid}-phone-err`} className="mt-1 text-xs font-medium text-red-600">
            {errors.phone}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor={`${uid}-email`} className={labelBase}>
            Email Address <span className="text-red-600">*</span>
          </label>
          <input
            id={`${uid}-email`}
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="name@example.com"
            value={form.email}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${uid}-email-err` : undefined}
            className={`${inputBase} ${errors.email ? 'border-red-500' : ''}`}
          />
          {errors.email && (
            <p id={`${uid}-email-err`} className="mt-1 text-xs font-medium text-red-600">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`${uid}-division`} className={labelBase}>
            Division (Bangladesh) <span className="text-red-600">*</span>
          </label>
          <select
            id={`${uid}-division`}
            name="division"
            required
            value={form.division}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.division)}
            aria-describedby={errors.division ? `${uid}-division-err` : undefined}
            className={`${inputBase} ${errors.division ? 'border-red-500' : ''}`}
          >
            <option value="">Select division</option>
            {SITE_CONFIG.divisions.map((div) => (
              <option key={div} value={div}>
                {div}
              </option>
            ))}
          </select>
          {errors.division && (
            <p id={`${uid}-division-err`} className="mt-1 text-xs font-medium text-red-600">
              {errors.division}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor={`${uid}-country`} className={labelBase}>
            Preferred Destination <span className="text-red-600">*</span>
          </label>
          <select
            id={`${uid}-country`}
            name="preferredCountry"
            required
            value={form.preferredCountry}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.preferredCountry)}
            aria-describedby={errors.preferredCountry ? `${uid}-country-err` : undefined}
            className={`${inputBase} ${errors.preferredCountry ? 'border-red-500' : ''}`}
          >
            <option value="">Choose country</option>
            {COUNTRY_OPTIONS.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          {errors.preferredCountry && (
            <p id={`${uid}-country-err`} className="mt-1 text-xs font-medium text-red-600">
              {errors.preferredCountry}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`${uid}-gpa`} className={labelBase}>
            SSC / HSC GPA (Optional)
          </label>
          <input
            id={`${uid}-gpa`}
            name="gpa"
            type="text"
            inputMode="decimal"
            placeholder="e.g. 9.25 combined or 4.75"
            value={form.gpa}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.gpa)}
            aria-describedby={errors.gpa ? `${uid}-gpa-err` : undefined}
            className={`${inputBase} ${errors.gpa ? 'border-red-500' : ''}`}
          />
          {errors.gpa && (
            <p id={`${uid}-gpa-err`} className="mt-1 text-xs font-medium text-red-600">
              {errors.gpa}
            </p>
          )}
        </div>
      </div>

      {!isCompact && (
        <div>
          <label htmlFor={`${uid}-message`} className={labelBase}>
            Question or Target Budget in BDT (Optional)
          </label>
          <textarea
            id={`${uid}-message`}
            name="message"
            rows={3}
            placeholder="Mention any preferred university, HSC passing year, or parent question."
            value={form.message}
            onChange={handleChange}
            className={inputBase}
          />
        </div>
      )}

      <div>
        <label className="flex items-start gap-2.5 text-xs leading-snug text-slate-600">
          <input
            type="checkbox"
            name="consent"
            checked={form.consent}
            onChange={handleChange}
            className="mt-0.5 h-4 w-4 rounded border-slate-300 text-brand-green focus:ring-brand-blue"
          />
          <span>
            I authorise SPH Bangladesh (Study Palace Hub) to contact me by phone, WhatsApp, or email
            with admission and fee information.
          </span>
        </label>
        {errors.consent && (
          <p className="mt-1 text-xs font-medium text-red-600">{errors.consent}</p>
        )}
      </div>

      {serverError && (
        <div role="alert" className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
          {serverError}
        </div>
      )}

      <Button type="submit" disabled={status === 'submitting'} className="w-full">
        {status === 'submitting' ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            <span>Submitting...</span>
          </>
        ) : (
          submitLabel
        )}
      </Button>

      <p className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500">
        <ShieldCheck className="h-3.5 w-3.5 text-brand-green" aria-hidden="true" />
        <span>Written fee structure before admission commitment. Zero spam.</span>
      </p>
    </form>
  );
}
