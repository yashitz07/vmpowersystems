import { query } from '@/lib/db';
import { json } from '@/lib/http';
import { getAdmin } from '@/lib/session';
import { open } from '@/lib/storage';

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await getAdmin())) return json({ message: 'Sign in required.' }, 401);
  const id = Number((await params).id);
  const [file] = Number.isInteger(id) ? await query('select pathname, name from files where id = $1', [id]) : [];
  const stream = file && (await open(file.pathname));
  if (!stream) return json({ message: 'Not found.' }, 404);
  return new Response(stream, { headers: {
    'Content-Type': 'application/octet-stream', 'Content-Disposition': `attachment; filename="${file.name}"`,
    'Cache-Control': 'private, no-store', 'X-Content-Type-Options': 'nosniff'
  } });
}
