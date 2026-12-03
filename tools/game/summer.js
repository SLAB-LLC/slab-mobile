// ============ SUMMER PASS-OFF ============
// A company with features.summerPassOff (Ace first, 2026-12-03): every rookie picks the day they head out for the
// summer (in signup, or once on open if they signed up before this), the Lab shows a live countdown to it, and
// they have to pass off every lesson and boss in the required units (the owner's Training tab; all units if none
// are set) before that day to be cleared to go out. Owners and managers see each rookie's status on the Roster.
// The date is user_profiles.season_start_date (slabtech sql/summer-pass-off-migration.sql), saved through the
// app's 'seasonStart' call; the roster's seasonStart / lessonIds come from company_roster.

// Bosses won stay won after a reload, for everyone (boot sends the boss_win units from the XP ledger)
if (APP && Array.isArray(APP.bossWins)) APP.bossWins.forEach(u => { bossBeaten[u] = true; });

const SM_ON = !!(APP && APP.features && APP.features.summerPassOff);
let smDate = (APP && APP.me.seasonStart) || null;

const smRookie = () => SM_ON && APP.me.role === 'rep' && (ME.level || 'rookie') === 'rookie';
// The units a rookie must pass: the owner's required ones (matched by position, like the Training tab), else all
function smUnits(){
  const T = APP && APP.training, req = T && Array.isArray(T.units) ? T.units : null;
  return categories.filter((c, i) => !req || !req[i] || req[i].req !== false);
}
function smNeeds(){
  const units = smUnits();
  // Only units that have a boss fight on the street need one beaten
  return { units, lessons: units.flatMap(c => c.subs), bosses: units.filter(c => BOSSES[c.title]).map(c => c.title) };
}
function smMine(){
  const n = smNeeds();
  const lessons = n.lessons.filter(s => s.status === 'done').length, bosses = n.bosses.filter(u => bossBeaten[u]).length;
  return { lessons, lessonsOf: n.lessons.length, bosses, bossesOf: n.bosses.length,
    cleared: lessons >= n.lessons.length && bosses >= n.bosses.length };
}
const smDay = (iso) => { const [y, m, d] = String(iso).split('-').map(Number); return new Date(y, m - 1, d); };
const smIso = (dt) => `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
const smNice = (iso) => smDay(iso).toLocaleDateString('en-US', { weekday:'short', month:'short', day:'numeric' });
const smDaysLeft = (iso) => Math.ceil((smDay(iso) - new Date()) / 86400000);

document.head.insertAdjacentHTML('beforeend', `<style>
  .sm-card{ position:relative; margin:-6px 0 18px; padding:14px 16px 14px; border-radius:var(--r-card, 16px);
    background:var(--surface); border:1px solid var(--amber-line, rgba(218,174,93,.45)); overflow:hidden; }
  .sm-card::before{ content:''; position:absolute; inset:0; background:radial-gradient(120% 90% at 100% 0%, var(--amber-dim, rgba(218,174,93,.14)), transparent 60%); pointer-events:none; }
  .sm-card.ok{ border-color:rgba(95,191,127,.55); }
  .sm-card.ok::before{ background:radial-gradient(120% 90% at 100% 0%, rgba(95,191,127,.16), transparent 60%); }
  .sm-card.late{ border-color:rgba(224,102,79,.6); }
  .sm-card.late::before{ background:radial-gradient(120% 90% at 100% 0%, rgba(224,102,79,.16), transparent 60%); }
  .sm-top{ position:relative; display:flex; align-items:center; gap:8px; margin-bottom:8px; }
  .sm-k{ flex:1; font:700 10px/1.2 'Barlow', sans-serif; letter-spacing:.16em; text-transform:uppercase; color:var(--amber, #daae5d); }
  .sm-card.ok .sm-k{ color:#5fbf7f; } .sm-card.late .sm-k{ color:#e0664f; }
  .sm-edit{ position:relative; display:flex; align-items:center; gap:5px; border:0; background:none; padding:4px 0; color:var(--text-dim); font:600 12.5px/1 'Barlow', sans-serif; cursor:pointer; }
  .sm-clock{ position:relative; display:grid; grid-template-columns:repeat(4, 1fr); gap:6px; margin-bottom:12px; }
  .sm-clock div{ background:var(--surface-2, #1f1f22); border-radius:10px; padding:8px 0 6px; text-align:center; }
  .sm-clock b{ display:block; font:700 26px/1 'Barlow Condensed', sans-serif; font-variant-numeric:tabular-nums; color:var(--text); }
  .sm-clock small{ display:block; margin-top:3px; font-size:10.5px; letter-spacing:.06em; text-transform:uppercase; color:var(--text-dim); }
  .sm-bar{ position:relative; height:8px; border-radius:999px; background:var(--surface-2, #1f1f22); overflow:hidden; margin-bottom:9px; }
  .sm-bar i{ position:absolute; inset:0 auto 0 0; border-radius:999px; background:var(--amber, #daae5d); transition:width .5s ease; }
  .sm-card.ok .sm-bar i{ background:#5fbf7f; } .sm-card.late .sm-bar i{ background:#e0664f; }
  .sm-line{ position:relative; font-size:13px; line-height:1.4; color:var(--text-dim); }
  .sm-line b{ color:var(--text); font-weight:600; }
  .sm-pickbtn{ position:relative; width:100%; margin-top:4px; }
  .sm-date{ color-scheme:dark; min-height:54px; }
  html.light .sm-date{ color-scheme:light; }
  .sm-rules{ display:grid; gap:8px; margin:4px 0 10px; }
  .sm-rules div{ display:flex; gap:10px; align-items:flex-start; font-size:14px; line-height:1.35; color:var(--text-dim); }
  .sm-rules i{ flex:none; color:var(--amber); font-size:18px; margin-top:1px; }
  .sm-err{ min-height:18px; margin:8px 0 0; font-size:13px; color:#e0664f; }
  /* Owner view: rookies' summer status (retro owner styling) */
  .ow-sm .ow-row{ cursor:default; }
  .ow-sm .who small{ white-space:normal; }
  .ow-tag.smok{ background:#5fbf7f; color:#0b0b0d; }
  .ow-tag.smno{ background:#daae5d; color:#0b0b0d; }
  .ow-tag.smlate{ background:#e0664f; color:#0b0b0d; }
  .ow-tag.smnone{ background:#4a463d; color:#EDEAE2; }
</style>`);

// ---- the date picker: a step in signup, or its own screen for rookies who signed up before ----
function smPick(host, done, opts = {}){
  const today = new Date(), max = new Date(today.getFullYear() + 1, today.getMonth(), today.getDate());
  host.innerHTML = `<div class="ob-screen">
    ${opts.dots ? obDots(3) : ''}
    <h1 class="ob-title">When do you head out for the summer?</h1>
    <p class="ob-sub">Pick your start date. Your countdown starts now.</p>
    <input class="ob-input sm-date" id="sm-date" type="date" min="${smIso(today)}" max="${smIso(max)}" value="${smDate || ''}" aria-label="Summer start date">
    <p class="sm-err" id="sm-err" role="alert"></p>
    <div class="sm-rules">
      <div><i class="ph-fill ph-door" aria-hidden="true"></i><span>Pass off every lesson and boss in the Lab before that day.</span></div>
      <div><i class="ph-fill ph-lock-simple" aria-hidden="true"></i><span>You're not cleared to head out until you do.</span></div>
    </div>
    <div class="ob-spacer"></div>
    ${opts.cancel ? '<button class="ob-skip" id="sm-cancel" type="button">Cancel</button>' : ''}
    <button class="btn btn-disabled ob-cta" id="sm-save" type="button" disabled>Start my countdown<i class="ph ph-caret-right" aria-hidden="true"></i></button>
  </div>`;
  const input = $('sm-date'), save = $('sm-save'), err = $('sm-err');
  const sync = () => { const ok = /^\d{4}-\d{2}-\d{2}$/.test(input.value); save.disabled = !ok; save.className = 'btn ob-cta ' + (ok ? 'btn-primary' : 'btn-disabled'); };
  input.addEventListener('input', sync); input.addEventListener('change', sync);
  save.addEventListener('click', () => {
    const date = input.value;
    if (smDay(date) < smDay(smIso(today))) { err.textContent = 'Pick today or a day after.'; return; }
    save.disabled = true; err.textContent = '';
    appCall('seasonStart', { date }).then(() => {
      smDate = date; haptic('success'); smRender(); done();
    }).catch(e => { save.disabled = false; err.textContent = (e && e.message) || 'That didn’t save. Try again.'; });
  });
  if (opts.cancel) $('sm-cancel').addEventListener('click', done);
  sync();
}
function smOpenPicker(cancel){
  if ($('sm-pick')) return;
  const box = document.createElement('div');
  box.className = 'onboard'; box.id = 'sm-pick';
  box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'Summer start date');
  $('phone').appendChild(box);
  smPick(box, () => { box.classList.add('leaving'); setTimeout(() => box.remove(), 350); }, { cancel });
}

// ---- the countdown card at the top of the Lab ----
function smRender(){
  if (!smRookie()) return;
  let card = $('sm-card');
  if (!card) {
    const head = document.querySelector('#page-courses .page-head');
    if (!head) return;
    card = document.createElement('div');
    card.className = 'sm-card'; card.id = 'sm-card';
    head.insertAdjacentElement('afterend', card);
    card.addEventListener('click', (e) => { if (e.target.closest('[data-sm-edit]')) { haptic('tap'); smOpenPicker(true); } });
  }
  const p = smMine();
  const pct = Math.round((p.lessons + p.bosses) / Math.max(1, p.lessonsOf + p.bossesOf) * 100);
  // A company whose Lab isn't open yet (Ace until its own lessons are in) keeps the countdown and says why
  const open = APP.labOpen && p.lessonsOf > 0;
  const count = `<b>${p.lessons} of ${p.lessonsOf}</b> lessons` + (p.bossesOf ? ` and <b>${p.bosses} of ${p.bossesOf}</b> bosses` : '') + ' passed';
  if (!smDate) {
    card.className = 'sm-card';
    card.innerHTML = `<div class="sm-top"><span class="sm-k">Summer countdown</span></div>
      <div class="sm-line">Pick the day you head out. You have to pass off the Lab before it.</div>
      <button class="btn btn-primary sm-pickbtn" data-sm-edit type="button">Pick my start date</button>`;
    return;
  }
  const left = smDay(smDate) - new Date(), late = left <= 0;
  if (!open) p.cleared = false;
  card.className = 'sm-card' + (p.cleared ? ' ok' : late ? ' late' : '');
  const k = p.cleared ? '<i class="ph-fill ph-shield-check" aria-hidden="true"></i> Cleared for summer' : late ? 'Not cleared to head out' : 'Heading out ' + smNice(smDate);
  const s = Math.max(0, Math.floor(left / 1000));
  const unit = (n, l) => `<div><b>${String(n).padStart(2, '0')}</b><small>${l}</small></div>`;
  const clock = late ? '' : `<div class="sm-clock" aria-label="${Math.floor(s / 86400)} days left">${unit(Math.floor(s / 86400), 'days')}${unit(Math.floor(s / 3600) % 24, 'hrs')}${unit(Math.floor(s / 60) % 60, 'min')}${unit(s % 60, 'sec')}</div>`;
  const line = !open ? `Your pass-offs open in the Lab once ${esc((APP.me.companyName || 'your company').trim())}’s lessons are in. Pass them all before you head out.`
    : p.cleared
    ? `${count}. You're cleared to head out${late ? '' : ' ' + smNice(smDate)}.`
    : late ? `${count}. Finish your pass-offs to get cleared.`
    : `${count}. Pass them all before you head out.`;
  card.innerHTML = `<div class="sm-top"><span class="sm-k">${k}</span><button class="sm-edit" data-sm-edit type="button"><i class="ph ph-calendar-check" aria-hidden="true"></i>${smNice(smDate)}</button></div>
    ${clock}<div class="sm-bar"><i style="width:${pct}%"></i></div><div class="sm-line">${line}</div>`;
}

if (smRookie()) {
  // Signup: the start date comes right after building the rep, before "You're in"
  const smBaseReady = obReady;
  obReady = function(){
    if (smDate || !$('onboard')) { smBaseReady(); return; }
    smPick($('onboard'), smBaseReady, { dots:true });
  };
  // A lesson or boss pass moves the bar; the clock ticks every second while the Lab is showing
  const smBaseComplete = completeLesson;
  completeLesson = function(subRef){ smBaseComplete(subRef); smRender(); };
  setInterval(() => { if ($('page-courses') && $('page-courses').classList.contains('visible')) smRender(); }, 1000);
  setTimeout(smRender, 0);
  // Rookies who signed up before this pick their date once, when nothing else is on screen
  const smAsk = setInterval(() => {
    if (smDate) { clearInterval(smAsk); return; }
    if (!ME.onboarded || $('onboard') || document.querySelector('.coach') || $('sm-pick')) return;
    clearInterval(smAsk);
    smOpenPicker(false);
  }, 1500);
}

// ---- Owner view: each rookie's start date and pass-off status, on top of the Roster ----
if (SM_ON && typeof ownerApp === 'function' && ownerApp()) {
  const smBaseFrom = owFromServer;
  owFromServer = function(d){
    smBaseFrom(d);
    const byId = new Map((d.reps || []).map(r => [r.id, r]));
    OW_REPS.forEach(o => { const r = o.id && byId.get(o.id); if (r) { o.seasonStart = r.seasonStart || null; o.lessonIds = r.lessonIds || []; o.bossIds = r.bosses || []; } });
  };
  const smStatus = (r) => {
    const n = smNeeds(), ids = new Set(r.lessonIds || []), won = new Set(r.bossIds || []);
    const lessons = n.lessons.filter(s => ids.has(String(s.id || s.title))).length;
    const bosses = n.bosses.filter(u => won.has(u)).length;
    return { lessons, lessonsOf: n.lessons.length, bosses, bossesOf: n.bosses.length, cleared: APP.labOpen && n.lessons.length > 0 && lessons >= n.lessons.length && bosses >= n.bosses.length };
  };
  const smBaseRoster = rosterHTML;
  rosterHTML = function(){
    const html = smBaseRoster();
    const rookies = OW_REPS.filter(r => r.id && r.role === 'rep' && (r.level || 'rookie') === 'rookie' && r.status !== 'off' && r.status !== 'invited');
    if (!rookies.length) return html;
    const rows = rookies.map(r => ({ r, st: smStatus(r), days: r.seasonStart ? smDaysLeft(r.seasonStart) : null }))
      .sort((a, b) => (a.st.cleared - b.st.cleared) || ((a.days ?? 9999) - (b.days ?? 9999)));
    const cleared = rows.filter(x => x.st.cleared).length;
    const tag = (x) => x.st.cleared ? '<span class="ow-tag smok">Cleared</span>'
      : !x.r.seasonStart ? '<span class="ow-tag smnone">No date</span>'
      : x.days <= 0 ? '<span class="ow-tag smlate">Not cleared</span>' : '<span class="ow-tag smno">Not yet</span>';
    const when = (x) => !x.r.seasonStart ? 'Start date not picked yet' : x.days > 0 ? `Heads out ${smNice(x.r.seasonStart)} · ${x.days} day${x.days === 1 ? '' : 's'}` : `Start date ${smNice(x.r.seasonStart)} passed`;
    const card = `<div class="ow-card ow-sm"><div class="ow-h" style="margin:0 0 6px"><h2 style="font-size:15px">Summer pass-off</h2><span class="ow-note" style="margin:0">${cleared} of ${rows.length} cleared</span></div>
      ${rows.map(x => `<div class="ow-row"><canvas width="24" height="24" data-rep="${owEsc(x.r.name)}"></canvas><div class="who"><b>${owEsc(x.r.name)}</b>
        <small>${when(x)}${APP.labOpen ? ` · ${x.st.lessons}/${x.st.lessonsOf} lessons` + (x.st.bossesOf ? ` · ${x.st.bosses}/${x.st.bossesOf} bosses` : '') : ''}</small></div>${tag(x)}</div>`).join('')}</div>`;
    const cut = html.indexOf('</div>') + '</div>'.length;   // just under the Roster heading
    return html.slice(0, cut) + card + html.slice(cut);
  };
}
