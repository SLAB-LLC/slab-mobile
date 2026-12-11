// ============ ADS FOR FREE REPS, AND WHAT PRO HANDS OUT ============
// Free reps see ads; Pro reps and company reps never do. The ads are SLAB's own and sponsor spots, managed on
// the website at /ads (slabtech sql/pro-perks-and-ads-migration.sql) and loaded at start-up as APP.ads.
//   - a card on the leaderboard and in the Vault
//   - an ad break before a Vault day starts (at most one every 8 minutes; skippable after 5 seconds)
//   - a 15-second ad a rep chooses to watch for +1 coach question or +1 Slots spin (the server caps both)
// Pro reps get their perks when the app opens: 2 streak freezes a month, and a daily spin for solo Pro.

const ADS = (APP && Array.isArray(APP.ads)) ? APP.ads : [];
// with nothing running on the website, Free reps still get SLAB's own Pro ad
const AD_FALLBACK = { id:null, sponsor:null, title:'Go Pro', body:'No ads, the full Vault, Car Mode and as many coach questions as you want.', cta:'Try Pro free', url:'pro', image:null, weight:1 };
const adsOn = () => !!APP && !!PLAN && !planIsPro();
const AD_BREAK_GAP = 8 * 60 * 1000, AD_SKIP_AFTER = 5, AD_REWARD_SECONDS = 15;
let adLastId = null, adLastBreak = 0;
const adCounted = {};

function adPick(){
  const pool = ADS.length > 1 ? ADS.filter(a => a.id !== adLastId) : ADS.length ? ADS : [AD_FALLBACK];
  let r = Math.random() * pool.reduce((s, a) => s + (a.weight || 1), 0), pick = pool[0];
  for (const a of pool) { r -= (a.weight || 1); if (r <= 0) { pick = a; break; } }
  adLastId = pick.id;
  return pick;
}
// a view counts once a minute per ad, however often the screen redraws
function adView(ad){
  if (!ad.id) return;
  const now = Date.now(); if (adCounted[ad.id] && now - adCounted[ad.id] < 60000) return;
  adCounted[ad.id] = now; appSend('adSeen', { id: ad.id });
}
function adTap(ad){
  haptic('tap');
  if (ad.id) appSend('adSeen', { id: ad.id, click:true });
  if (ad.url === 'pro') openGoPro('Pro has no ads.');
  else if (ad.url) appSend('adOpen', { url: ad.url });
}
const adWho = (ad) => ad.sponsor ? 'Sponsored · ' + esc(ad.sponsor) : 'Ad';

document.head.insertAdjacentHTML('beforeend', `<style>
  .ad-card{ position:relative; display:block; width:100%; margin:14px 0; padding:12px 14px 12px; border-radius:14px; border:1px dashed rgba(255,255,255,.22); background:var(--surface); color:var(--text); text-align:left; }
  .ad-card .k{ display:flex; justify-content:space-between; align-items:center; font:700 10px/1.2 'Barlow', sans-serif; letter-spacing:.16em; text-transform:uppercase; color:var(--text-dim); }
  .ad-card .k button{ border:0; background:none; padding:6px 0 6px 12px; color:#ff8a4a; font:700 10px/1.2 'Barlow', sans-serif; letter-spacing:.12em; text-transform:uppercase; cursor:pointer; }
  .ad-card img{ display:block; width:100%; max-height:150px; object-fit:cover; border-radius:10px; margin:8px 0 2px; }
  .ad-card b{ display:block; margin-top:6px; font:700 16px/1.25 'Barlow', sans-serif; }
  .ad-card p{ margin:3px 0 0; font-size:13px; line-height:1.4; color:var(--text-dim); }
  .ad-card .go{ display:inline-block; margin-top:10px; border:0; border-radius:10px; padding:9px 14px; background:#F4711E; color:#0b0b0d; font:700 13px/1 'Barlow', sans-serif; cursor:pointer; }
  .ad-full{ position:absolute; inset:0; z-index:90; display:flex; flex-direction:column; background:#0b0b0d; color:#fff; opacity:0; transition:opacity .2s ease; }
  .ad-full.show{ opacity:1; }
  .ad-top{ display:flex; align-items:center; justify-content:space-between; gap:12px; padding:calc(14px + env(safe-area-inset-top)) 16px 10px; font:700 11px/1.2 'Barlow', sans-serif; letter-spacing:.16em; text-transform:uppercase; color:rgba(255,255,255,.6); }
  .ad-skip{ min-width:96px; border:1px solid rgba(255,255,255,.3); border-radius:999px; padding:9px 14px; background:none; color:#fff; font:700 12px/1 'Barlow', sans-serif; letter-spacing:.08em; font-variant-numeric:tabular-nums; cursor:pointer; }
  .ad-skip:disabled{ opacity:.55; }
  .ad-bar{ height:3px; background:rgba(255,255,255,.12); } .ad-bar i{ display:block; height:100%; width:0; background:#F4711E; transition:width 1s linear; }
  .ad-mid{ flex:1; display:flex; flex-direction:column; justify-content:center; gap:14px; padding:20px 24px; text-align:center; }
  .ad-mid img{ display:block; width:100%; max-height:42vh; object-fit:contain; border-radius:14px; }
  .ad-mid h2{ margin:0; font:700 34px/1.05 'Barlow Condensed', sans-serif; letter-spacing:.01em; text-transform:uppercase; }
  .ad-mid p{ margin:0; font-size:15.5px; line-height:1.45; color:rgba(255,255,255,.78); }
  .ad-foot{ padding:0 20px calc(22px + env(safe-area-inset-bottom)); display:grid; gap:10px; }
  .ad-foot .go{ border:0; border-radius:12px; padding:15px 12px; background:#F4711E; color:#0b0b0d; font:700 15px/1 'Barlow', sans-serif; cursor:pointer; }
  .ad-foot .no{ border:0; background:none; padding:8px; color:rgba(255,255,255,.6); font:600 13px/1.2 'Barlow', sans-serif; cursor:pointer; }
  .ad-foot .go:disabled{ opacity:.5; }
  .ad-foot .err{ min-height:16px; margin:0; font-size:13px; color:#e0664f; text-align:center; }
  .ad-spin{ display:block; width:100%; margin:10px 0 0; border:2px solid #0b0b0d; border-radius:10px; padding:11px 10px; background:#fff; color:#0b0b0d; font:700 13px/1 'Courier Prime', monospace; letter-spacing:.06em; box-shadow:3px 3px 0 #0b0b0d; cursor:pointer; }
  .ad-spin:disabled{ opacity:.5; }
  .ad-row{ display:grid; gap:10px; margin-top:6px; }
  .ad-row .go{ border:0; border-radius:12px; padding:14px 10px; background:#F4711E; color:#0b0b0d; font:700 15px/1 'Barlow', sans-serif; cursor:pointer; }
  .ad-row .alt{ border:0; border-radius:12px; padding:14px 10px; background:var(--surface-2, #1f1f22); color:var(--text); font:700 15px/1 'Barlow', sans-serif; cursor:pointer; }
  @media (prefers-reduced-motion: reduce){ .ad-full{ transition:none; } .ad-bar i{ transition:none; } }
</style>`);

// ---- the card ----
function adCardHTML(ad, where){
  return `<div class="ad-card" data-ad-where="${where}"><span class="k"><span>${adWho(ad)}</span><button type="button" data-ad-off>Remove ads</button></span>
    ${ad.image ? `<img src="${esc(ad.image)}" alt="">` : ''}<b>${esc(ad.title)}</b>${ad.body ? `<p>${esc(ad.body)}</p>` : ''}
    ${ad.url ? `<button class="go" type="button" data-ad-go>${esc(ad.cta)}</button>` : ''}</div>`;
}
const adSlots = {};   // where -> the ad showing there; it changes every 45 seconds, not on every redraw
function adMount(host, where, position){
  if (!host || !adsOn()) return;
  const old = host.querySelector(`.ad-card[data-ad-where="${where}"]`); if (old) old.remove();
  let slot = adSlots[where];
  if (!slot || Date.now() - slot.at > 45000) slot = adSlots[where] = { ad: adPick(), at: Date.now() };
  const ad = slot.ad;
  host.insertAdjacentHTML(position, adCardHTML(ad, where));
  const card = host.querySelector(`.ad-card[data-ad-where="${where}"]`);
  const go = card.querySelector('[data-ad-go]'); if (go) go.onclick = (e) => { e.stopPropagation(); adTap(ad); };
  card.querySelector('[data-ad-off]').onclick = (e) => { e.stopPropagation(); haptic('tap'); openGoPro('Pro has no ads.'); };
  adView(ad);
}
const adBaseBoard = renderLeaderboard;
renderLeaderboard = function(changed){
  adBaseBoard(changed);
  adMount($('leaderboard'), 'board', 'beforeend');
};
const adBaseDays = vxRenderDays;
vxRenderDays = function(){
  adBaseDays();
  const reps = !vxRepOpen && $('vx-days') && $('vx-days').querySelector('.vx-reps');
  if (reps) adMount(reps.parentNode, 'vault', 'beforeend');
};

// ---- the full-screen ad: a break before the Vault, or one a rep chose to watch for a reward ----
// opts.seconds: how long before the button works; opts.reward: the label of what watching earns (can't be skipped)
function adBreak(opts){
  return new Promise((resolve) => {
    const ad = adPick(), secs = opts.seconds;
    const el = document.createElement('div');
    el.className = 'ad-full'; el.id = 'ad-full'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Advertisement');
    el.innerHTML = `<div class="ad-top"><span>${adWho(ad)}</span>${opts.reward ? `<button class="ad-skip" id="ad-cancel" type="button">Cancel</button>` : `<button class="ad-skip" id="ad-skip" type="button" disabled>Skip in ${secs}</button>`}</div>
      <div class="ad-bar"><i id="ad-bar"></i></div>
      <div class="ad-mid">${ad.image ? `<img src="${esc(ad.image)}" alt="">` : ''}<h2>${esc(ad.title)}</h2>${ad.body ? `<p>${esc(ad.body)}</p>` : ''}</div>
      <div class="ad-foot">${ad.url ? `<button class="${opts.reward ? 'no' : 'go'}" id="ad-go" type="button">${esc(ad.cta)}</button>` : ''}
        ${opts.reward ? `<button class="go" id="ad-claim" type="button" disabled>${esc(opts.reward)} in ${secs}s</button><p class="err" id="ad-err" role="alert"></p>` : `<button class="no" id="ad-off" type="button">Pro has no ads</button>`}</div>`;
    $('phone').appendChild(el);
    requestAnimationFrame(() => { el.classList.add('show'); el.querySelector('#ad-bar').style.transitionDuration = secs + 's'; el.querySelector('#ad-bar').style.width = '100%'; });
    adView(ad);
    let left = secs, done = false;
    const finish = (result) => { if (done) return; done = true; clearInterval(timer); el.classList.remove('show'); setTimeout(() => el.remove(), 220); resolve(result); };
    const timer = setInterval(() => {
      left--;
      if (opts.reward) {
        const c = el.querySelector('#ad-claim');
        if (left > 0) c.textContent = `${opts.reward} in ${left}s`; else { c.textContent = opts.reward; c.disabled = false; clearInterval(timer); haptic('tap'); }
      } else {
        const s = el.querySelector('#ad-skip');
        if (left > 0) s.textContent = `Skip in ${left}`; else { s.textContent = 'Skip'; s.disabled = false; clearInterval(timer); }
      }
    }, 1000);
    const go = el.querySelector('#ad-go'); if (go) go.onclick = () => adTap(ad);
    if (opts.reward) {
      el.querySelector('#ad-cancel').onclick = () => { haptic('tap'); finish(false); };
      el.querySelector('#ad-claim').onclick = () => {
        const c = el.querySelector('#ad-claim'); c.disabled = true; haptic('tap');
        Promise.resolve(opts.claim()).then(() => finish(true)).catch(e => { c.disabled = false; el.querySelector('#ad-err').textContent = (e && e.message) || 'Something went wrong. Try again.';
          // a refusal that won't change (the day's cap): let them out
          c.textContent = 'Close'; c.onclick = () => finish(false); });
      };
    } else {
      el.querySelector('#ad-skip').onclick = () => { haptic('tap'); finish(true); };
      el.querySelector('#ad-off').onclick = () => { haptic('tap'); finish(false); openGoPro('Pro has no ads.'); };
    }
  });
}

// an ad break before a Vault day starts (a day a Free rep can't open goes to the Go Pro sheet instead)
const adBaseOpenDay = vxOpenDay;
vxOpenDay = function(rid, n, t){
  const free = typeof proDayOpen !== 'function' || proDayOpen(rid);
  if (!adsOn() || !free || $('ad-full') || Date.now() - adLastBreak < AD_BREAK_GAP) return adBaseOpenDay(rid, n, t);
  adLastBreak = Date.now();
  adBreak({ seconds: AD_SKIP_AFTER }).then(play => { if (play) adBaseOpenDay(rid, n, t); });
};

// ---- watch an ad for a reward ----
function adReward(kind){
  const label = kind === 'spin' ? 'Take my spin' : 'Take my question';
  return adBreak({ seconds: AD_REWARD_SECONDS, reward: label, claim: () => appCall('adReward', { kind }) }).then(ok => {
    if (!ok) return false;
    haptic('success');
    if (kind === 'spin') { showToast('+1 spin', 'ph-star'); if (typeof slotRefresh === 'function') slotRefresh(true); }
    else showToast('1 more question. Ask away.', 'ph-chats-circle');
    return true;
  });
}

// the coach ran out of questions for today: offer an ad for one more
function adCoachOffer(adsLeft){
  if ($('ad-wrap') || $('pl-wrap')) return;
  const wrap = document.createElement('div');
  wrap.className = 'ss-wrap'; wrap.id = 'ad-wrap';
  wrap.innerHTML = `<div class="ss-backdrop" data-close></div><div class="streak-sheet" role="dialog" aria-modal="true"><div class="ss-grab" aria-hidden="true"></div>
    <h2>${chadOn() ? 'Chad’s done for today' : 'That’s today’s question'}</h2>
    <p class="ss-sub">The free plan gets ${chadOn() ? 'three questions with Chad' : 'one coach question'} a day. ${adsLeft > 0 ? `Watch a 15-second ad for one more (${adsLeft} left today), or go Pro and ask as much as you want.` : 'You’ve used today’s ad bonuses too. Pro reps ask as much as they want.'}</p>
    <div class="ad-row">${adsLeft > 0 ? '<button class="alt" id="ad-c-watch" type="button">Watch an ad for 1 more</button>' : ''}<button class="go" id="ad-c-pro" type="button">Try Pro free</button></div></div>`;
  $('phone').appendChild(wrap);
  requestAnimationFrame(() => wrap.classList.add('show'));
  const close = () => { wrap.classList.remove('show'); setTimeout(() => wrap.remove(), 320); };
  wrap.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', close));
  const w = wrap.querySelector('#ad-c-watch'); if (w) w.onclick = () => { haptic('tap'); close(); adReward('coach'); };
  wrap.querySelector('#ad-c-pro').onclick = () => { haptic('tap'); close(); setTimeout(() => openGoPro(chadOn() ? 'Pro reps get Marshall, with no daily limit.' : 'Pro reps ask the coach as much as they want.'), 340); };
}
const adBaseCoach = appCoachReply;
appCoachReply = function(text){
  return adBaseCoach(text).then(res => {
    if (res && res.limited && adsOn()) setTimeout(() => adCoachOffer(Number(res.adsLeft) || 0), 1200);
    return res;
  });
};

// SLAB Slots: a Free rep can watch an ad for a spin
const adBaseSlots = slotRender;
slotRender = function(){
  adBaseSlots();
  const note = $('sl-trade-note'); if (!note) return;
  let b = $('ad-spin');
  if (!adsOn()) { if (b) b.remove(); return; }
  if (!b) {
    note.insertAdjacentHTML('afterend', '<button class="ad-spin" id="ad-spin" type="button">WATCH AN AD: +1 SPIN</button>');
    b = $('ad-spin');
    b.onclick = () => { if (SLOT.busy) return; haptic('tap'); adReward('spin'); };
  }
  b.disabled = !!SLOT.busy;
};

// ---- Pro perks: handed out when the app opens, and again when it comes back after a while ----
let proPerksAt = 0;
function proPerks(){
  if (!APP || !PLAN || PLAN.plan !== 'pro' || Date.now() - proPerksAt < 30 * 60 * 1000) return;
  proPerksAt = Date.now();
  appCall('proPerks').then(list => {
    if (!Array.isArray(list) || !list.length) return;
    list.forEach((g, i) => setTimeout(() => showToast(String(g.label || 'Pro perk'), g.kind === 'spin' ? 'ph-star' : 'ph-crown-simple'), i * 2800));
    if (typeof slotRefresh === 'function') slotRefresh(true);
  }).catch(() => {});
}
if (APP) {
  setTimeout(proPerks, 4000);
  const adBaseForeground = window.__planForeground;
  window.__planForeground = () => { if (adBaseForeground) adBaseForeground(); proPerks(); };
}
