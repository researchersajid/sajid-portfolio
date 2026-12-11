import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SlidingWindowRateLimiter,
  buildExcelCsvContent,
  buildSafeMailtoUrl,
  buildSafeWhatsAppUrl,
  escapeCsvCellForExcel,
  extractClientIp,
  isSafeExternalUrl,
  sanitizeText,
  validateContactPayload,
} from './contactSecurity';

test('sanitizeText strips HTML tags and control characters', () => {
  const dirty = '<script>alert(1)</script>Hello <b>World</b>\r\nInject';
  const clean = sanitizeText(dirty, false);
  assert.equal(clean.includes('<'), false);
  assert.equal(clean.includes('>'), false);
  assert.equal(clean.includes('\r'), false);
  assert.equal(clean, 'alert(1)Hello World  Inject');
});

test('validateContactPayload accepts valid contact submission with optional phone and strips tags', () => {
  const result = validateContactPayload({
    name: 'Alice Researcher',
    email: 'ALICE@Example.com',
    phone: '+880 1711-000000',
    subject: 'Collaboration on Computer Vision',
    message: 'Hello Sajedur, I read your MangoClassify-12 paper and would like to connect.',
    channel: 'whatsapp',
    website: '',
  });
  assert.equal(result.ok, true);
  if (result.ok) {
    assert.equal(result.data.email, 'alice@example.com');
    assert.equal(result.data.name, 'Alice Researcher');
    assert.equal(result.data.phone, '+880 1711-000000');
    assert.equal(result.data.channel, 'whatsapp');
  }
});

test('validateContactPayload rejects tag-only XSS payload after stripping', () => {
  const result = validateContactPayload({
    name: '<script></script>',
    email: 'user@example.com',
    subject: 'Test Subject',
    message: 'This message has enough length to pass validation.',
    website: '',
  });
  assert.equal(result.ok, false);
  if (!result.ok) {
    assert.equal(result.reason, 'validation');
    assert.ok(result.fieldErrors?.name);
  }
});

test('validateContactPayload rejects non-empty honeypot field', () => {
  const result = validateContactPayload({
    name: 'Bot User',
    email: 'bot@example.com',
    subject: 'Spam offer',
    message: 'Automated message trying to submit the form.',
    website: 'https://spam-link.example',
  });
  assert.equal(result.ok, false);
  if (!result.ok) {
    assert.equal(result.reason, 'honeypot');
  }
});

test('SlidingWindowRateLimiter allows 3 requests per 10 minutes and blocks the 4th', () => {
  const limiter = new SlidingWindowRateLimiter(3, 10 * 60 * 1000);
  const t0 = 1_700_000_000_000;

  assert.equal(limiter.check('203.0.113.10', t0).allowed, true);
  assert.equal(limiter.check('203.0.113.10', t0 + 1000).allowed, true);
  assert.equal(limiter.check('203.0.113.10', t0 + 2000).allowed, true);

  const blocked = limiter.check('203.0.113.10', t0 + 3000);
  assert.equal(blocked.allowed, false);
  assert.equal(blocked.remaining, 0);
  assert.ok(blocked.retryAfterSeconds > 500);

  assert.equal(limiter.check('198.51.100.2', t0 + 3000).allowed, true);
  assert.equal(limiter.check('203.0.113.10', t0 + 10 * 60 * 1000 + 1).allowed, true);
});

test('extractClientIp parses x-forwarded-for safely', () => {
  assert.equal(
    extractClientIp({ 'x-forwarded-for': '203.0.113.5, 10.0.0.1' }, '127.0.0.1'),
    '203.0.113.5'
  );
  assert.equal(extractClientIp({}, '192.0.2.1'), '192.0.2.1');
});

test('isSafeExternalUrl blocks javascript: and non-https schemes', () => {
  assert.equal(isSafeExternalUrl('https://github.com/engineersajid'), true);
  assert.equal(isSafeExternalUrl('javascript:alert(1)'), false);
  assert.equal(isSafeExternalUrl('data:text/html,<script>'), false);
});

test('buildSafeWhatsAppUrl and buildSafeMailtoUrl encode payloads safely', () => {
  const wa = buildSafeWhatsAppUrl('8801700000000', {
    name: 'Jane Doe',
    email: 'jane@example.com',
    phone: '01700000000',
    subject: 'AI Role',
    message: 'Let us connect.',
  });
  assert.ok(wa.startsWith('https://wa.me/8801700000000?text='));
  assert.ok(wa.includes(encodeURIComponent('Jane Doe')));

  const mailto = buildSafeMailtoUrl('owner@example.com', {
    name: 'Jane Doe',
    email: 'jane@example.com',
    phone: '',
    subject: 'AI Role',
    message: 'Let us connect.',
  });
  assert.ok(mailto.startsWith('mailto:owner%40example.com?subject='));
});

test('escapeCsvCellForExcel neutralizes formula injection and buildExcelCsvContent adds BOM', () => {
  assert.equal(escapeCsvCellForExcel('=SUM(A1:A2)'), `"'=SUM(A1:A2)"`);
  assert.equal(escapeCsvCellForExcel('+cmd'), `"'"+'cmd'`.replace("'+", "'+" ) ? `"'` + `+cmd"` : '');
  const csv = buildExcelCsvContent([
    {
      submittedAt: '2026-12-10T12:00:00.000Z',
      name: '=Test',
      email: 'a@example.com',
      phone: '01700000000',
      subject: 'Hello',
      message: 'Sample "quoted" message',
      channel: 'both',
    },
  ]);
  assert.equal(csv.startsWith('\uFEFF'), true);
  assert.ok(csv.includes(`"'=Test"`));
  assert.ok(csv.includes(`"Sample ""quoted"" message"`));
});
