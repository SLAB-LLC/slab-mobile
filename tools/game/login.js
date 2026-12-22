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
// one industry open; the rest show locked. Then the free account is made right here: name, email and a
// password, a 6-digit code from their email (slabtech /api/solo/signup with via:'code', then
// /api/solo/verify-code), and they are logged straight in.
// Hidden until the Free and Pro plans open to everyone (src/game/boot.ts PLANS_LIVE): flip both together.
// Until then, tapping the build line at the bottom five times shows it on that phone, for testing.
const JOIN_LIVE = true;
const JOIN_INDUSTRIES = [['pest', 'PEST CONTROL', true], ['solar', 'SOLAR', false], ['fiber', 'FIBER', false], ['roofing', 'ROOFING', false], ['alarms', 'ALARMS', false]];
document.querySelector('.bt-go').innerHTML = '&gt; LOGIN_';
// The Pest Control card's bugs (Duncan 2026-12-17): a bee flying past, a ladybug crawling and a bee hovering, as
// pixel sprites in SLAB orange, two frames each (wings flap, legs step). Drawn here from the grids below.
const BT_BUG_INK = { L:'#ffd0a8', O:'#F4711E', K:'#1c0900', W:'rgba(255,240,225,.6)' };
const BT_BUGS = {
  bee: [
    ['...WW.WW....', '..WWWWWWW...', '...WWWWW....', '..LLLLLLLL..', '.LOKOKOOOOL.', 'LLOKOKOOKOOL', '.LOKOKOOOOL.', '..LLLLLLLL..', '...L..L..L..'],
    ['............', '............', '...WWWWWW...', '..LLWWWWLL..', '.LOKOKOOOOL.', 'LLOKOKOOKOOL', '.LOKOKOOOOL.', '..LLLLLLLL..', '....L..L..L.'],
  ],
  lady: [
    ['..L.....L..', '...L...L...', '...LKKKL...', '..LLLLLLL..', '.LOOOLOOOL.', 'LOKOOLOOKOL', 'LOOOOLOOOOL', 'LOOKOLOKOOL', 'LLOOOLOOOLL', '..LLLLLLL..', '...........'],
    ['..L.....L..', '...L...L...', '...LKKKL...', '..LLLLLLL..', 'LLOOOLOOOLL', 'LOKOOLOOKOL', 'LOOOOLOOOOL', 'LOOKOLOKOOL', '.LOOOLOOOL.', '..LLLLLLL..', '...........'],
  ],
  hover: [
    ['....L...L....', '.....LLL.....', '.WW.LKKKL.WW.', 'WWWWLLLLLWWWW', 'WWWLOOOOOLWWW', '.WWLKKKKKLWW.', '...LOOOOOL...', '...LKKKKKL...', '....LOOOL....', '.....LLL.....', '......L......'],
    ['....L...L....', '.....LLL.....', '....LKKKL....', '.WWWLLLLLWWW.', '..WLOOOOOLW..', '...LKKKKKL...', '...LOOOOOL...', '...LKKKKKL...', '....LOOOL....', '.....LLL.....', '......L......'],
  ],
};
const btBugSvg = (rows, cls) => `<svg class="${cls}" viewBox="0 0 ${rows[0].length} ${rows.length}" width="${rows[0].length * 3}" height="${rows.length * 3}" shape-rendering="crispEdges" aria-hidden="true">${rows.map((r, y) => [...r].map((c, x) => BT_BUG_INK[c] ? `<rect x="${x}" y="${y}" width="1.05" height="1.05" fill="${BT_BUG_INK[c]}"/>` : '').join('')).join('')}</svg>`;
const btBug = (kind, style) => `<i class="bt-bug bt-${kind}" style="${style}">${btBugSvg(BT_BUGS[kind][0], 'f0')}${btBugSvg(BT_BUGS[kind][1], 'f1')}</i>`;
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
    .bt-jn .bt-pwhint{ margin:6px 0 0; font-size:11px; line-height:1.4; opacity:0.8; }
    .bt-jn .bt-note{ min-height:34px; margin-top:12px; font-size:12px; line-height:1.4; color:#ffd0a8; }
    .bt-jn label{ display:block; margin:12px 0 4px; font-size:11px; letter-spacing:0.22em; }
    .bt-jn input{ width:100%; background:rgba(244,113,30,0.08); border:0; border-bottom:2px solid #ff8a2a; border-radius:0; padding:9px 8px; color:#ffb070; font:inherit; font-size:16px; text-shadow:inherit; -webkit-appearance:none; appearance:none; }
    .bt-jn input::placeholder{ color:rgba(255,138,42,0.4); }
    .bt-jn input:focus{ outline:none; background:rgba(244,113,30,0.18); }
    .bt-jn input.bt-code{ padding:12px 0 12px 0.5em; text-align:center; font-size:30px; font-weight:700; letter-spacing:0.5em; color:#ffd0a8; }
    .bt-jn .bt-go[disabled]{ opacity:0.55; }
    .bt-jn .bt-again{ margin-top:14px; align-self:center; background:none; border:0; color:inherit; font:inherit; font-size:12px; text-decoration:underline; text-underline-offset:3px; text-shadow:inherit; cursor:pointer; }
    .bt-jn .bt-again[disabled]{ opacity:0.5; text-decoration:none; }
    .bt-idc{ position:relative; z-index:0; width:80%; margin:4px auto -22px; transform:rotate(-4deg); transform-origin:50% 100%; border:2px solid #ff8a2a; padding:9px; box-shadow:0 0 14px rgba(244,113,30,0.5), inset 0 0 12px rgba(244,113,30,0.18); background:rgba(244,113,30,0.05); }
    .bt-idc h4{ margin:0 0 8px; display:flex; justify-content:space-between; font:700 11px/1 'Courier Prime', ui-monospace, monospace; letter-spacing:0.22em; color:#ffd0a8; }
    .bt-idc .row{ display:flex; gap:10px; }
    .bt-idc .av{ flex:none; width:52px; height:64px; border:2px solid #ff8a2a; background:rgba(244,113,30,0.12); overflow:hidden; }
    #bt-jn-acct{ position:relative; z-index:1; border:2px solid #ff8a2a; padding:2px 12px 14px; background:#140600; box-shadow:0 0 10px rgba(244,113,30,0.4), inset 0 0 10px rgba(244,113,30,0.15); }
    .bt-idc .f{ flex:1; min-width:0; }
    .bt-idc .f span{ display:block; font-size:8px; letter-spacing:0.22em; opacity:0.8; }
    .bt-idc .v{ font-weight:700; font-size:12px; color:#ffd0a8; border-bottom:1px solid rgba(255,138,42,0.6); padding:1px 0 3px; margin-bottom:5px; min-height:21px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
    .bt-idc .v.sm{ font-size:10.5px; }
    .bt-idc .stamp{ position:absolute; right:10px; bottom:8px; transform:rotate(-12deg); border:2px solid #ffb070; padding:5px 6px 4px; font:700 10px/1 'Courier Prime', ui-monospace, monospace; letter-spacing:0.12em; }
    .bt-idc .bc{ height:18px; margin-top:6px; width:58%; opacity:0.75; background:repeating-linear-gradient(90deg, #ff8a2a 0 2px, transparent 2px 4px, #ff8a2a 4px 5px, transparent 5px 8px); }
    .bt-ind{ display:grid; gap:10px; }
    .bt-ind button{ position:relative; overflow:hidden; display:flex; align-items:center; justify-content:space-between; gap:10px; width:100%; padding:16px 14px; border:2px solid rgba(255,138,42,0.35); background:rgba(244,113,30,0.04); color:rgba(255,176,112,0.5); font:700 15px/1 'Courier Prime', ui-monospace, monospace; letter-spacing:0.12em; text-shadow:none; cursor:pointer; }
    .bt-ind button small{ font-size:10px; letter-spacing:0.16em; font-weight:400; }
    .bt-ind button.open{ padding:26px 14px; border-color:#F4711E; background:rgba(244,113,30,0.14); color:#ffd0a8; box-shadow:0 0 16px rgba(244,113,30,0.45); text-shadow:0 0 8px rgba(244,113,30,0.9); font-size:19px; }
    .bt-ind button.open small{ color:#150600; background:#F4711E; padding:5px 7px 4px; font-weight:700; text-shadow:none; }
    .bt-ind button.no{ animation:bt-no 0.3s steps(4); }
    .bt-ind button > span, .bt-ind button > small{ position:relative; z-index:1; }
    @keyframes bt-no{ 25%{ transform:translateX(-5px); } 75%{ transform:translateX(5px); } }
    .bt-bug{ position:absolute; left:0; display:block; pointer-events:none; animation:linear infinite; }
    .bt-bug svg{ display:block; } .bt-bug .f1{ position:absolute; left:0; top:0; }
    .bt-bug .f0{ animation:bt-f0 .3s steps(1) infinite; } .bt-bug .f1{ animation:bt-f1 .3s steps(1) infinite; }
    .bt-bee .f0, .bt-bee .f1, .bt-hover .f0, .bt-hover .f1{ animation-duration:.14s; }
    @keyframes bt-f0{ 50%{ opacity:0; } } @keyframes bt-f1{ 0%{ opacity:0; } 50%{ opacity:1; } }
    .bt-bee{ animation-name:bt-fly; }
    @keyframes bt-fly{ 0%{ transform:translate(-30px,0); } 25%{ transform:translate(70px,-7px); } 50%{ transform:translate(165px,3px); } 75%{ transform:translate(260px,-6px); } 100%{ transform:translate(370px,0); } }
    .bt-lady{ animation-name:bt-crawl; }
    @keyframes bt-crawl{ from{ transform:translateX(-30px) rotate(90deg); } to{ transform:translateX(370px) rotate(90deg); } }
    .bt-hover{ left:auto; animation:bt-hover 2.6s ease-in-out infinite; }
    @keyframes bt-hover{ 50%{ transform:translate(-16px,-5px); } }
    @media (prefers-reduced-motion: reduce){ .bt-bug, .bt-bug svg{ animation:none !important; } .bt-bug .f1{ display:none; } .bt-bee{ left:55%; } .bt-lady{ left:40%; } .bt-ind button.no{ animation:none; } }
  </style>`);
  document.querySelector('.bt-go').insertAdjacentHTML('afterend', '<button class="bt-join" id="bt-join" type="button">&gt; JOIN FREE VERSION_</button>');
  const bugs = btBug('bee', 'top:2%; animation-duration:6s') + btBug('lady', 'top:44%; animation-duration:16s; animation-delay:-6s') + btBug('bee', 'top:46%; animation-duration:8s; animation-delay:-3.5s') + btBug('hover', 'top:4%; right:96px');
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
    <section data-step="account" hidden><h2>STEP 2 · PRINTING YOUR ROOKIE ID...</h2>
      <div class="bt-idc" aria-hidden="true"><h4><span>SLAB LAB</span><span>ROOKIE ID</span></h4>
        <div class="row"><div class="av"><svg viewBox="0 0 32 40" style="display:block;width:100%;height:100%"><circle cx="16" cy="15" r="7" fill="#0a0300" stroke="#ff8a2a" stroke-width="1"/><path d="M3 40 C3 29 9 25 16 25 C23 25 29 29 29 40 Z" fill="#0a0300" stroke="#ff8a2a" stroke-width="1"/></svg></div>
        <div class="f"><span>NAME</span><div class="v" id="bt-idc-name">_</div><span>EMAIL</span><div class="v sm" id="bt-idc-email">_</div><span>RANK</span><div class="v" id="bt-idc-rank">ROOKIE · 0 XP</div></div></div>
        <div class="bc"></div><div class="stamp">FREE</div></div>
      <form id="bt-jn-acct" novalidate>
        <label for="bt-jn-name">YOUR NAME</label><input id="bt-jn-name" type="text" autocomplete="name" autocapitalize="words" placeholder="First Last" maxlength="60">
        <label for="bt-jn-email">EMAIL</label><input id="bt-jn-email" type="email" autocomplete="email" autocapitalize="none" autocorrect="off" placeholder="you@email.com">
        <label for="bt-jn-pw">PASSCODE (8 OR MORE)</label><input id="bt-jn-pw" type="password" autocomplete="new-password" placeholder="••••••••" aria-describedby="bt-jn-pwhint">
        <div class="bt-pwhint" id="bt-jn-pwhint">8+ characters. Not a common one like password1 or 12345678: those get turned down. A short phrase works best, like tacos4breakfast.</div>
        <button class="bt-go" type="submit">&gt; PRINT MY ID_</button>
      </form>
      <div class="bt-note" id="bt-jn-acct-note" aria-live="polite"></div></section>
    <section data-step="code" hidden><h2>STEP 3</h2><h3>Check your email</h3>
      <p>We sent a 6-digit code to <b id="bt-jn-to"></b>. Type it here. It works for 30 minutes.</p>
      <form id="bt-jn-code" novalidate>
        <input class="bt-code" id="bt-jn-digits" type="text" inputmode="numeric" pattern="[0-9]*" autocomplete="one-time-code" maxlength="6" placeholder="000000" aria-label="6-digit code">
        <button class="bt-go" type="submit">&gt; VERIFY_</button>
      </form>
      <div class="bt-note" id="bt-jn-code-note" aria-live="polite"></div>
      <button class="bt-again" id="bt-jn-again" type="button">send a new code</button></section>
    <button class="bt-back" type="button" data-go="login">&lt; back</button></div>`);
  const jn = $('bt-jn');
  const step = (name) => {
    if (name === 'login') { jn.hidden = true; return; }
    jn.querySelectorAll('section').forEach(s => { s.hidden = s.dataset.step !== name; });
    $('bt-jn-note').textContent = '';
    jn.hidden = false; jn.scrollTop = 0;
  };
  // the account being made: what they sell, and what they typed (kept so the code step can log them in)
  const acct = { industry:'pest', name:'', email:'', pw:'' };
  // the Rookie ID card prints itself while they type
  const idc = () => {
    $('bt-idc-name').textContent = $('bt-jn-name').value.trim().toUpperCase() || '_';
    $('bt-idc-email').textContent = $('bt-jn-email').value.trim() || '_';
    const ind = (JOIN_INDUSTRIES.find(i => i[0] === acct.industry) || [])[1];
    $('bt-idc-rank').textContent = 'ROOKIE · ' + (ind ? String(ind).toUpperCase() : '0 XP');
  };
  ['bt-jn-name', 'bt-jn-email'].forEach(id => $(id).addEventListener('input', idc));
  let jnBusy = false, againAt = 0;
  // Leak lists are full of these, so the server turns them down (slabtech src/utils/auth/weak-password.ts
  // looksTooCommon, same rules). Catching them here saves a try and says why.
  const JN_COMMON = ['password', 'passw0rd', 'qwerty', 'asdfgh', 'letmein', 'iloveyou', 'welcome', 'abc123', '123456', '111111', 'football', 'baseball', 'monkey', 'dragon', 'sunshine', 'princess', 'admin'];
  const jnTooCommon = (raw) => {
    const pw = String(raw).toLowerCase();
    if (/^(.)\1+$/.test(pw)) return true;
    const run = (s) => s.includes(pw) || s.split('').reverse().join('').includes(pw);
    if (run('01234567890') || run('abcdefghijklmnopqrstuvwxyz') || run('qwertyuiopasdfghjklzxcvbnm')) return true;
    return JN_COMMON.some(root => pw.includes(root) && pw.length - root.length < 4);
  };
  const jnErr = (m) => 'ERR: ' + String(m || 'something went wrong').replace(/^Error:\s*/, '').replace(/network request failed|failed to fetch/i, 'no signal. Check your connection');
  const sendCode = async (note) => {
    note.textContent = '> sending your code...';
    await appCall('signup', { email:acct.email, password:acct.pw, displayName:acct.name, industry:acct.industry });
    againAt = Date.now() + 30000;
  };
  $('bt-jn-acct').addEventListener('submit', async (e) => {
    e.preventDefault();
    if (jnBusy) return;
    const note = $('bt-jn-acct-note');
    acct.name = $('bt-jn-name').value.trim().replace(/\s+/g, ' '); acct.email = $('bt-jn-email').value.trim().toLowerCase(); acct.pw = $('bt-jn-pw').value;
    const bad = acct.name.length < 2 ? ['bt-jn-name', 'type your name.'] : !/^\S+@\S+\.\S{2,}$/.test(acct.email) ? ['bt-jn-email', 'that email does not look right.'] : acct.pw.length < 8 ? ['bt-jn-pw', 'passcode too short (min 8).'] : jnTooCommon(acct.pw) ? ['bt-jn-pw', 'that passcode is too common. Pick a longer, less guessable one, like a short phrase.'] : null;
    if (bad) { note.textContent = 'ERR: ' + bad[1]; $(bad[0]).focus(); haptic('wrong'); return; }
    jnBusy = true; document.activeElement && document.activeElement.blur();
    try {
      await sendCode(note);
      haptic('success');
      $('bt-jn-to').textContent = acct.email; $('bt-jn-digits').value = ''; $('bt-jn-code-note').textContent = '';
      step('code');
    } catch (err) { note.textContent = jnErr(err.message); haptic('wrong'); }
    jnBusy = false;
  });
  $('bt-jn-digits').addEventListener('input', (e) => { e.target.value = e.target.value.replace(/\D/g, '').slice(0, 6); if (e.target.value.length === 6) $('bt-jn-code').requestSubmit(); });
  $('bt-jn-code').addEventListener('submit', async (e) => {
    e.preventDefault();
    if (jnBusy) return;
    const note = $('bt-jn-code-note'), code = $('bt-jn-digits').value;
    if (code.length !== 6) { note.textContent = 'ERR: the code is 6 digits.'; haptic('wrong'); return; }
    jnBusy = true; note.textContent = '> checking...';
    try {
      await appCall('verifyCode', { email:acct.email, code });
    } catch (err) { note.textContent = jnErr(err.message); $('bt-jn-digits').value = ''; haptic('wrong'); jnBusy = false; return; }
    jnBusy = false;
    // confirmed: log on with what they just chose, through the normal login
    $('bt-email').value = acct.email; $('bt-pw').value = acct.pw; $('bt-jn-pw').value = '';
    jn.hidden = true;
    $('bt-login').requestSubmit();
  });
  $('bt-jn-again').addEventListener('click', async () => {
    const note = $('bt-jn-code-note');
    if (jnBusy) return;
    if (Date.now() < againAt) { note.textContent = `> give it ${Math.ceil((againAt - Date.now()) / 1000)}s, then ask again. Check spam too.`; return; }
    jnBusy = true; haptic('tap');
    try { await sendCode(note); note.textContent = '> new code sent. The old one no longer works.'; $('bt-jn-digits').value = ''; }
    catch (err) { note.textContent = jnErr(err.message); haptic('wrong'); }
    jnBusy = false;
  });
  $('bt-join').addEventListener('click', () => { haptic('tap'); document.activeElement && document.activeElement.blur(); step('check'); });
  jn.addEventListener('click', (e) => {
    const go = e.target.closest('[data-go]'), ind = e.target.closest('[data-ind]');
    if (go) { haptic('tap'); const at = (jn.querySelector('section:not([hidden])') || {}).dataset; step(go.dataset.go === 'login' && at && at.step === 'code' ? 'account' : go.dataset.go === 'login' && at && at.step === 'account' ? 'industry' : go.dataset.go); return; }
    if (!ind) return;
    if (!ind.classList.contains('open')) {
      haptic('wrong');
      ind.classList.remove('no'); void ind.offsetWidth; ind.classList.add('no');
      $('bt-jn-note').textContent = `> ${ind.querySelector('span').textContent} is coming soon. Pest control is open now.`;
      return;
    }
    haptic('success');
    acct.industry = ind.dataset.ind;
    step('account'); idc();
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

// ---- the keyboard never traps the rep (Duncan 2026-12-22) ----
// The phone's keyboard slides over the page without shrinking it, and the app's web view neither scrolls nor
// shows a Done bar, so whatever sat under the keyboard could not be reached. While it is up the page fits the
// space above it and scrolls there, the button stays in view, and a tap on any empty spot puts it away.
(function keyboard(){
  document.head.insertAdjacentHTML('beforeend', `<style>
    .bt-login{ overflow-y:auto; } .bt-login > *{ flex-shrink:0; }
    .bt-login, .bt-jn{ overscroll-behavior:contain; -webkit-overflow-scrolling:touch; }
    .bt.bt-kb{ bottom:auto; overflow:hidden; }
    .bt-kb .bt-login{ padding-top:calc(16px + env(safe-area-inset-top)); padding-bottom:16px; }
    .bt-kb .bt-beaker, .bt-kb .bt-big, .bt-kb .bt-foot{ display:none; }
    .bt-kb .bt-sub{ margin:0 0 12px; }
    .bt-kb .bt-jn{ padding-top:calc(16px + env(safe-area-inset-top)); padding-bottom:16px; }
  </style>`);
  const boot = $('boot'), vv = window.visualViewport;
  const isField = (el) => !!el && el.tagName === 'INPUT';
  let full = window.innerHeight, wide = window.innerWidth, native = 0;
  // Bring the box being typed in into view, with its form's button too when both fit
  const reveal = () => {
    const el = document.activeElement;
    if (!isField(el) || !boot.classList.contains('bt-kb')) return;
    const box = el.closest('.bt-jn, .bt-login'), go = el.form && el.form.querySelector('.bt-go');
    if (!box) return;
    const view = box.getBoundingClientRect(), top = el.getBoundingClientRect().top - 34;
    const note = el.form && el.form.nextElementSibling; // an error under the form comes into view as well
    const last = note && note.matches('.bt-note') && note.textContent ? note : go || el;
    const low = last.getBoundingClientRect().bottom + 12;
    const bottom = low - top - 30 <= view.height ? low : el.getBoundingClientRect().bottom + 12;
    if (bottom > view.bottom) box.scrollTop += bottom - view.bottom;
    else if (top < view.top) box.scrollTop -= view.top - top;
  };
  const fit = () => {
    if (window.innerWidth !== wide) { wide = window.innerWidth; full = window.innerHeight; }
    full = Math.max(full, window.innerHeight);
    // Whichever knows about the keyboard: the page's own viewport, or the app telling us its height
    const seen = Math.min(vv ? vv.height : window.innerHeight, full - native);
    const up = full - seen > 120;
    boot.classList.toggle('bt-kb', up);
    boot.style.height = up ? seen + 'px' : '';
    boot.style.top = up && vv ? vv.offsetTop + 'px' : '';
    if (up) reveal();
  };
  window.appKeyboard = (h) => { native = Number(h) || 0; fit(); };
  if (vv) { vv.addEventListener('resize', fit); vv.addEventListener('scroll', fit); }
  window.addEventListener('resize', fit);
  document.addEventListener('focusin', () => setTimeout(reveal, 50));
  document.querySelectorAll('.bt-note').forEach((n) => new MutationObserver(reveal).observe(n, { childList:true }));

  // A tap (not a scroll) on an empty spot closes the keyboard
  let from = null;
  document.addEventListener('touchstart', (e) => { const t = e.touches[0]; from = e.touches.length === 1 ? [t.clientX, t.clientY] : null; }, { passive:true });
  document.addEventListener('touchend', (e) => {
    const t = e.changedTouches[0], start = from;
    from = null;
    if (!start || Math.hypot(t.clientX - start[0], t.clientY - start[1]) > 10) return;
    if (!isField(document.activeElement) || e.target.closest('input, button, label, a')) return;
    e.preventDefault(); // the page moves back as the keyboard leaves: don't let this tap land on what slides under it
    document.activeElement.blur();
  }, { passive:false });

  // The keyboard's own return key moves to the next box, and submits from the last one
  document.querySelectorAll('#bt-login, #bt-jn-acct').forEach((form) => {
    const fields = [...form.querySelectorAll('input')];
    fields.forEach((el, i) => {
      const next = fields[i + 1];
      el.setAttribute('enterkeyhint', next ? 'next' : 'go');
      if (next) el.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); next.focus(); } });
    });
  });
})();

// ---- no zoom, anywhere (Duncan 2026-12-12) ----
// The page never zooms: not by pinch, not by double tap, not when a text box takes focus. The viewport and
// touch-action cover pinch and double tap; the listeners catch the iOS pinch gesture where those are ignored.
(function noZoom(){
  document.head.insertAdjacentHTML('beforeend', '<style>html{ touch-action:pan-x pan-y; -webkit-text-size-adjust:100%; text-size-adjust:100%; }</style>');
  const stop = (e) => { e.preventDefault(); };
  ['gesturestart', 'gesturechange', 'gestureend'].forEach(t => document.addEventListener(t, stop, { passive:false }));
  document.addEventListener('touchmove', (e) => { if (e.touches && e.touches.length > 1) e.preventDefault(); }, { passive:false });
  document.addEventListener('wheel', (e) => { if (e.ctrlKey) e.preventDefault(); }, { passive:false });
})();
