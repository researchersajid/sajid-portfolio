import { z } from 'zod';

const EMAIL_REGEX =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;
const PHONE_REGEX = /^[0-9+\-\s()]{7,20}$/;

/**
 * Strips HTML tags, angle brackets, and dangerous control characters to prevent
 * XSS payloads and SMTP/HTTP header injection.
 */
export function sanitizeText(input: string, allowNewlines = false): string {
  const withoutTags = input.replace(/<[^>]*>/g, '');
  const withoutAngles = withoutTags.replace(/[<>]/g, '');
  const controlPattern = allowNewlines
    ? /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g
    : /[\x00-\x1F\x7F\r\n]/g;
  return withoutAngles.replace(controlPattern, ' ').trim();
}

export const contactPayloadSchema = z.object({
  name: z
    .string()
    .trim()
    .max(80, 'Name must be 80 characters or fewer.')
    .transform((val) => sanitizeText(val, false))
    .refine((val) => val.length >= 2, 'Name must be at least 2 characters.'),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .max(120, 'Email must be 120 characters or fewer.')
    .refine((val) => !/[\r\n]/.test(val), 'Invalid email format.')
    .refine((val) => EMAIL_REGEX.test(val), 'Please enter a valid email address.'),
  phone: z
    .string()
    .trim()
    .max(24, 'Phone number must be 24 characters or fewer.')
    .transform((val) => sanitizeText(val, false))
    .refine((val) => val === '' || PHONE_REGEX.test(val), 'Please enter a valid phone number.')
    .optional()
    .default(''),
  subject: z
    .string()
    .trim()
    .max(120, 'Subject must be 120 characters or fewer.')
    .transform((val) => sanitizeText(val, false))
    .refine((val) => val.length >= 3, 'Subject must be at least 3 characters.'),
  message: z
    .string()
    .trim()
    .max(2000, 'Message must be 2,000 characters or fewer.')
    .transform((val) => sanitizeText(val, true))
    .refine((val) => val.length >= 10, 'Message must be at least 10 characters.'),
  channel: z.enum(['both', 'email', 'whatsapp']).optional().default('both'),
  website: z.string().optional().default(''),
});

export type ContactPayloadInput = z.input<typeof contactPayloadSchema>;
export type ContactChannel = 'both' | 'email' | 'whatsapp';

export interface SanitizedContactPayload {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  channel: ContactChannel;
}

export type ContactValidationResult =
  | { ok: true; data: SanitizedContactPayload }
  | {
      ok: false;
      reason: 'honeypot' | 'validation';
      error: string;
      fieldErrors?: Record<string, string>;
    };

export function validateContactPayload(raw: unknown): ContactValidationResult {
  if (typeof raw !== 'object' || raw === null) {
    return {
      ok: false,
      reason: 'validation',
      error: 'Invalid request payload.',
    };
  }

  const parsed = contactPayloadSchema.safeParse(raw);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? 'form');
      if (!fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    return {
      ok: false,
      reason: 'validation',
      error: 'Please check the highlighted fields and try again.',
      fieldErrors,
    };
  }

  if (parsed.data.website.trim().length > 0) {
    return {
      ok: false,
      reason: 'honeypot',
      error: 'Automated submission rejected.',
    };
  }

  return {
    ok: true,
    data: {
      name: parsed.data.name,
      email: parsed.data.email,
      phone: parsed.data.phone ?? '',
      subject: parsed.data.subject,
      message: parsed.data.message,
      channel: parsed.data.channel ?? 'both',
    },
  };
}

export interface RateLimitDecision {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

export class SlidingWindowRateLimiter {
  private readonly maxRequests: number;
  private readonly windowMs: number;
  private readonly hits = new Map<string, number[]>();

  constructor(maxRequests = 3, windowMs = 10 * 60 * 1000) {
    this.maxRequests = maxRequests;
    this.windowMs = windowMs;
  }

  check(ip: string, now = Date.now()): RateLimitDecision {
    const normalizedIp = ip.trim() || 'unknown';
    const windowStart = now - this.windowMs;
    const existing = (this.hits.get(normalizedIp) ?? []).filter(
      (timestamp) => timestamp > windowStart
    );

    if (existing.length >= this.maxRequests) {
      const oldestInWindow = existing[0] ?? now;
      const retryAfterMs = Math.max(1000, oldestInWindow + this.windowMs - now);
      this.hits.set(normalizedIp, existing);
      return {
        allowed: false,
        remaining: 0,
        retryAfterSeconds: Math.ceil(retryAfterMs / 1000),
      };
    }

    existing.push(now);
    this.hits.set(normalizedIp, existing);

    if (this.hits.size > 1000) {
      for (const [key, timestamps] of this.hits.entries()) {
        const active = timestamps.filter((t) => t > windowStart);
        if (active.length === 0) {
          this.hits.delete(key);
        } else {
          this.hits.set(key, active);
        }
      }
    }

    return {
      allowed: true,
      remaining: Math.max(0, this.maxRequests - existing.length),
      retryAfterSeconds: 0,
    };
  }
}

export function extractClientIp(
  headers: Record<string, string | string[] | undefined>,
  remoteAddress?: string
): string {
  const forwarded = headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.trim().length > 0) {
    const first = forwarded.split(',')[0]?.trim();
    if (first) return first;
  } else if (Array.isArray(forwarded) && forwarded[0]) {
    const first = forwarded[0].split(',')[0]?.trim();
    if (first) return first;
  }

  const realIp = headers['x-real-ip'];
  if (typeof realIp === 'string' && realIp.trim().length > 0) {
    return realIp.trim();
  }

  return remoteAddress?.trim() || 'unknown';
}

export function isSafeExternalUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function buildSafeWhatsAppUrl(
  e164Digits: string,
  payload: Pick<SanitizedContactPayload, 'name' | 'email' | 'phone' | 'subject' | 'message'>
): string {
  const cleanDigits = e164Digits.replace(/\D/g, '');
  const lines = [
    `Hello Md. Sajedur Rahman,`,
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    payload.phone ? `Mobile: ${payload.phone}` : null,
    `Subject: ${payload.subject}`,
    `Message: ${payload.message}`,
  ].filter((line): line is string => line !== null);

  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function buildSafeMailtoUrl(
  recipientEmail: string,
  payload: Pick<SanitizedContactPayload, 'name' | 'email' | 'phone' | 'subject' | 'message'>
): string {
  const cleanRecipient = recipientEmail.trim();
  const bodyLines = [
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    payload.phone ? `Mobile: ${payload.phone}` : null,
    '',
    payload.message,
  ].filter((line): line is string => line !== null);

  return `mailto:${encodeURIComponent(cleanRecipient)}?subject=${encodeURIComponent(
    payload.subject
  )}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
}

/**
 * Escapes CSV fields and neutralizes spreadsheet formula injection (=, +, -, @, tab, CR).
 */
export function escapeCsvCellForExcel(value: string): string {
  const normalized = value.replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  const formulaSafe = /^[=+\-@\t]/.test(normalized) ? `'${normalized}` : normalized;
  return `"${formulaSafe.replace(/"/g, '""')}"`;
}

export interface ContactExportRow extends SanitizedContactPayload {
  submittedAt: string;
}

export function buildExcelCsvContent(rows: ContactExportRow[]): string {
  const header = ['Submitted At', 'Name', 'Email', 'Mobile Number', 'Subject', 'Message', 'Preferred Channel'];
  const lines = [
    header.map((col) => escapeCsvCellForExcel(col)).join(','),
    ...rows.map((row) =>
      [
        row.submittedAt,
        row.name,
        row.email,
        row.phone || 'Not provided',
        row.subject,
        row.message,
        row.channel,
      ]
        .map((cell) => escapeCsvCellForExcel(cell))
        .join(',')
    ),
  ];
  // UTF-8 BOM ensures Excel opens UTF-8 characters properly
  return `\uFEFF${lines.join('\r\n')}`;
}
