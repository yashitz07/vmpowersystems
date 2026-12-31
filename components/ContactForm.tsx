'use client';
import { useState, type FormEvent } from 'react';

export default function ContactForm() {
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState('We respond within 24 hours on business days.');

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setBusy(true);
    const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.fromEntries(new FormData(form))) }).catch(() => null);
    setBusy(false);
    if (res?.ok) { form.reset(); setNote('Thank you. Your message has been received.'); }
    else setNote('Your message was not sent. Please try again or call us.');
  }

  return (
<form id="contactForm" className="contact-form" onSubmit={submit}>
          <input type="text" name="website" className="hidden" tabIndex={-1} autoComplete="off" />
          <h3>Send Us a Message</h3>
          <div className="form-group">
            <label htmlFor="name">Full Name <span aria-hidden="true">*</span></label>
            <input type="text" id="name" name="name" placeholder="Your Name" required autoComplete="name" />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="phone">Phone <span aria-hidden="true">*</span></label>
              <input type="tel" id="phone" name="phone" placeholder="+91 XXXXX XXXXX" required autoComplete="tel" />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" name="email" placeholder="your@email.com" autoComplete="email" />
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="subject">Product / Service Interest <span aria-hidden="true">*</span></label>
            <select id="subject" name="subject" required>
              <option value="">— Select a category —</option>
              <option>Electric Control Panels</option>
              <option>Cables &amp; Wires</option>
              <option>Earthing Products</option>
              <option>LED Lighting</option>
              <option>Flameproof Products</option>
              <option>CCTV Solutions</option>
              <option>Electrical Project Execution</option>
              <option>AMC / Maintenance</option>
              <option>HT / LT Panel Manufacturing</option>
              <option>Other</option>
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="message">Message <span aria-hidden="true">*</span></label>
            <textarea id="message" name="message" rows={5} placeholder="Describe your requirement in detail…" required></textarea>
          </div>
          <button type="submit" className="btn btn-gold btn-full" disabled={busy}>
            <i className="fas fa-paper-plane" aria-hidden="true"></i> Send Message
          </button>
          <div className="form-note" role="status">{note}</div>
        </form>
  );
}
