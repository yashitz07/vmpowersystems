'use client';
import { upload } from '@vercel/blob/client';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { setupDesignForm } from './designFormEnhance';

export default function DesignForm({ visitor, blob }: { visitor: { sid: string; email: string; mobile: string; gst: string }; blob: boolean }) {
  const ref = useRef<HTMLFormElement>(null);
  const files = useRef<File[]>([]);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => setupDesignForm(ref.current!, files.current), []);

  async function sendFile(file: File) {
    const name = file.name.replace(/[^\w. -]+/g, '_').slice(-100);
    if (blob) {
      const done = await upload(`drawings/${visitor.sid}/${name}`, file, { access: 'private', handleUploadUrl: '/api/upload' });
      return { pathname: done.pathname, name: file.name.slice(-150) };
    }
    const res = await fetch(`/api/upload/local?name=${encodeURIComponent(name)}`, { method: 'PUT', body: file });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message);
    return { pathname: data.pathname as string, name: file.name.slice(-150) };
  }

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    const values: Record<string, string> = {};
    new FormData(form).forEach((v, k) => { if (typeof v === 'string' && v.trim()) values[k] = v.trim(); });
    const { name, 'Panel Type': panelType, Mobile, email, 'GST No': gst, ...details } = values;
    setBusy(true); setMessage('');
    try {
      const uploaded = [];
      for (const file of files.current) uploaded.push(await sendFile(file));
      const res = await fetch('/api/enquiries', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name, panelType, details, files: uploaded }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      window.location.assign('/design-thank-you');
    } catch (err) {
      setMessage((err as Error).message || 'Your request was not sent. Please try again.');
      setBusy(false);
    }
  }

  return (
<form id="designForm" ref={ref} onSubmit={submit} noValidate>
<fieldset><legend>A. Panel Information</legend><div className="form-row">
<div className="form-group "><label htmlFor="panelType">Panel Type <span aria-hidden="true">*</span></label><select id="panelType" name="Panel Type" required><option value="">— Select —</option><option>PCC Panel</option><option>MCC Panel</option><option>APFC Panel</option><option>LT Panel</option><option>AMF Panel</option><option>DG Synchronization Panel</option><option>PLC Panel</option><option>VFD Panel</option><option>Other</option></select><small className="error" id="panelType-error"></small></div>
<div className="form-group hidden"><label htmlFor="panelOther">Describe the panel</label><input type="text" id="panelOther" name="Panel Type (other)" /><small className="error" id="panelOther-error"></small></div>
<div className="form-group "><label htmlFor="voltage">System Voltage</label><select id="voltage" name="System Voltage"><option value="">— Select —</option><option>415 V</option><option>440 V</option><option>690 V</option><option>3.3 kV</option><option>6.6 kV</option><option>11 kV</option><option>Other</option></select><small className="error" id="voltage-error"></small></div>
<div className="form-group hidden"><label htmlFor="voltageOther">Custom voltage</label><input type="text" id="voltageOther" name="System Voltage (other)" /><small className="error" id="voltageOther-error"></small></div>
<div className="form-group "><label htmlFor="capacity">Panel Capacity / Rating</label><input type="text" id="capacity" name="Capacity" placeholder="500 kVA / 800 A" /><small className="hint">In kW, kVA or Ampere</small><small className="error" id="capacity-error"></small></div>
<div className="form-group "><label htmlFor="application">Application / Industry</label><select id="application" name="Application"><option value="">— Select —</option><option>Industrial Plant</option><option>Chemical Plant</option><option>Pharmaceutical Plant</option><option>Commercial Building</option><option>Infrastructure</option><option>Other</option></select><small className="error" id="application-error"></small></div>
<div className="form-group hidden"><label htmlFor="applicationOther">Your industry</label><input type="text" id="applicationOther" name="Application (other)" /><small className="error" id="applicationOther-error"></small></div>
</div></fieldset>
<fieldset><legend>B. Electrical Details</legend><p className="hint">These help our engineers size the breakers, busbar and feeders.</p>
<div className="choices" role="radiogroup" aria-label="Incoming breaker"><span className="choices-title">Incoming Breaker</span><label className="choice"><input type="radio" name="Incoming Breaker" value="ACB" /> ACB</label><label className="choice"><input type="radio" name="Incoming Breaker" value="MCCB" /> MCCB</label><label className="choice"><input type="radio" name="Incoming Breaker" value="VCB" /> VCB</label><label className="choice"><input type="radio" name="Incoming Breaker" value="Other / Not Decided" /> Other / Not Decided</label></div>
<div className="form-group "><label htmlFor="feeders">Number of Outgoing Feeders</label><input type="number" id="feeders" name="Outgoing Feeders" min={0} step={1} inputMode="numeric" placeholder="10 feeders" /><small className="error" id="feeders-error"></small></div>
<details id="more"><summary>Additional technical details (optional)</summary><div className="form-row">
<div className="form-group "><label htmlFor="load">Connected load</label><input type="text" id="load" name="Connected Load" /><small className="error" id="load-error"></small></div>
<div className="form-group "><label htmlFor="transformer">Transformer rating</label><input type="text" id="transformer" name="Transformer Rating" /><small className="error" id="transformer-error"></small></div>
<div className="form-group "><label htmlFor="dg">DG rating</label><input type="text" id="dg" name="DG Rating" /><small className="error" id="dg-error"></small></div>
<div className="form-group "><label htmlFor="fault">Fault level</label><input type="text" id="fault" name="Fault Level" placeholder="e.g. 50 kA" /><small className="error" id="fault-error"></small></div>
<div className="form-group "><label htmlFor="pf">Power factor target</label><input type="text" id="pf" name="Power Factor Target" /><small className="error" id="pf-error"></small></div>
<div className="form-group "><label htmlFor="coupler">Bus-coupler required?</label><select id="coupler" name="Bus Coupler"><option value="">— Select —</option><option>Yes</option><option>No</option><option>Not Sure</option></select><small className="error" id="coupler-error"></small></div>
</div>
<div className="form-group "><label htmlFor="motors">Motor list / load schedule</label><textarea id='motors' name='Motor List or Load Schedule' rows={3}></textarea><small className="error" id="motors-error"></small></div>
<div className="form-group "><label htmlFor="site">Known site constraints</label><textarea id='site' name='Site Constraints' rows={3}></textarea><small className="error" id="site-error"></small></div>
</details></fieldset>
<fieldset><legend>C. Required Engineering Drawings</legend><div className="choices" role="radiogroup" aria-label="Required drawings"><label className="choice"><input type="radio" name="Drawings Required" value="SLD + GA Drawing" /> SLD + GA Drawing</label><label className="choice"><input type="radio" name="Drawings Required" value="SLD + GA + BOM" /> SLD + GA + BOM</label><label className="choice"><input type="radio" name="Drawings Required" value="Complete Electrical Design Package" /> Complete Electrical Design Package</label><label className="choice"><input type="radio" name="Drawings Required" value="Control Wiring Diagram" /> Control Wiring Diagram</label><label className="choice"><input type="radio" name="Drawings Required" value="Not Sure – Recommend Me" defaultChecked /> Not Sure – Recommend Me</label></div>
<p className="hint">SLD = Single Line Diagram · GA = General Arrangement · BOM = Bill of Materials</p></fieldset>
<fieldset id="upload"><legend>D. Upload Your Existing Drawing (optional)</legend>
<p>Have an existing SLD, PDF, AutoCAD drawing or panel photo? Attach it and tell us what you need.</p>
<div className="choices" role="radiogroup" aria-label="Your requirement"><span className="choices-title">Your requirement</span><label className="choice"><input type="radio" name="Requirement" value="New Panel Design" defaultChecked /> New Panel Design</label><label className="choice"><input type="radio" name="Requirement" value="Existing Panel Modification" /> Existing Panel Modification</label><label className="choice"><input type="radio" name="Requirement" value="Panel Capacity Upgradation" /> Panel Capacity Upgradation</label><label className="choice"><input type="radio" name="Requirement" value="Panel Cost Optimization" /> Panel Cost Optimization</label><label className="choice"><input type="radio" name="Requirement" value="Electrical Drawing Correction" /> Electrical Drawing Correction</label></div>
<label htmlFor="filePicker" className="drop">Choose files</label><input type="file" id="filePicker" className="sr-only" multiple accept=".pdf,.jpg,.jpeg,.png,.dwg,.dxf,.xls,.xlsx" />
<small className="hint">PDF, JPG, PNG, DWG, DXF, XLS, XLSX. Up to 5 files, 10 MB in total.</small>
<ul id="fileList"></ul><small className="error" id="filePicker-error" role="alert"></small><div id="fileSlots" className="hidden"></div></fieldset>
<fieldset><legend>E. Customer Details</legend><div className="form-row">
<div className="form-group"><label htmlFor="gst">Company GST No</label><input type="text" id="gst" name="GST No" defaultValue={visitor.gst} readOnly /></div>
<div className="form-group "><label htmlFor="cname">Your Name <span aria-hidden="true">*</span></label><input type="text" id="cname" name="name" required autoComplete="name" /><small className="error" id="cname-error"></small></div>
<div className="form-group "><label htmlFor="company">Company Name</label><input type="text" id="company" name="Company" autoComplete="organization" /><small className="error" id="company-error"></small></div>
<div className="form-group "><label htmlFor="mobile">Mobile Number <span aria-hidden="true">*</span></label><input type="tel" id="mobile" name="Mobile" defaultValue={visitor.mobile} readOnly required autoComplete="tel" placeholder="+91 98765 43210" /><small className="error" id="mobile-error"></small></div>
<div className="form-group "><label htmlFor="email">Email Address</label><input type="email" id="email" name="email" defaultValue={visitor.email} readOnly autoComplete="email" /><small className="error" id="email-error"></small></div>
<div className="form-group "><label htmlFor="location">City / State</label><input type="text" id="location" name="Location" /><small className="error" id="location-error"></small></div>
</div><div className="form-group "><label htmlFor="notes">Additional requirements / existing panel details</label><textarea id='notes' name='Additional Requirements' rows={4}></textarea><small className="error" id="notes-error"></small></div></fieldset>
<button type="submit" className="btn btn-blue btn-full" disabled={busy}>{busy ? 'Sending…' : 'Submit Request'}</button>
<p className="error" role="alert">{message}</p>
<p className="privacy">Your details and files are stored by VM Power Systems and used only to respond to your enquiry.</p>

</form>
  );
}
