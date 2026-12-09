export const INQUIRY_CATEGORY_VALUES = [
  'Admissions & Placement',
  'Fee & Finance Inquiry',
  'Academic & Results',
  'Boarding & Student Welfare',
  'General Administration',
] as const;

export type InquiryCategory = (typeof INQUIRY_CATEGORY_VALUES)[number];

export const MIN_MESSAGE_LENGTH = 15;
export const MAX_MESSAGE_LENGTH = 1500;
export const MAX_NAME_LENGTH = 100;

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const PHONE_PATTERN = /^\+?[0-9\s()-]{9,20}$/;

export const DEFAULT_CONTACT_TO_EMAIL = 'mumbigirls1968@gmail.com';
export const DEFAULT_CONTACT_FROM_EMAIL =
  'Mumbi Girls Senior School <onboarding@resend.dev>';

export interface ContactInquiryPayload {
  name: string;
  phone: string;
  email: string;
  category: InquiryCategory;
  message: string;
}

export type ContactParseResult =
  | { ok: true; data: ContactInquiryPayload; isSpam: boolean }
  | { ok: false; error: string };

function asTrimmedString(value: unknown): string | null {
  return typeof value === 'string' ? value.trim() : null;
}

function isInquiryCategory(value: string): value is InquiryCategory {
  return (INQUIRY_CATEGORY_VALUES as readonly string[]).includes(value);
}

export function parseContactInquiry(body: unknown): ContactParseResult {
  if (!body || typeof body !== 'object') {
    return { ok: false, error: 'Please send a valid enquiry.' };
  }

  const input = body as Record<string, unknown>;
  const website = asTrimmedString(input.website) ?? '';
  const name = asTrimmedString(input.name);
  const phone = asTrimmedString(input.phone);
  const email = asTrimmedString(input.email);
  const category = asTrimmedString(input.category);
  const message = asTrimmedString(input.message);

  if (website) {
    // Honeypot filled: treat as a successful no-op so bots are not tipped off.
    return {
      ok: true,
      isSpam: true,
      data: {
        name: name ?? '',
        phone: phone ?? '',
        email: email ?? '',
        category: INQUIRY_CATEGORY_VALUES[0],
        message: message ?? '',
      },
    };
  }

  if (!name) {
    return { ok: false, error: 'Please enter your full name.' };
  }
  if (name.length < 3) {
    return { ok: false, error: 'Full name must be at least 3 characters long.' };
  }
  if (name.length > MAX_NAME_LENGTH) {
    return { ok: false, error: 'Full name must be 100 characters or fewer.' };
  }

  if (!phone) {
    return { ok: false, error: 'Please enter a valid phone number.' };
  }
  const digitCount = phone.replace(/\D/g, '').length;
  if (!PHONE_PATTERN.test(phone) || digitCount < 9 || digitCount > 15) {
    return { ok: false, error: 'Please enter a valid phone number.' };
  }

  if (!email) {
    return { ok: false, error: 'Please enter a valid email address.' };
  }
  if (!EMAIL_PATTERN.test(email) || email.length > 254) {
    return { ok: false, error: 'Please enter a valid email address.' };
  }

  if (!category || !isInquiryCategory(category)) {
    return { ok: false, error: 'Please choose a subject.' };
  }

  if (!message) {
    return { ok: false, error: 'Please enter your message.' };
  }
  if (message.length < MIN_MESSAGE_LENGTH) {
    return {
      ok: false,
      error: `Please provide at least ${MIN_MESSAGE_LENGTH} characters so the office can respond clearly.`,
    };
  }
  if (message.length > MAX_MESSAGE_LENGTH) {
    return {
      ok: false,
      error: `Message must be ${MAX_MESSAGE_LENGTH} characters or fewer.`,
    };
  }

  return {
    ok: true,
    isSpam: false,
    data: { name, phone, email, category, message },
  };
}

export function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function buildContactEmail(data: ContactInquiryPayload): {
  subject: string;
  text: string;
  html: string;
} {
  const submittedAt = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Africa/Nairobi',
    dateStyle: 'full',
    timeStyle: 'short',
  }).format(new Date());

  const subject = `Enquiry: ${data.category} — ${data.name}`;

  const text = [
    'A new enquiry was submitted on the Mumbi Girls Senior School website.',
    '',
    `Received: ${submittedAt} (Africa/Nairobi)`,
    `Name: ${data.name}`,
    `Phone: ${data.phone}`,
    `Email: ${data.email}`,
    `Subject: ${data.category}`,
    '',
    'Message:',
    data.message,
    '',
    'You can reply directly to this email to reach the sender.',
  ].join('\n');

  const html = `
    <p>A new enquiry was submitted on the Mumbi Girls Senior School website.</p>
    <p><strong>Received:</strong> ${escapeHtml(submittedAt)} (Africa/Nairobi)</p>
    <p>
      <strong>Name:</strong> ${escapeHtml(data.name)}<br />
      <strong>Phone:</strong> ${escapeHtml(data.phone)}<br />
      <strong>Email:</strong> ${escapeHtml(data.email)}<br />
      <strong>Subject:</strong> ${escapeHtml(data.category)}
    </p>
    <p><strong>Message:</strong></p>
    <p>${escapeHtml(data.message).replaceAll('\n', '<br />')}</p>
    <p>You can reply directly to this email to reach the sender.</p>
  `.trim();

  return { subject, text, html };
}
