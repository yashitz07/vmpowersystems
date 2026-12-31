import { handleUpload, type HandleUploadBody } from '@vercel/blob/client';
import { allow } from '@/lib/db';
import { MAX_BYTES, TYPES } from '@/lib/files';
import { json, sameOrigin } from '@/lib/http';
import { getVisitor } from '@/lib/session';

// issues a short-lived token so the browser can upload straight to private storage
export async function POST(request: Request) {
  const visitor = await getVisitor();
  if (!visitor || !sameOrigin(request)) return json({ message: 'Please verify again.' }, 401);
  try {
    const body = (await request.json()) as HandleUploadBody;
    return json(await handleUpload({
      body, request,
      onBeforeGenerateToken: async pathname => {
        if (!pathname.startsWith(`drawings/${visitor.sid}/`) || !TYPES.test(pathname)) throw new Error('File not accepted');
        if (!(await allow(`upload:${visitor.email}`, 20, 3600))) throw new Error('Too many uploads');
        return { maximumSizeInBytes: MAX_BYTES, addRandomSuffix: true };
      }
    }));
  } catch (err) {
    return json({ message: (err as Error).message }, 400);
  }
}
