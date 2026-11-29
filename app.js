// Gym Log: calories, weekly plan and lifting log. All data lives in this browser's localStorage.

const KEY = 'gymlog.v1';
const MUSCLES = ['Chest', 'Back', 'Shoulders', 'Arms', 'Legs', 'Core', 'Cardio', 'Other'];
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

const DEFAULT_EXERCISES = [
  ['Bench press', 'Chest'], ['Incline bench press', 'Chest'], ['Dumbbell bench press', 'Chest'],
  ['Incline dumbbell press', 'Chest'], ['Chest fly', 'Chest'], ['Push-up', 'Chest'], ['Dip', 'Chest'],
  ['Deadlift', 'Back'], ['Barbell row', 'Back'], ['Dumbbell row', 'Back'], ['Pull-up', 'Back'],
  ['Chin-up', 'Back'], ['Lat pulldown', 'Back'], ['Seated cable row', 'Back'], ['T-bar row', 'Back'],
  ['Overhead press', 'Shoulders'], ['Dumbbell shoulder press', 'Shoulders'], ['Lateral raise', 'Shoulders'],
  ['Face pull', 'Shoulders'], ['Rear delt fly', 'Shoulders'], ['Shrug', 'Shoulders'],
  ['Barbell curl', 'Arms'], ['Dumbbell curl', 'Arms'], ['Hammer curl', 'Arms'], ['Preacher curl', 'Arms'],
  ['Triceps pushdown', 'Arms'], ['Skull crusher', 'Arms'], ['Overhead triceps extension', 'Arms'],
  ['Squat', 'Legs'], ['Front squat', 'Legs'], ['Leg press', 'Legs'], ['Romanian deadlift', 'Legs'],
  ['Bulgarian split squat', 'Legs'], ['Lunge', 'Legs'], ['Leg extension', 'Legs'], ['Leg curl', 'Legs'],
  ['Hip thrust', 'Legs'], ['Calf raise', 'Legs'], ['Hack squat', 'Legs'],
  ['Plank', 'Core'], ['Hanging leg raise', 'Core'], ['Cable crunch', 'Core'], ['Ab wheel', 'Core'],
];

const STARTERS = {
  ppl: {
    label: 'Push / Pull / Legs',
    routines: [
      ['Push', [['Bench press', 3, 8], ['Overhead press', 3, 8], ['Incline dumbbell press', 3, 10], ['Lateral raise', 3, 12], ['Triceps pushdown', 3, 12]]],
      ['Pull', [['Deadlift', 3, 5], ['Pull-up', 3, 8], ['Barbell row', 3, 8], ['Face pull', 3, 15], ['Barbell curl', 3, 10]]],
      ['Legs', [['Squat', 3, 5], ['Romanian deadlift', 3, 8], ['Leg press', 3, 10], ['Leg curl', 3, 12], ['Calf raise', 3, 15]]],
    ],
    week: [0, null, 1, null, 2, null, null],
  },
  ul: {
    label: 'Upper / Lower',
    routines: [
      ['Upper', [['Bench press', 3, 8], ['Barbell row', 3, 8], ['Overhead press', 3, 10], ['Lat pulldown', 3, 10], ['Barbell curl', 2, 12], ['Triceps pushdown', 2, 12]]],
      ['Lower', [['Squat', 3, 6], ['Romanian deadlift', 3, 8], ['Leg press', 3, 10], ['Leg curl', 3, 12], ['Calf raise', 3, 15]]],
    ],
    week: [0, 1, null, 0, 1, null, null],
  },
  full: {
    label: 'Full body',
    routines: [
      ['Full body', [['Squat', 3, 6], ['Bench press', 3, 8], ['Barbell row', 3, 8], ['Overhead press', 2, 10], ['Romanian deadlift', 2, 10], ['Plank', 3, 30]]],
    ],
    week: [0, null, 0, null, 0, null, null],
  },
};

// ---------- helpers ----------
const $ = (sel, root = document) => root.querySelector(sel);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const num = (v) => { const n = parseFloat(String(v ?? '').replace(',', '.')); return Number.isFinite(n) ? n : 0; };
const fmt = (n) => (Math.round(n * 10) / 10).toLocaleString('en-GB', { maximumFractionDigits: 1 });
const kc = (n) => Math.round(n).toLocaleString('en-GB');
const pad2 = (n) => String(n).padStart(2, '0');
const dateStr = (d = new Date()) => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
const toDate = (s) => new Date(s + 'T12:00:00');
const prettyDate = (s, opts = { weekday: 'short', day: 'numeric', month: 'short' }) => toDate(s).toLocaleDateString('en-GB', opts);
const shortDate = (s) => prettyDate(s, { day: 'numeric', month: 'short' });
const weekdayIndex = (d = new Date()) => (d.getDay() + 6) % 7;
const clock = (secs) => `${Math.floor(secs / 60)}:${pad2(Math.floor(secs % 60))}`;
const e1rm = (w, r) => (r <= 1 ? w : w * (1 + r / 30));

// ---------- state ----------
function blank() {
  return {
    v: 1,
    settings: { kcal: 2500, protein: 150, rest: 90, unit: 'kg' },
    foods: [],
    foodLog: {},
    exercises: DEFAULT_EXERCISES.map(([name, muscle]) => ({ id: 'ex-' + slug(name), name, muscle })),
    routines: [],
    plan: [null, null, null, null, null, null, null],
    workouts: [],
    active: null,
    bodyweight: [],
  };
}
function normalise(p) {
  const b = blank();
  if (!p || typeof p !== 'object') return b;
  return {
    ...b,
    ...p,
    settings: { ...b.settings, ...(p.settings || {}) },
    foods: Array.isArray(p.foods) ? p.foods : [],
    foodLog: p.foodLog && typeof p.foodLog === 'object' ? p.foodLog : {},
    exercises: Array.isArray(p.exercises) && p.exercises.length ? p.exercises : b.exercises,
    routines: Array.isArray(p.routines) ? p.routines : [],
    plan: Array.isArray(p.plan) && p.plan.length === 7 ? p.plan : b.plan,
    workouts: Array.isArray(p.workouts) ? p.workouts : [],
    bodyweight: Array.isArray(p.bodyweight) ? p.bodyweight : [],
  };
}
function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return normalise(JSON.parse(raw));
  } catch (e) { /* fall through to a blank state */ }
  return blank();
}
let S = load();
function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(S));
  } catch (e) {
    toast('Could not save: storage is full or blocked');
  }
}

// ---------- ui state (not saved) ----------
let tab = 'today';
let foodDate = dateStr();
let recEx = null;
let pickerCb = null;
let pendingFood = null;
let offResults = [];
let editRoutineId = null;
let restEnd = 0;
const charts = new Map();

// ---------- lookups ----------
const exById = (id) => S.exercises.find((e) => e.id === id);
const exName = (id) => exById(id)?.name || 'Unknown exercise';
const unit = () => S.settings.unit;
const sortedWorkouts = () => [...S.workouts].sort((a, b) => a.start - b.start);

function dayTotals(date) {
  const t = { kcal: 0, p: 0, c: 0, f: 0 };
  for (const e of S.foodLog[date] || []) { t.kcal += e.kcal; t.p += e.p; t.c += e.c; t.f += e.f; }
  return t;
}
function lastSets(exId) {
  const ws = sortedWorkouts();
  for (let i = ws.length - 1; i >= 0; i--) {
    const entry = ws[i].entries.find((e) => e.exId === exId);
    if (entry && entry.sets.length) return { sets: entry.sets, date: ws[i].date };
  }
  return null;
}
function bests(exId, workouts = S.workouts) {
  const b = { weight: 0, e1: 0, reps: 0, sessions: 0 };
  for (const w of workouts) {
    const entry = w.entries.find((e) => e.exId === exId);
    if (!entry) continue;
    b.sessions++;
    for (const s of entry.sets) {
      if (s.w > b.weight) b.weight = s.w;
      const e = e1rm(s.w, s.r);
      if (e > b.e1) b.e1 = e;
      if (s.r > b.reps) b.reps = s.r;
    }
  }
  return b;
}
const setsText = (sets) => sets.map((s) => (s.w ? `${fmt(s.w)} × ${s.r}` : `${s.r} reps`)).join(', ');
const workoutVolume = (w) => w.entries.reduce((sum, e) => sum + e.sets.reduce((a, s) => a + s.w * s.r, 0), 0);
const workoutSetCount = (w) => w.entries.reduce((sum, e) => sum + e.sets.length, 0);

// ---------- shared bits ----------
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.hidden = false;
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => { t.hidden = true; }, 2600);
}
function meter(label, value, target, suffix, bare = false) {
  const pct = target > 0 ? Math.min(100, (value / target) * 100) : 0;
  const over = target > 0 && value > target;
  const right = over ? `${kc(value - target)}${suffix} over` : `${kc(Math.max(0, target - value))}${suffix} left`;
  return `<div>
    <div class="meter-label"><span>${esc(label)}${bare ? '' : ` <b>${kc(value)}</b> / ${kc(target)}${suffix}`}</span><span>${over ? '▲ ' : ''}${right}</span></div>
    <div class="meter${over ? ' over' : ''}" role="img" aria-label="${esc(label)}: ${kc(value)} of ${kc(target)}${suffix}"><div class="meter-fill" style="width:${pct.toFixed(1)}%"></div></div>
  </div>`;
}
function sheetHead(title) {
  return `<div class="sheet-head"><h2>${esc(title)}</h2><button class="x-btn" data-action="close-sheet" aria-label="Close">×</button></div>`;
}
function openSheet(html) {
  $('#sheetBody').innerHTML = html;
  const d = $('#sheet');
  if (!d.open) d.showModal();
  d.scrollTop = 0;
}
function closeSheet() {
  const d = $('#sheet');
  if (d.open) d.close();
  pickerCb = null;
  editRoutineId = null;
  render();
}

// ---------- chart ----------
function chartWidth() {
  return Math.max(240, Math.min(document.documentElement.clientWidth, 640) - 66);
}
function lineChart(id, pts, unitLabel) {
  const W = chartWidth(), H = 170, L = 38, R = 48, T = 14, B = 24;
  const ys = pts.map((p) => p.y);
  let lo = Math.min(...ys), hi = Math.max(...ys);
  if (lo === hi) { lo -= 1; hi += 1; }
  const span = hi - lo;
  const dLo = lo - span * 0.15, dHi = hi + span * 0.15;
  const t0 = pts[0].t, t1 = pts[pts.length - 1].t;
  const x = (p) => (t1 === t0 ? L + (W - L - R) / 2 : L + ((p.t - t0) / (t1 - t0)) * (W - L - R));
  const y = (v) => T + (1 - (v - dLo) / (dHi - dLo)) * (H - T - B);
  const ticks = [lo, (lo + hi) / 2, hi];
  const grid = ticks.map((v) => `<line class="gridline" x1="${L}" x2="${W - R}" y1="${y(v).toFixed(1)}" y2="${y(v).toFixed(1)}"/>
    <text class="axis-label" x="${L - 6}" y="${(y(v) + 4).toFixed(1)}" text-anchor="end">${fmt(v)}</text>`).join('');
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${x(p).toFixed(1)} ${y(p.y).toFixed(1)}`).join(' ');
  const last = pts[pts.length - 1];
  charts.set(id, { pts, x, y, W, H, T, B, unitLabel });
  return `<div class="chart" data-chart="${id}">
    <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Line chart, ${pts.length} points, latest ${fmt(last.y)} ${esc(unitLabel)}">
      ${grid}
      <text class="axis-label" x="${L}" y="${H - 6}" text-anchor="start">${esc(shortDate(pts[0].date))}</text>
      <text class="axis-label" x="${W - R}" y="${H - 6}" text-anchor="end">${esc(shortDate(last.date))}</text>
      <path class="line" d="${d}"/>
      <circle class="dot" cx="${x(last).toFixed(1)}" cy="${y(last.y).toFixed(1)}" r="4.5"/>
      <text class="end-label" x="${(x(last) + 8).toFixed(1)}" y="${(y(last.y) + 4).toFixed(1)}">${fmt(last.y)}</text>
      <g class="hover" visibility="hidden">
        <line class="cross" y1="${T}" y2="${H - B}"/>
        <circle class="dot" r="5"/>
      </g>
    </svg>
    <div class="tip" hidden></div>
  </div>`;
}
function chartHover(el, clientX) {
  const c = charts.get(el.dataset.chart);
  if (!c) return;
  const rect = el.getBoundingClientRect();
  const px = ((clientX - rect.left) / rect.width) * c.W;
  let best = c.pts[0];
  for (const p of c.pts) if (Math.abs(c.x(p) - px) < Math.abs(c.x(best) - px)) best = p;
  const g = $('.hover', el);
  g.setAttribute('visibility', 'visible');
  const cx = c.x(best), cy = c.y(best.y);
  $('.cross', g).setAttribute('x1', cx); $('.cross', g).setAttribute('x2', cx);
  $('circle', g).setAttribute('cx', cx); $('circle', g).setAttribute('cy', cy);
  const tip = $('.tip', el);
  tip.hidden = false;
  tip.innerHTML = `${esc(prettyDate(best.date))}: <b>${fmt(best.y)} ${esc(c.unitLabel)}</b>${best.note ? ' · ' + esc(best.note) : ''}`;
  const half = tip.offsetWidth / 2;
  const leftPx = (cx / c.W) * rect.width;
  tip.style.left = Math.max(half, Math.min(rect.width - half, leftPx)) + 'px';
}
function chartLeave(el) {
  $('.hover', el)?.setAttribute('visibility', 'hidden');
  const tip = $('.tip', el);
  if (tip) tip.hidden = true;
}

// ---------- views ----------
function viewToday() {
  const d = dateStr();
  const t = dayTotals(d);
  const rid = S.plan[weekdayIndex()];
  const routine = S.routines.find((r) => r.id === rid);
  const doneToday = S.workouts.filter((w) => w.date === d);
  const bw = [...S.bodyweight].sort((a, b) => a.date.localeCompare(b.date));
  const lastBw = bw[bw.length - 1];

  let workoutCard;
  if (S.active) {
    workoutCard = `<h3>${esc(S.active.name)} in progress</h3>
      <p class="muted small-text">${S.active.entries.length} exercises</p>
      <button class="btn block" data-action="tab" data-tab="workout">Continue workout</button>`;
  } else if (doneToday.length) {
    const w = doneToday[doneToday.length - 1];
    workoutCard = `<h3>${esc(w.name)} done ✓</h3>
      <p class="muted small-text">${workoutSetCount(w)} sets · ${kc(workoutVolume(w))} ${unit()} lifted</p>
      <button class="btn block subtle" data-action="wk-start">Start another workout</button>`;
  } else if (routine) {
    workoutCard = `<h3>${esc(routine.name)}</h3>
      <p class="muted small-text truncate">${esc(routine.items.map((i) => exName(i.exId)).join(', ') || 'No exercises yet')}</p>
      <button class="btn block" data-action="wk-start" data-id="${routine.id}">Start workout</button>`;
  } else {
    workoutCard = `<h3>${S.routines.length ? 'Rest day' : 'No plan yet'}</h3>
      <p class="muted small-text">${S.routines.length ? 'Nothing planned for today.' : 'Set up your week in the Plan tab.'}</p>
      <div class="btn-row"><button class="btn subtle" data-action="wk-start">Start empty workout</button>${S.routines.length ? '' : '<button class="btn" data-action="tab" data-tab="plan">Make a plan</button>'}</div>`;
  }

  return `
  <section class="card stack">
    <h2>Calories · ${esc(prettyDate(d))}</h2>
    <div class="hero">${kc(t.kcal)} <small>/ ${kc(S.settings.kcal)} kcal</small></div>
    ${meter('Calories', t.kcal, S.settings.kcal, ' kcal', true)}
    ${meter('Protein', t.p, S.settings.protein, ' g')}
    <button class="btn block" data-action="food-add" data-today="1">Add food</button>
  </section>
  <section class="card stack">
    <h2>Today's workout · ${DAYS[weekdayIndex()]}</h2>
    ${workoutCard}
  </section>
  <section class="card stack">
    <h2>Bodyweight</h2>
    <div class="row">
      <div class="grow">${lastBw ? `<b>${fmt(lastBw.kg)} ${unit()}</b> <span class="muted small-text">· ${esc(shortDate(lastBw.date))}</span>` : '<span class="muted">Not logged yet</span>'}</div>
    </div>
    <div class="row">
      <input type="text" inputmode="decimal" id="bwInput" placeholder="Today's weight (${unit()})" aria-label="Today's bodyweight">
      <button class="btn subtle" data-action="bw-save">Save</button>
    </div>
  </section>`;
}

function viewFood() {
  const t = dayTotals(foodDate);
  const entries = S.foodLog[foodDate] || [];
  const isToday = foodDate === dateStr();
  return `
  <section class="card stack">
    <div class="datenav">
      <button class="btn small ghost" data-action="food-day" data-step="-1" aria-label="Previous day">‹</button>
      <strong>${isToday ? 'Today' : esc(prettyDate(foodDate))}</strong>
      <button class="btn small ghost" data-action="food-day" data-step="1" aria-label="Next day" ${isToday ? 'disabled' : ''}>›</button>
    </div>
    ${meter('Calories', t.kcal, S.settings.kcal, ' kcal')}
    <div class="tiles">
      <div class="tile"><b>${fmt(t.p)} g</b><span>Protein</span></div>
      <div class="tile"><b>${fmt(t.c)} g</b><span>Carbs</span></div>
      <div class="tile"><b>${fmt(t.f)} g</b><span>Fat</span></div>
    </div>
    <button class="btn block" data-action="food-add">Add food</button>
  </section>
  <section class="card">
    <h2>Eaten</h2>
    ${entries.length ? `<div class="list">${entries.map((e) => `
      <div class="item">
        <div class="grow"><div class="truncate">${esc(e.name)}</div><div class="muted small-text">${esc(e.amount)} · ${fmt(e.p)} g protein</div></div>
        <div class="value">${kc(e.kcal)} kcal</div>
        <button class="x-btn" data-action="food-del" data-id="${e.id}" aria-label="Remove ${esc(e.name)}">×</button>
      </div>`).join('')}</div>` : '<p class="empty">Nothing logged for this day.</p>'}
  </section>`;
}

function viewWorkout() {
  if (S.active) return viewActive();
  const rid = S.plan[weekdayIndex()];
  const planned = S.routines.find((r) => r.id === rid);
  const others = S.routines.filter((r) => r.id !== rid);
  const past = sortedWorkouts().reverse().slice(0, 30);
  return `
  <section class="card stack">
    <h2>Start</h2>
    ${planned ? `<button class="btn block" data-action="wk-start" data-id="${planned.id}">Start ${esc(planned.name)} (today's plan)</button>` : ''}
    ${others.length ? `<div class="btn-row">${others.map((r) => `<button class="btn subtle" data-action="wk-start" data-id="${r.id}">${esc(r.name)}</button>`).join('')}</div>` : ''}
    <button class="btn block ghost" data-action="wk-start">Empty workout</button>
  </section>
  <section class="card">
    <h2>History</h2>
    ${past.length ? `<div class="list">${past.map((w) => `
      <button class="item" data-action="wk-view" data-id="${w.id}">
        <div class="grow"><div class="truncate"><b>${esc(w.name)}</b></div><div class="muted small-text">${esc(prettyDate(w.date))} · ${w.entries.length} exercises · ${workoutSetCount(w)} sets</div></div>
        <div class="value muted">${kc(workoutVolume(w))} ${unit()}</div>
      </button>`).join('')}</div>` : '<p class="empty">Your finished workouts will show here.</p>'}
  </section>`;
}

function viewActive() {
  const a = S.active;
  return `
  <section class="card stack">
    <div class="row">
      <div class="grow"><h3 class="truncate">${esc(a.name)}</h3><div class="muted small-text">Time <span class="timer" id="elapsed">${clock((Date.now() - a.start) / 1000)}</span></div></div>
      <button class="btn" data-action="wk-finish">Finish</button>
    </div>
  </section>
  ${a.entries.map((en, ei) => {
    const last = lastSets(en.exId);
    return `<section class="card">
      <div class="ex-head">
        <div><h3>${esc(exName(en.exId))}</h3>
          <div class="last">${last ? `Last: ${esc(setsText(last.sets))} · ${esc(shortDate(last.date))}` : 'First time logging this'}${en.target ? ` · target ${esc(en.target)} reps` : ''}</div>
        </div>
        <button class="x-btn" data-action="wk-del-ex" data-ei="${ei}" aria-label="Remove ${esc(exName(en.exId))}">×</button>
      </div>
      <div class="sets">
        <div class="set-row head"><span class="n">Set</span><span>${unit()}</span><span>Reps</span><span></span><span></span></div>
        ${en.sets.map((s, si) => `<div class="set-row${s.done ? ' done' : ''}">
          <span class="n">${si + 1}</span>
          <input type="text" inputmode="decimal" value="${esc(s.w)}" placeholder="${esc(s.pw)}" data-input="set" data-ei="${ei}" data-si="${si}" data-f="w" aria-label="Set ${si + 1} weight">
          <input type="text" inputmode="numeric" value="${esc(s.r)}" placeholder="${esc(s.pr)}" data-input="set" data-ei="${ei}" data-si="${si}" data-f="r" aria-label="Set ${si + 1} reps">
          <button class="tick" data-action="tick" data-ei="${ei}" data-si="${si}" aria-pressed="${s.done}" aria-label="Set ${si + 1} done">✓</button>
          <button class="x-btn" data-action="wk-del-set" data-ei="${ei}" data-si="${si}" aria-label="Remove set ${si + 1}">×</button>
        </div>`).join('')}
      </div>
      <button class="btn small ghost block" style="margin-top:10px" data-action="wk-add-set" data-ei="${ei}">+ Add set</button>
    </section>`;
  }).join('')}
  <section class="card stack">
    <button class="btn block subtle" data-action="wk-add-ex">+ Add exercise</button>
    <button class="btn block danger" data-action="wk-discard">Discard workout</button>
  </section>`;
}

function viewPlan() {
  const opts = (sel) => `<option value="">Rest</option>${S.routines.map((r) => `<option value="${r.id}" ${r.id === sel ? 'selected' : ''}>${esc(r.name)}</option>`).join('')}`;
  const today = weekdayIndex();
  return `
  <section class="card">
    <h2>Your week</h2>
    ${S.routines.length ? `<div class="list">${DAYS.map((day, i) => `
      <div class="item">
        <div class="grow">${i === today ? `<b>${day}</b> <span class="badge">today</span>` : day}</div>
        <div style="width:56%"><select data-change="plan-day" data-day="${i}" aria-label="${day} routine">${opts(S.plan[i])}</select></div>
      </div>`).join('')}</div>` : '<p class="empty">Create a routine first, then assign it to days.</p>'}
  </section>
  <section class="card stack">
    <h2>Routines</h2>
    ${S.routines.length ? `<div class="list">${S.routines.map((r) => `
      <button class="item" data-action="routine-edit" data-id="${r.id}">
        <div class="grow"><div><b>${esc(r.name)}</b></div><div class="muted small-text truncate">${esc(r.items.map((i) => `${exName(i.exId)} ${i.sets}×${i.reps}`).join(', ') || 'No exercises yet')}</div></div>
        <span class="muted">Edit</span>
      </button>`).join('')}</div>` : ''}
    <button class="btn block" data-action="routine-new">New routine</button>
    ${S.routines.length ? '' : `<p class="muted small-text">Or start from a template and edit it:</p>
      <div class="btn-row">${Object.entries(STARTERS).map(([k, s]) => `<button class="btn subtle small" data-action="starter" data-kind="${k}">${esc(s.label)}</button>`).join('')}</div>`}
  </section>`;
}

function viewRecords() {
  const ws = sortedWorkouts();
  const lastUsed = new Map();
  for (const w of ws) for (const e of w.entries) lastUsed.set(e.exId, w.start);
  const withHistory = [...lastUsed.entries()].sort((a, b) => b[1] - a[1]).map(([id]) => id);
  if (!recEx || !lastUsed.has(recEx)) recEx = withHistory[0] || null;

  let exCard = '<p class="empty">Finish a workout to see your records and progress here.</p>';
  if (recEx) {
    const b = bests(recEx);
    const weighted = b.weight > 0;
    const sessions = ws.filter((w) => w.entries.some((e) => e.exId === recEx)).map((w) => {
      const sets = w.entries.find((e) => e.exId === recEx).sets;
      const top = sets.reduce((m, s) => Math.max(m, weighted ? e1rm(s.w, s.r) : s.r), 0);
      return { t: w.start, date: w.date, y: Math.round(top * 10) / 10, sets };
    });
    const pts = sessions.map((s) => ({ t: s.t, date: s.date, y: s.y, note: setsText(s.sets) }));
    exCard = `
      <select data-change="rec-ex" aria-label="Exercise">${withHistory.map((id) => `<option value="${id}" ${id === recEx ? 'selected' : ''}>${esc(exName(id))}</option>`).join('')}</select>
      <div class="tiles">
        ${weighted ? `<div class="tile"><b>${fmt(b.weight)}</b><span>Best weight (${unit()})</span></div>
        <div class="tile"><b>${fmt(b.e1)}</b><span>Est. 1-rep max</span></div>` : `<div class="tile"><b>${b.reps}</b><span>Best reps</span></div>`}
        <div class="tile"><b>${b.sessions}</b><span>Sessions</span></div>
      </div>
      ${pts.length >= 2 ? `<div><div class="muted small-text" style="margin-bottom:4px">${weighted ? `Estimated 1-rep max per session (${unit()})` : 'Best reps per session'}</div>${lineChart('ex', pts, weighted ? unit() : 'reps')}</div>` : '<p class="muted small-text">Log this exercise once more to see a trend line.</p>'}
      <div class="list">${[...sessions].reverse().slice(0, 12).map((s) => `<div class="item"><div class="grow"><div class="small-text muted">${esc(prettyDate(s.date))}</div><div>${esc(setsText(s.sets))}</div></div></div>`).join('')}</div>`;
  }

  const bw = [...S.bodyweight].sort((a, b) => a.date.localeCompare(b.date));
  const bwPts = bw.map((x) => ({ t: toDate(x.date).getTime(), date: x.date, y: x.kg }));
  const days = [];
  for (let i = 0; i < 7; i++) { const d = new Date(); d.setDate(d.getDate() - i); days.push(dateStr(d)); }
  const logged = days.filter((d) => (S.foodLog[d] || []).length);
  const avg = (k) => (logged.length ? logged.reduce((s, d) => s + dayTotals(d)[k], 0) / logged.length : 0);

  return `
  <section class="card stack"><h2>Lifts</h2>${exCard}</section>
  <section class="card stack">
    <h2>Bodyweight</h2>
    ${bwPts.length >= 2 ? lineChart('bw', bwPts, unit()) : `<p class="muted small-text">${bwPts.length ? 'Log one more day to see a trend line.' : 'Log your weight on the Today tab.'}</p>`}
    ${bw.length ? `<div class="list">${[...bw].reverse().slice(0, 7).map((x) => `<div class="item"><div class="grow">${esc(prettyDate(x.date))}</div><div class="value">${fmt(x.kg)} ${unit()}</div><button class="x-btn" data-action="bw-del" data-date="${x.date}" aria-label="Remove entry">×</button></div>`).join('')}</div>` : ''}
  </section>
  <section class="card stack">
    <h2>Food · last 7 days</h2>
    ${logged.length ? `<div class="tiles">
      <div class="tile"><b>${kc(avg('kcal'))}</b><span>Avg kcal / day</span></div>
      <div class="tile"><b>${fmt(avg('p'))} g</b><span>Avg protein</span></div>
      <div class="tile"><b>${logged.length}/7</b><span>Days logged</span></div>
    </div><p class="muted small-text">Averages count only the days you logged food. Target: ${kc(S.settings.kcal)} kcal, ${kc(S.settings.protein)} g protein.</p>` : '<p class="muted small-text">No food logged in the last 7 days.</p>'}
  </section>`;
}

const VIEWS = { today: viewToday, food: viewFood, workout: viewWorkout, plan: viewPlan, records: viewRecords };
const TITLES = { today: 'Today', food: 'Food', workout: 'Workout', plan: 'Plan', records: 'Records' };

function render() {
  charts.clear();
  $('#title').textContent = TITLES[tab];
  $('#view').innerHTML = VIEWS[tab]();
  for (const b of document.querySelectorAll('.tabs button')) {
    if (b.dataset.tab === tab) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
  }
}

// ---------- sheets ----------
function foodListHtml(q) {
  const needle = q.trim().toLowerCase();
  const foods = [...S.foods].filter((f) => f.name.toLowerCase().includes(needle)).sort((a, b) => (b.used || 0) - (a.used || 0)).slice(0, 30);
  if (!foods.length) return `<p class="empty">${S.foods.length ? 'No saved food matches.' : 'Foods you add are saved here for one-tap logging.'}</p>`;
  return `<div class="list">${foods.map((f) => `<button class="item" data-action="food-pick" data-id="${f.id}">
    <div class="grow"><div class="truncate">${esc(f.name)}</div><div class="muted small-text">${kc(f.kcal)} kcal · ${fmt(f.p)} g protein per ${f.unit === '100g' ? '100 g' : 'serving'}</div></div><span class="muted">Add</span></button>`).join('')}</div>`;
}
function sheetFoodAdd() {
  offResults = [];
  openSheet(`${sheetHead('Add food')}
    <input type="search" id="foodQ" data-input="food-q" placeholder="Search food or type a barcode" autocomplete="off" aria-label="Search food">
    <div class="btn-row">
      <button class="btn subtle" data-action="food-online">Search online</button>
      <button class="btn subtle" data-action="food-quick">Quick add</button>
    </div>
    <div id="offResults"></div>
    <div class="section-title">My foods</div>
    <div id="foodList">${foodListHtml('')}</div>`);
}
function sheetFoodQty(food) {
  pendingFood = food;
  const per100 = food.unit === '100g';
  const start = per100 ? (food.serving || 100) : 1;
  openSheet(`${sheetHead(food.name)}
    <p class="muted small-text">${kc(food.kcal)} kcal · ${fmt(food.p)} g protein · ${fmt(food.c)} g carbs · ${fmt(food.f)} g fat per ${per100 ? '100 g' : 'serving'}</p>
    <label class="field">${per100 ? 'Amount in grams' : 'Number of servings'}
      <input type="text" inputmode="decimal" id="qty" data-input="qty" value="${start}">
    </label>
    <div class="hero" id="qtyKcal">${kc(food.kcal * (per100 ? start / 100 : start))} <small>kcal</small></div>
    <button class="btn block" data-action="food-log">Add to ${foodDate === dateStr() ? 'today' : esc(shortDate(foodDate))}</button>`);
}
function sheetQuickAdd() {
  const q = $('#foodQ')?.value || '';
  openSheet(`${sheetHead('Quick add')}
    <label class="field">Name<input type="text" id="qaName" value="${esc(/^\d+$/.test(q) ? '' : q)}" placeholder="e.g. Chicken and rice"></label>
    <div class="grid-2">
      <label class="field">Calories (kcal)<input type="text" inputmode="decimal" id="qaKcal"></label>
      <label class="field">Protein (g)<input type="text" inputmode="decimal" id="qaP"></label>
      <label class="field">Carbs (g)<input type="text" inputmode="decimal" id="qaC"></label>
      <label class="field">Fat (g)<input type="text" inputmode="decimal" id="qaF"></label>
    </div>
    <label class="check"><input type="checkbox" id="qaSave" checked> Save to my foods for next time</label>
    <button class="btn block" data-action="food-quick-save">Add</button>`);
}
function pickListHtml(q) {
  const needle = q.trim().toLowerCase();
  const list = S.exercises.filter((e) => e.name.toLowerCase().includes(needle)).sort((a, b) => a.name.localeCompare(b.name));
  const exact = S.exercises.some((e) => e.name.toLowerCase() === needle);
  return `${list.length ? `<div class="list">${list.map((e) => `<button class="item" data-action="pick" data-id="${e.id}"><div class="grow">${esc(e.name)}</div><span class="muted small-text">${esc(e.muscle)}</span></button>`).join('')}</div>` : '<p class="empty">No exercise matches.</p>'}
    ${needle && !exact ? `<div class="row"><select id="pickMuscle" aria-label="Muscle group" style="width:40%">${MUSCLES.map((m) => `<option ${m === 'Other' ? 'selected' : ''}>${m}</option>`).join('')}</select><button class="btn grow" data-action="pick-create">Create “${esc(q.trim())}”</button></div>` : ''}`;
}
function sheetPicker(cb) {
  pickerCb = cb;
  openSheet(`${sheetHead('Choose exercise')}
    <input type="search" id="pickQ" data-input="pick-q" placeholder="Search or type a new exercise" autocomplete="off" aria-label="Search exercises">
    <div id="pickList">${pickListHtml('')}</div>`);
}
function sheetRoutine(id) {
  editRoutineId = id;
  const r = S.routines.find((x) => x.id === id);
  if (!r) return closeSheet();
  openSheet(`${sheetHead('Edit routine')}
    <label class="field">Name<input type="text" id="rtName" data-input="rt-name" value="${esc(r.name)}"></label>
    ${r.items.length ? `<div class="list">${r.items.map((it, i) => `<div class="item" style="flex-wrap:wrap">
      <div class="grow" style="flex-basis:100%"><b>${esc(exName(it.exId))}</b></div>
      <label class="field" style="width:74px">Sets<input type="text" inputmode="numeric" value="${esc(it.sets)}" data-input="rt-sets" data-i="${i}"></label>
      <label class="field" style="width:74px">Reps<input type="text" inputmode="numeric" value="${esc(it.reps)}" data-input="rt-reps" data-i="${i}"></label>
      <span class="grow"></span>
      <button class="x-btn" data-action="rt-move" data-i="${i}" data-step="-1" aria-label="Move up" ${i === 0 ? 'disabled' : ''}>↑</button>
      <button class="x-btn" data-action="rt-move" data-i="${i}" data-step="1" aria-label="Move down" ${i === r.items.length - 1 ? 'disabled' : ''}>↓</button>
      <button class="x-btn" data-action="rt-remove" data-i="${i}" aria-label="Remove ${esc(exName(it.exId))}">×</button>
    </div>`).join('')}</div>` : '<p class="empty">No exercises yet.</p>'}
    <button class="btn block subtle" data-action="rt-add">+ Add exercise</button>
    <div class="btn-row"><button class="btn danger" data-action="rt-delete">Delete routine</button><button class="btn" data-action="close-sheet">Done</button></div>`);
}
function sheetWorkout(id) {
  const w = S.workouts.find((x) => x.id === id);
  if (!w) return;
  const mins = w.end ? Math.max(1, Math.round((w.end - w.start) / 60000)) : null;
  openSheet(`${sheetHead(w.name)}
    <p class="muted small-text">${esc(prettyDate(w.date))}${mins ? ` · ${mins} min` : ''} · ${workoutSetCount(w)} sets · ${kc(workoutVolume(w))} ${unit()} lifted</p>
    <div class="list">${w.entries.map((e) => `<div class="item"><div class="grow"><b>${esc(exName(e.exId))}</b><div class="muted small-text">${esc(setsText(e.sets))}</div></div></div>`).join('')}</div>
    <button class="btn block danger" data-action="wk-delete" data-id="${w.id}">Delete this workout</button>`);
}
function sheetSummary(w, prs) {
  openSheet(`${sheetHead('Workout saved')}
    <div class="tiles">
      <div class="tile"><b>${w.entries.length}</b><span>Exercises</span></div>
      <div class="tile"><b>${workoutSetCount(w)}</b><span>Sets</span></div>
      <div class="tile"><b>${kc(workoutVolume(w))}</b><span>${unit()} lifted</span></div>
    </div>
    ${prs.length ? `<div class="section-title">New records</div><div class="list">${prs.map((p) => `<div class="item"><div class="grow"><b>${esc(p.name)}</b><div class="pr small-text">★ ${esc(p.text)}</div></div></div>`).join('')}</div>` : '<p class="muted small-text">No new records this time. Consistency counts.</p>'}
    <button class="btn block" data-action="close-sheet">Done</button>`);
}
function sheetSettings() {
  const s = S.settings;
  openSheet(`${sheetHead('Settings')}
    <div class="section-title">Daily targets</div>
    <div class="grid-2">
      <label class="field">Calories (kcal)<input type="text" inputmode="numeric" value="${esc(s.kcal)}" data-input="setting" data-k="kcal"></label>
      <label class="field">Protein (g)<input type="text" inputmode="numeric" value="${esc(s.protein)}" data-input="setting" data-k="protein"></label>
    </div>
    <div class="section-title">Workout</div>
    <div class="grid-2">
      <label class="field">Rest timer (seconds)<input type="text" inputmode="numeric" value="${esc(s.rest)}" data-input="setting" data-k="rest"></label>
      <label class="field">Weight unit<select data-change="unit"><option value="kg" ${s.unit === 'kg' ? 'selected' : ''}>kg</option><option value="lb" ${s.unit === 'lb' ? 'selected' : ''}>lb</option></select></label>
    </div>
    <div class="section-title">Backup</div>
    <p class="muted small-text">Your data is stored only on this device. Export a backup now and then, and before changing phones.</p>
    <div class="btn-row"><button class="btn subtle" data-action="export">Export backup</button><button class="btn subtle" data-action="import">Import backup</button></div>
    ${S.foods.length ? `<div class="section-title">My foods</div><div class="list">${S.foods.map((f) => `<div class="item"><div class="grow truncate">${esc(f.name)}</div><button class="x-btn" data-action="food-forget" data-id="${f.id}" aria-label="Delete ${esc(f.name)}">×</button></div>`).join('')}</div>` : ''}
    <div class="section-title">Danger zone</div>
    <button class="btn block danger" data-action="erase">Erase all data</button>`);
}

// ---------- workout logic ----------
function newEntry(exId, nSets = 3, targetReps = '') {
  const last = lastSets(exId)?.sets || [];
  const sets = [];
  for (let i = 0; i < Math.max(1, nSets); i++) {
    const ref = last[i] || last[last.length - 1];
    sets.push({ w: '', r: '', done: false, pw: ref ? String(ref.w) : '', pr: ref ? String(ref.r) : String(targetReps || '') });
  }
  return { exId, target: String(targetReps || ''), sets };
}
function startWorkout(routineId) {
  if (S.active) { tab = 'workout'; return render(); }
  const r = S.routines.find((x) => x.id === routineId);
  S.active = {
    id: uid(), name: r ? r.name : 'Workout', routineId: r ? r.id : null, start: Date.now(),
    entries: r ? r.items.filter((it) => exById(it.exId)).map((it) => newEntry(it.exId, Math.round(num(it.sets)) || 3, it.reps)) : [],
  };
  save();
  tab = 'workout';
  render();
  window.scrollTo(0, 0);
}
function finishWorkout() {
  const a = S.active;
  const entries = a.entries
    .map((e) => ({ exId: e.exId, sets: e.sets.map((s) => ({ w: num(s.w), r: Math.round(num(s.r)) })).filter((s) => s.r > 0) }))
    .filter((e) => e.sets.length);
  if (!entries.length) {
    if (confirm('No sets were logged. Discard this workout?')) { S.active = null; save(); stopRest(); render(); }
    return;
  }
  const prs = [];
  for (const e of entries) {
    const before = bests(e.exId);
    const now = bests(e.exId, [{ entries: [e] }]);
    if (before.sessions === 0) continue;
    if (now.weight > before.weight) prs.push({ name: exName(e.exId), text: `Best weight: ${fmt(now.weight)} ${unit()} (was ${fmt(before.weight)})` });
    else if (now.weight > 0 && now.e1 > before.e1 + 0.05) prs.push({ name: exName(e.exId), text: `Best estimated 1-rep max: ${fmt(now.e1)} ${unit()} (was ${fmt(before.e1)})` });
    else if (now.weight === 0 && before.weight === 0 && now.reps > before.reps) prs.push({ name: exName(e.exId), text: `Most reps: ${now.reps} (was ${before.reps})` });
  }
  const w = { id: a.id, name: a.name, routineId: a.routineId, start: a.start, end: Date.now(), date: dateStr(new Date(a.start)), entries };
  S.workouts.push(w);
  S.active = null;
  save();
  stopRest();
  render();
  sheetSummary(w, prs);
}

// ---------- rest timer ----------
function startRest() {
  const secs = Math.round(num(S.settings.rest));
  if (secs <= 0) return;
  restEnd = Date.now() + secs * 1000;
  tickTimers();
}
function stopRest() { restEnd = 0; $('#restbar').hidden = true; }
function tickTimers() {
  const bar = $('#restbar');
  if (restEnd) {
    const left = (restEnd - Date.now()) / 1000;
    if (left <= 0) {
      stopRest();
      try { navigator.vibrate?.([200, 100, 200]); } catch (e) { /* vibration is optional */ }
      toast('Rest over. Next set.');
    } else {
      bar.hidden = false;
      $('#restTime').textContent = clock(Math.ceil(left));
    }
  }
  const el = $('#elapsed');
  if (el && S.active) el.textContent = clock((Date.now() - S.active.start) / 1000);
}
setInterval(tickTimers, 500);

// ---------- online food search (Open Food Facts) ----------
async function offSearch(q) {
  const fields = 'code,product_name,brands,nutriments,serving_quantity';
  const url = /^\d{8,14}$/.test(q)
    ? `https://world.openfoodfacts.org/api/v2/product/${q}.json?fields=${fields}`
    : `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(q)}&search_simple=1&action=process&json=1&page_size=20&fields=${fields}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('Search failed');
  const j = await res.json();
  const products = j.product ? [j.product] : (j.products || []);
  return products.map((p) => {
    const n = p.nutriments || {};
    const kcal = n['energy-kcal_100g'] ?? (n.energy_100g != null ? n.energy_100g / 4.184 : null);
    if (kcal == null || !p.product_name) return null;
    const brand = p.brands ? ` (${String(p.brands).split(',')[0].trim()})` : '';
    return { name: p.product_name + brand, unit: '100g', kcal: num(kcal), p: num(n.proteins_100g), c: num(n.carbohydrates_100g), f: num(n.fat_100g), serving: num(p.serving_quantity) || 100 };
  }).filter(Boolean);
}

// ---------- actions ----------
const actions = {
  'tab': (el) => { tab = el.dataset.tab; if (tab === 'food' && !el.closest('.tabs')) foodDate = dateStr(); render(); window.scrollTo(0, 0); },
  'close-sheet': () => closeSheet(),
  'open-settings': () => sheetSettings(),

  // food
  'food-add': (el) => { if (el.dataset.today) foodDate = dateStr(); sheetFoodAdd(); },
  'food-day': (el) => {
    const d = toDate(foodDate); d.setDate(d.getDate() + Number(el.dataset.step));
    const next = dateStr(d);
    if (next <= dateStr()) { foodDate = next; render(); }
  },
  'food-pick': (el) => { const f = S.foods.find((x) => x.id === el.dataset.id); if (f) sheetFoodQty(f); },
  'off-pick': (el) => { const f = offResults[Number(el.dataset.i)]; if (f) sheetFoodQty(f); },
  'food-quick': () => sheetQuickAdd(),
  'food-online': async () => {
    const q = ($('#foodQ')?.value || '').trim();
    const box = $('#offResults');
    if (q.length < 2) return toast('Type a food name or barcode first');
    box.innerHTML = '<p class="empty">Searching Open Food Facts…</p>';
    try {
      offResults = await offSearch(q);
      if (!$('#offResults')) return;
      $('#offResults').innerHTML = offResults.length
        ? `<div class="section-title">Online results (per 100 g)</div><div class="list">${offResults.map((f, i) => `<button class="item" data-action="off-pick" data-i="${i}"><div class="grow"><div class="truncate">${esc(f.name)}</div><div class="muted small-text">${kc(f.kcal)} kcal · ${fmt(f.p)} g protein per 100 g</div></div><span class="muted">Add</span></button>`).join('')}</div>`
        : '<p class="empty">Nothing found online. Use Quick add instead.</p>';
    } catch (e) {
      if ($('#offResults')) $('#offResults').innerHTML = '<p class="empty">Online search is unavailable (no signal?). Use Quick add instead.</p>';
    }
  },
  'food-log': () => {
    const f = pendingFood;
    const qty = num($('#qty').value);
    if (!f || qty <= 0) return toast('Enter an amount');
    const factor = f.unit === '100g' ? qty / 100 : qty;
    let saved = f.id ? S.foods.find((x) => x.id === f.id) : S.foods.find((x) => x.name === f.name && x.unit === f.unit);
    if (!saved) { saved = { ...f, id: uid() }; S.foods.push(saved); }
    saved.used = Date.now();
    if (f.unit === '100g') saved.serving = qty;
    (S.foodLog[foodDate] ||= []).push({
      id: uid(), name: f.name, amount: f.unit === '100g' ? `${fmt(qty)} g` : `${fmt(qty)} serving${qty === 1 ? '' : 's'}`,
      kcal: f.kcal * factor, p: f.p * factor, c: f.c * factor, f: f.f * factor,
    });
    pendingFood = null;
    save();
    closeSheet();
    toast(`Added ${kc(f.kcal * factor)} kcal`);
  },
  'food-quick-save': () => {
    const name = $('#qaName').value.trim();
    const kcal = num($('#qaKcal').value);
    if (!name) return toast('Give it a name');
    if (kcal <= 0) return toast('Enter the calories');
    const food = { name, unit: 'serving', kcal, p: num($('#qaP').value), c: num($('#qaC').value), f: num($('#qaF').value) };
    if ($('#qaSave').checked) {
      const existing = S.foods.find((x) => x.name.toLowerCase() === name.toLowerCase() && x.unit === 'serving');
      if (existing) Object.assign(existing, food, { used: Date.now() }); else S.foods.push({ ...food, id: uid(), used: Date.now() });
    }
    (S.foodLog[foodDate] ||= []).push({ id: uid(), name, amount: '1 serving', kcal: food.kcal, p: food.p, c: food.c, f: food.f });
    save();
    closeSheet();
    toast(`Added ${kc(kcal)} kcal`);
  },
  'food-del': (el) => {
    S.foodLog[foodDate] = (S.foodLog[foodDate] || []).filter((e) => e.id !== el.dataset.id);
    if (!S.foodLog[foodDate].length) delete S.foodLog[foodDate];
    save(); render();
  },
  'food-forget': (el) => { S.foods = S.foods.filter((f) => f.id !== el.dataset.id); save(); sheetSettings(); },

  // bodyweight
  'bw-save': () => {
    const kg = num($('#bwInput').value);
    if (kg <= 0) return toast('Enter your weight');
    const d = dateStr();
    S.bodyweight = S.bodyweight.filter((x) => x.date !== d);
    S.bodyweight.push({ date: d, kg });
    save(); render(); toast('Bodyweight saved');
  },
  'bw-del': (el) => { S.bodyweight = S.bodyweight.filter((x) => x.date !== el.dataset.date); save(); render(); },

  // workout
  'wk-start': (el) => startWorkout(el.dataset.id),
  'wk-finish': () => finishWorkout(),
  'wk-discard': () => { if (confirm('Discard this workout? Logged sets will be lost.')) { S.active = null; save(); stopRest(); render(); } },
  'wk-add-ex': () => sheetPicker((id) => { S.active.entries.push(newEntry(id, 3)); save(); closeSheet(); }),
  'wk-del-ex': (el) => {
    const en = S.active.entries[Number(el.dataset.ei)];
    if (en.sets.some((s) => s.done || s.r) && !confirm(`Remove ${exName(en.exId)} and its sets?`)) return;
    S.active.entries.splice(Number(el.dataset.ei), 1); save(); render();
  },
  'wk-add-set': (el) => {
    const en = S.active.entries[Number(el.dataset.ei)];
    const prev = en.sets[en.sets.length - 1];
    en.sets.push({ w: '', r: '', done: false, pw: prev ? (prev.w || prev.pw) : '', pr: prev ? (prev.r || prev.pr) : en.target });
    save(); render();
  },
  'wk-del-set': (el) => {
    const en = S.active.entries[Number(el.dataset.ei)];
    en.sets.splice(Number(el.dataset.si), 1); save(); render();
  },
  'tick': (el) => {
    const s = S.active.entries[Number(el.dataset.ei)].sets[Number(el.dataset.si)];
    if (!s.done) {
      if (s.w === '' && s.pw !== '') s.w = s.pw;
      if (s.r === '' && s.pr !== '') s.r = s.pr;
      if (num(s.r) <= 0) return toast('Enter the reps first');
      s.done = true;
      startRest();
    } else {
      s.done = false;
    }
    save(); render();
  },
  'wk-view': (el) => sheetWorkout(el.dataset.id),
  'wk-delete': (el) => { if (confirm('Delete this workout from your history?')) { S.workouts = S.workouts.filter((w) => w.id !== el.dataset.id); save(); closeSheet(); } },
  'rest-skip': () => stopRest(),
  'rest-add': () => { if (restEnd) { restEnd += 30000; tickTimers(); } },

  // plan
  'routine-new': () => { const r = { id: uid(), name: 'New routine', items: [] }; S.routines.push(r); save(); sheetRoutine(r.id); },
  'routine-edit': (el) => sheetRoutine(el.dataset.id),
  'rt-add': () => {
    const id = editRoutineId;
    sheetPicker((exId) => { S.routines.find((r) => r.id === id)?.items.push({ exId, sets: 3, reps: 10 }); save(); sheetRoutine(id); });
  },
  'rt-remove': (el) => { const r = S.routines.find((x) => x.id === editRoutineId); r.items.splice(Number(el.dataset.i), 1); save(); sheetRoutine(r.id); },
  'rt-move': (el) => {
    const r = S.routines.find((x) => x.id === editRoutineId);
    const i = Number(el.dataset.i), j = i + Number(el.dataset.step);
    if (j < 0 || j >= r.items.length) return;
    [r.items[i], r.items[j]] = [r.items[j], r.items[i]];
    save(); sheetRoutine(r.id);
  },
  'rt-delete': () => {
    if (!confirm('Delete this routine? Past workouts are kept.')) return;
    const id = editRoutineId;
    S.routines = S.routines.filter((r) => r.id !== id);
    S.plan = S.plan.map((p) => (p === id ? null : p));
    save(); closeSheet();
  },
  'starter': (el) => {
    const st = STARTERS[el.dataset.kind];
    const ids = st.routines.map(([name, items]) => {
      const r = { id: uid(), name, items: items.map(([ex, sets, reps]) => ({ exId: 'ex-' + slug(ex), sets, reps })).filter((it) => exById(it.exId)) };
      S.routines.push(r);
      return r.id;
    });
    S.plan = st.week.map((i) => (i == null ? null : ids[i]));
    save(); render(); toast(`${st.label} plan added. Edit it to suit you.`);
  },

  // exercise picker
  'pick': (el) => { const cb = pickerCb; pickerCb = null; if (cb) cb(el.dataset.id); },
  'pick-create': () => {
    const name = $('#pickQ').value.trim();
    if (!name) return;
    const ex = { id: 'ex-' + uid(), name, muscle: $('#pickMuscle').value };
    S.exercises.push(ex); save();
    const cb = pickerCb; pickerCb = null; if (cb) cb(ex.id);
  },

  // settings
  'export': () => {
    const blob = new Blob([JSON.stringify(S, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `gymlog-backup-${dateStr()}.json`;
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  },
  'import': () => $('#importFile').click(),
  'erase': () => {
    if (!confirm('Erase all food, workouts, plans and settings on this device? This cannot be undone.')) return;
    S = blank(); save(); stopRest(); tab = 'today'; closeSheet(); toast('All data erased');
  },
};

const inputs = {
  'set': (el) => {
    S.active.entries[Number(el.dataset.ei)].sets[Number(el.dataset.si)][el.dataset.f] = el.value.trim();
    save();
  },
  'setting': (el) => { S.settings[el.dataset.k] = Math.max(0, Math.round(num(el.value))); save(); },
  'food-q': (el) => { $('#foodList').innerHTML = foodListHtml(el.value); },
  'pick-q': (el) => { $('#pickList').innerHTML = pickListHtml(el.value); },
  'qty': (el) => {
    const f = pendingFood; if (!f) return;
    const q = num(el.value);
    $('#qtyKcal').innerHTML = `${kc(f.kcal * (f.unit === '100g' ? q / 100 : q))} <small>kcal</small>`;
  },
  'rt-name': (el) => { const r = S.routines.find((x) => x.id === editRoutineId); if (r) { r.name = el.value.trim() || 'Routine'; save(); } },
  'rt-sets': (el) => { const r = S.routines.find((x) => x.id === editRoutineId); if (r) { r.items[Number(el.dataset.i)].sets = Math.max(1, Math.round(num(el.value)) || 1); save(); } },
  'rt-reps': (el) => { const r = S.routines.find((x) => x.id === editRoutineId); if (r) { r.items[Number(el.dataset.i)].reps = el.value.trim(); save(); } },
};

const changes = {
  'plan-day': (el) => { S.plan[Number(el.dataset.day)] = el.value || null; save(); },
  'rec-ex': (el) => { recEx = el.value; render(); },
  'unit': (el) => { S.settings.unit = el.value; save(); },
};

// ---------- wiring ----------
document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-action]');
  if (el && !el.disabled) { actions[el.dataset.action]?.(el, e); return; }
  if (e.target === $('#sheet')) closeSheet(); // tap on the backdrop
});
document.addEventListener('input', (e) => { const k = e.target.dataset?.input; if (k) inputs[k]?.(e.target); });
document.addEventListener('change', (e) => { const k = e.target.dataset?.change; if (k) changes[k]?.(e.target); });
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter' || e.target.tagName !== 'INPUT') return;
  if (e.target.id === 'foodQ') actions['food-online']();
  else if (e.target.id === 'qty') actions['food-log']();
  else if (e.target.id === 'bwInput') actions['bw-save']();
  else e.target.blur();
});
$('#sheet').addEventListener('cancel', (e) => { e.preventDefault(); closeSheet(); });
for (const type of ['pointermove', 'pointerdown']) {
  document.addEventListener(type, (e) => { const c = e.target.closest?.('.chart'); if (c) chartHover(c, e.clientX); });
}
document.addEventListener('pointerleave', (e) => { if (e.target.classList?.contains('chart')) chartLeave(e.target); }, true);
window.addEventListener('resize', () => { if (tab === 'records' && !$('#sheet').open) render(); });
document.addEventListener('visibilitychange', () => { if (!document.hidden) { tickTimers(); if (!S.active && !$('#sheet').open) render(); } });

$('#importFile').addEventListener('change', async (e) => {
  const file = e.target.files[0];
  e.target.value = '';
  if (!file) return;
  try {
    const data = JSON.parse(await file.text());
    if (!data || typeof data !== 'object' || !Array.isArray(data.workouts)) throw new Error('Not a backup');
    if (!confirm('Replace everything on this device with this backup?')) return;
    S = normalise(data); save(); closeSheet(); toast('Backup restored');
  } catch (err) {
    toast('That file is not a Gym Log backup');
  }
});

try { navigator.storage?.persist?.(); } catch (e) { /* optional */ }
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  navigator.serviceWorker.register('sw.js').catch(() => { /* offline support is optional */ });
}

render();
