import { allow, query } from '@/lib/db';
import { clientIp, json, sameOrigin } from '@/lib/http';
import { notify } from '@/lib/mail';
import { contact } from '@/lib/validate';

export async function POST(request: Request) {
  if (!sameOrigin(request)) return json({ message: 'Not allowed.' }, 403);
  const body = await request.json().catch(() => ({}));
  if (body.website) return json({ ok: true }); // spam trap
  const parsed = contact.safeParse(body);
  if (!parsed.success) return json({ message: 'Please check the form and try again.' }, 400);
  if (!(await allow(`contact:${clientIp(request)}`, 5, 3600))) return json({ message: 'Too many messages. Please call us.' }, 429);
  await query('insert into messages (data) values ($1)', [JSON.stringify(parsed.data)]);
  await notify(undefined, `Website enquiry: ${parsed.data.subject}`, Object.entries(parsed.data).map(([k, v]) => `${k}: ${v}`).join('\n'));
  return json({ ok: true });
}
