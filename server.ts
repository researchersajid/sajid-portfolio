import 'dotenv/config';
import express, { type NextFunction, type Request, type Response } from 'express';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { createServer as createViteServer } from 'vite';
import {
  dispatchContactBehindTheScenes,
  readLocalSheetCsv,
} from './server/contactDelivery';
import {
  SlidingWindowRateLimiter,
  extractClientIp,
  validateContactPayload,
  type ContactExportRow,
} from './src/lib/contactSecurity';

const PORT = 3000;
const isProduction = process.env.NODE_ENV === 'production';
const rateLimiter = new SlidingWindowRateLimiter(3, 10 * 60 * 1000);
const storedSubmissions: ContactExportRow[] = [];
const MAX_STORED_SUBMISSIONS = 200;

function applySecurityHeaders(req: Request, res: Response, next: NextFunction): void {
  const scriptSrc = isProduction ? "'self'" : "'self' 'unsafe-inline'";
  const csp = [
    "default-src 'self'",
    `script-src ${scriptSrc}`,
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' https://fonts.gstatic.com",
    "img-src 'self' data: blob:",
    "connect-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    process.env.APP_URL?.includes('run.app')
      ? "frame-ancestors 'self' https://aistudio.google.com https://*.google.com"
      : "frame-ancestors 'none'",
  ].join('; ');

  res.setHeader('Content-Security-Policy', csp);
  if (!process.env.APP_URL?.includes('run.app')) {
    res.setHeader('X-Frame-Options', 'DENY');
  }
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  res.setHeader(
    'Strict-Transport-Security',
    'max-age=63072000; includeSubDomains; preload'
  );
  res.removeHeader('X-Powered-By');
  void req;
  next();
}

function constantTimeTokenMatch(provided: string, expected: string): boolean {
  const providedBuf = Buffer.from(provided);
  const expectedBuf = Buffer.from(expected);
  if (providedBuf.length !== expectedBuf.length) {
    return false;
  }
  return crypto.timingSafeEqual(providedBuf, expectedBuf);
}

async function startServer(): Promise<void> {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use(applySecurityHeaders);
  app.use(express.json({ limit: '16kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.get('/api/profile-photo-status', (_req: Request, res: Response) => {
    const profilePath = path.resolve(process.cwd(), 'public', 'images', 'profile.jpg');
    const exists = fs.existsSync(profilePath);
    res.json({ exists });
  });

  app.post('/api/contact', async (req: Request, res: Response) => {
    const clientIp = extractClientIp(
      req.headers as Record<string, string | string[] | undefined>,
      req.socket.remoteAddress
    );

    const validation = validateContactPayload(req.body);
    if (!validation.ok) {
      if (validation.reason === 'honeypot') {
        res.status(400).json({
          ok: false,
          error: 'Automated submission rejected.',
        });
        return;
      }
      res.status(400).json({
        ok: false,
        error: validation.error,
        fieldErrors: validation.fieldErrors ?? {},
      });
      return;
    }

    const limitDecision = rateLimiter.check(clientIp);
    if (!limitDecision.allowed) {
      res.setHeader('Retry-After', String(limitDecision.retryAfterSeconds));
      res.status(429).json({
        ok: false,
        error: `Rate limit reached (max 3 messages per 10 minutes). Please retry in ${Math.ceil(
          limitDecision.retryAfterSeconds / 60
        )} minute(s).`,
        retryAfterSeconds: limitDecision.retryAfterSeconds,
      });
      return;
    }

    const submittedAt = new Date().toISOString();
    const record: ContactExportRow = {
      ...validation.data,
      submittedAt,
    };

    storedSubmissions.unshift(record);
    if (storedSubmissions.length > MAX_STORED_SUBMISSIONS) {
      storedSubmissions.length = MAX_STORED_SUBMISSIONS;
    }

    await dispatchContactBehindTheScenes(record);

    res.status(200).json({
      ok: true,
      message: 'Thank you — your message has been sent successfully.',
      remainingQuota: limitDecision.remaining,
    });
  });

  app.get('/api/contact/export', (req: Request, res: Response) => {
    const expectedKey = process.env.CONTACT_EXPORT_KEY?.trim();
    if (!expectedKey) {
      res.status(503).json({ ok: false, error: 'Export endpoint is not configured.' });
      return;
    }

    const authHeader = req.headers.authorization ?? '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
    if (!token || !constantTimeTokenMatch(token, expectedKey)) {
      res.status(401).json({ ok: false, error: 'Unauthorized.' });
      return;
    }

    const csv = readLocalSheetCsv(storedSubmissions);
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="portfolio-inquiries.csv"');
    res.status(200).send(csv);
  });

  if (!isProduction) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir, { index: false }));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Portfolio server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((error) => {
  console.error('Failed to start server:', error);
  process.exit(1);
});
