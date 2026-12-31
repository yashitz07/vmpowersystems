import { clientIp, json, sameOrigin } from '@/lib/http';
import { sendCode } from '@/lib/otp';
import { adminEmails } from '@/lib/session';
import { email, visitorDetails } from '@/lib/validate';

export async function POST(request: Request) {
  if (!sameOrigin(request)) return json({ message: 'Not allowed.' }, 403);
  const body = await request.json().catch(() => ({}));
  try {
    if (body.purpose === 'admin') {
      const address = email.safeParse(body.email);
      // same answer either way, so admin addresses cannot be discovered
      if (address.success && adminEmails().includes(address.data)) await sendCode(address.data, clientIp(request));
      return json({ ok: true });
    }
    const parsed = visitorDetails.safeParse(body);
    if (!parsed.success) return json({ errors: Object.fromEntries(parsed.error.issues.map(i => [i.path[0], i.message])) }, 400);
    if (!(await sendCode(parsed.data.email, clientIp(request)))) return json({ message: 'Too many requests. Please wait and try again.' }, 429);
    return json({ ok: true });
  } catch (err) {
    console.error(err);
    return json({ message: 'We could not send the code. Please try again later or call us.' }, 500);
  }
}
