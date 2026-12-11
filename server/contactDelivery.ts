import fs from 'node:fs';
import path from 'node:path';
import nodemailer from 'nodemailer';
import {
  buildExcelCsvContent,
  escapeCsvCellForExcel,
  isSafeExternalUrl,
  type ContactExportRow,
} from '../src/lib/contactSecurity';

const DEFAULT_OWNER_EMAIL = 'developersajid.net@gmail.com';
const DEFAULT_OWNER_WHATSAPP = '+8801318956323';
const SHEET_DIR = path.resolve(process.cwd(), 'data');
const SHEET_FILE_PATH = path.resolve(SHEET_DIR, 'contact-inquiries.csv');

function getOwnerEmail(): string {
  return process.env.CONTACT_RECIPIENT_EMAIL?.trim() || DEFAULT_OWNER_EMAIL;
}

function getOwnerWhatsApp(): string {
  return process.env.OWNER_WHATSAPP_NUMBER?.trim() || DEFAULT_OWNER_WHATSAPP;
}

export function appendToLocalSheet(record: ContactExportRow): boolean {
  try {
    fs.mkdirSync(SHEET_DIR, { recursive: true });
    const exists = fs.existsSync(SHEET_FILE_PATH);
    if (!exists) {
      fs.writeFileSync(SHEET_FILE_PATH, buildExcelCsvContent([record]), 'utf8');
      return true;
    }

    const rowLine = [
      record.submittedAt,
      record.name,
      record.email,
      record.phone || 'Not provided',
      record.subject,
      record.message,
      record.channel,
    ]
      .map((cell) => escapeCsvCellForExcel(cell))
      .join(',');

    fs.appendFileSync(SHEET_FILE_PATH, `\r\n${rowLine}`, 'utf8');
    return true;
  } catch {
    return false;
  }
}

export function readLocalSheetCsv(fallbackRows: ContactExportRow[]): string {
  try {
    if (fs.existsSync(SHEET_FILE_PATH)) {
      return fs.readFileSync(SHEET_FILE_PATH, 'utf8');
    }
  } catch {
    // Fall back to in-memory buffer if disk is unavailable
  }
  return buildExcelCsvContent(fallbackRows);
}

async function postJsonWebhook(
  urlValue: string | undefined,
  body: Record<string, unknown>
): Promise<boolean> {
  const trimmed = urlValue?.trim();
  if (!trimmed || !isSafeExternalUrl(trimmed)) {
    return false;
  }
  try {
    const response = await fetch(trimmed, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    return response.ok;
  } catch {
    return false;
  }
}

async function sendEmailNotification(record: ContactExportRow): Promise<boolean> {
  const recipientEmail = getOwnerEmail();
  const smtpPass =
    process.env.SMTP_PASS?.trim() || process.env.GMAIL_APP_PASSWORD?.trim();
  const smtpUser = process.env.SMTP_USER?.trim() || recipientEmail;

  if (smtpPass) {
    try {
      const smtpPort = Number(process.env.SMTP_PORT || 465);
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST?.trim() || 'smtp.gmail.com',
        port: Number.isFinite(smtpPort) ? smtpPort : 465,
        secure: smtpPort === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      const textBody = [
        `New Portfolio Inquiry`,
        ``,
        `Name: ${record.name}`,
        `Email: ${record.email}`,
        `Mobile / WhatsApp: ${record.phone || 'Not provided'}`,
        `Submitted At: ${record.submittedAt}`,
        ``,
        `Subject: ${record.subject}`,
        ``,
        `Message:`,
        record.message,
      ].join('\n');

      await transporter.sendMail({
        from: `"Portfolio Contact" <${smtpUser}>`,
        to: recipientEmail,
        replyTo: record.email,
        subject: `[Portfolio Inquiry] ${record.subject}`,
        text: textBody,
      });
      return true;
    } catch {
      // Continue to fallback channels if configured
    }
  }

  const resendKey = process.env.RESEND_API_KEY?.trim();
  if (resendKey) {
    try {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: process.env.RESEND_FROM?.trim() || 'Portfolio <onboarding@resend.dev>',
          to: [recipientEmail],
          reply_to: record.email,
          subject: `[Portfolio Inquiry] ${record.subject}`,
          text: `Name: ${record.name}\nEmail: ${record.email}\nMobile: ${record.phone || 'Not provided'}\n\n${record.message}`,
        }),
      });
      if (response.ok) return true;
    } catch {
      // Ignore network errors
    }
  }

  return postJsonWebhook(process.env.CONTACT_WEBHOOK_URL, {
    ...record,
    recipientEmail,
  });
}

async function sendWhatsAppNotification(record: ContactExportRow): Promise<boolean> {
  const ownerWhatsApp = getOwnerWhatsApp();
  const digits = ownerWhatsApp.replace(/\D/g, '');
  const summaryText = [
    `New Portfolio Inquiry`,
    `Name: ${record.name}`,
    `Email: ${record.email}`,
    `Mobile: ${record.phone || 'Not provided'}`,
    `Subject: ${record.subject}`,
    `Message: ${record.message}`,
  ].join('\n');

  const cloudToken = process.env.WHATSAPP_CLOUD_TOKEN?.trim();
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID?.trim();
  if (cloudToken && phoneNumberId && digits) {
    try {
      const response = await fetch(
        `https://graph.facebook.com/v20.0/${encodeURIComponent(phoneNumberId)}/messages`,
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${cloudToken}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            messaging_product: 'whatsapp',
            to: digits,
            type: 'text',
            text: { body: summaryText },
          }),
        }
      );
      if (response.ok) return true;
    } catch {
      // Fall through to secondary WhatsApp adapters
    }
  }

  const callMeBotKey = process.env.CALLMEBOT_API_KEY?.trim();
  if (callMeBotKey && digits) {
    try {
      const url = `https://api.callmebot.com/whatsapp.php?phone=${encodeURIComponent(
        digits
      )}&text=${encodeURIComponent(summaryText)}&apikey=${encodeURIComponent(callMeBotKey)}`;
      const response = await fetch(url, { method: 'GET' });
      if (response.ok) return true;
    } catch {
      // Fall through to generic webhook
    }
  }

  return postJsonWebhook(process.env.WHATSAPP_WEBHOOK_URL, {
    ...record,
    whatsappNumber: ownerWhatsApp,
    text: summaryText,
  });
}

export interface DeliveryDispatchSummary {
  sheetSaved: boolean;
  googleSheetSynced: boolean;
  emailSent: boolean;
  whatsappSent: boolean;
}

export async function dispatchContactBehindTheScenes(
  record: ContactExportRow
): Promise<DeliveryDispatchSummary> {
  const sheetSaved = appendToLocalSheet(record);

  // Safely attempt Google Sheets webhook and other notifications without throwing unhandled exceptions
  let googleSheetSynced = false;
  try {
    googleSheetSynced = await postJsonWebhook(process.env.GOOGLE_SHEETS_WEBHOOK_URL, { ...record });
  } catch {
    googleSheetSynced = false;
  }

  let emailSent = false;
  try {
    emailSent = await sendEmailNotification(record);
  } catch {
    emailSent = false;
  }

  let whatsappSent = false;
  try {
    whatsappSent = await sendWhatsAppNotification(record);
  } catch {
    whatsappSent = false;
  }

  return {
    sheetSaved,
    googleSheetSynced,
    emailSent,
    whatsappSent,
  };
}

