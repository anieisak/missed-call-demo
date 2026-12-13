const el = (id) => document.getElementById(id);
const phone = () => el('phone-screen');

function nowLabel() {
  return new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
}

function logLine(text) {
  const line = document.createElement('div');
  line.className = 'log-line';
  line.innerHTML = `<span class="log-time">${nowLabel()}</span>${text}`;
  el('log-body').appendChild(line);
  el('log-body').scrollTop = el('log-body').scrollHeight;
}

function setPhone(state, html) {
  const p = phone();
  p.className = `phone-screen ${state}`;
  p.innerHTML = html;
}

function idlePhone() {
  setPhone('', `
    <div class="phone-idle">
      <div class="phone-time">09:14</div>
      <div class="muted small">Riverside Plumbing — business line</div>
    </div>
  `);
}

function addLeadRow() {
  const tbody = el('dv-leads-tbody');
  if (tbody.dataset.empty !== 'false') { tbody.innerHTML = ''; tbody.dataset.empty = 'false'; }
  const row = document.createElement('tr');
  row.id = 'demo-lead-row';
  row.className = 'row-in';
  row.innerHTML = `<td>+44 7700 900 021</td><td id="demo-lead-need">—</td><td><span class="badge badge-new">new</span></td>`;
  tbody.prepend(row);
}

function updateLeadRow(need, status) {
  const row = el('demo-lead-row');
  if (!row) return;
  if (need) el('demo-lead-need').textContent = need;
  row.children[2].innerHTML = `<span class="badge badge-${status}">${status}</span>`;
}

function addAppointmentRow() {
  const tbody = el('dv-appt-tbody');
  tbody.innerHTML = `<tr class="row-in"><td>Thu 09:30</td><td>Jane Smith</td><td><span class="badge badge-booked">booked</span></td></tr>`;
}

function tick(id, value) {
  el(id).textContent = value;
}

const STEPS = [
  { delay: 400, run: () => {
    setPhone('ringing', `<div class="phone-caller">Incoming call</div><div class="muted small">+44 7700 900 021</div>`);
    logLine('📞 Incoming call from +44 7700 900 021');
  }},
  { delay: 2200, run: () => {
    setPhone('missed', `<div class="phone-caller">Missed call</div><div class="muted small">+44 7700 900 021</div>`);
    logLine('☎️ No answer after 20s — call marked <b>no-answer</b>');
  }},
  { delay: 1400, run: () => {
    setPhone('texting', `<div class="phone-caller">Sending text-back…</div><div class="phone-sms-bubble">Sorry we missed your call — this is Riverside Plumbing. We'll ring you back shortly. If it's urgent, reply here with a quick note.</div>`);
    logLine('💬 Auto text-back sent — instant, no human involved');
    tick('dv-texts', '1');
  }},
  { delay: 1800, run: () => {
    logLine('✅ Lead created');
    addLeadRow();
    tick('dv-leads', '1');
  }},
  { delay: 1800, run: () => {
    setPhone('texting', `<div class="phone-caller">Customer replied</div><div class="phone-sms-bubble">Hi, it's Jane Smith. Leaking pipe under the kitchen sink, OX1 postcode</div>`);
    logLine('💬 Customer replied with job details');
    updateLeadRow('Leaking pipe, OX1', 'contacted');
  }},
  { delay: 1800, run: () => {
    idlePhone();
    logLine('🧭 Checking travel time to nearby jobs…');
  }},
  { delay: 1400, run: () => {
    logLine('🗓️ Slot found: <b>Thu 09:30</b> — 30 min travel from the previous job, fits');
  }},
  { delay: 1400, run: () => {
    logLine('✅ Appointment confirmed with Jane Smith');
    addAppointmentRow();
    updateLeadRow(null, 'booked');
    tick('dv-upcoming', '1');
  }},
  { delay: 1600, run: () => {
    logLine('⏰ Reminder queued — sends automatically 1 hour before');
    tick('dv-texts', '2');
  }},
  { delay: 1400, run: () => {
    logLine('🎉 Zero missed opportunities. Fully automated, start to finish.');
  }},
];

let running = false;

async function runDemo() {
  if (running) return;
  running = true;
  el('run-btn').disabled = true;
  el('run-btn').textContent = 'Running…';

  el('log-body').innerHTML = '';
  el('dv-leads-tbody').innerHTML = '<tr><td colspan="3" class="muted small">Waiting for a call…</td></tr>';
  el('dv-leads-tbody').dataset.empty = 'true';
  el('dv-appt-tbody').innerHTML = '<tr><td colspan="3" class="muted small">Nothing booked yet</td></tr>';
  tick('dv-leads', '0');
  tick('dv-texts', '0');
  tick('dv-upcoming', '0');
  idlePhone();

  for (const step of STEPS) {
    await new Promise((r) => setTimeout(r, step.delay));
    step.run();
  }

  running = false;
  el('run-btn').disabled = false;
  el('run-btn').textContent = '▶ Replay demo';
}

el('run-btn').addEventListener('click', runDemo);

// Auto-play once on load so a prospect sees it working immediately,
// unless the visitor has asked the OS to reduce motion.
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  setTimeout(runDemo, 600);
}

// ---------------- Pricing ----------------

const PLANS = {
  starter: { label: 'Starter', price_label: '£300/mo', tagline: 'Stop losing jobs to missed calls.',
    features: ['Missed-call capture & instant text-back', 'Lead inbox & CSV export', '1 phone number'] },
  growth: { label: 'Growth', price_label: '£600/mo', tagline: 'Everything in Starter, plus hands-off booking.',
    features: ['Everything in Starter', 'Smart booking with travel-time-aware scheduling', 'Google Calendar sync', 'Automated 24h / 1h reminders'] },
  full: { label: 'Full', price_label: '£1,200/mo', tagline: 'For multi-engineer or multi-location trade businesses.',
    features: ['Everything in Growth', 'Up to 5 phone numbers (per engineer or per location)', 'Priority support'] },
};

el('pricing-grid').innerHTML = ['starter', 'growth', 'full'].map((key) => {
  const p = PLANS[key];
  return `
    <div class="pricing-card ${key === 'growth' ? 'featured' : ''}">
      <span class="plan-name">${p.label}</span>
      <span class="plan-price">${p.price_label}</span>
      <p class="plan-tagline">${p.tagline}</p>
      <ul class="plan-feature-list">${p.features.map((f) => `<li>${f}</li>`).join('')}</ul>
    </div>
  `;
}).join('');
