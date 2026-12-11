import type { IncomingMessage, ServerResponse } from 'node:http';
import { dispatchContactBehindTheScenes } from '../server/contactDelivery';
import {
  SlidingWindowRateLimiter,
  extractClientIp,
  validateContactPayload,
  type ContactExportRow,
} from '../src/lib/contactSecurity';

const rateLimiter = new SlidingWindowRateLimiter(3, 10 * 60 * 1000);

type VercelReq = IncomingMessage & {
  method?: string;
  body?: unknown;
  headers: Record<string, string | string[] | undefined>;
  socket: { remoteAddress?: string };
};

type VercelRes = ServerResponse & {
  status: (code: number) => VercelRes;
  json: (payload: unknown) => void;
};

export default async function handler(req: VercelReq, res: VercelRes): Promise<void> {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    res.status(405).json({ ok: false, error: 'Method not allowed.' });
    return;
  }

  const clientIp = extractClientIp(req.headers, req.socket?.remoteAddress);
  const validation = validateContactPayload(req.body);

  if (!validation.ok) {
    res.status(400).json({
      ok: false,
      error: validation.error,
      fieldErrors: validation.reason === 'validation' ? validation.fieldErrors ?? {} : undefined,
    });
    return;
  }

  const limit = rateLimiter.check(clientIp);
  if (!limit.allowed) {
    res.setHeader('Retry-After', String(limit.retryAfterSeconds));
    res.status(429).json({
      ok: false,
      error: `Rate limit reached (max 3 messages per 10 minutes). Please retry in ${Math.ceil(
        limit.retryAfterSeconds / 60
      )} minute(s).`,
      retryAfterSeconds: limit.retryAfterSeconds,
    });
    return;
  }

  const submittedAt = new Date().toISOString();
  const record: ContactExportRow = {
    ...validation.data,
    submittedAt,
  };

  await dispatchContactBehindTheScenes(record);

  res.status(200).json({
    ok: true,
    message: 'Thank you — your message has been sent successfully.',
    remainingQuota: limit.remaining,
  });
}
