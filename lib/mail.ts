import nodemailer from 'nodemailer';
import { isProd, required } from './env';

// Works with Gmail (default) or any SMTP service such as Brevo, chosen by environment variables
export async function sendMail(to: string, subject: string, text: string) {
  if (!process.env.SMTP_USER && !isProd) {
    console.log(`\n--- TEST MODE EMAIL to ${to}: ${subject}\n${text}\n---`);
    return;
  }
  const user = required('SMTP_USER');
  const port = Number(process.env.SMTP_PORT || 465);
  const transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port,
    secure: port === 465,
    requireTLS: port !== 465,
    auth: { user, pass: required('SMTP_PASS') }
  });
  await transport.sendMail({
    from: `VM Power Systems <${process.env.MAIL_FROM || user}>`,
    replyTo: process.env.NOTIFY_EMAIL || undefined,
    to,
    subject,
    text
  });
}

// a failed alert must not lose a saved enquiry
export async function notify(to: string | undefined, subject: string, text: string) {
  const inbox = process.env.NOTIFY_EMAIL || process.env.MAIL_FROM || process.env.SMTP_USER || 'team@example.com';
  try { await sendMail(to || inbox, subject, text); }
  catch (err) { console.error('Email failed', (err as Error).message); }
}
