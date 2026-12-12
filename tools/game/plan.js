// ============ PLANS: FREE AND PRO ============
// Reps on a company are Pro (their company pays). A rep with no company is Free until they start SLAB Pro
// ($20/mo, 7 days free the first time). The plan is my_plan() in slabtech sql/solo-plans-migration.sql and
// arrives as APP.plan; when it's missing (older database) nothing here shows.
// Paying happens on the website, never in the app: 'goPro' asks the server for a Stripe checkout link and the
// app opens it in the browser. 'managePlan' opens the rep's Stripe billing page the same way.
// The profile also gets "Delete my account" (the App Store requires it wherever people can sign up themselves).

// SLAB admins are always Pro, so to see what a Free rep or a paying Pro rep sees they pick one on their plan
// card ("Test as"). It only changes what this phone shows; the server still knows them as an admin.
const planTestMode = () => { if (!(APP && APP.me.superAdmin)) return null; try { const m = localStorage.getItem('slab.planTest'); return m === 'free' || m === 'pro' ? m : null; } catch (e) { return null; } };
const planWithTest = (p) => { const m = p && planTestMode(); return m === 'free' ? { plan:'free', source:'free', status:null, trial_available:true, test:true } : m === 'pro' ? { plan:'pro', source:'subscription', status:'active', current_period_end:new Date(Date.now() + 30 * 864e5).toISOString(), test:true } : p; };
let PLAN = planWithTest((APP && APP.plan) || null);
const planIsPro = () => !PLAN || PLAN.plan === 'pro';
const planNice = (iso) => { const d = new Date(iso); return isNaN(d) ? '' : d.toLocaleDateString('en-US', { month:'short', day:'numeric' }); };

document.head.insertAdjacentHTML('beforeend', `<style>
  .pl-card{ position:relative; overflow:hidden; }
  .pl-top{ display:flex; align-items:center; gap:10px; margin-bottom:6px; }
  .pl-badge{ flex:none; padding:4px 9px 3px; border-radius:6px; font:700 12px/1 'Barlow', sans-serif; letter-spacing:.14em; background:var(--surface-2, #1f1f22); color:var(--text-dim); }
  .pl-badge.pro{ background:#F4711E; color:#0b0b0d; }
  .pl-name{ font:700 16px/1.2 'Barlow', sans-serif; color:var(--text); }
  .pl-sub{ font-size:13px; line-height:1.4; color:var(--text-dim); margin:0 0 10px; }
  .pl-go{ width:100%; border:0; border-radius:12px; padding:14px 12px; background:#F4711E; color:#0b0b0d; font:700 15px/1 'Barlow', sans-serif; cursor:pointer; }
  .pl-go:disabled{ opacity:.6; }
  .pl-quiet{ width:100%; }
  .pl-list{ display:grid; gap:10px; margin:6px 0 16px; }
  .pl-list div{ display:flex; gap:10px; align-items:flex-start; font-size:14.5px; line-height:1.35; color:var(--text); }
  .pl-list i{ flex:none; color:#F4711E; font-size:19px; margin-top:1px; }
  .pl-fine{ margin:10px 0 0; font-size:12px; line-height:1.45; color:var(--text-dim); text-align:center; }
  .pl-err{ min-height:18px; margin:8px 0 0; font-size:13px; color:#e0664f; text-align:center; }
  .pl-del{ display:block; width:100%; margin-top:14px; padding:8px; border:0; background:none; color:var(--text-dim); font:400 12.5px/1 'Barlow', sans-serif; text-decoration:underline; text-underline-offset:3px; cursor:pointer; }
  .pl-input{ width:100%; margin-top:6px; padding:13px 12px; border-radius:12px; border:1px solid rgba(255,100,80,.45); background:var(--surface-2, #1f1f22); color:var(--text); font:700 16px/1 'Courier Prime', monospace; letter-spacing:.2em; text-align:center; }
  .pl-kill{ width:100%; margin-top:12px; border:0; border-radius:12px; padding:14px 12px; background:#c8402c; color:#fff; font:700 15px/1 'Barlow', sans-serif; cursor:pointer; }
  .pl-kill:disabled{ opacity:.4; }
  .pl-test{ display:flex; align-items:center; gap:6px; margin-top:12px; padding-top:12px; border-top:1px dashed rgba(255,255,255,.16); }
  .pl-test span{ flex:none; margin-right:4px; font:700 10.5px/1 'Barlow', sans-serif; letter-spacing:.14em; text-transform:uppercase; color:var(--text-dim); }
  .pl-test button{ flex:1; border:1px solid rgba(255,255,255,.18); border-radius:9px; padding:9px 4px; background:none; color:var(--text); font:600 12.5px/1 'Barlow', sans-serif; cursor:pointer; }
  .pl-test button.on{ background:#F4711E; border-color:#F4711E; color:#0b0b0d; font-weight:700; }
</style>`);

function planTestHTML(){
  if (!(APP && APP.me.superAdmin)) return '';
  const m = planTestMode() || 'admin';
  return `<div class="pl-test" role="group" aria-label="Test the app as"><span>Test as</span>${[['admin', 'Admin'], ['free', 'Free rep'], ['pro', 'Pro rep']].map(([k, n]) => `<button type="button" data-plan-test="${k}" aria-pressed="${m === k}"${m === k ? ' class="on"' : ''}>${n}</button>`).join('')}</div>`;
}
function planCardHTML(){
  if (!APP || !PLAN) return '';
  return planCardInner().replace(/<\/div>$/, planTestHTML() + '</div>');
}
function planCardInner(){
  if (PLAN.source === 'company' || PLAN.source === 'admin') {
    return `<div class="me-card pl-card"><div class="pl-top"><span class="pl-badge pro">PRO</span><span class="pl-name">${PLAN.source === 'admin' ? 'SLAB admin' : 'Through ' + esc(APP.me.companyName || 'your company')}</span></div>
      <p class="pl-sub" style="margin:0">Your company's plan gives you everything in Pro.</p></div>`;
  }
  if (PLAN.plan === 'pro') {
    const trial = PLAN.status === 'trialing' && PLAN.trial_end;
    const line = PLAN.cancel_at_period_end ? `Pro ends ${planNice(PLAN.current_period_end || PLAN.trial_end)}. You won't be charged again.`
      : trial ? `Free trial until ${planNice(PLAN.trial_end)}, then $20 a month.`
      : PLAN.status === 'past_due' ? 'Your last payment didn’t go through. Update your card to keep Pro.'
      : `$20 a month. Renews ${planNice(PLAN.current_period_end)}.`;
    return `<div class="me-card pl-card"><div class="pl-top"><span class="pl-badge pro">PRO</span><span class="pl-name">SLAB Pro</span></div>
      <p class="pl-sub">${line}</p>
      <button class="btn btn-quiet pl-quiet" id="pl-manage" type="button">Manage or cancel</button></div>`;
  }
  return `<div class="me-card pl-card"><div class="pl-top"><span class="pl-badge">FREE</span><span class="pl-name">Free plan</span></div>
    <p class="pl-sub">Pro opens the whole Vault and takes the limit off your coach.</p>
    <button class="pl-go" id="pl-go" type="button">${PLAN.trial_available === false ? 'Go Pro' : 'Try Pro free for 7 days'}</button></div>`;
}

function planRefresh(){
  if (!APP || !PLAN) return Promise.resolve();
  return appCall('plan').then(p => {
    if (!p) return;
    const was = PLAN.plan;
    APP.plan = p; PLAN = planWithTest(p);
    chadApply();
    if (was !== 'pro' && p.plan === 'pro') { haptic('success'); showToast('You have Pro', 'ph-crown-simple'); }
    if ($('phone').classList.contains('me-open')) renderProfile(true);
  }).catch(() => {});
}

// After the rep leaves for checkout or billing, keep checking for a couple of minutes so Pro shows up on its own
let planPoll = null;
function planWatch(){
  clearInterval(planPoll);
  let n = 0;
  planPoll = setInterval(() => { if (++n > 30) { clearInterval(planPoll); return; } planRefresh(); }, 4000);
}

function planSheet(inner, id){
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

// reason: an optional line on top saying what the rep just ran into (e.g. the Vault lock)
function openGoPro(reason){
  if (!APP || !PLAN || planIsPro()) return;
  const trial = PLAN.trial_available !== false;
  const { wrap, close } = planSheet(`
    <h2>${trial ? 'Try SLAB Pro free' : 'Go Pro'}</h2>
    <p class="ss-sub">${reason ? esc(reason) + ' ' : ''}${trial ? '7 days free, then $20 a month.' : '$20 a month.'}</p>
    <div class="pl-list">
      <div><i class="ph-fill ph-lock-open" aria-hidden="true"></i><span>The whole Vault: every day, every pitch</span></div>
      <div><i class="ph-fill ph-chats-circle" aria-hidden="true"></i><span>Ask your coach as much as you want</span></div>
      <div><i class="ph-fill ph-headphones" aria-hidden="true"></i><span>Car Mode: audio keeps playing when you leave the app</span></div>
      <div><i class="ph-fill ph-crown-simple" aria-hidden="true"></i><span>Pro badge on the leaderboard</span></div>
    </div>
    <button class="pl-go" id="pl-start" type="button">${trial ? 'Start my free trial' : 'Continue'}</button>
    <p class="pl-err" id="pl-err" role="alert"></p>
    <p class="pl-fine">Opens slabtraining.com to finish. Cancel any time from your profile.</p>`, 'pl-wrap');
  wrap.querySelector('#pl-start').addEventListener('click', (e) => {
    const b = e.currentTarget;
    haptic('tap'); b.disabled = true; b.textContent = 'Opening...';
    appCall('goPro').then(() => { planWatch(); close(); })
      .catch(err => { b.disabled = false; b.textContent = trial ? 'Start my free trial' : 'Continue'; wrap.querySelector('#pl-err').textContent = (err && err.message) || 'Couldn’t open checkout. Try again.'; });
  });
}

function openDeleteAccount(){
  const pro = PLAN && PLAN.source === 'subscription';
  const { wrap } = planSheet(`
    <h2>Delete your account?</h2>
    <p class="ss-sub">This erases your login, XP, streak, gear and progress for good. It can’t be undone.${pro ? ' Your Pro plan is cancelled first.' : ''}</p>
    <label style="display:block;font-size:13px;color:var(--text-dim)">Type DELETE to confirm
      <input class="pl-input" id="pl-del-in" type="text" autocapitalize="characters" autocorrect="off" autocomplete="off" maxlength="6"></label>
    <button class="pl-kill" id="pl-del-go" type="button" disabled>Delete my account</button>
    <p class="pl-err" id="pl-del-err" role="alert"></p>
    <button class="btn btn-quiet pl-quiet" type="button" data-close>Keep my account</button>`, 'pl-del-wrap');
  const input = wrap.querySelector('#pl-del-in'), go = wrap.querySelector('#pl-del-go');
  input.addEventListener('input', () => { go.disabled = input.value.trim().toUpperCase() !== 'DELETE'; });
  go.addEventListener('click', () => {
    haptic('tap'); go.disabled = true; go.textContent = 'Deleting...';
    appCall('deleteAccount').catch(err => { go.disabled = false; go.textContent = 'Delete my account'; wrap.querySelector('#pl-del-err').textContent = (err && err.message) || 'Couldn’t delete the account. Try again.'; });
  });
}

// ---- Car Mode: Vault audio keeps playing after you leave the app. Pro only. ----
// The app tells the page when it goes to the background and comes back (src/game/GameScreen.tsx).
// A Free rep's audio stops, the phone gets a "Car Mode is a Pro feature" notification (the app sends it,
// once a day at most), and the Go Pro sheet is waiting when they come back.
let planCarStopped = false;
window.__planBackground = () => {
  if (!APP || !PLAN || planIsPro()) return;
  if (typeof vxAu === 'undefined' || vxAu.paused) return;
  vxAu.pause();
  planCarStopped = true;
  appSend('carModeBlocked');
};
window.__planForeground = () => {
  if (!planCarStopped) return;
  planCarStopped = false;
  if (!planIsPro() && !$('pl-wrap')) openGoPro('Your audio stopped when you left the app. Pro has Car Mode: it keeps playing with your phone locked.');
};

if (APP) {
  const planBaseRoleCard = roleCardHTML;
  roleCardHTML = function(){ return planCardHTML() + planBaseRoleCard(); };
  const planBaseRenderProfile = renderProfile;
  renderProfile = function(keep){
    planBaseRenderProfile(keep);
    const go = $('pl-go'); if (go) go.onclick = () => { haptic('tap'); openGoPro(); };
    document.querySelectorAll('[data-plan-test]').forEach(b => b.onclick = () => {
      haptic('tap');
      try { if (b.dataset.planTest === 'admin') localStorage.removeItem('slab.planTest'); else localStorage.setItem('slab.planTest', b.dataset.planTest); } catch (e) {}
      PLAN = planWithTest(APP.plan);
      chadApply();
      renderProfile(true);
      if ($('leaderboard') && $('leaderboard').children.length) renderLeaderboard();
      if (typeof vxRenderDays === 'function' && $('vx-days')) vxRenderDays();
      showToast(b.dataset.planTest === 'admin' ? 'Back to your admin view' : `Showing the app as a ${b.dataset.planTest === 'free' ? 'Free' : 'Pro'} rep`, 'ph-crown-simple');
    });
    const manage = $('pl-manage'); if (manage) manage.onclick = () => {
      haptic('tap'); manage.disabled = true;
      appCall('managePlan').then(() => { planWatch(); }).catch(e => showToast((e && e.message) || 'Couldn’t open billing', 'ph-warning')).then(() => { manage.disabled = false; });
    };
    // Owners and SLAB admins hold other people's access, so their accounts are removed by SLAB
    const out = $('me-signout');
    if (out && !$('pl-del') && APP.me.role !== 'owner' && !APP.me.superAdmin) {
      out.insertAdjacentHTML('afterend', '<button class="pl-del" id="pl-del" type="button">Delete my account</button>');
      $('pl-del').onclick = () => { haptic('tap'); openDeleteAccount(); };
    }
  };
}
