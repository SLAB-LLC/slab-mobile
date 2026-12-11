// The app's sign-in page: the demo's opening (SLAB intro flicker, then the 4E CRT login), signing in
// through the native app. build.py puts the demo's own beaker and SLAB letters (BT_DEMO) above this.
const $ = (id) => document.getElementById(id);
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const btSleep = (ms) => new Promise((r) => setTimeout(r, ms));

// ---- talking to the app ----
let appSeq = 0;
const appWaits = {};
function appSend(type, payload, id) {
  if (window.ReactNativeWebView) window.ReactNativeWebView.postMessage(JSON.stringify({ id, type, payload }));
}
function appCall(type, payload) {
  return new Promise((resolve, reject) => {
    const id = ++appSeq;
    appWaits[id] = { resolve, reject };
    appSend(type, payload, id);
  });
}
window.__appReply = (id, ok, result) => {
  const w = appWaits[id];
  if (!w) return;
  delete appWaits[id];
  ok ? w.resolve(result) : w.reject(new Error(String(result || 'Something went wrong')));
};
const haptic = (kind) => appSend('haptic', kind);

/*BT_DEMO*/

const LOGIN = window.SLAB_LOGIN || {};
window.appSetBuild = (b) => { const f = document.querySelector('.bt-foot'); f.textContent = 'BUILD ' + b; f.style.justifyContent = 'center'; f.style.textAlign = 'center'; };
if (LOGIN.build) window.appSetBuild(LOGIN.build);

async function btFlicker(el) {
  if (reduceMotion) { el.style.opacity = 1; return; }
  for (let i = 0; i < 6; i++) { el.style.opacity = i % 2 ? 0 : 1; await btSleep(60); }
  el.style.opacity = 1;
}
async function btWipe(layer) {
  layer.classList.add('bt-wipe');
  layer.classList.remove('bt-on');
  await btSleep(reduceMotion ? 0 : 600);
  layer.classList.remove('bt-wipe');
}

(async function intro() {
  const intro = $('bt-intro'), img = intro.querySelector('img'), tag = intro.querySelector('.bt-tag');
  // Tell the app once the page has painted, so its launch curtain can part onto it
  const painted = () => requestAnimationFrame(() => requestAnimationFrame(() => appSend('ready')));
  if (LOGIN.noIntro) {
    // The app's launch curtain already showed SLAB: open straight on the login
    intro.classList.remove('bt-on');
    $('bt-login').hidden = false;
    painted();
    return;
  }
  painted();
  img.style.opacity = 0; tag.style.opacity = 0;
  intro.classList.add('bt-on');
  $('bt-login').hidden = false;
  await btSleep(250);
  await btFlicker(img);
  await btSleep(350); tag.style.opacity = 1;
  await btSleep(550);
  await btWipe(intro);
})();

function friendly(msg) {
  if (/invalid login|invalid credentials/i.test(msg)) return 'ERR: user id or passcode not recognized.';
  if (/not confirmed/i.test(msg)) return 'ERR: confirm your email first, then log on.';
  if (/network|fetch/i.test(msg)) return 'ERR: no signal. Check your connection.';
  return 'ERR: ' + msg;
}

let busy = false;
$('bt-login').addEventListener('submit', async (e) => {
  e.preventDefault();
  if (busy) return;
  const email = $('bt-email').value.trim(), pw = $('bt-pw').value;
  const bad = !/^\S+@\S+\.\S+$/.test(email) ? 'ERR: email not recognized. Use your work email.' : pw.length < 6 ? 'ERR: passcode too short (min 6).' : '';
  $('bt-err').textContent = bad;
  if (bad) { (bad.includes('email') ? $('bt-email') : $('bt-pw')).focus(); haptic('wrong'); return; }

  busy = true;
  document.activeElement && document.activeElement.blur();
  const msg = $('bt-msg');
  msg.innerHTML = '&gt; <span>CHECKING</span><i class="cur"></i><small></small>';
  msg.classList.add('on');
  let who;
  try {
    who = await appCall('signIn', { email, password: pw });
  } catch (err) {
    msg.classList.remove('on');
    $('bt-err').textContent = friendly(err.message);
    haptic('wrong');
    busy = false;
    return;
  }
  haptic('success');
  const line = msg.querySelector('span'), sm = msg.querySelector('small'), t = 'ACCESS GRANTED';
  for (let i = 1; i <= t.length; i++) { line.textContent = t.slice(0, i); await btSleep(reduceMotion ? 0 : 38); }
  if (who && who.company) sm.textContent = 'company: ' + String(who.company).toUpperCase();
  await btSleep(800);
  appSend('enter');
});

// ---- Login, or Join Free Version ----
// A rep whose company uses SLAB already has an account (their company invited them), so the way in for
// everyone else first makes sure they aren't one of those, then asks what they sell. Pest control is the
// one industry open; the rest show locked. From there the free account is made (for now on the website,
// slabtraining.com/join; the in-app intro takes over this step).
// Hidden until the Free and Pro plans open to everyone (src/game/boot.ts PLANS_LIVE): flip both together.
// Until then, tapping the build line at the bottom five times shows it on that phone, for testing.
const JOIN_LIVE = false;
const JOIN_INDUSTRIES = [['pest', 'PEST CONTROL', true], ['solar', 'SOLAR', false], ['fiber', 'FIBER', false], ['roofing', 'ROOFING', false], ['alarms', 'ALARMS', false]];
document.querySelector('.bt-go').innerHTML = '&gt; LOGIN_';
function joinSetup() {
  if ($('bt-join')) return;
  document.head.insertAdjacentHTML('beforeend', `<style>
    .bt-join{ margin-top:10px; border:2px solid #F4711E; background:rgba(244,113,30,0.08); color:#ffb070; font:700 15px/1 'Courier Prime', ui-monospace, monospace; padding:12px 0; letter-spacing:0.1em; text-shadow:inherit; cursor:pointer; }
    .bt-join:active{ transform:translateY(2px); }
    .bt-jn{ position:absolute; inset:0; z-index:3; display:flex; flex-direction:column; padding:calc(64px + env(safe-area-inset-top)) 26px calc(22px + env(safe-area-inset-bottom)); background:#0c0400; overflow-y:auto; color:#ffb070; font:400 14px/1.4 'Courier Prime', ui-monospace, monospace; text-shadow:0 0 8px rgba(244,113,30,0.7); }
    .bt-jn[hidden]{ display:none; }
    .bt-jn h2{ margin:0 0 6px; font:700 12px/1.3 'Courier Prime', ui-monospace, monospace; letter-spacing:0.24em; opacity:0.75; }
    .bt-jn h3{ margin:0 0 10px; font:700 22px/1.2 'Courier Prime', ui-monospace, monospace; letter-spacing:0.02em; color:#ffd0a8; }
    .bt-jn p{ margin:0 0 16px; font-size:14px; line-height:1.5; }
    .bt-jn section{ display:flex; flex-direction:column; } .bt-jn section[hidden]{ display:none; }
    .bt-jn .bt-go, .bt-jn .bt-join{ width:100%; padding-left:10px; padding-right:10px; line-height:1.25; }
    .bt-jn .bt-back{ margin-top:16px; align-self:center; background:none; border:0; color:inherit; font:inherit; font-size:12px; text-decoration:underline; text-underline-offset:3px; text-shadow:inherit; cursor:pointer; }
    .bt-jn .bt-note{ min-height:34px; margin-top:12px; font-size:12px; line-height:1.4; color:#ffd0a8; }
    .bt-ind{ display:grid; gap:10px; }
    .bt-ind button{ position:relative; overflow:hidden; display:flex; align-items:center; justify-content:space-between; gap:10px; width:100%; padding:16px 14px; border:2px solid rgba(255,138,42,0.35); background:rgba(244,113,30,0.04); color:rgba(255,176,112,0.5); font:700 15px/1 'Courier Prime', ui-monospace, monospace; letter-spacing:0.12em; text-shadow:none; cursor:pointer; }
    .bt-ind button small{ font-size:10px; letter-spacing:0.16em; font-weight:400; }
    .bt-ind button.open{ padding:26px 14px; border-color:#F4711E; background:rgba(244,113,30,0.14); color:#ffd0a8; box-shadow:0 0 16px rgba(244,113,30,0.45); text-shadow:0 0 8px rgba(244,113,30,0.9); font-size:19px; }
    .bt-ind button.open small{ color:#150600; background:#F4711E; padding:5px 7px 4px; font-weight:700; text-shadow:none; }
    .bt-ind button.no{ animation:bt-no 0.3s steps(4); }
    @keyframes bt-no{ 25%{ transform:translateX(-5px); } 75%{ transform:translateX(5px); } }
    .bt-bug{ position:absolute; left:0; width:4px; height:3px; scale:1.8; background:#ffb070; box-shadow:-2px -2px 0 -0.5px #ff8a2a, 2px -2px 0 -0.5px #ff8a2a, -2px 2px 0 -0.5px #ff8a2a, 2px 2px 0 -0.5px #ff8a2a, 4px 0 0 -0.5px #ffd0a8; opacity:0.85; animation:bt-crawl linear infinite; }
    @keyframes bt-crawl{ from{ transform:translateX(-12px); } to{ transform:translateX(360px); } }
    @media (prefers-reduced-motion: reduce){ .bt-bug{ animation:none; left:70%; } .bt-ind button.no{ animation:none; } }
  </style>`);
  document.querySelector('.bt-go').insertAdjacentHTML('afterend', '<button class="bt-join" id="bt-join" type="button">&gt; JOIN FREE VERSION_</button>');
  const bugs = [[5, 7, 0], [18, 11, -3], [58, 9, -6], [74, 13, -1], [88, 8, -4]].map(([top, secs, delay]) => `<i class="bt-bug" style="top:${top}%; animation-duration:${secs}s; animation-delay:${delay}s"></i>`).join('');
  $('boot').insertAdjacentHTML('beforeend', `<div class="bt-jn" id="bt-jn" hidden>
    <section data-step="check"><h2>NEW RECRUIT CHECK</h2><h3>Does your company already use SLAB?</h3>
      <p>If your company or your manager set you up with SLAB, you already have an account. The free version is for reps selling on their own.</p>
      <button class="bt-join" type="button" data-go="company">&gt; YES, MY COMPANY USES SLAB</button>
      <button class="bt-go" type="button" data-go="industry">&gt; NO, I'M ON MY OWN_</button></section>
    <section data-step="company" hidden><h2>HOLD UP</h2><h3>Don't make a free account.</h3>
      <p>Your company already made yours. Look for the SLAB invite in your email, or ask your manager to send it again. Then log in with that same email.</p>
      <p>A free account would not have your team, your company's training or your leaderboard.</p>
      <button class="bt-go" type="button" data-go="login">&gt; BACK TO LOGIN_</button></section>
    <section data-step="industry" hidden><h2>STEP 1</h2><h3>What do you sell?</h3>
      <div class="bt-ind">${JOIN_INDUSTRIES.map(([id, name, open]) => `<button type="button" data-ind="${id}" class="${open ? 'open' : ''}"><span>${name}</span><small>${open ? 'OPEN' : 'LOCKED · COMING SOON'}</small>${open ? bugs : ''}</button>`).join('')}</div>
      <div class="bt-note" id="bt-jn-note" aria-live="polite"></div></section>
    <button class="bt-back" type="button" data-go="login">&lt; back to login</button></div>`);
  const jn = $('bt-jn');
  const step = (name) => {
    if (name === 'login') { jn.hidden = true; return; }
    jn.querySelectorAll('section').forEach(s => { s.hidden = s.dataset.step !== name; });
    $('bt-jn-note').textContent = '';
    jn.hidden = false; jn.scrollTop = 0;
  };
  $('bt-join').addEventListener('click', () => { haptic('tap'); document.activeElement && document.activeElement.blur(); step('check'); });
  jn.addEventListener('click', (e) => {
    const go = e.target.closest('[data-go]'), ind = e.target.closest('[data-ind]');
    if (go) { haptic('tap'); step(go.dataset.go); return; }
    if (!ind) return;
    if (!ind.classList.contains('open')) {
      haptic('wrong');
      ind.classList.remove('no'); void ind.offsetWidth; ind.classList.add('no');
      $('bt-jn-note').textContent = `> ${ind.querySelector('span').textContent} is coming soon. Pest control is open now.`;
      return;
    }
    haptic('success');
    $('bt-jn-note').textContent = '> opening sign-up...';
    appCall('join', { industry: ind.dataset.ind }).then(() => { $('bt-jn-note').textContent = '> finish signing up, then come back and log in.'; }).catch(() => { $('bt-jn-note').textContent = 'ERR: could not open sign-up. Try again.'; });
  });
}
if (JOIN_LIVE) joinSetup();
else { let taps = 0; document.querySelector('.bt-foot').addEventListener('click', () => { if (++taps === 5) { haptic('success'); joinSetup(); } }); }

$('bt-forgot').addEventListener('click', async () => {
  const email = $('bt-email').value.trim();
  if (!/^\S+@\S+\.\S+$/.test(email)) { $('bt-err').textContent = 'ERR: type your user id (work email) first.'; $('bt-email').focus(); return; }
  $('bt-err').textContent = '> sending...';
  try {
    await appCall('reset', { email });
    $('bt-err').textContent = '> reset link sent to your work email';
  } catch (err) {
    $('bt-err').textContent = friendly(err.message);
  }
});
