import { neon } from '@neondatabase/serverless';
import { isProd, required } from './env';

const SCHEMA = [
  `create table if not exists leads (id serial primary key, email text not null, mobile text not null, gst text not null,
    created_at timestamptz not null default now(), unique (email, mobile, gst))`,
  `create table if not exists enquiries (id serial primary key, email text not null, mobile text not null, gst text not null,
    name text not null, details jsonb not null, status text not null default 'new', created_at timestamptz not null default now())`,
  `create table if not exists files (id serial primary key, enquiry_id int not null references enquiries(id) on delete cascade,
    pathname text not null unique, name text not null, size int not null)`,
  `create table if not exists messages (id serial primary key, data jsonb not null, created_at timestamptz not null default now())`,
  `create table if not exists otps (email text primary key, hash text not null, expires_at timestamptz not null, attempts int not null default 0)`,
  `create table if not exists hits (key text not null, at timestamptz not null default now())`,
  `create index if not exists hits_key on hits (key, at)`
];

type Run = (text: string, params?: unknown[]) => Promise<any[]>;
const store = globalThis as unknown as { vmDb?: Promise<Run> };

async function connect(): Promise<Run> {
  let run: Run;
  if (process.env.DATABASE_URL || isProd) {
    const sql = neon(required('DATABASE_URL'));
    run = async (text, params = []) => (await sql.query(text, params)) as any[];
  } else {
    const { PGlite } = await import('@electric-sql/pglite');
    const { mkdirSync } = await import('node:fs');
    mkdirSync('.data', { recursive: true });
    const db = new PGlite('.data/db');
    run = async (text, params = []) => (await db.query(text, params)).rows as any[];
  }
  for (const statement of SCHEMA) await run(statement);
  return run;
}

export async function query<T = any>(text: string, params?: unknown[]): Promise<T[]> {
  store.vmDb ??= connect().catch(err => { store.vmDb = undefined; throw err; });
  return (await store.vmDb)(text, params);
}

// true while `key` has been used no more than `max` times in the window
export async function allow(key: string, max: number, seconds: number): Promise<boolean> {
  await query(`delete from hits where at < now() - interval '1 day'`);
  await query('insert into hits (key) values ($1)', [key]);
  const [row] = await query(`select count(*)::int as n from hits where key = $1 and at > now() - make_interval(secs => $2)`, [key, seconds]);
  return row.n <= max;
}
