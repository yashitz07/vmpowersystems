import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { query } from '@/lib/db';
import { getAdmin } from '@/lib/session';

export const metadata = { title: 'Admin | VM Power Systems', robots: { index: false } };
export const dynamic = 'force-dynamic';

async function setStatus(data: FormData) {
  'use server';
  if (!(await getAdmin())) redirect('/admin/login');
  const status = String(data.get('status'));
  if (!['new', 'contacted', 'closed'].includes(status)) return;
  await query('update enquiries set status = $1 where id = $2', [status, Number(data.get('id'))]);
  revalidatePath('/admin');
}

const when = (d: string | Date) => new Date(d).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' });

export default async function AdminPage() {
  const admin = await getAdmin();
  if (!admin) redirect('/admin/login');
  const enquiries = await query('select * from enquiries order by id desc limit 100');
  const files = await query('select id, enquiry_id, name, size from files where enquiry_id = any($1::int[])', [enquiries.map(e => e.id)]);
  const leads = await query('select * from leads order by id desc limit 200');
  const messages = await query('select * from messages order by id desc limit 100');

  return (
    <main className="admin container">
      <header><h1>Dashboard</h1><form action="/api/logout" method="post"><span>{admin.email}</span> <button className="btn btn-outline-navy">Sign out</button></form></header>

      <h2>Panel design enquiries ({enquiries.length})</h2>
      {enquiries.length === 0 && <p>No enquiries yet.</p>}
      {enquiries.map(e => (
        <article key={e.id}>
          <h3>#{e.id} {e.name} <small>{when(e.created_at)}</small></h3>
          <p><a href={`mailto:${e.email}`}>{e.email}</a> · <a href={`tel:${e.mobile}`}>{e.mobile}</a> (not verified) · GST {e.gst}</p>
          <dl>{Object.entries(e.details as Record<string, string>).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          <ul>{files.filter(f => f.enquiry_id === e.id).map(f => <li key={f.id}><a href={`/admin/files/${f.id}`}>Download {f.name}</a> ({(f.size / 1048576).toFixed(2)} MB)</li>)}</ul>
          <form action={setStatus}>
            <input type="hidden" name="id" value={e.id} />
            <select name="status" defaultValue={e.status} aria-label="Status"><option value="new">New</option><option value="contacted">Contacted</option><option value="closed">Closed</option></select>
            <button className="btn btn-navy">Save</button>
          </form>
        </article>
      ))}

      <h2>Verified emails ({leads.length})</h2>
      <div className="scroll"><table><thead><tr><th>When</th><th>Company email</th><th>Mobile (not verified)</th><th>GST No</th></tr></thead>
        <tbody>{leads.map(l => <tr key={l.id}><td>{when(l.created_at)}</td><td>{l.email}</td><td>{l.mobile}</td><td>{l.gst}</td></tr>)}</tbody></table></div>

      <h2>Contact messages ({messages.length})</h2>
      {messages.map(m => (
        <article key={m.id}>
          <h3>{m.data.name} <small>{when(m.created_at)}</small></h3>
          <p>{m.data.phone} · {m.data.email} · {m.data.subject}</p>
          <p>{m.data.message}</p>
        </article>
      ))}
    </main>
  );
}
