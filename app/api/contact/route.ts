import { NextRequest, NextResponse } from 'next/server';
import { buildWhatsAppUrl } from '@/lib/site-data';

type ContactPayload = {
  name?: unknown;
  phone?: unknown;
  email?: unknown;
  businessName?: unknown;
  service?: unknown;
  details?: unknown;
};

function cleanText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[0-9+\-()\s]{7,20}$/;

export async function POST(request: NextRequest) {
  let body: ContactPayload;

  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { error: 'Invalid request body. Please check your entries and try again.' },
      { status: 400 }
    );
  }

  const name = cleanText(body.name, 100);
  const phone = cleanText(body.phone, 24);
  const email = cleanText(body.email, 120);
  const businessName = cleanText(body.businessName, 120);
  const service = cleanText(body.service, 100);
  const details = cleanText(body.details, 2000);

  const fieldErrors: Record<string, string> = {};

  if (name.length < 2) {
    fieldErrors.name = 'Please enter your full name.';
  }
  if (!PHONE_PATTERN.test(phone)) {
    fieldErrors.phone = 'Please enter a valid phone number.';
  }
  if (!EMAIL_PATTERN.test(email)) {
    fieldErrors.email = 'Please enter a valid email address.';
  }
  if (details.length < 10) {
    fieldErrors.details = 'Please share a brief overview of your project (at least 10 characters).';
  }

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      {
        error: 'Please review the highlighted fields before submitting.',
        fieldErrors,
      },
      { status: 422 }
    );
  }

  const whatsappUrl = buildWhatsAppUrl({
    name,
    phone,
    email,
    businessName: businessName || undefined,
    service: service || undefined,
    details,
  });

  const referenceId = `TN-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

  return NextResponse.json(
    {
      ok: true,
      referenceId,
      message:
        'Thank you for reaching out. Your project brief has been received and formatted for our team.',
      whatsappUrl,
      summary: {
        name,
        email,
        phone,
        businessName: businessName || 'Not specified',
        service: service || 'General inquiry',
      },
    },
    { status: 200 }
  );
}
