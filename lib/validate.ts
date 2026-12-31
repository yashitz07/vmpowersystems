import { z } from 'zod';

const CHARS = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';

// Format and check digit only; does not confirm that the GSTIN is registered
export function isGstin(value: string) {
  if (!/^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(value)) return false;
  let sum = 0;
  for (let i = 0; i < 14; i++) {
    const p = CHARS.indexOf(value[i]) * (i % 2 ? 2 : 1);
    sum += Math.floor(p / 36) + (p % 36);
  }
  return CHARS[(36 - (sum % 36)) % 36] === value[14];
}

export const toMobile = (value: string) => {
  const m = value.replace(/[\s()-]/g, '').match(/^(?:\+91|91|0)?([6-9]\d{9})$/);
  return m ? '+91' + m[1] : null;
};

export const email = z.string().trim().toLowerCase().max(254).email('Enter a valid email.');

export const visitorDetails = z.object({
  email,
  mobile: z.string().refine(v => toMobile(v) !== null, 'Enter a valid 10-digit Indian mobile number.').transform(v => toMobile(v)!),
  gst: z.string().transform(v => v.replace(/\s/g, '').toUpperCase()).refine(isGstin, 'Enter a valid 15-character GST number.')
});

const text = z.string().trim().max(2000);
export const enquiry = z.object({
  name: text.min(1, 'Enter your name.').max(120),
  panelType: text.min(1, 'Choose a panel type.').max(60),
  details: z.record(z.string().max(60), text).refine(d => Object.keys(d).length <= 40),
  files: z.array(z.object({ pathname: z.string().max(300), name: z.string().min(1).max(150) })).max(5)
});

export const contact = z.object({
  name: text.min(1).max(120), phone: text.min(6).max(30), email: z.union([z.literal(''), email]),
  subject: text.min(1).max(100), message: text.min(1)
});
