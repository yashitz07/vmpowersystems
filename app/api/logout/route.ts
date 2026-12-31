import { redirect } from 'next/navigation';
import { json, sameOrigin } from '@/lib/http';
import { clearSession } from '@/lib/session';

export async function POST(request: Request) {
  if (!sameOrigin(request)) return json({}, 403);
  await clearSession('vm_admin');
  redirect('/admin/login');
}
