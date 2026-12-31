'use client';
import { useState, type FormEvent } from 'react';

type Field = { name: string; label: string; type: string; placeholder?: string; autoComplete?: string };

export default function OtpForm({ fields, purpose, next }: { fields: Field[]; purpose: 'visitor' | 'admin'; next: string }) {
  const [details, setDetails] = useState<Record<string, string> | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  async function post(url: string, body: object) {
    setBusy(true); setErrors({}); setMessage('');
    try {
      const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...body, purpose }) });
      const data = await res.json();
      if (res.ok) return true;
      setErrors(data.errors || {}); setMessage(data.message || '');
    } catch {
      setMessage('Something went wrong. Please try again.');
    } finally {
      setBusy(false);
    }
    return false;
  }

  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const values = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    if (await post('/api/otp/send', values)) setDetails(values);
  }
  async function verify(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const code = new FormData(e.currentTarget).get('code');
    if (await post('/api/otp/verify', { ...details, code })) window.location.assign(next);
  }

  return (
    <>
      {/* kept mounted so the entries survive going back */}
      <form onSubmit={send} noValidate className={details ? 'hidden' : ''}>
        {fields.map(f => (
          <div className="form-group" key={f.name}>
            <label htmlFor={f.name}>{f.label} <span aria-hidden="true">*</span></label>
            <input id={f.name} name={f.name} type={f.type} placeholder={f.placeholder} autoComplete={f.autoComplete} required />
            <small className="error">{errors[f.name]}</small>
          </div>
        ))}
        <button className="btn btn-blue btn-full" disabled={busy}>{busy ? 'Please wait…' : 'Email me a code'}</button>
      </form>
      {details && (
        <form onSubmit={verify}>
          <p>Enter the 6-digit code sent to <strong>{details.email}</strong>.</p>
          <div className="form-group">
            <label htmlFor="code">Code</label>
            <input id="code" name="code" inputMode="numeric" autoComplete="one-time-code" maxLength={6} required autoFocus />
          </div>
          <button className="btn btn-blue btn-full" disabled={busy}>{busy ? 'Please wait…' : 'Verify and continue'}</button>
          <p><button type="button" onClick={() => { setDetails(null); setMessage(''); }}>Change details or resend</button></p>
        </form>
      )}
      <p className="error" role="alert">{message}</p>
    </>
  );
}
