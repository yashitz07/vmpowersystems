import { del, get } from '@vercel/blob';
import { createReadStream } from 'node:fs';
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { Readable } from 'node:stream';
import { isProd } from './env';

export const useBlob = () => !!process.env.BLOB_READ_WRITE_TOKEN || isProd;

const ROOT = path.resolve('.data/uploads');
function local(pathname: string) {
  const file = path.resolve(ROOT, pathname);
  if (!file.startsWith(ROOT + path.sep)) throw new Error('Bad path');
  return file;
}
export async function saveLocal(pathname: string, data: Buffer) {
  await mkdir(path.dirname(local(pathname)), { recursive: true });
  await writeFile(local(pathname), data);
}

// size and first bytes of a stored file, or null if it does not exist
export async function inspect(pathname: string): Promise<{ size: number; head: Uint8Array } | null> {
  if (!useBlob()) {
    const data = await readFile(local(pathname)).catch(() => null);
    return data && { size: data.length, head: data.subarray(0, 8) };
  }
  const found = await get(pathname, { access: 'private', useCache: false });
  if (!found || found.statusCode !== 200) return null;
  const reader = found.stream.getReader();
  let head = Buffer.alloc(0);
  while (head.length < 8) {
    const { value, done } = await reader.read();
    if (done) break;
    head = Buffer.concat([head, value]);
  }
  await reader.cancel();
  return { size: found.blob.size, head };
}

export async function open(pathname: string): Promise<ReadableStream | null> {
  if (!useBlob()) return Readable.toWeb(createReadStream(local(pathname))) as ReadableStream;
  const found = await get(pathname, { access: 'private', useCache: false });
  return found && found.statusCode === 200 ? found.stream : null;
}

export async function remove(pathname: string) {
  if (useBlob()) await del(pathname);
  else await rm(local(pathname), { force: true });
}
