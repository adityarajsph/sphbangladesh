import { NextResponse } from 'next/server';
import { validateLeadPayload, normalizePhoneDigits } from '@/lib/validators';

// Simple per-instance sliding-window rate limiter (5 requests per 60 seconds per IP).
const RATE_WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 5;
const ipLog = new Map();

function checkRateLimit(ip) {
  const now = Date.now();
  const entries = (ipLog.get(ip) || []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (entries.length >= MAX_REQUESTS_PER_WINDOW) {
    ipLog.set(ip, entries);
    return false;
  }
  entries.push(now);
  ipLog.set(ip, entries);
  return true;
}

export async function POST(request) {
  try {
    const forwardedFor = request.headers.get('x-forwarded-for') || 'local';
    const clientIp = forwardedFor.split(',')[0].trim();

    if (!checkRateLimit(clientIp)) {
      return NextResponse.json(
        { error: 'Too many submissions in a short time. Please wait one minute and try again.' },
        { status: 429 }
      );
    }

    const body = await request.json();

    // Silently accept and drop obvious bot submissions filling the honeypot field.
    if (body?.website && String(body.website).trim() !== '') {
      return NextResponse.json({ ok: true, id: 'accepted' }, { status: 200 });
    }

    const errors = validateLeadPayload(body || {});
    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        { error: 'Please review the highlighted fields.', errors },
        { status: 400 }
      );
    }

    const sanitizedLead = {
      firstName: String(body.firstName).trim(),
      lastName: String(body.lastName).trim(),
      phone: `${String(body.countryCode || '+880').trim()} ${normalizePhoneDigits(body.phone)}`,
      email: String(body.email).trim().toLowerCase(),
      preferredCountry: String(body.preferredCountry).trim(),
      gpa: body.gpa ? String(body.gpa).trim() : null,
      division: String(body.division).trim(),
      message: body.message ? String(body.message).trim().slice(0, 1200) : '',
      source: body.source ? String(body.source).trim() : 'website',
      submittedAt: new Date().toISOString(),
    };

    const webhookUrl = process.env.LEAD_WEBHOOK_URL;
    if (webhookUrl) {
      const webhookRes = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(sanitizedLead),
      });
      if (!webhookRes.ok) {
        return NextResponse.json(
          { error: 'Unable to relay your request right now. Please call or WhatsApp our Dhaka desk.' },
          { status: 502 }
        );
      }
    } else {
      console.info('[SPH Bangladesh Lead Submission]', JSON.stringify(sanitizedLead));
    }

    return NextResponse.json(
      { ok: true, message: 'Enquiry recorded successfully.' },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: 'Invalid request payload.' },
      { status: 400 }
    );
  }
}
