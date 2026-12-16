// ============ GEAR UNLOCK REVEALS ============
// Alston 2026-12-15: when a rep's XP crosses a piece of gear's mark, a full-screen card shows it on them (their own
// rep, turning, wearing it) with two buttons: Equip puts it on now, Claim keeps it in the locker for later. Several
// at once (one big grant can open three) come one card after another, cheapest first, with "1 of 3" on the card.
//
// What counts: XP gear only (GEAR entries with xp > 0, any company's pack). Holiday, Slots and Pro pieces have their
// own ways in and stay out of this. The cards a rep has answered are kept on the phone per account
// (localStorage); the first time this runs for a rep, everything already open is marked answered, so nobody gets a
// pile of cards for gear they've had for weeks. A rep who closes the app on a card sees it again next time.
// SLAB super admins (every piece open) never get cards.
//
// Test switch (Alston 2026-12-15): tap the XP pill 5 times quickly to play three test cards, marked TEST, on any
// account, super admins included. They're the rep's three best pieces (topped up with the next locked ones if they
// have fewer). Equip works on pieces the rep really has; nothing a test card does counts as seen.
//
// Every XP change in the page ends in updateXPBadge(), so that's the hook: a grant, the native 'xp' event, a Slots
// win, a Vault minute. The check waits a beat so the "+15 XP" toast lands first, and waits out onboarding.

const UNLOCK_WAIT_MS = 1300;
const unlockSeenKey = () => 'slab.unlocksSeen.' + ((APP && APP.me && APP.me.id) || 'demo');
const unlockSlotWord = { top:'Top', hat:'Hat', pants:'Pants', shoes:'Shoes', extra:'Extra', ride:'Ride' };
const unlockKey = (g) => g.slot + ':' + g.id;

function unlockSeen(){
  try { const v = JSON.parse(localStorage.getItem(unlockSeenKey()) || 'null'); return Array.isArray(v) ? new Set(v) : null; } catch (e) { return null; }
}
function unlockSaveSeen(set){ try { localStorage.setItem(unlockSeenKey(), JSON.stringify([...set])); } catch (e) {} }

// every XP piece the rep's XP has opened, cheapest first. ALL_GEAR is this company's list: company modules push
// their pieces in only where the company runs them (Cade's goat, Ronin's board), so read it fresh each time.
function unlockOpenGear(){
  if (typeof ALL_GEAR === 'undefined') return [];
  return ALL_GEAR
    .filter(g => g.xp > 0 && !g.limited && currentXP >= g.xp && !(typeof limitedLocked === 'function' && limitedLocked(g.id)))
    .slice().sort((a, b) => a.xp - b.xp);
}

const unlockQueue = [];
let unlockShowing = null, unlockTimer = 0;

function unlockCheck(){
  clearTimeout(unlockTimer);
  unlockTimer = setTimeout(() => appSafe('unlock check', unlockRun), UNLOCK_WAIT_MS);
}
function unlockRun(){
  if (APP && APP.me && (APP.me.superAdmin || APP.me.allGear)) return;
  const open = unlockOpenGear();
  let seen = unlockSeen();
  if (!seen) { unlockSaveSeen(new Set(open.map(unlockKey))); return; }   // first run: what's open now is old news
  if (!ME.onboarded || document.getElementById('onboard')) { unlockCheck(); return; }
  open.forEach(g => {
    const k = unlockKey(g);
    if (!seen.has(k) && !unlockQueue.some(q => unlockKey(q) === k) && !(unlockShowing && unlockKey(unlockShowing) === k)) unlockQueue.push(g);
  });
  if (!unlockShowing) unlockNext();
}

function unlockEquipPatch(g){
  if (g.slot === 'extra' && typeof extrasOf === 'function') {
    const list = extrasOf(ME.look);
    return extrasPatch(list.includes(g.id) ? list : toggleExtra(list, g.id));
  }
  return { [g.slot]:g.id };
}

function unlockNext(){
  const g = unlockQueue.shift();
  const old = document.querySelector('.ul-wrap');
  if (!g) { unlockShowing = null; if (old) { old.classList.add('leaving'); setTimeout(() => old.remove(), 260); } return; }
  unlockShowing = g;
  const total = unlockQueue.length + 1 + (unlockNext.done || 0);
  const n = (unlockNext.done || 0) + 1;
  const wrap = document.createElement('div');
  wrap.className = 'ul-wrap' + (old ? ' keep' : '');   // card after card: the backdrop stays put
  wrap.setAttribute('role', 'dialog');
  wrap.setAttribute('aria-modal', 'true');
  wrap.setAttribute('aria-label', 'Unlocked: ' + g.name);
  const left = unlockQueue.length + 1;   // this card and every one after it
  wrap.innerHTML = `${left > 1 ? `<div class="ul-bar">
      <span><b class="num">${left}</b> items unlocked</span>
      <button class="ul-all"><i class="ph ph-check" aria-hidden="true"></i>Claim all</button>
    </div>` : ''}
    <div class="ul-card">
      ${total > 1 ? `<div class="ul-count num">${n} of ${total}</div>` : ''}
      <div class="ul-kick">${g.test ? 'Test · ' : ''}${g.slot === 'ride' ? 'New ride unlocked' : 'New gear unlocked'}</div>
      <div class="ul-stage">
        <div class="ul-rays" aria-hidden="true"></div>
        <div class="ul-glow" aria-hidden="true"></div>
        <canvas width="160" height="205" aria-hidden="true"></canvas>
        <div class="ul-floor" aria-hidden="true"></div>
      </div>
      <div class="ul-slot">${unlockSlotWord[g.slot] || 'Gear'}</div>
      <h2 class="ul-name"></h2>
      <div class="ul-xp num"><i class="ph-fill ph-lightning" aria-hidden="true"></i>Unlocked at ${g.xp.toLocaleString()} XP</div>
      <div class="ul-acts">
        <button class="btn btn-primary ul-equip"><i class="ph-fill ph-star" aria-hidden="true"></i>Equip</button>
        <button class="btn btn-quiet ul-claim"><i class="ph ph-check" aria-hidden="true"></i>Claim</button>
      </div>
    </div>`;
  wrap.querySelector('.ul-name').textContent = g.name;
  if (old) old.remove();
  $('phone').appendChild(wrap);
  // the rep as they'd look in it: their own look with this piece on, turning slowly
  const preview = { ...ME.look, ...unlockEquipPatch(g) };
  liveSprite(wrap.querySelector('canvas'), () => preview, { turn:true, ride:g.slot === 'ride' });
  requestAnimationFrame(() => requestAnimationFrame(() => wrap.classList.add('show')));
  haptic('big');

  const answer = (equip) => {
    if (wrap.dataset.done) return;
    wrap.dataset.done = '1';
    if (!g.test) { const seen = unlockSeen() || new Set(); seen.add(unlockKey(g)); unlockSaveSeen(seen); }
    unlockNext.done = (unlockNext.done || 0) + 1;
    if (equip && g.test && !gearUnlocked(g)) {
      showToast('Test card: ' + g.name + ' isn\u2019t unlocked yet', 'ph-lock-simple');
      haptic('wrong');
    } else if (equip) {
      Object.assign(ME.look, unlockEquipPatch(g));
      saveMe(); applyMe();
      if (typeof refreshStreetRide === 'function') appSafe('unlock ride', refreshStreetRide);
      if ($('phone').classList.contains('me-open')) renderProfile(true);
      showToast('Equipped: ' + g.name, 'ph-star');
      haptic('success');
    } else {
      showToast(g.name + ' is in your locker', 'ph-check');
      haptic('tap');
    }
    if (!unlockQueue.length) unlockNext.done = 0;
    wrap.classList.add('next');
    setTimeout(unlockNext, 240);
  };
  wrap.querySelector('.ul-equip').addEventListener('click', () => answer(true));
  wrap.querySelector('.ul-claim').addEventListener('click', () => answer(false));
  // Claim all: every card left goes to the locker as it is, nothing equipped
  const all = wrap.querySelector('.ul-all');
  if (all) all.addEventListener('click', () => {
    if (wrap.dataset.done) return;
    wrap.dataset.done = '1';
    const rest = [g, ...unlockQueue.splice(0)];
    const seen = unlockSeen() || new Set();
    rest.forEach(x => { if (!x.test) seen.add(unlockKey(x)); }); unlockSaveSeen(seen);
    unlockNext.done = 0;
    showToast(rest.length + ' items are in your locker', 'ph-check');
    haptic('success');
    unlockNext();
  });
}

function unlockTest(){
  if (unlockQueue.some(x => x.test) || (unlockShowing && unlockShowing.test)) return;
  const xp = (g) => g.xp > 0 && !g.limited;
  const have = ALL_GEAR.filter(g => xp(g) && gearUnlocked(g)).sort((a, b) => b.xp - a.xp).slice(0, 3);
  const more = ALL_GEAR.filter(g => xp(g) && !gearUnlocked(g)).sort((a, b) => a.xp - b.xp).slice(0, 3 - have.length);
  const picks = [...have, ...more].sort((a, b) => a.xp - b.xp).map(g => ({ ...g, test:true }));
  if (!picks.length) { showToast('No gear to test with', 'ph-lock-simple'); return; }
  haptic('success');
  unlockQueue.push(...picks);
  if (!unlockShowing) unlockNext();
}

appSafe('gear unlocks', () => {
  const baseBadge = updateXPBadge;
  updateXPBadge = function(){ const r = baseBadge.apply(this, arguments); unlockCheck(); return r; };
  document.head.insertAdjacentHTML('beforeend', `<style>
  .ul-wrap{ position:absolute; inset:0; z-index:2147483000; display:flex; flex-direction:column; gap:12px; align-items:center; justify-content:center; padding:24px 20px;
    background:radial-gradient(120% 80% at 50% 40%, rgba(12,12,14,0.78), rgba(5,5,6,0.94)); opacity:0; transition:opacity 0.25s ease; }
  .ul-wrap.show, .ul-wrap.keep{ opacity:1; }
  .ul-wrap.keep{ transition:none; }
  .ul-wrap.leaving{ opacity:0; }
  .ul-card{ position:relative; width:100%; max-width:340px; display:flex; flex-direction:column; align-items:center; text-align:center;
    padding:22px 20px 20px; border-radius:var(--r-card); background:var(--surface); border:1px solid var(--amber-line);
    box-shadow:0 30px 60px -20px rgba(0,0,0,0.85), 0 0 0 1px rgba(0,0,0,0.4);
    transform:translateY(18px) scale(0.92); opacity:0; transition:transform 0.5s var(--ease-spring), opacity 0.3s ease; }
  .ul-wrap.show .ul-card{ transform:none; opacity:1; }
  .ul-wrap.next .ul-card{ transform:translateX(-30px) scale(0.96); opacity:0; transition:transform 0.24s ease-in, opacity 0.2s ease-in; }
  .ul-bar{ width:100%; max-width:340px; display:flex; align-items:center; justify-content:space-between; gap:12px;
    padding:8px 8px 8px 16px; border-radius:999px; background:var(--surface-2); border:1px solid var(--border); }
  .ul-bar span{ font:600 14px/1 'Barlow', sans-serif; color:var(--text-dim); }
  .ul-bar b{ color:var(--amber); font-weight:800; margin-right:2px; }
  .ul-all{ display:flex; align-items:center; gap:6px; min-height:36px; padding:0 14px; border:0; border-radius:999px; cursor:pointer;
    background:var(--amber); color:#14161b; font:700 14px/1 'Barlow', sans-serif; }
  .ul-all:active{ transform:scale(0.97); }
  .ul-count{ position:absolute; top:14px; right:16px; font:700 12px/1 'Barlow', sans-serif; color:var(--text-dim); letter-spacing:.06em; }
  .ul-kick{ font:700 11px/1 'Barlow', sans-serif; letter-spacing:.18em; text-transform:uppercase; color:var(--amber); }
  .ul-stage{ position:relative; width:100%; height:228px; margin:10px 0 6px; display:flex; align-items:flex-end; justify-content:center; overflow:hidden; border-radius:var(--r-ctl); }
  .ul-rays{ position:absolute; left:50%; top:46%; width:520px; height:520px; margin:-260px 0 0 -260px; opacity:0.5;
    background:repeating-conic-gradient(from 0deg, var(--amber-dim) 0deg 9deg, transparent 9deg 24deg);
    -webkit-mask:radial-gradient(circle, #000 18%, transparent 62%); mask:radial-gradient(circle, #000 18%, transparent 62%);
    animation:ul-spin 18s linear infinite; }
  .ul-glow{ position:absolute; left:50%; top:46%; width:200px; height:200px; margin:-100px 0 0 -100px; border-radius:50%;
    background:radial-gradient(circle, var(--amber-line), transparent 68%); animation:ul-pulse 2.4s ease-in-out infinite; }
  .ul-stage canvas{ position:relative; width:160px; height:205px; image-rendering:pixelated; margin-bottom:12px;
    animation:ul-pop 0.6s var(--ease-spring) 0.12s both; }
  .ul-floor{ position:absolute; bottom:10px; left:50%; width:120px; height:14px; margin-left:-60px; border-radius:50%; background:rgba(0,0,0,0.45); }
  .ul-slot{ margin-top:4px; font:700 11px/1 'Barlow', sans-serif; letter-spacing:.14em; text-transform:uppercase; color:var(--text-dim); }
  .ul-name{ margin:6px 0 4px; font-family:'Barlow Condensed',sans-serif; font-size:30px; line-height:1.05; font-weight:700; color:var(--text); text-wrap:balance; }
  .ul-xp{ display:flex; align-items:center; gap:5px; font-size:13px; color:var(--text-dim); }
  .ul-xp i{ color:var(--amber); }
  .ul-acts{ display:grid; grid-template-columns:1fr 1fr; gap:10px; width:100%; margin-top:18px; }
  .ul-acts .btn{ display:flex; align-items:center; justify-content:center; gap:7px; min-height:48px; }
  @keyframes ul-spin{ to{ transform:rotate(360deg); } }
  @keyframes ul-pulse{ 0%,100%{ transform:scale(0.92); opacity:0.8; } 50%{ transform:scale(1.08); opacity:1; } }
  @keyframes ul-pop{ from{ transform:translateY(16px) scale(0.6); opacity:0; } to{ transform:none; opacity:1; } }
  @media (prefers-reduced-motion: reduce){ .ul-rays, .ul-glow, .ul-stage canvas{ animation:none; } .ul-card{ transition:opacity 0.2s; transform:none; } }
</style>`);
  // a rep who earned gear while the app was closed (or on another phone) sees it once the page is up
  setTimeout(unlockCheck, 2500);
  // the test switch: 5 quick taps on the XP pill (holding it is the course-ad test in zak.js)
  const pill = $('xp-pill');
  if (pill) { let taps = [];
    pill.addEventListener('click', () => {
      const now = Date.now(); taps = taps.filter(t => now - t < 2000); taps.push(now);
      if (taps.length >= 5) { taps = []; appSafe('unlock test', unlockTest); }
    }); }
});
