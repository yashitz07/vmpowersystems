import { randomInt } from 'node:crypto';
import { allow, query } from './db';
import { sendMail } from './mail';
import { hmac, same } from './session';

export async function sendCode(email: string, ip: string): Promise<boolean> {
  if (!(await allow(`ip:${ip}`, 20, 3600)) || !(await allow(`wait:${email}`, 1, 30)) || !(await allow(`hour:${email}`, 5, 3600))) return false;
  const code = String(randomInt(100000, 1000000));
  await query(`insert into otps (email, hash, expires_at) values ($1, $2, now() + interval '10 minutes')
    on conflict (email) do update set hash = excluded.hash, expires_at = excluded.expires_at, attempts = 0`, [email, hmac(`${email}:${code}`)]);
  await sendMail(email, 'Your VM Power Systems verification code', `Your verification code is ${code}\nIt expires in 10 minutes.`);
  return true;
}

export async function checkCode(email: string, code: string): Promise<boolean> {
  // counting the attempt and reading the hash is one statement, so parallel guesses cannot skip the limit
  const [row] = await query(`update otps set attempts = attempts + 1
    where email = $1 and expires_at > now() and attempts < 5 returning hash`, [email]);
  if (!row || !same(row.hash, hmac(`${email}:${code}`))) return false;
  return (await query('delete from otps where email = $1 and hash = $2 returning email', [email, row.hash])).length === 1;
}
