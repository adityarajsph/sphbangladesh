// Shared validation helpers used on both client forms and /api/lead server route.

export const BD_PHONE_REGEX = /^1[3-9]\d{8}$/;
export const INTL_PHONE_REGEX = /^\d{7,15}$/;
export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function normalizePhoneDigits(raw) {
  return String(raw || '').replace(/[\s\-()]/g, '');
}

export function validatePhoneWithCode(countryCode, rawNumber) {
  let digits = normalizePhoneDigits(rawNumber);
  if (!digits) {
    return 'Please enter your mobile number.';
  }
  if (countryCode === '+880') {
    // Allow users who type leading 0 (e.g. 01712345678) and normalise it
    if (digits.startsWith('0') && digits.length === 11) {
      digits = digits.slice(1);
    }
    if (!BD_PHONE_REGEX.test(digits)) {
      return 'Enter a valid 10-digit Bangladesh mobile number after +880 (e.g. 1712345678).';
    }
    return '';
  }
  if (!INTL_PHONE_REGEX.test(digits)) {
    return 'Enter a valid mobile number (7 to 15 digits).';
  }
  return '';
}

export function validateLeadPayload(payload) {
  const errors = {};

  const firstName = String(payload.firstName || '').trim();
  const lastName = String(payload.lastName || '').trim();
  const countryCode = String(payload.countryCode || '+880').trim();
  const phone = String(payload.phone || '').trim();
  const email = String(payload.email || '').trim();
  const preferredCountry = String(payload.preferredCountry || '').trim();
  const division = String(payload.division || '').trim();
  const gpa = String(payload.gpa || '').trim();

  if (firstName.length < 2) {
    errors.firstName = 'Please enter your first name.';
  }
  if (lastName.length < 2) {
    errors.lastName = 'Please enter your last name.';
  }

  const phoneError = validatePhoneWithCode(countryCode, phone);
  if (phoneError) {
    errors.phone = phoneError;
  }

  if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!preferredCountry) {
    errors.preferredCountry = 'Please choose a preferred country or "Not sure yet".';
  }

  if (!division) {
    errors.division = 'Please select your division in Bangladesh.';
  }

  if (gpa) {
    const num = Number(gpa);
    if (Number.isNaN(num) || num < 1 || num > 10) {
      errors.gpa = 'Enter GPA as a number between 1.00 and 10.00 (single or combined).';
    }
  }

  if (!payload.consent) {
    errors.consent = 'Please confirm permission so our counsellor can contact you.';
  }

  return errors;
}
