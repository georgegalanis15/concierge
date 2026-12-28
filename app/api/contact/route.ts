import { NextResponse } from 'next/server';
import { contactSchema, toFieldErrors, type ContactInput } from '@/lib/contact-schema';

const MAX_BODY_BYTES = 20_000;

export async function POST(request: Request) {
  const length = Number(request.headers.get('content-length') ?? 0);
  if (length > MAX_BODY_BYTES) {
    return NextResponse.json({ ok: false, error: 'payload_too_large' }, { status: 413 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'invalid_json' }, { status: 400 });
  }

  // Honeypot: real visitors never see the "website" field. If it is filled in, pretend success and drop it.
  if (body && typeof body === 'object' && 'website' in body) {
    const hp = (body as { website?: unknown }).website;
    if (typeof hp === 'string' && hp.trim() !== '') {
      return NextResponse.json({ ok: true });
    }
  }

  // Server-side validation (same schema as the browser).
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, fieldErrors: toFieldErrors(parsed.error) }, { status: 422 });
  }

  try {
    await deliverEnquiry(parsed.data);
  } catch (error) {
    console.error('[contact] Failed to deliver enquiry', error);
    return NextResponse.json({ ok: false, error: 'delivery_failed' }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}

async function deliverEnquiry(enquiry: ContactInput) {
  // For now, log to the server console (visible in your terminal, or in Vercel/Netlify function logs).
  console.log('[contact] New consultation request', {
    ...enquiry,
    receivedAt: new Date().toISOString(),
  });

  /* ------------------------------------------------------------------------------------------
   * EMAIL PROVIDER — PLUG IN HERE
   * ------------------------------------------------------------------------------------------
   * Replace (or follow) the console.log above with a call to your email provider.
   * Store API keys in environment variables (never in code). See README → "Connecting an email provider".
   *
   * Example with Resend (requires an account + `npm install resend`):
   *
   *   import { Resend } from 'resend';
   *   const resend = new Resend(process.env.RESEND_API_KEY);
   *   await resend.emails.send({
   *     from: process.env.CONTACT_FROM_EMAIL!,          // e.g. "Website <website@yourdomain.com>"
   *     to: process.env.CONTACT_TO_EMAIL!,              // where enquiries should arrive
   *     replyTo: enquiry.email,
   *     subject: `Consultation request — ${enquiry.name}`,
   *     text: [
   *       `Name: ${enquiry.name}`,
   *       `Email: ${enquiry.email}`,
   *       `Phone: ${enquiry.phone || '—'}`,
   *       `Preferred contact: ${enquiry.preferredContact}`,
   *       `Services: ${enquiry.services.join(', ')}`,
   *       `Complexity: ${enquiry.complexity}`,
   *       `Language: ${enquiry.locale ?? 'en'}`,
   *       '',
   *       enquiry.message,
   *     ].join('\n'),
   *   });
   * ---------------------------------------------------------------------------------------- */
}
