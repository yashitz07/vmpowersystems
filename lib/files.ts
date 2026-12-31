export { MAX_BYTES, MAX_FILES, TYPES } from './limits';
export const cleanName = (name: string) => name.replace(/[^\w. -]+/g, '_').replace(/^\.+/, '').slice(-100) || 'file';

// first bytes must match the extension (DXF is plain text, so only its extension is checked)
export function looksRight(name: string, head: Uint8Array) {
  const hex = Buffer.from(head.slice(0, 8)).toString('hex');
  const ext = name.split('.').pop()!.toLowerCase();
  const magic: Record<string, string> = { pdf: '25504446', png: '89504e47', jpg: 'ffd8ff', jpeg: 'ffd8ff', dwg: '41433130', xlsx: '504b0304', xls: 'd0cf11e0' };
  return !magic[ext] || hex.startsWith(magic[ext]);
}
