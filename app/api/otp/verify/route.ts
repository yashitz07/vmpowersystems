import { randomUUID } from 'node:crypto';
import { query } from '@/lib/db';
import { json, sameOrigin } from '@/lib/http';
import { checkCode } from '@/lib/otp';
import { adminEmails, setSession } from '@/lib/session';
import { email, visitorDetails } from '@/lib/validate';

export async function POST(request: Request) {
  if (!sameOrigin(request)) return json({ message: 'Not allowed.' }, 403);
  const body = await request.json().catch(() => ({}));
  const code = String(body.code ?? '').trim();
  const wrong = () => json({ message: 'That code is not correct or has expired.' }, 400);

  if (body.purpose === 'admin') {
    const address = email.safeParse(body.email);
    if (!address.success || !adminEmails().includes(address.data) || !(await checkCode(address.data, code))) return wrong();
    await setSession('vm_admin', { email: address.data }, 8 * 3600);
    return json({ ok: true });
  }
  const parsed = visitorDetails.safeParse(body);
  if (!parsed.success || !(await checkCode(parsed.data.email, code))) return wrong();
  const { email: address, mobile, gst } = parsed.data;
  await query('insert into leads (email, mobile, gst) values ($1, $2, $3) on conflict do nothing', [address, mobile, gst]);
  await setSession('vm_visitor', { sid: randomUUID(), email: address, mobile, gst }, 2 * 3600);
  return json({ ok: true });
}
