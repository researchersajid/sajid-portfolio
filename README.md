# Md. Sajedur Rahman — AI & Software Engineer Portfolio

Personal portfolio website for **Md. Sajedur Rahman**, showcasing Computer Vision, Medical Imaging, Explainable AI research, Flutter mobile engineering, and security-hardened full-stack architecture.

## Adding Your Portrait Photo

Drop a replacement portrait photograph directly into:

```text
public/images/profile.jpg
```

By default, the site renders the bundled portrait image from `/assets/aistudio/md_sajedur_rahman_bd845a41.jpg`, and if `public/images/profile.jpg` is present it automatically takes precedence.

## Behind-the-Scenes Email, WhatsApp & Sheet Delivery

Owner contact details stay strictly hidden from the public UI and execute on the server when a visitor submits the Contact form:

1. **Persistent Excel/CSV Sheet (`data/contact-inquiries.csv`)**: Every validated submission is immediately appended to `data/contact-inquiries.csv` with UTF-8 BOM and spreadsheet formula neutralization. Set `CONTACT_EXPORT_KEY` to fetch it via `GET /api/contact/export` with `Authorization: Bearer <CONTACT_EXPORT_KEY>`.
2. **Google Sheets Auto-Sync (`GOOGLE_SHEETS_WEBHOOK_URL`)**: Open a Google Sheet → **Extensions → Apps Script**, paste `scripts/google-apps-script.gs`, deploy as a Web App (`Anyone`), and set `GOOGLE_SHEETS_WEBHOOK_URL`.
3. **Instant Email (`SMTP_PASS` or `RESEND_API_KEY`)**: Set a Gmail App Password in `SMTP_PASS` (with `SMTP_USER` and `CONTACT_RECIPIENT_EMAIL`), or set `RESEND_API_KEY`, so inquiries arrive immediately in your inbox with `Reply-To` set to the sender.
4. **Instant WhatsApp (`CALLMEBOT_API_KEY`, `WHATSAPP_CLOUD_TOKEN`, or `WHATSAPP_WEBHOOK_URL`)**: Configure your preferred server-side WhatsApp notification provider to receive instant mobile alerts on form submission.

## Security Architecture

- **HTTP Security Headers** (`vercel.json` & `server.ts`): Strict `Content-Security-Policy`, `X-Frame-Options: DENY` (production/Vercel), `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, and `Strict-Transport-Security`.
- **Input Validation & Sanitization**: `/api/contact` validates all fields with **Zod**, strips HTML tags and control characters, and neutralizes CSV spreadsheet formula injection (`=`, `+`, `-`, `@`).
- **Abuse Protection**: Hidden honeypot field (`website`) and sliding-window IP rate limiting (max **3 requests per 10 minutes** per IP).

## Local Development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Run TypeScript type-checking and unit tests:

```bash
npm run lint
npx --yes tsx --test src/lib/contactSecurity.test.ts src/lib/portfolioUtils.test.ts
```

## Deploying to GitHub & Vercel

1. Push this repository to GitHub and import into **Vercel** (`Vite` preset, build `npm run build`, output `dist`).
2. Add your server-only environment variables (`SMTP_USER`, `SMTP_PASS`, `CONTACT_RECIPIENT_EMAIL`, `OWNER_WHATSAPP_NUMBER`, `GOOGLE_SHEETS_WEBHOOK_URL`, `CALLMEBOT_API_KEY`, `CONTACT_EXPORT_KEY`) in Vercel Project Settings.
3. `vercel.json` automatically configures security headers and routes `/api/contact` to `api/contact.ts`.
