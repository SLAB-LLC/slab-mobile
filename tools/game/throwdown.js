// ============ THROWDOWN THURSDAY ============
// Once a week a rep calls out another rep on their board for an XP sprint: from the moment the call-out is
// accepted until midnight, whoever earns more XP wins. The winner takes up to 15 XP from the loser and picks
// their punishment for 24 hours: the loser hat, or a leash. Call-outs can be declined.
// Only Pro reps can send one (company reps are Pro); anyone can accept. Thursdays only.
// Every rule lives on the server (slabtech sql/throwdown-migration.sql, /api/app/throwdown); the page only
// shows what the server says. One native call, 'throwdown', carries every action.

let TD = null;            // the server's state for this rep
let tdBusy = false;
const tdSeen = (k) => { try { return localStorage.getItem('slab.td.' + k); } catch (e) { return null; } };
const tdMark = (k, v) => { try { localStorage.setItem('slab.td.' + k, v); } catch (e) {} };
const tdFirst = (n) => String(n || 'Rep').trim().split(/\s+/)[0];
const tdLeft = (iso) => {
  const s = Math.max(0, Math.floor((new Date(iso) - Date.now()) / 1000));
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60;
  return h > 0 ? `${h}h ${String(m).padStart(2, '0')}m` : `${m}:${String(x).padStart(2, '0')}`;
};

document.head.insertAdjacentHTML('beforeend', '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Orbitron:wght@900&display=swap">');
document.head.insertAdjacentHTML('beforeend', `<style>
  .td-strip{ position:relative; display:block; width:100%; margin:0 0 14px; padding:11px 14px 11px; border-radius:16px; border:1px solid rgba(244,113,30,.55); overflow:hidden;
    background:radial-gradient(120% 90% at 50% 0%, rgba(244,113,30,.20), transparent 62%), linear-gradient(180deg, #1c1410, #121214); color:var(--text); text-align:center; cursor:pointer;
    box-shadow:0 5px 0 #5c240a, 0 10px 24px rgba(244,113,30,.16); transition:transform .12s, box-shadow .12s; -webkit-tap-highlight-color:transparent; }
  .td-strip::after{ content:""; position:absolute; inset:0; pointer-events:none; background:linear-gradient(115deg, transparent 38%, rgba(255,220,180,.13) 49%, transparent 58%) no-repeat; background-size:250% 100%; animation:prize-sweep 4.5s ease-in-out infinite; }
  .td-strip:active{ transform:translateY(3px); box-shadow:0 2px 0 #5c240a, 0 4px 12px rgba(244,113,30,.14); }
  .td-strip.live{ border-color:#e0432c; animation:tdPulse 1.6s ease-in-out infinite; }
  @keyframes tdPulse{ 50%{ box-shadow:0 5px 0 #5c240a, 0 0 0 4px rgba(224,67,44,.2); } }
  .td-strip.deny{ animation:claim-deny .5s ease-in-out; border-color:#e8413a; background:radial-gradient(120% 90% at 50% 0%, rgba(232,65,58,.34), transparent 62%), linear-gradient(180deg, #2a1210, #141012); box-shadow:0 5px 0 #5a1512; }
  .td-strip .td-ttl{ display:block; font:900 17px/1.1 'Orbitron', 'Barlow Condensed', 'Barlow', sans-serif; font-style:italic; letter-spacing:.04em; text-transform:uppercase; transform:skewX(-9deg) scaleX(1.08);
    background:linear-gradient(180deg, #ffd27a 8%, #ff9a2e 48%, #f0561a 92%); -webkit-background-clip:text; background-clip:text; color:transparent; -webkit-text-fill-color:transparent; filter:drop-shadow(0 2px 0 rgba(0,0,0,.55)); }
  .td-strip .td-rule{ display:block; width:62%; height:2px; margin:6px auto 7px; background:linear-gradient(90deg, transparent, #f0561a 18% 82%, transparent); }
  .td-strip .td-count{ display:block; font:400 9px/1.5 'Press Start 2P', ui-monospace, monospace; color:#ffd9b8; letter-spacing:0; }
  .td-strip .td-count b{ color:#fff; font-weight:400; }
  .td-strip .t{ display:block; margin-top:9px; font:700 15px/1.25 'Barlow', sans-serif; }
  .td-strip .s{ display:flex; align-items:center; justify-content:center; gap:8px; margin-top:7px; font:600 12.5px/1.3 'Barlow', sans-serif; color:var(--text-dim); }
  .td-strip .s svg{ flex:none; width:18px; height:18px; image-rendering:pixelated; shape-rendering:crispEdges; }
  .td-strip .td-go{ display:inline-block; margin-top:10px; padding:8px 16px; border-radius:10px; background:#F4711E; color:#0b0b0d; font:700 13px/1 'Barlow', sans-serif; }
  .td-strip .td-deny{ display:flex; align-items:center; justify-content:center; gap:7px; font-size:12.5px; color:#ffb3a8; max-height:0; opacity:0; overflow:hidden; transition:max-height .3s, opacity .3s, margin .3s; }
  .td-strip .td-deny.on{ max-height:44px; opacity:1; margin-top:9px; }
  .td-strip .td-deny i{ color:#ff6b5c; font-size:15px; }
  .td-strip .td-deny b{ color:#fff; }
  .td-chip{ background:#c8402c !important; color:#fff !important; font-weight:700; letter-spacing:.04em; }
  .td-list{ display:grid; gap:8px; max-height:46vh; overflow-y:auto; margin:4px 0 6px; }
  .td-pick{ display:flex; align-items:center; gap:12px; width:100%; padding:8px 12px; border-radius:12px; border:1px solid transparent; background:var(--surface-2, #1f1f22); color:var(--text); text-align:left; cursor:pointer; }
  .td-pick img{ flex:none; width:40px; height:40px; border-radius:10px; image-rendering:pixelated; }
  .td-pick span{ flex:1; min-width:0; font:600 15px/1.2 'Barlow', sans-serif; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
  .td-pick small{ flex:none; font-size:12.5px; color:var(--text-dim); font-variant-numeric:tabular-nums; }
  .td-wait{ padding:18px 0; text-align:center; font-size:14px; color:var(--text-dim); }
  .td-err{ min-height:18px; margin:8px 0 0; font-size:13px; color:#e0664f; text-align:center; }
  .td-row2{ display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-top:6px; }
  .td-go{ border:0; border-radius:12px; padding:14px 10px; background:#F4711E; color:#0b0b0d; font:700 15px/1 'Barlow', sans-serif; cursor:pointer; }
  .td-no{ border:0; border-radius:12px; padding:14px 10px; background:var(--surface-2, #1f1f22); color:var(--text); font:700 15px/1 'Barlow', sans-serif; cursor:pointer; }
  .td-go:disabled, .td-no:disabled{ opacity:.5; }
  .td-face{ display:flex; align-items:flex-end; justify-content:center; gap:18px; margin:2px 0 10px; }
  .td-face canvas{ width:84px; height:121px; image-rendering:pixelated; }
  .td-face b{ align-self:center; font:700 30px/1 'Barlow Condensed', sans-serif; color:#e0432c; font-style:italic; }
  /* the arena */
  .td-arena{ position:absolute; inset:0; z-index:60; display:flex; flex-direction:column; color:#fff; overflow:hidden;
    background:radial-gradient(120% 60% at 50% 62%, #5a1410 0%, #2a0a0c 45%, #0b0507 100%); opacity:0; transition:opacity .25s ease; }
  .td-arena.show{ opacity:1; }
  .td-arena::before{ content:''; position:absolute; inset:0; background:repeating-linear-gradient(0deg, rgba(0,0,0,.22) 0 2px, transparent 2px 4px); pointer-events:none; }
  .td-x{ position:absolute; z-index:3; top:calc(10px + env(safe-area-inset-top)); right:12px; width:40px; height:40px; border-radius:50%; border:1px solid rgba(255,255,255,.3); background:rgba(0,0,0,.4); color:#fff; font-size:18px; display:grid; place-items:center; cursor:pointer; }
  .td-hud{ position:relative; z-index:2; display:grid; grid-template-columns:1fr auto 1fr; gap:10px; align-items:start; padding:calc(58px + env(safe-area-inset-top)) 14px 0; }
  .td-side .n{ font:700 15px/1.1 'Barlow Condensed', sans-serif; letter-spacing:.06em; text-transform:uppercase; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  .td-side.r{ text-align:right; }
  .td-hp{ height:16px; margin-top:5px; border:2px solid #f4f1ea; background:#3a0d0d; }
  .td-hp i{ display:block; height:100%; width:100%; background:linear-gradient(#ffe14a, #f4a11e); transition:width .6s cubic-bezier(.2,.8,.2,1); }
  .td-side.r .td-hp i{ margin-left:auto; }
  .td-hp.low i{ background:linear-gradient(#ff6a4a, #c8261a); }
  .td-side .x{ margin-top:5px; font:700 22px/1 'Barlow Condensed', sans-serif; font-variant-numeric:tabular-nums; }
  .td-side .x small{ font-size:12px; font-weight:600; opacity:.7; margin-left:3px; }
  .td-clock{ min-width:74px; padding:5px 8px 4px; border:2px solid #f4f1ea; background:#0b0507; text-align:center; font:700 20px/1 'Barlow Condensed', sans-serif; font-variant-numeric:tabular-nums; }
  .td-clock small{ display:block; margin-top:2px; font:600 9px/1 'Barlow', sans-serif; letter-spacing:.14em; opacity:.7; }
  .td-ring{ position:relative; z-index:1; flex:1; display:flex; align-items:flex-end; justify-content:center; gap:6px; padding:0 8px 26px; }
  .td-ring::after{ content:''; position:absolute; left:0; right:0; bottom:0; height:44px; background:linear-gradient(#3b1a12, #1a0a08); border-top:3px solid #6b2a18; }
  .td-fighter{ position:relative; z-index:1; width:42%; max-width:190px; transition:transform .18s ease; }
  .td-fighter canvas{ display:block; width:100%; aspect-ratio:36 / 52; image-rendering:pixelated; }
  .td-fighter.lunge.l{ transform:translateX(26%); } .td-fighter.lunge.r{ transform:translateX(-26%); }
  .td-fighter.down{ transform:translate(10%, 26%) rotate(86deg); } .td-fighter.down.l{ transform:translate(-10%, 26%) rotate(-86deg); }
  .td-call{ position:absolute; z-index:2; left:0; right:0; top:38%; text-align:center; font:700 64px/0.95 'Barlow Condensed', sans-serif; font-style:italic; letter-spacing:.02em; color:#ffe14a;
    text-shadow:0 4px 0 #c8261a, 0 8px 0 #000; pointer-events:none; opacity:0; transform:scale(1.6); }
  .td-call.in{ opacity:1; transform:scale(1); transition:opacity .16s ease, transform .22s cubic-bezier(.2,1.6,.4,1); }
  .td-foot{ position:relative; z-index:2; padding:14px 16px calc(18px + env(safe-area-inset-bottom)); background:#0b0507; border-top:2px solid #6b2a18; text-align:center; }
  .td-foot p{ margin:0 0 12px; font-size:14px; line-height:1.4; color:#e6d9d2; }
  .td-foot p b{ color:#fff; }
  .td-foot .td-go{ width:100%; }
  @media (prefers-reduced-motion: reduce){ .td-strip.live{ animation:none; } .td-fighter, .td-call.in, .td-hp i{ transition:none; } }
</style>`);

// ---- talking to the server ----
function tdCall(action, extra){
  return appCall('throwdown', Object.assign({ action }, extra || {})).then(r => {
    if (r && r.state) { TD = r.state; tdApply(); }
    return r;
  });
}
function tdLoad(){
  if (!APP || tdBusy) return Promise.resolve();
  tdBusy = true;
  return tdCall('state').catch(() => {}).then(() => { tdBusy = false; });
}

// ---- punishments: the loser hat and the leash, drawn on the loser wherever their rep shows ----
const tdMyShame = () => (TD && TD.shame && new Date(TD.shame.until) > Date.now() ? TD.shame.kind : null);
const tdShameCache = new Map();
const tdBaseSprite = spriteCanvas;
spriteCanvas = function(look, pose, mood, flash){
  const kind = look && (look.shame || (look === ME.look ? tdMyShame() : null));
  if (!kind) return tdBaseSprite(look, pose, mood, flash);
  const plain = { ...look }; delete plain.shame;
  if (kind === 'hat') plain.hat = 'none';
  const key = JSON.stringify([plain, pose, mood, !!flash, kind]);
  let c = tdShameCache.get(key); if (c) return c;
  const a = tdBaseSprite(plain, pose, mood, flash);
  c = document.createElement('canvas'); c.width = SPR_W; c.height = SPR_H;
  const g = c.getContext('2d'); g.drawImage(a, 0, 0);
  // follow the head when the sprite bobs: drawn for a head whose top row is 2
  const A = a.getContext('2d').getImageData(0, 0, SPR_W, SPR_H).data; let top = 2;
  for (let y = 0; y < SPR_H; y++) { let hit = false; for (let x = 0; x < SPR_W; x++) if (A[(y * SPR_W + x) * 4 + 3]) { hit = true; break; } if (hit) { top = y; break; } }
  const span = (y, x0, x1, col) => { g.fillStyle = col; g.fillRect(x0, y, x1 - x0 + 1, 1); };
  g.save(); g.translate(0, top - 2);
  if (kind === 'hat') {
    // a tall white cone with a red L, and a brim
    const K = '#140c0c', W = '#f6f3ec', S = '#d6d0c2', R = '#d0281c';
    for (let y = 0; y <= 7; y++) { const half = 1 + y; span(y, 17 - half, 18 + half, K); span(y, 18 - half, 17 + half, y % 3 === 2 ? S : W); }
    span(8, 8, 27, K);
    if (!/^up/.test(pose || '')) { for (let y = 3; y <= 6; y++) span(y, 16, 16, R); span(6, 16, 19, R); }
  } else {
    // a red collar with a tag, and the leash running up and off to the side
    const R = '#d0281c', D = '#7a120c', G = '#ffd34a', L = '#8a5a2c';
    span(22, 12, 23, D); span(21, 12, 23, R);
    span(23, 17, 18, G);
    for (let i = 0; i <= 11; i++) span(21 - Math.round(i * 0.9), 24 + i, 24 + i, L);
  }
  g.restore();
  if (tdShameCache.size > 300) tdShameCache.clear();
  tdShameCache.set(key, c);
  return c;
};

// Server state -> the board: who is wearing what, and the strip on the leaderboard
function tdApply(){
  if (!TD) return;
  const by = new Map();
  (TD.shames || []).forEach(s => { by.set(String(s.name).toLowerCase(), s); if (s.short) by.set(String(s.short).toLowerCase(), s); });
  leaders.forEach(l => {
    const s = l.you ? null : by.get(String(l.name).toLowerCase());
    if (l.look) { if (s) l.look.shame = s.kind; else delete l.look.shame; }
    l.shameBy = s ? s.by : null; l.shameKind = s ? s.kind : null;
    if (l.you) { const k = tdMyShame(); l.shameKind = k; l.shameBy = k ? TD.shame.by : null; }
  });
  if ($('leaderboard') && $('leaderboard').children.length) renderLeaderboard();
  applyMe();
  tdPrompt();
}

const tdBaseChips = lbChips;
lbChips = function(rep){
  const tag = rep.shameKind ? `<span class="fx-chip td-chip">${rep.shameKind === 'leash' ? 'ON ' + esc(tdFirst(rep.shameBy).toUpperCase()) + '’S LEASH' : 'LOSER HAT'}</span>` : '';
  return tag + tdBaseChips(rep);
};

// The clock on the box runs on Mountain time, like the server's Thursday: until Thursday it counts down to the
// start, on Thursday to midnight.
function tdClock(){
  let wd = 0, sec = 0;
  try {
    const p = {}; new Intl.DateTimeFormat('en-US', { timeZone:'America/Denver', weekday:'short', hour:'2-digit', minute:'2-digit', second:'2-digit', hourCycle:'h23' }).formatToParts(new Date()).forEach(x => { p[x.type] = x.value; });
    wd = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday); sec = (+p.hour % 24) * 3600 + (+p.minute) * 60 + (+p.second);
  } catch (e) { const d = new Date(); wd = d.getDay(); sec = d.getHours() * 3600 + d.getMinutes() * 60 + d.getSeconds(); }
  const on = wd === 4, left = on ? 86400 - sec : ((4 - wd + 7) % 7) * 86400 - sec;
  const d = Math.floor(left / 86400), h = Math.floor((left % 86400) / 3600), m = Math.floor((left % 3600) / 60), x = left % 60, z = (n) => String(n).padStart(2, '0');
  return { on, left, text:(d ? d + 'D ' : '') + z(h) + ':' + z(m) + ':' + z(x), short:d ? `${d}d ${h}h` : h ? `${h}h ${m}m` : `${m}m ${x}s` };
}
const tdClockHTML = () => { const c = tdClock(); return `${c.on ? 'ENDS IN' : 'STARTS IN'} <b>${c.text}</b>`; };
// a little pixel skull for the stakes line
const TD_SKULL = (() => {
  const rows = ['..XXXXX..', '.XXXXXXX.', 'XXXXXXXXX', 'X..XXX..X', 'X..XXX..X', 'XXXX.XXXX', '.XXXXXXX.', '.X.X.X.X.', '.XXXXXXX.'];
  let r = '';
  rows.forEach((row, y) => { for (let x = 0; x < row.length; x++) if (row[x] === 'X') r += `<rect x="${x}" y="${y}" width="1" height="1"/>`; });
  return `<svg viewBox="0 0 9 9" fill="#f3ede2" aria-hidden="true" style="height:18px;width:18px">${r}</svg>`;
})();
const TD_STAKES = 'Most XP by midnight wins, the Loser will pay';
function tdStripHTML(){
  if (!APP || !TD) return '';
  const c = TD.current, l = TD.last;
  const strip = (cls, t, b) => `<button class="td-strip ${cls}" id="td-strip" type="button"><span class="td-ttl">Throwdown Thursday</span><span class="td-rule"></span><span class="td-count" id="td-count">${tdClockHTML()}</span>${t ? `<span class="t">${t}</span>` : ''}<span class="s">${TD_SKULL}<span>${TD_STAKES}</span></span>${b ? `<span class="td-go">${b}</span>` : ''}<span class="td-deny" id="td-deny" aria-live="polite"></span></button>`;
  if (c && c.status === 'active') return strip('live', `Live: you ${c.me.xp} · ${esc(tdFirst(c.them.name))} ${c.them.xp}`, 'Fight');
  if (c && c.status === 'pending' && !c.iStarted) return strip('live', `${esc(tdFirst(c.them.name))} called you out. Answer before midnight.`, 'Answer');
  if (c && c.status === 'pending') return strip('off', `Waiting on ${esc(tdFirst(c.them.name))}. They have until midnight.`, '');
  if (l && l.result) return strip('', (l.result === 'won' ? `You beat ${esc(tdFirst(l.them.name))}` : l.result === 'lost' ? `${esc(tdFirst(l.them.name))} beat you` : `You and ${esc(tdFirst(l.them.name))} tied`) + `, ${l.me.xp} to ${l.them.xp} XP`,
    l.result === 'won' && !l.punishment ? 'Pick their punishment' : 'View');
  if (TD.thursday && !TD.sentToday) return strip('', TD.canStart ? '' : 'Pro reps start throwdowns. You can still accept one.', TD.canStart ? 'Call someone out' : 'Go Pro');
  if (TD.thursday) return strip('off', 'You used this week’s call-out.', '');
  return strip('off', '', '');
}
// Tapping the box when there is nothing to do: it shakes red and says why, like a locked prize
function tdDeny(html){
  const s = $('td-strip'), d = $('td-deny'); if (!s || !d) return;
  haptic('wrong');
  s.classList.remove('deny'); void s.offsetWidth; s.classList.add('deny');
  d.innerHTML = `<i class="ph-fill ph-lock-simple" aria-hidden="true"></i><span>${html}</span>`; d.classList.add('on');
  clearTimeout(tdDeny.t); tdDeny.t = setTimeout(() => { const s2 = $('td-strip'), d2 = $('td-deny'); if (s2) s2.classList.remove('deny'); if (d2) d2.classList.remove('on'); }, 3200);
}
function tdStripTap(){
  haptic('tap');
  const c = TD.current, l = TD.last;
  if (c && c.status === 'active') return openArena(c);
  if (c && c.status === 'pending' && !c.iStarted) return openIncoming(c);
  if (c) return tdDeny(`Waiting on <b>${esc(tdFirst(c.them.name))}</b> to answer.`);
  if (l && l.result) return openArena(l);
  if (!TD.thursday) return tdDeny(`Locked until Throwdown Thursday. <b>${tdClock().short}</b> to go.`);
  if (TD.sentToday) return tdDeny('One call-out a week. Back next Thursday.');
  if (!TD.canStart) { if (typeof openGoPro === 'function') openGoPro('Pro reps can start a throwdown.'); return; }
  openCallOut();
}
setInterval(() => { const k = $('td-count'); if (k && k.offsetParent) k.innerHTML = tdClockHTML(); }, 1000);
const tdBaseBoard = renderLeaderboard;
renderLeaderboard = function(changed){
  tdBaseBoard(changed);
  // the box takes turns with the ads in the bar at the top of the board (tools/game/ads.js)
  if (typeof adRailTD === 'function') { adRailTD(tdStripHTML(), tdStripTap); return; }
  const lb = $('leaderboard'); if (!lb) return;
  lb.insertAdjacentHTML('afterbegin', tdStripHTML());
  const s = $('td-strip'); if (s) s.addEventListener('click', tdStripTap);
};

function tdSheet(inner, id){
  const old = $(id); if (old) old.remove();
  const wrap = document.createElement('div');
  wrap.className = 'ss-wrap'; wrap.id = id;
  wrap.innerHTML = `<div class="ss-backdrop" data-close></div><div class="streak-sheet" role="dialog" aria-modal="true"><div class="ss-grab" aria-hidden="true"></div>${inner}</div>`;
  $('phone').appendChild(wrap);
  requestAnimationFrame(() => wrap.classList.add('show'));
  const close = () => { wrap.classList.remove('show'); setTimeout(() => wrap.remove(), 320); };
  wrap.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', close));
  return { wrap, close };
}

// ---- call someone out ----
function openCallOut(){
  const { wrap, close } = tdSheet(`
    <h2>Call someone out</h2>
    <p class="ss-sub">If they accept, whoever earns more XP by midnight wins 15 XP off the other and picks their punishment. One call-out a week.</p>
    <div class="td-list" id="td-list"><div class="td-wait">Loading your board...</div></div>
    <p class="td-err" id="td-err" role="alert"></p>`, 'td-wrap');
  appCall('throwdown', { action:'candidates' }).then(r => {
    const list = (r && r.candidates) || [];
    if (!list.length) { $('td-list').innerHTML = '<div class="td-wait">Nobody on your board is free for a throwdown right now.</div>'; return; }
    $('td-list').innerHTML = list.map(c => `<button class="td-pick" type="button" data-id="${esc(String(c.id))}" data-name="${esc(tdFirst(c.name))}">
      <img src="${headDataURL(Object.assign({ ...DEFAULT_LOOK }, c.look || {}))}" alt=""><span>${esc(String(c.name))}</span><small>${Number(c.xp) || 0} XP</small></button>`).join('');
    $('td-list').querySelectorAll('.td-pick').forEach(b => b.addEventListener('click', () => {
      if (!b.classList.contains('sure')) {
        $('td-list').querySelectorAll('.td-pick.sure').forEach(o => { o.classList.remove('sure'); o.style.borderColor = ''; o.querySelector('small').textContent = o.dataset.xp || ''; });
        b.dataset.xp = b.querySelector('small').textContent; b.classList.add('sure'); b.style.borderColor = '#F4711E'; b.querySelector('small').textContent = 'Tap again to call out';
        haptic('tap'); return;
      }
      haptic('big'); $('td-list').style.pointerEvents = 'none'; b.querySelector('small').textContent = 'Sending...';
      tdCall('challenge', { opponent: b.dataset.id }).then(() => { close(); showToast(`You called out ${b.dataset.name}`, 'ph-lightning'); })
        .catch(e => { $('td-list').style.pointerEvents = ''; b.querySelector('small').textContent = b.dataset.xp || ''; b.classList.remove('sure'); b.style.borderColor = ''; $('td-err').textContent = (e && e.message) || 'Couldn’t send it. Try again.'; });
    }));
  }).catch(e => { $('td-list').innerHTML = `<div class="td-wait">${esc((e && e.message) || 'Couldn’t load your board')}</div>`; });
}

// ---- you got called out: accept or decline ----
function openIncoming(c){
  const { wrap, close } = tdSheet(`
    <div class="td-face"><canvas id="td-in-me" width="84" height="121" aria-hidden="true"></canvas><b>VS</b><canvas id="td-in-them" width="84" height="121" aria-hidden="true"></canvas></div>
    <h2>${esc(tdFirst(c.them.name))} called you out</h2>
    <p class="ss-sub">XP sprint until midnight (${tdLeft(c.endsAt)} left). Earn more XP than ${esc(tdFirst(c.them.name))} and you take 15 XP and pick their punishment. Lose and it goes the other way. Declining costs nothing.</p>
    <div class="td-row2"><button class="td-no" id="td-decline" type="button">Decline</button><button class="td-go" id="td-accept" type="button">Accept</button></div>
    <p class="td-err" id="td-in-err" role="alert"></p>`, 'td-wrap');
  drawSprite(wrap.querySelector('#td-in-me'), ME.look, { pose:'idle' });
  drawSprite(wrap.querySelector('#td-in-them'), Object.assign({ ...DEFAULT_LOOK }, c.them.look || {}), { pose:'crossed', mood:'grumpy' });
  const answer = (accept) => {
    haptic(accept ? 'big' : 'tap');
    wrap.querySelectorAll('.td-go, .td-no').forEach(b => { b.disabled = true; });
    tdCall('respond', { id: c.id, accept }).then(() => { close(); if (accept && TD.current) openArena(TD.current, true); else showToast('Call-out declined', 'ph-x'); })
      .catch(e => { wrap.querySelectorAll('.td-go, .td-no').forEach(b => { b.disabled = false; }); $('td-in-err').textContent = (e && e.message) || 'Something went wrong. Try again.'; });
  };
  wrap.querySelector('#td-accept').addEventListener('click', () => answer(true));
  wrap.querySelector('#td-decline').addEventListener('click', () => answer(false));
}

// ---- the arena: the live fight, and the final result ----
let tdArena = null;
function closeArena(){
  if (!tdArena) return;
  clearInterval(tdArena.tick); clearInterval(tdArena.poll);
  const el = tdArena.el; tdArena = null;
  el.classList.remove('show'); setTimeout(() => el.remove(), 260);
}
function openArena(fight, fresh){
  closeArena();
  const el = document.createElement('div');
  el.className = 'td-arena'; el.id = 'td-arena';
  el.innerHTML = `<button class="td-x" id="td-x" type="button" aria-label="Close"><i class="ph ph-x" aria-hidden="true"></i></button>
    <div class="td-hud">
      <div class="td-side l"><div class="n">You</div><div class="td-hp" id="td-hp-me"><i></i></div><div class="x"><span id="td-x-me">0</span><small>XP</small></div></div>
      <div class="td-clock"><span id="td-clock">--</span><small id="td-clock-k">LEFT</small></div>
      <div class="td-side r"><div class="n" id="td-n-them"></div><div class="td-hp" id="td-hp-them"><i></i></div><div class="x"><span id="td-x-them">0</span><small>XP</small></div></div>
    </div>
    <div class="td-ring">
      <div class="td-fighter l" id="td-f-me"><canvas width="144" height="208" aria-hidden="true"></canvas></div>
      <div class="td-fighter r" id="td-f-them"><canvas width="144" height="208" aria-hidden="true"></canvas></div>
      <div class="td-call" id="td-call" aria-hidden="true"></div>
    </div>
    <div class="td-foot" id="td-foot"></div>`;
  $('phone').appendChild(el);
  requestAnimationFrame(() => el.classList.add('show'));
  el.querySelector('#td-x').addEventListener('click', () => { haptic('tap'); closeArena(); });
  const A = tdArena = { el, fight, tick:0, poll:0, pose:{ me:'idle', them:'idle' }, mood:{ me:'happy', them:'grumpy' }, flash:{ me:false, them:false } };
  const themLook = () => Object.assign({ ...DEFAULT_LOOK }, A.fight.them.look || {});
  const draw = () => {
    drawSprite(el.querySelector('#td-f-me canvas'), ME.look, { pose:A.pose.me, mood:A.mood.me, flash:A.flash.me });
    drawSprite(el.querySelector('#td-f-them canvas'), themLook(), { pose:A.pose.them, mood:A.mood.them, flash:A.flash.them, flip:true });
  };
  const call = (text, ms) => {
    const c = el.querySelector('#td-call'); c.textContent = text; c.classList.remove('in'); void c.offsetWidth; c.classList.add('in');
    if (ms) setTimeout(() => { if (c.textContent === text) c.classList.remove('in'); }, ms);
  };
  // one side lands a hit on the other
  const hit = (who) => {
    const other = who === 'me' ? 'them' : 'me', f = el.querySelector('#td-f-' + who);
    A.pose[who] = 'attack'; A.pose[other] = 'hit'; A.mood[other] = 'hit'; A.flash[other] = true; f.classList.add('lunge'); draw();
    haptic(who === 'me' ? 'success' : 'wrong');
    setTimeout(() => { A.flash[other] = false; draw(); }, 120);
    setTimeout(() => { if (tdArena !== A || A.fight.status !== 'active') return; A.pose.me = A.pose.them = 'idle'; A.mood.me = 'happy'; A.mood.them = 'grumpy'; f.classList.remove('lunge'); draw(); }, 520);
  };
  const paint = (prev) => {
    const f = A.fight, mx = Number(f.me.xp) || 0, tx = Number(f.them.xp) || 0;
    // each bar is that rep's health: it drains as the other one earns XP
    const cap = Math.max(150, Math.ceil(Math.max(mx, tx) * 1.25));
    const over = f.status === 'finished';
    const hpMe = over && f.result === 'lost' ? 0 : Math.max(4, 100 - (tx / cap) * 100), hpThem = over && f.result === 'won' ? 0 : Math.max(4, 100 - (mx / cap) * 100);
    el.querySelector('#td-n-them').textContent = tdFirst(f.them.name);
    el.querySelector('#td-x-me').textContent = mx; el.querySelector('#td-x-them').textContent = tx;
    const bm = el.querySelector('#td-hp-me'), bt = el.querySelector('#td-hp-them');
    bm.firstElementChild.style.width = hpMe + '%'; bt.firstElementChild.style.width = hpThem + '%';
    bm.classList.toggle('low', hpMe < 30); bt.classList.toggle('low', hpThem < 30);
    if (prev && !over) { if (mx > prev.me) hit('me'); else if (tx > prev.them) hit('them'); }
    const foot = el.querySelector('#td-foot');
    if (!over) {
      el.querySelector('#td-clock').textContent = tdLeft(f.endsAt);
      const lead = mx === tx ? 'You’re tied.' : mx > tx ? `You’re up <b>${mx - tx} XP</b>.` : `You’re down <b>${tx - mx} XP</b>.`;
      foot.innerHTML = `<p>${lead} Every bit of XP you earn in SLAB before midnight is a punch.</p><button class="td-go" id="td-earn" type="button">Go earn XP</button>`;
      foot.querySelector('#td-earn').addEventListener('click', () => { haptic('tap'); closeArena(); });
      return;
    }
    el.querySelector('#td-clock').textContent = 'FINAL'; el.querySelector('#td-clock-k').textContent = 'SCORE';
    const them = esc(tdFirst(f.them.name)), won = f.result === 'won', lost = f.result === 'lost';
    A.pose.me = won ? 'win' : lost ? 'hit' : 'idle'; A.pose.them = lost ? 'win' : won ? 'hit' : 'idle';
    A.mood.me = lost ? 'hit' : 'happy'; A.mood.them = won ? 'hit' : 'happy';
    el.querySelector('#td-f-me').classList.toggle('down', lost); el.querySelector('#td-f-them').classList.toggle('down', won);
    draw();
    if (tdSeen('result') !== f.id) { tdMark('result', f.id); call(won ? 'YOU WIN' : lost ? 'K.O.' : 'DRAW'); haptic(won ? 'success' : 'wrong'); }
    if (won && !f.punishment) {
      foot.innerHTML = `<p>You took <b>${f.stake} XP</b> from ${them}. Pick what they wear for the next 24 hours.</p>
        <div class="td-row2"><button class="td-go" type="button" data-kind="hat">Loser hat</button><button class="td-go" type="button" data-kind="leash">Leash</button></div><p class="td-err" id="td-p-err" role="alert"></p>`;
      foot.querySelectorAll('[data-kind]').forEach(b => b.addEventListener('click', () => {
        haptic('big'); foot.querySelectorAll('[data-kind]').forEach(o => { o.disabled = true; });
        tdCall('punish', { id: f.id, kind: b.dataset.kind }).then(() => { if (TD.last && tdArena === A) { A.fight = TD.last; paint(); } showToast(b.dataset.kind === 'leash' ? `${tdFirst(f.them.name)} is on your leash` : `${tdFirst(f.them.name)} wears the loser hat`, 'ph-trophy'); })
          .catch(e => { foot.querySelectorAll('[data-kind]').forEach(o => { o.disabled = false; }); $('td-p-err').textContent = (e && e.message) || 'Couldn’t save it. Try again.'; });
      }));
      return;
    }
    const worn = f.punishment === 'leash' ? 'a leash' : 'the loser hat';
    foot.innerHTML = `<p>${won ? `You took <b>${f.stake} XP</b> from ${them}. They’re wearing ${worn} for 24 hours.`
      : lost ? `${them} took <b>${f.stake} XP</b> from you${f.punishment ? ` and put you in ${worn} for 24 hours` : ' and gets to pick your punishment'}. Run it back next Thursday.`
      : 'Dead even. Nobody takes any XP. Run it back next Thursday.'}</p><button class="td-go" id="td-done" type="button">Done</button>`;
    foot.querySelector('#td-done').addEventListener('click', () => { haptic('tap'); closeArena(); });
  };
  draw(); paint();
  if (fight.status !== 'active') return;
  if (fresh) { call('FIGHT!', 1100); haptic('big'); }
  A.tick = setInterval(() => { if (tdArena !== A) return; el.querySelector('#td-clock').textContent = tdLeft(A.fight.endsAt); if (new Date(A.fight.endsAt) <= Date.now()) refresh(); }, 1000);
  const refresh = () => {
    const prev = { me: Number(A.fight.me.xp) || 0, them: Number(A.fight.them.xp) || 0 };
    tdCall('state').then(() => {
      if (tdArena !== A) return;
      const next = (TD.current && TD.current.id === A.fight.id && TD.current) || (TD.last && TD.last.id === A.fight.id && TD.last);
      if (!next) return;
      A.fight = next;
      if (next.status !== 'active') { clearInterval(A.tick); clearInterval(A.poll); }
      paint(prev);
    }).catch(() => {});
  };
  A.poll = setInterval(refresh, 15000);
}

// Things the rep should see without going looking: a call-out waiting on them, or a fight that just ended
function tdPrompt(){
  if (!TD || tdArena || $('td-wrap') || !ME.onboarded || document.querySelector('#onboard, .coach')) return;
  const c = TD.current, l = TD.last;
  if (c && c.status === 'pending' && !c.iStarted && tdSeen('asked') !== c.id) { tdMark('asked', c.id); openIncoming(c); return; }
  if (l && l.result && tdSeen('result') !== l.id) openArena(l);
}

if (APP && APP.features.throwdown) {
  // XP the rep earns lands as a punch right away, without waiting for the next check
  setTimeout(tdLoad, 2500);
  setInterval(() => { if (TD && (TD.thursday || TD.current)) tdLoad(); }, 120000);
  window.__tdForeground = tdLoad;
}
