import { randomUUID } from 'node:crypto';
import { cleanName, MAX_BYTES, TYPES } from '@/lib/files';
import { json, sameOrigin } from '@/lib/http';
import { getVisitor } from '@/lib/session';
import { saveLocal, useBlob } from '@/lib/storage';

// local testing only
export async function PUT(request: Request) {
  if (useBlob()) return json({}, 404);
  const visitor = await getVisitor();
  if (!visitor || !sameOrigin(request)) return json({ message: 'Please verify again.' }, 401);
  const name = cleanName(new URL(request.url).searchParams.get('name') || '');
  const data = Buffer.from(await request.arrayBuffer());
  if (!TYPES.test(name) || data.length > MAX_BYTES) return json({ message: 'File not accepted.' }, 400);
  const pathname = `drawings/${visitor.sid}/${randomUUID()}-${name}`;
  await saveLocal(pathname, data);
  return json({ pathname });
}
