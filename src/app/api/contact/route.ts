import { NextResponse } from 'next/server';
import {
  DEFAULT_CONTACT_FROM_EMAIL,
  DEFAULT_CONTACT_TO_EMAIL,
  buildContactEmail,
  parseContactInquiry,
} from '@/lib/contact';

function jsonError(status: number, error: string) {
  return NextResponse.json({ ok: false, error }, { status });
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonError(400, 'Please send a valid enquiry.');
  }

  const parsed = parseContactInquiry(body);
  if (!parsed.ok) {
    return jsonError(400, parsed.error);
  }

  if (parsed.isSpam) {
    return NextResponse.json({ ok: true });
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    console.error(
      '[contact] RESEND_API_KEY is not set. The enquiry was not sent.'
    );
    return jsonError(
      503,
      'Email delivery is not configured. Please email the school office directly.'
    );
  }

  const toEmail =
    process.env.CONTACT_TO_EMAIL?.trim() || DEFAULT_CONTACT_TO_EMAIL;
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL?.trim() || DEFAULT_CONTACT_FROM_EMAIL;
  const { subject, text, html } = buildContactEmail(parsed.data);

  try {
    const resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: parsed.data.email,
        subject,
        text,
        html,
      }),
    });

    if (!resendResponse.ok) {
      const detail = await resendResponse.text().catch(() => '');
      console.error(
        `[contact] Resend request failed (${resendResponse.status}).`,
        detail.slice(0, 500)
      );
      return jsonError(
        502,
        'The enquiry could not be sent. Please try again, or email the school office directly.'
      );
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('[contact] Failed to reach Resend.', error);
    return jsonError(
      502,
      'The enquiry could not be sent. Please try again, or email the school office directly.'
    );
  }
}
