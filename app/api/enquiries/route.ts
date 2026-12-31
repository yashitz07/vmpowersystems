import { allow, query } from '@/lib/db';
import { cleanName, looksRight, MAX_BYTES, TYPES } from '@/lib/files';
import { json, sameOrigin } from '@/lib/http';
import { notify } from '@/lib/mail';
import { getVisitor } from '@/lib/session';
import { inspect, remove } from '@/lib/storage';
import { enquiry } from '@/lib/validate';

export async function POST(request: Request) {
  const visitor = await getVisitor();
  if (!visitor || !sameOrigin(request)) return json({ message: 'Your session has ended. Please verify again.' }, 401);
  const parsed = enquiry.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return json({ message: parsed.error.issues[0].message }, 400);
  if (!(await allow(`enquiry:${visitor.email}`, 5, 3600))) return json({ message: 'Too many requests. Please try later.' }, 429);
  const { name, panelType, details, files } = parsed.data;

  // never trust the browser about files: check owner, size and contents here
  const checked: { pathname: string; name: string; size: number }[] = [];
  let total = 0;
  for (const file of files) {
    const fileName = cleanName(file.name);
    if (!file.pathname.startsWith(`drawings/${visitor.sid}/`) || file.pathname.includes('..') || !TYPES.test(file.pathname)) {
      return json({ message: `${fileName} was not accepted.` }, 400);
    }
    const info = await inspect(file.pathname);
    total += info?.size ?? 0;
    if (!info || total > MAX_BYTES || !looksRight(file.pathname, info.head)) {
      if (info) await remove(file.pathname);
      return json({ message: `${fileName} was not accepted. Check its type and that all files total under 10 MB.` }, 400);
    }
    checked.push({ pathname: file.pathname, name: fileName, size: info.size });
  }

  const [row] = await query('insert into enquiries (email, mobile, gst, name, details) values ($1,$2,$3,$4,$5) returning id',
    [visitor.email, visitor.mobile, visitor.gst, name, JSON.stringify({ 'Panel Type': panelType, ...details })]);
  for (const f of checked) {
    await query('insert into files (enquiry_id, pathname, name, size) values ($1,$2,$3,$4) on conflict do nothing', [row.id, f.pathname, f.name, f.size]);
  }
  await notify(undefined, `New panel design enquiry #${row.id}`,
    `${name} (${visitor.email}, ${visitor.mobile}, GST ${visitor.gst})\nPanel: ${panelType}\nFiles: ${checked.length}\nOpen the admin dashboard at /admin`);
  await notify(visitor.email, 'We received your panel design enquiry',
    'Thank you. Your panel design enquiry has been received. Our team will review the details and contact you.');
  return json({ ok: true });
}
