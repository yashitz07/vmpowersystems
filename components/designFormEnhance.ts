import { MAX_BYTES, MAX_FILES, TYPES } from '@/lib/limits';

const UNITS: Record<string, string> = { kva: 'kVA', mva: 'MVA', kw: 'kW', mw: 'MW', kv: 'kV', ka: 'kA', hp: 'HP', v: 'V', a: 'A', amp: 'A', amps: 'A', ampere: 'A', amperes: 'A' };
const tidyUnits = (text: string) => text.replace(/(\d)\s*(kva|mva|kw|mw|kv|ka|hp|amperes?|amps?|a|v)(?![a-z])/gi,
  (_m, digit: string, unit: string) => `${digit} ${UNITS[unit.toLowerCase()]}`);

// card selection, conditional fields, unit tidying and the file list
export function setupDesignForm(form: HTMLFormElement, files: File[]) {
  const ctl = new AbortController();
  const { signal } = ctl;
  const $ = <T extends HTMLElement = HTMLInputElement>(id: string) => document.getElementById(id) as unknown as T;

  function syncOthers() {
    for (const [select, box] of [['panelType', 'panelOther'], ['voltage', 'voltageOther'], ['application', 'applicationOther']]) {
      const on = $<HTMLSelectElement>(select).value === 'Other';
      $(box).closest('.form-group')!.classList.toggle('hidden', !on);
      $(box).disabled = !on;
    }
  }
  function syncBreakers() {
    const v = $<HTMLSelectElement>('voltage').value, hv = /kV/.test(v), lv = / V$/.test(v);
    form.querySelectorAll<HTMLInputElement>('[name="Incoming Breaker"]').forEach(r => {
      r.disabled = (hv && /^(ACB|MCCB)$/.test(r.value)) || (lv && r.value === 'VCB');
      if (r.disabled) r.checked = false;
      r.parentElement!.classList.toggle('off', r.disabled);
    });
  }
  const cards = document.querySelectorAll<HTMLElement>('.panel-card');
  function syncPanel() {
    const type = $<HTMLSelectElement>('panelType').value;
    cards.forEach(c => c.setAttribute('aria-pressed', String(c.dataset.panel === type)));
    if (/APFC|AMF|DG|MCC|VFD/.test(type)) $<HTMLDetailsElement>('more').open = true;
    syncOthers();
  }
  cards.forEach(card => card.addEventListener('click', () => {
    $<HTMLSelectElement>('panelType').value = card.dataset.panel!;
    syncPanel();
    $('request').scrollIntoView({ behavior: 'smooth' });
  }, { signal }));
  $('panelType').addEventListener('change', syncPanel, { signal });
  $('voltage').addEventListener('change', () => { syncOthers(); syncBreakers(); }, { signal });
  $('application').addEventListener('change', syncOthers, { signal });
  for (const id of ['capacity', 'voltageOther', 'load', 'transformer', 'dg', 'fault']) {
    const el = $(id);
    el.addEventListener('blur', () => { el.value = tidyUnits(el.value); }, { signal });
  }

  const problem = $<HTMLElement>('filePicker-error');
  function draw() {
    $<HTMLElement>('fileList').replaceChildren(...files.map((f, i) => {
      const li = document.createElement('li'), name = document.createElement('span'), b = document.createElement('button');
      name.textContent = `${f.name} (${(f.size / 1048576).toFixed(2)} MB)`;
      b.type = 'button'; b.textContent = 'Remove'; b.setAttribute('aria-label', 'Remove ' + f.name);
      b.onclick = () => { files.splice(i, 1); problem.textContent = ''; draw(); };
      li.append(name, b);
      return li;
    }));
  }
  $('filePicker').addEventListener('change', e => {
    const input = e.target as HTMLInputElement, problems: string[] = [];
    for (const f of Array.from(input.files ?? [])) {
      const total = files.reduce((s, x) => s + x.size, 0);
      if (!TYPES.test(f.name)) problems.push(`${f.name}: file type not accepted.`);
      else if (files.length >= MAX_FILES) problems.push(`${f.name}: limit is ${MAX_FILES} files.`);
      else if (total + f.size > MAX_BYTES) problems.push(`${f.name}: total would exceed 10 MB.`);
      else files.push(f);
    }
    problem.textContent = problems.join(' ');
    input.value = '';
    draw();
  }, { signal });
  syncPanel(); syncBreakers(); draw();
  return () => ctl.abort();
}
