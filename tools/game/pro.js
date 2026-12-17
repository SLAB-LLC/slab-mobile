// ============ WHAT PRO UNLOCKS ============
// The plan itself (Free or Pro, the plan card, Go Pro) is tools/game/plan.js. This is what the plan changes:
//   - The Vault: a Free rep hears a sampler, the first full day from each top rep. Every other day, and the
//     reels cut from those days, are Pro.
//   - The leaderboard: reps paying for Pro on their own carry a PRO chip (look.pro, set by the server).
//   - The locker: two pieces only Pro reps can wear, the Pro headband and the Pro chain.
// Company reps are Pro through their company, so none of this locks anything for them.

document.head.insertAdjacentHTML('beforeend', `<style>
  .vx-day.pro-locked{ position:relative; opacity:.62; }
  .vx-day.pro-locked .vx-chunks{ filter:grayscale(1); opacity:.5; }
  .vx-day .pro-tag{ position:absolute; top:10px; right:10px; display:inline-flex; align-items:center; gap:4px; padding:4px 8px 3px; border-radius:6px; background:#F4711E; color:#0b0b0d; font:700 11px/1 'Barlow', sans-serif; letter-spacing:.12em; }
  .vx-day .free-tag{ display:inline-block; margin-left:8px; padding:2px 6px 1px; border-radius:5px; border:1px solid rgba(244,113,30,.6); color:#ff8a4a; font:700 10px/1.2 'Barlow', sans-serif; letter-spacing:.12em; vertical-align:middle; }
  .pro-up{ display:flex; align-items:center; gap:12px; width:100%; margin:12px 0 4px; padding:12px 14px; border-radius:14px; border:1px solid rgba(244,113,30,.5); background:linear-gradient(100deg, rgba(244,113,30,.16), transparent 70%), var(--surface); color:var(--text); text-align:left; cursor:pointer; }
  .pro-up span{ flex:1; min-width:0; } .pro-up b{ display:block; font:700 15px/1.25 'Barlow', sans-serif; } .pro-up small{ display:block; margin-top:2px; font-size:12.5px; color:var(--text-dim); }
  .pro-up em{ flex:none; padding:8px 12px; border-radius:10px; background:#F4711E; color:#0b0b0d; font:700 13px/1 'Barlow', sans-serif; font-style:normal; }
  .vx-tr.pro-locked{ opacity:.6; }
  .vx-tr .free-tag{ display:inline-block; margin-left:8px; padding:2px 6px 1px; border-radius:5px; border:1px solid rgba(244,113,30,.6); color:#ff8a4a; font:700 10px/1.2 'Barlow', sans-serif; letter-spacing:.12em; vertical-align:middle; }
  .pro-vtag{ display:inline-flex; align-items:center; gap:4px; padding:4px 8px 3px; border-radius:6px; background:#F4711E; color:#0b0b0d; font:700 11px/1 'Barlow', sans-serif; letter-spacing:.1em; }
  .pro-chip{ background:#F4711E !important; color:#0b0b0d !important; font-weight:700; letter-spacing:.1em; }
  .cr-tile[data-v^="pro_"].locked em{ font-size:0; }
  .cr-tile[data-v^="pro_"].locked em i{ font-size:11px; }
  .cr-tile[data-v^="pro_"].locked em::after{ content:'PRO'; font-size:11px; }
</style>`);

// ---- the Vault sampler ----
// a day is free when it is the first one listed for its rep
// (Duncan 2026-12-17: Free reels were down to one, so every rep but Marshall gives away the day with the most reels:
// Rylan's sampler day carries his reels into the Free feed. Marshall's stays his first listed day.)
const proReelsOf = (id) => VX.clips.filter(c => c.rep === id).length;
const proFreeIds = new Map();
const proFreeId = (who) => {
  if (proFreeIds.has(who)) return proFreeIds.get(who);
  const days = vxDaysOf(who);
  const pick = who === 'm' ? days[0] : days.slice().sort((a, b) => proReelsOf(b.id) - proReelsOf(a.id))[0];
  const id = pick ? pick.id : null; proFreeIds.set(who, id); return id;
};
const proFreeDay = (dayId) => { const d = VX.reps.find(r => r.id === dayId); if (!d) return true; const id = proFreeId(d.who); return !id || id === dayId; };
const proDayOpen = (dayId) => planIsPro() || proFreeDay(dayId);
const proVaultPitch = () => { haptic('wrong'); openGoPro('That day is in the full Vault. Pro opens every day from every rep.'); };

const proBaseOpenDay = vxOpenDay;
vxOpenDay = function(rid, n, t){
  if (!proDayOpen(rid)) return proVaultPitch();
  return proBaseOpenDay(rid, n, t);
};
const proBasePass = vxPass;
vxPass = function(c){ return proDayOpen(c.rep) && proBasePass(c); };
const proBaseTrending = vxTrending;
vxTrending = function(){ return planIsPro() ? proBaseTrending() : VX.clips.filter(c => proDayOpen(c.rep)).sort((a, b) => vxLikes(b) - vxLikes(a)).slice(0, 5); };

const proBaseRep = vxRenderRep;
vxRenderRep = function(el, rid){
  proBaseRep(el, rid);
  if (planIsPro()) return;
  let locked = 0;
  el.querySelectorAll('.vx-day[data-day]').forEach(d => {
    if (proDayOpen(d.dataset.day)) { const b = d.querySelector('b'); if (b) b.insertAdjacentHTML('beforeend', '<span class="free-tag">FREE</span>'); return; }
    locked++;
    d.classList.add('pro-locked');
    d.insertAdjacentHTML('beforeend', '<span class="pro-tag"><i class="ph-fill ph-lock-simple" aria-hidden="true"></i>PRO</span>');
    // the base handler would start the day: take the tap first
    d.onclick = (e) => { e.stopPropagation(); proVaultPitch(); };
  });
  // Marshall's videos (Duncan 2026-12-17): a Free rep gets the first one, the rest are Pro
  const vids = [...el.querySelectorAll('[data-vid]')];
  vids.slice(1).forEach(v => {
    v.classList.add('pro-locked');
    const t = v.lastElementChild; if (t) t.innerHTML = '<span class="pro-vtag"><i class="ph-fill ph-lock-simple" aria-hidden="true"></i>PRO</span>';
    v.onclick = (e) => { e.stopPropagation(); haptic('wrong'); openGoPro('That video is in the full Vault. Pro opens every video.'); };
  });
  if (vids.length) { const b = vids[0].querySelector('b'); if (b) b.insertAdjacentHTML('beforeend', '<span class="free-tag">FREE</span>'); }
  if (vids.length > 1) {
    vids[0].closest('.vx-box').parentElement.lastElementChild.insertAdjacentHTML('afterend', `<button class="pro-up" id="pro-up" type="button"><span><b>${vids.length - 1} more ${vids.length === 2 ? 'video' : 'videos'} in the full Vault</b><small>Pro opens every video from every rep</small></span><em>Go Pro</em></button>`);
    $('pro-up').onclick = () => { haptic('tap'); openGoPro('Pro opens the full Vault.'); };
  }
  const tile = el.querySelector('.vx-tile[data-sub="videos"] em');
  if (tile && !vids.length && vxRepVideoCount(rid) > 1) tile.insertAdjacentHTML('beforeend', ' · 1 free');
  if (!locked) return;
  const box = el.querySelector('.vx-day[data-day]').closest('.vx-box');
  box.insertAdjacentHTML('afterend', `<button class="pro-up" id="pro-up" type="button"><span><b>${locked} more ${locked === 1 ? 'day' : 'days'} in the full Vault</b><small>Pro opens every day from every rep, and keeps it playing in Car Mode.</small></span><em>Go Pro</em></button>`);
  $('pro-up').onclick = () => { haptic('tap'); openGoPro('Pro opens the full Vault.'); };
};
// a day a Free rep was halfway through before the Vault was gated: start them on a free one instead
if (APP && !planIsPro() && vxS.prog && !proDayOpen(vxS.prog.rid)) { vxS.prog = null; vxSave(); }

// ---- the PRO chip on the leaderboard ----
const proBaseChips = lbChips;
lbChips = function(rep){
  const paid = rep.you ? (PLAN && PLAN.plan === 'pro' && PLAN.source === 'subscription') : !!(rep.look && rep.look.pro);
  return (paid ? '<span class="fx-chip pro-chip">PRO</span>' : '') + proBaseChips(rep);
};

// ---- Pro gear: the headband and the chain ----
const PRO_GEAR = [['hat', 'pro_band', 'Pro headband'], ['extra', 'pro_chain', 'Pro chain']];
// (no plan from the server means plans aren't switched on for this rep yet: no Pro pieces in the locker)
if (!APP || PLAN) PRO_GEAR.forEach(([slot, id, name]) => { if (GEAR[slot]) { GEAR[slot].push({ id, name, xp:0, limited:'pro' }); LIMITED[id] = { season:'pro', slot }; } });
const PRO_IDS = new Set(PRO_GEAR.map(g => g[1]));
const proBaseHint = limitedHint;
limitedHint = function(id){ return LIMITED[id] && LIMITED[id].season === 'pro' ? 'Pro only' : proBaseHint(id); };
// a locked Pro piece opens the Go Pro sheet instead of a toast
document.addEventListener('click', (e) => {
  const t = e.target.closest && e.target.closest('.cr-tile.locked[data-v^="pro_"]');
  if (!t || planIsPro()) return;
  e.stopPropagation(); haptic('tap'); openGoPro('The Pro headband and chain are for Pro reps.');
}, true);

const proWearCache = new Map();
const proBaseSprite = spriteCanvas;
spriteCanvas = function(look, pose, mood, flash){
  const band = look && look.hat === 'pro_band', chain = look && look.extra === 'pro_chain';
  if (!band && !chain) return proBaseSprite(look, pose, mood, flash);
  const plain = { ...look }; if (band) plain.hat = 'none'; if (chain) plain.extra = 'none';
  const key = JSON.stringify([plain, pose, mood, !!flash, band, chain]);
  let c = proWearCache.get(key); if (c) return c;
  const a = proBaseSprite(plain, pose, mood, flash);
  c = document.createElement('canvas'); c.width = SPR_W; c.height = SPR_H;
  const g = c.getContext('2d'); g.drawImage(a, 0, 0);
  const A = a.getContext('2d').getImageData(0, 0, SPR_W, SPR_H).data;
  const solid = (x, y) => x >= 0 && x < SPR_W && y >= 0 && y < SPR_H && A[(y * SPR_W + x) * 4 + 3] > 0;
  let top = 2;
  for (let y = 0; y < SPR_H; y++) { let hit = false; for (let x = 0; x < SPR_W; x++) if (solid(x, y)) { hit = true; break; } if (hit) { top = y; break; } }
  const dy = top - 2;
  const px = (x, y, col) => { g.fillStyle = col; g.fillRect(x, y + dy, 1, 1); };
  const view = /^(up|knock-)/.test(pose || '') ? 'back' : /^(side|knockside)/.test(pose || '') ? 'side' : 'front';
  const O = '#F4711E', OL = '#ff9a4d', OD = '#b84f0e', K = '#141416', G = '#ffcf4a', GD = '#c8932a';
  if (band) {
    // wraps the head exactly: only where the head already has pixels on those rows
    // (a raised arm on the same rows is not the head: stay with the run of pixels around the middle)
    const on = (x) => solid(x, 7 + dy) || solid(x, 8 + dy);
    let mid = 17; while (mid < SPR_W && !on(mid)) mid++;
    let x0 = mid, x1 = mid; while (on(x0 - 1)) x0--; while (on(x1 + 1)) x1++;
    for (let x = x0; x <= Math.min(x1, x0 + 19); x++) { px(x, 6, OL); px(x, 7, O); px(x, 8, OD); }
    if (view === 'front') { px(17, 6, K); px(18, 6, K); px(17, 7, K); px(18, 7, K); }
    if (view === 'back') { [[16, 9], [15, 10], [15, 11], [19, 9], [20, 10], [20, 11]].forEach(([x, y]) => px(x, y, O)); px(17, 8, K); px(18, 8, K); }
    if (view === 'side') { let x0 = 0; while (x0 < SPR_W && !solid(x0, 7 + dy)) x0++; [[x0 - 1, 8], [x0 - 2, 9], [x0 - 2, 10], [x0 - 1, 10]].forEach(([x, y]) => px(x, y, O)); }
  }
  if (chain && view !== 'back') {
    if (view === 'side') {
      [[16, 22], [17, 23], [18, 23], [19, 24], [20, 24], [21, 25]].forEach(([x, y]) => px(x, y, G));
      for (let y = 26; y <= 28; y++) for (let x = 21; x <= 23; x++) px(x, y, y === 28 ? OD : O);
      px(22, 27, K);
    } else {
      [[13, 22], [14, 23], [15, 24], [16, 25], [22, 22], [21, 23], [20, 24], [19, 25]].forEach(([x, y]) => px(x, y, G));
      px(17, 26, GD); px(18, 26, GD);
      // the plate: an orange tag with a black stud
      for (let y = 27; y <= 31; y++) for (let x = 15; x <= 20; x++) px(x, y, y === 27 || y === 31 || x === 15 || x === 20 ? K : y === 28 ? OL : O);
      px(17, 29, K); px(18, 29, K);
    }
  }
  if (proWearCache.size > 300) proWearCache.clear();
  proWearCache.set(key, c);
  return c;
};
// Pro lapsed: the Pro pieces come off
if (APP && !planIsPro() && ME.look && (PRO_IDS.has(ME.look.hat) || PRO_IDS.has(ME.look.extra))) {
  if (PRO_IDS.has(ME.look.hat)) ME.look.hat = 'none';
  if (PRO_IDS.has(ME.look.extra)) ME.look.extra = 'none';
  setTimeout(() => { saveMe(); applyMe(); }, 1500);
}
