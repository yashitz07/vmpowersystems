export const isProd = process.env.NODE_ENV === 'production';

// Local stand-ins (console email, disk storage, embedded database) are never used in production
export function required(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`${name} is not set`);
  return value;
}
export function secret(): string {
  const s = process.env.SESSION_SECRET;
  if (s && s.length >= 32) return s;
  if (isProd) throw new Error('SESSION_SECRET must be at least 32 characters');
  return 'local-development-secret-not-for-production';
}
