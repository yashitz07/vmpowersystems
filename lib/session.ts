import { createHmac, timingSafeEqual } from 'node:crypto';
import { cookies } from 'next/headers';
import { isProd, secret } from './env';

export type Visitor = { sid: string; email: string; mobile: string; gst: string };
export type Admin = { email: string };

export const hmac = (text: string) => createHmac('sha256', secret()).update(text).digest('base64url');
export const same = (a: string, b: string) => a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b));

export async function setSession(name: string, data: object, maxAge: number) {
  const body = Buffer.from(JSON.stringify({ ...data, typ: name, exp: Date.now() + maxAge * 1000 })).toString('base64url');
  (await cookies()).set(name, `${body}.${hmac(body)}`, { httpOnly: true, secure: isProd, sameSite: 'lax', path: '/', maxAge });
}

export async function getSession<T>(name: string): Promise<T | null> {
  const [body, sig] = ((await cookies()).get(name)?.value ?? '').split('.');
  if (!body || !sig || !same(sig, hmac(body))) return null;
  const data = JSON.parse(Buffer.from(body, 'base64url').toString());
  return data.typ === name && data.exp > Date.now() ? (data as T) : null;
}

export const clearSession = async (name: string) => { (await cookies()).delete(name); };

export const adminEmails = () => (process.env.ADMIN_EMAILS || (isProd ? '' : 'admin@example.com'))
  .split(',').map(s => s.trim().toLowerCase()).filter(Boolean);

export const getVisitor = () => getSession<Visitor>('vm_visitor');

// checked on every request, so removing an email from ADMIN_EMAILS takes effect at once
export async function getAdmin() {
  const admin = await getSession<Admin>('vm_admin');
  return admin && adminEmails().includes(admin.email) ? admin : null;
}
