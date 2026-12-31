(() => {
  const form = document.getElementById('designForm');
  const $ = id => document.getElementById(id);
  const MAX_BYTES = 10 * 1024 * 1024, MAX_FILES = 5;
  const TYPES = /\.(pdf|jpe?g|png|dwg|dxf|xlsx?)$/i;
  let files = [];
  // write units the standard way, however the customer typed them (500 KVA -> 500 kVA)
  const UNITS = { kva: 'kVA', mva: 'MVA', kw: 'kW', mw: 'MW', kv: 'kV', ka: 'kA', hp: 'HP', v: 'V', a: 'A', amp: 'A', amps: 'A', ampere: 'A', amperes: 'A' };
  const tidyUnits = text => text.replace(/(\d)\s*(kva|mva|kw|mw|kv|ka|hp|amperes?|amps?|a|v)(?![a-z])/gi,
    (m, digit, unit) => `${digit} ${UNITS[unit.toLowerCase()]}`);
  const unitFields = ['capacity', 'voltageOther', 'load', 'transformer', 'dg', 'fault'].map($);
  unitFields.forEach(el => el.addEventListener('blur', () => { el.value = tidyUnits(el.value); }));
  form.noValidate = true;

  function toggleOther(select, box) {
    const on = $(select).value === 'Other';
    $(box).closest('.form-group').classList.toggle('hidden', !on);
    $(box).disabled = !on;
  }
  const others = [['panelType', 'panelOther'], ['voltage', 'voltageOther'], ['application', 'applicationOther']];
  function syncOthers() { others.forEach(([s, b]) => toggleOther(s, b)); }

  function syncBreakers() {
    const v = $('voltage').value, hv = /kV/.test(v), lv = / V$/.test(v);
    form.querySelectorAll('[name="Incoming Breaker"]').forEach(r => {
      r.disabled = (hv && /^(ACB|MCCB)$/.test(r.value)) || (lv && r.value === 'VCB');
      if (r.disabled) r.checked = false;
      r.parentElement.classList.toggle('off', r.disabled);
    });
  }

  function syncPanel() {
    const type = $('panelType').value;
    document.querySelectorAll('.panel-card').forEach(c => c.setAttribute('aria-pressed', String(c.dataset.panel === type)));
    // open the extra details when they matter for this panel type
    if (/APFC|AMF|DG|MCC|VFD/.test(type)) $('more').open = true;
    syncOthers();
  }

  document.querySelectorAll('.panel-card').forEach(card => card.addEventListener('click', () => {
    $('panelType').value = card.dataset.panel;
    syncPanel();
    showError($('panelType'), '');
    $('request').scrollIntoView({ behavior: 'smooth' });
    $('panelType').focus({ preventScroll: true });
  }));
  $('panelType').addEventListener('change', syncPanel);
  $('voltage').addEventListener('change', () => { syncOthers(); syncBreakers(); });
  $('application').addEventListener('change', syncOthers);

  function showError(el, message) {
    $(el.id + '-error').textContent = message;
    el.setAttribute('aria-invalid', String(Boolean(message)));
    el.setAttribute('aria-describedby', el.id + '-error');
  }
  function check(el) {
    const v = el.value.trim();
    let message = '';
    if (el.required && !v) message = 'This field is required.';
    else if (el.id === 'mobile' && v) {
      const n = v.replace(/[\s()-]/g, '');
      if (!/^((\+91|0)?[6-9]\d{9}|\+(?!91)[1-9]\d{7,14})$/.test(n)) message = 'Enter a valid mobile number, e.g. +91 98765 43210.';
    } else if (el.validity.badInput || !el.validity.valid) message = 'Please check this value.';
    showError(el, message);
    return !message;
  }
  const checked = ['panelType', 'cname', 'mobile', 'email', 'feeders'].map($);
  checked.forEach(el => el.addEventListener('blur', () => check(el)));

  function drawFiles() {
    $('fileList').replaceChildren(...files.map((f, i) => {
      const li = document.createElement('li'), name = document.createElement('span'), b = document.createElement('button');
      name.textContent = `${f.name} (${(f.size / 1048576).toFixed(2)} MB)`;
      b.type = 'button'; b.textContent = 'Remove'; b.setAttribute('aria-label', 'Remove ' + f.name);
      b.onclick = () => { files.splice(i, 1); $('filePicker-error').textContent = ''; drawFiles(); };
      li.append(name, b);
      return li;
    }));
  }
  $('filePicker').addEventListener('change', e => {
    const problems = [];
    for (const f of e.target.files) {
      const total = files.reduce((s, x) => s + x.size, 0);
      if (!TYPES.test(f.name)) problems.push(`${f.name}: file type not accepted.`);
      else if (files.length >= MAX_FILES) problems.push(`${f.name}: limit is ${MAX_FILES} files.`);
      else if (total + f.size > MAX_BYTES) problems.push(`${f.name}: total would exceed 10 MB.`);
      else files.push(f);
    }
    $('filePicker-error').textContent = problems.join(' ');
    e.target.value = '';
    drawFiles();
  });

  form.addEventListener('submit', e => {
    const bad = checked.filter(el => !check(el));
    if (bad.length) { e.preventDefault(); bad[0].focus(); return; }
    unitFields.forEach(el => { el.value = tidyUnits(el.value); });
    // FormSubmit needs one file input per attachment
    $('fileSlots').replaceChildren(...files.map((f, i) => {
      const input = document.createElement('input'), dt = new DataTransfer();
      dt.items.add(f);
      input.type = 'file'; input.name = 'attachment_' + (i + 1); input.files = dt.files;
      return input;
    }));
    const btn = form.querySelector('[type=submit]');
    btn.disabled = true; btn.textContent = 'Sending…';
  });
  window.addEventListener('pageshow', () => {
    const btn = form.querySelector('[type=submit]');
    btn.disabled = false; btn.textContent = 'Submit Request';
    syncPanel(); syncBreakers();
  });
})();
