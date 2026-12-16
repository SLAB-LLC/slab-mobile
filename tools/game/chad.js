// ============ CHAD GEEPT: THE FREE PLAN'S COACH ============
// A Free rep (no company, no Pro) doesn't get Ask Marshall. They get Chad: a cartoon sales bro who works
// for SLAB, knows the basics, and sends every hard question to the Pro coaches. The chat tab becomes his
// while the plan is Free and goes back to the company's coach the moment it isn't (plan.js calls chadApply
// whenever the plan changes). The answers, the 3-a-day limit and his excuses are the server's:
// slabtech src/utils/solo/chad.ts and src/app/api/app/coach. The app only asks for him by name.
// He is drawn with the same sprite engine as every rep, so he can walk into the intro and the lessons too.

// His look (Duncan's references, 2026-12-11): a hat, long blond hair, a big dark-bearded jaw, an orange shirt
// stretched over big arms, a chain and a watch. The engine draws the base; the rest is painted over it here.
const CHAD_LOOK = { skin:2, eyes:1, hair:'bob', hairColor:3, face:'beard', top:'polo', hat:'cap', pants:'shorts', shoes:'sneaker', extra:'none', ride:'none', chad:true };
const chadCache = new Map();
const chadBaseSprite = spriteCanvas;
spriteCanvas = function(look, pose, mood, flash){
  if (!look || !look.chad) return chadBaseSprite(look, pose, mood, flash);
  const key = JSON.stringify([look, pose, mood, !!flash]);
  let c = chadCache.get(key); if (c) return c;
  const plain = { ...look }; delete plain.chad;
  const W = SPR_W, H = SPR_H;
  const px = (cv) => cv.getContext('2d').getImageData(0, 0, W, H);
  const full = px(chadBaseSprite(plain, pose, mood, false));
  const noBeard = px(chadBaseSprite({ ...plain, face:'none' }, pose, mood, false)).data;
  const noHat = px(chadBaseSprite({ ...plain, hat:'none' }, pose, mood, false)).data;
  const d = full.data;
  const at = (x, y) => (y * W + x) * 4;
  const same = (A, i) => A[i] === d[i] && A[i + 1] === d[i + 1] && A[i + 2] === d[i + 2] && A[i + 3] === d[i + 3];
  const set = (x, y, hex) => { if (x < 0 || x >= W || y < 0 || y >= H) return; const i = at(x, y), n = parseInt(hex.slice(1), 16); d[i] = n >> 16; d[i + 1] = (n >> 8) & 255; d[i + 2] = n & 255; d[i + 3] = 255; };
  const lum = (i) => (d[i] * 3 + d[i + 1] * 6 + d[i + 2]) / 10;
  const OUT = '#1a1420';
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = at(x, y); if (!d[i + 3]) continue;
    const l = lum(i);
    // the beard goes dark (wherever the engine drew one, in every pose)
    if (!same(noBeard, i) && l > 60) set(x, y, l > 170 ? '#5a3d28' : l > 130 ? '#4a3120' : '#3a2618');
    // the cap goes camo with an orange front
    else if (!same(noHat, i) && y < 12) {
      if (l < 75 && !(d[i] === 0x1a && d[i + 1] === 0x14)) set(x, y, ['#56663a', '#3e4a2b', '#6f6443', '#4b5a33'][(x * 7 + y * 13 + (x >> 1)) % 4]);
      else if (l >= 75 && d[i] > d[i + 2] + 40) set(x, y, '#F4711E');
    }
  }
  const front = !/^(side|up|knock)/.test(pose || '');
  if (front) {
    let top = 0;
    scan: for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (d[at(x, y) + 3]) { top = y; break scan; }
    const dy = top;
    // jacked: each arm one pixel thicker (the outline moves out, the arm fills in behind it)
    for (let y = 22 + dy; y <= 35 + dy && y < H; y++) {
      let l = 0; while (l < 17 && !d[at(l, y) + 3]) l++;
      let r = W - 1; while (r > 19 && !d[at(r, y) + 3]) r--;
      if (l > 0 && l < 12) { const a = at(l, y), b2 = at(l + 1, y), o = at(l - 1, y); for (let k = 0; k < 4; k++) { d[o + k] = d[a + k]; d[a + k] = d[b2 + k]; } }
      if (r < W - 1 && r > 24) { const a = at(r, y), b2 = at(r - 1, y), o = at(r + 1, y); for (let k = 0; k < 4; k++) { d[o + k] = d[a + k]; d[a + k] = d[b2 + k]; } }
    }
    // the jaw: wide, square and bearded, with a grin
    const B = '#4a3120', BD = '#3a2618';
    for (let x = 12; x <= 25; x++) { if (x < 16 || x > 21) set(x, 18 + dy, B); set(x, 19 + dy, B); set(x, 20 + dy, B); set(x, 21 + dy, BD); }
    set(11, 19 + dy, B); set(26, 19 + dy, B); set(11, 20 + dy, B); set(26, 20 + dy, B); set(10, 20 + dy, OUT); set(27, 20 + dy, OUT); set(11, 21 + dy, OUT); set(26, 21 + dy, OUT);
    for (let x = 14; x <= 23; x++) set(x, 22 + dy, BD);
    for (let x = 16; x <= 21; x++) set(x, 17 + dy, B);                       // mustache
    const open = mood === 'shout';
    for (let x = 16; x <= 21; x++) { set(x, 18 + dy, open ? '#2d1c1f' : '#ffffff'); set(x, 19 + dy, open ? '#a05a46' : B); }
    // chain and watch
    [[15, 23], [22, 23], [16, 24], [21, 24], [17, 25], [20, 25], [18, 26], [19, 26]].forEach(([x, y]) => set(x, y + dy, '#ffcf4a'));
    set(18, 27 + dy, '#fff0b0'); set(19, 27 + dy, '#c8932a');
  }
  c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d'); g.putImageData(full, 0, 0);
  if (flash) { g.globalCompositeOperation = 'source-atop'; g.fillStyle = '#ffffff'; g.fillRect(0, 0, W, H); }
  if (chadCache.size > 300) chadCache.clear();
  chadCache.set(key, c);
  return c;
};
const CHAD_HELLO = 'Yo, I work for SLAB. You get three questions a day, rook, so make them count. What’s going on out there?';
function chadOn(){ return !!(APP && PLAN && PLAN.plan === 'free'); }

// his energy drink: a white can with four claw slashes (drawn here, on our own art)
function chadCan(g, x, y, u){
  const r = (c, a, b, w, h) => { g.fillStyle = c; g.fillRect(x + a * u, y + b * u, w * u, h * u); };
  r('#141416', 0, 0, 5, 9); r('#f4f4f0', 1, 1, 3, 7); r('#c9c9c4', 1, 0, 3, 1); r('#dcdcd6', 3, 1, 1, 7);
  r('#F4711E', 1, 3, 1, 3); r('#141416', 2, 3, 1, 1); r('#F4711E', 2, 4, 1, 2); r('#141416', 1, 6, 1, 1);
}
// The chat avatar wants 8 frames: idle, blink, thinking x2, mouth closed, talking x3
// When tools/game/chad-sprite.webp exists, build.py puts it here: a portrait sheet like Marshall's (4 x 2 poses on
// magenta: idle, blink, can raised, sipping, mouth closed, then three talking mouths). It replaces the drawn frames.
const CHAD_SHEET = /*CHAD_SHEET*/null;
let chadFrameSet = null;
if (CHAD_SHEET) buildAvatarFrames(CHAD_SHEET).then(f => { chadFrameSet = f; if (chadWas) { avatarFrames.marshall = f; repsData.marshall.photo = f[0].toDataURL('image/png'); avatar.draw(avatar.frame); } }).catch(e => console.warn('[SLAB] Chad sheet', e));
// His full-body art (tools/game/chad-body.webp, put here by build.py), used wherever he rides: the trainings and the intro.
const CHAD_BODY = /*CHAD_BODY*/null;
let chadBody = null;
if (CHAD_BODY) { const im = new Image(); im.onload = () => { chadBody = im; }; im.src = CHAD_BODY; }
// Chad on his Segway, as drawn art (tools/game/chad-seg-front|side|back.webp, put here by build.py): facing us when
// he is parked or talking, three-quarter view when he rolls right, his back when a scene asks for it (o.pose).
const CHAD_SEG = /*CHAD_SEG*/null;
const chadSeg = {};
if (CHAD_SEG) Object.keys(CHAD_SEG).forEach(k => { const im = new Image(); im.onload = () => { chadSeg[k] = im; }; im.src = CHAD_SEG[k]; });
function chadSegRide(g, x, y, u, o){
  const dir = o.dir === -1 ? -1 : 1, T = o.T || 0, mv = !!o.moving;
  const im = chadSeg[o.pose] || (mv && dir === 1 && chadSeg.side) || chadSeg.front;
  const by = y + (mv ? Math.round(Math.sin(T / 90)) * u : 0), h = 88 * u, w = h * im.naturalWidth / im.naturalHeight;
  g.save();
  if (o.buddy) {                                  // the passenger stands on the back and hangs on
    const c = spriteCanvas(o.buddy, 'idle', mv ? 'shout' : 'happy');
    g.imageSmoothingEnabled = false;
    const bx = x - dir * 17 * u, lean = mv ? -dir * u : 0;
    g.drawImage(c, Math.round(bx - SPR_W * u / 2 + lean), Math.round(by - (SPR_H + 7) * u), SPR_W * u, SPR_H * u);
    if (o.buddyOver) o.buddyOver(bx + lean, by - 7 * u);
  }
  g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
  g.translate(Math.round(x), Math.round(by)); if (mv) g.rotate(dir * .05);
  g.drawImage(im, -w / 2, -h, w, h);
  g.setTransform(1, 0, 0, 1, 0, 0);
  if (mv) { g.fillStyle = 'rgba(255,255,255,.55)'; g.fillRect(Math.round(x - dir * 30 * u - 3 * u), Math.round(by - 9 * u), 6 * u, Math.max(1, Math.round(u * .8))); g.fillStyle = 'rgba(255,255,255,.4)'; g.fillRect(Math.round(x - dir * 36 * u - 4 * u), Math.round(by - 4 * u), 8 * u, Math.max(1, Math.round(u * .8))); }
  g.restore();
  return true;
}
// Chad on his Segway (older art: his standing figure on a Segway drawn here). g is in real canvas pixels and u is how many of them make one stage pixel. (x, y) is where
// the wheel meets the ground. o.dir 1 rolls right, -1 left; o.buddy is a look that rides along behind him;
// o.T is the clock (wheel spin and bounce), o.moving turns those on. Returns false until the art has loaded.
function chadRide(g, x, y, u, o){
  o = o || {};
  if (chadSeg.front) return chadSegRide(g, x, y, u, o);
  if (!chadBody) return false;
  const dir = o.dir === -1 ? -1 : 1, T = o.T || 0, mv = !!o.moving;
  const by = y + (mv ? Math.round(Math.sin(T / 90)) * u : 0);
  const R = (a, b, w, h, c) => { g.fillStyle = c; g.fillRect(Math.round(x + a * u), Math.round(by + b * u), Math.round(w * u), Math.round(h * u)); };
  const back = o.buddy ? 25 : 12;
  g.save();
  if (o.buddy) {                                  // the passenger stands behind him and hangs on
    const c = spriteCanvas(o.buddy, 'idle', mv ? 'shout' : 'happy');
    g.imageSmoothingEnabled = false;
    const bx = x - dir * 18 * u, lean = mv ? -dir * u : 0;
    g.drawImage(c, Math.round(bx - SPR_W * u / 2 + lean), Math.round(by - (SPR_H + 10) * u), SPR_W * u, SPR_H * u);
    if (o.buddyOver) o.buddyOver(bx + lean, by - 10 * u);
  }
  const h = 76 * u, w = h * chadBody.naturalWidth / chadBody.naturalHeight;
  g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
  g.drawImage(chadBody, Math.round(x - w / 2 + dir * 1 * u), Math.round(by - 10 * u - h + 2 * u), w, h);
  // deck, fender, wheel, post and bars go in front of his shoes
  const x0 = dir === 1 ? -back : -13, len = back + 13;
  R(x0, -12, len, 3, '#1b1b20'); R(x0, -12, len, 1, '#F4711E');
  g.fillStyle = '#0e0e11'; g.beginPath(); g.arc(x, by - 7 * u, 7.5 * u, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#3a3d46'; g.beginPath(); g.arc(x, by - 7 * u, 4.5 * u, 0, Math.PI * 2); g.fill();
  g.strokeStyle = '#c9c9c4'; g.lineWidth = Math.max(1, u * .8);
  for (let i = 0; i < 3; i++) { const a = (mv ? T / 70 * dir : 0) + i * Math.PI / 3; g.beginPath(); g.moveTo(x - Math.cos(a) * 4 * u, by - 7 * u - Math.sin(a) * 4 * u); g.lineTo(x + Math.cos(a) * 4 * u, by - 7 * u + Math.sin(a) * 4 * u); g.stroke(); }
  g.fillStyle = '#F4711E'; g.beginPath(); g.arc(x, by - 7 * u, 1.4 * u, 0, Math.PI * 2); g.fill();
  const px = dir === 1 ? 11 : -13;
  R(px, -50, 2, 39, '#8a929c'); R(px, -50, 1, 39, '#c9c9c4'); R(px - 3, -52, 8, 2, '#141416');
  if (mv) { R(dir === 1 ? -back - 7 : 15, -9, 5, 1, 'rgba(255,255,255,.55)'); R(dir === 1 ? -back - 11 : 17, -5, 7, 1, 'rgba(255,255,255,.4)'); }
  g.restore();
  return true;
}
function chadFrames(){
  if (chadFrameSet) return chadFrameSet;
  const mk = (mood, bob, can, lift) => {
    const c = document.createElement('canvas'); c.width = AVATAR_W; c.height = AVATAR_H;
    const g = c.getContext('2d'); g.imageSmoothingEnabled = false;
    const u = 6, w = 28 * u, h = 26 * u, dx = Math.round((AVATAR_W - w) / 2), dy = AVATAR_H - h + bob * u;
    g.drawImage(spriteCanvas(CHAD_LOOK, 'idle', mood), 4, 0, 28, 26, dx, dy, w, h);
    chadCan(g, dx + (22 - (lift || 0)) * u, AVATAR_H - (9 + can) * u, u);
    return c;
  };
  const idle = mk('happy', 0, 0), blink = mk('happy', 0, 0);
  // blink: a line of skin over the eyes
  try {
    const g = blink.getContext('2d'), u = 6, dx = Math.round((AVATAR_W - 28 * u) / 2), dy = AVATAR_H - 26 * u;
    const d = g.getImageData(dx + 13 * u + 2, dy + 8 * u + 2, 1, 1).data;
    g.fillStyle = `rgb(${d[0]},${d[1]},${d[2]})`;
    [10, 11, 15, 16].forEach(x => { for (let y = 9; y <= 12; y++) { const p = g.getImageData(dx + x * u + 2, dy + y * u + 2, 1, 1).data; if (p[0] + p[1] + p[2] < 150 || p[0] + p[1] + p[2] > 700) g.fillRect(dx + x * u, dy + y * u, u, u); } });
  } catch (e) {}
  // frames 2 and 3 are "thinking": he takes a sip while he works out an answer
  chadFrameSet = [idle, blink, mk('happy', 0, 5, 6), mk('shout', 1, 8, 9), idle, mk('shout', 0, 0), mk('happy', -1, 1), mk('shout', -1, 1)];
  return chadFrameSet;
}

// Chad doesn't "chat". He texts: black screen, grey bubbles from him, blue from you.
document.head.insertAdjacentHTML('beforeend', `<style>
  .chad-chat #page-chat{ background:#000; }
  /* black all the way to the edges while his chat is open, so it never sits as a black box on the textured page */
  .chad-chat #screen:has(#page-chat.visible), .chad-chat #screen-wrap:has(#page-chat.visible){ background:#000 !important; background-image:none !important; }
  .chad-chat #screen:has(#page-chat.visible)::before, .chad-chat #screen:has(#page-chat.visible)::after, .chad-chat #screen-wrap:has(#page-chat.visible)::before, .chad-chat #screen-wrap:has(#page-chat.visible)::after{ opacity:0 !important; }
  .chad-pro{ display:flex; align-items:center; gap:10px; align-self:flex-start; max-width:76%; margin:2px 0 8px; padding:10px 12px; border:0; border-radius:14px; background:#1c1c1e; color:#fff; text-align:left; cursor:pointer; font:400 13px/1.3 -apple-system, system-ui, 'Barlow', sans-serif; }
  .chad-pro i{ flex:none; display:grid; place-items:center; width:38px; height:38px; border-radius:9px; background:#F4711E; color:#0b0b0d; font-size:20px; }
  .chad-pro img{ flex:none; width:46px; height:46px; border-radius:10px; object-fit:cover; }
  .chad-pro b{ display:block; font-weight:600; font-size:14.5px; } .chad-pro span span{ color:#8e8e93; } .chad-pro em{ margin-left:auto; padding-left:6px; font-style:normal; color:#0a84ff; font-weight:600; white-space:nowrap; }
  .chad-chat #page-chat .mascot-wrap{ padding-bottom:10px; margin-bottom:8px; border-bottom:1px solid rgba(255,255,255,.1); text-align:center; }
  .chad-chat #page-chat .mascot-name{ font:700 26px/1.15 -apple-system, system-ui, 'Barlow', sans-serif; letter-spacing:0; }
  .chad-chat #page-chat .chat-status{ margin-top:3px; font:400 13.5px/1.3 -apple-system, system-ui, 'Barlow', sans-serif; color:#8e8e93; }
  .chad-chat #chat-bubbles::before{ content:'Text Message · Today'; display:block; margin:2px 0 10px; text-align:center; font:500 11px/1 -apple-system, system-ui, 'Barlow', sans-serif; color:#8e8e93; }
  .chad-chat #chat-bubbles .bubble{ max-width:76%; padding:8px 13px; border:0; border-radius:19px; font:400 16px/1.32 -apple-system, system-ui, 'Barlow', sans-serif; box-shadow:none; }
  .chad-chat #chat-bubbles .bubble.bot{ background:#26262a; color:#fff; border-bottom-left-radius:5px; }
  .chad-chat #chat-bubbles .bubble.user{ position:relative; background:#0a84ff; color:#fff; border-bottom-right-radius:5px; }
  .chad-chat #chat-bubbles .bubble.user:last-child{ margin-bottom:20px; }
  .chad-chat #chat-bubbles .bubble.user:last-child::after{ content:'Delivered'; position:absolute; right:4px; bottom:-17px; font:500 10.5px/1 -apple-system, system-ui, 'Barlow', sans-serif; color:#8e8e93; }
  .chad-chat #chat-send-btn:not(:disabled){ background:#0a84ff; color:#fff; box-shadow:none; }
  .chad-chat #chat-text-input{ border-radius:20px; background:#000; border:1px solid #3a3a3e; }
</style>`);

let chadWas = null;      // the company coach's chat, kept while Chad has the tab
// Chad only takes the chat. The Vault is Marshall's own recordings, so his card there keeps Marshall's face:
// it draws from its own frames ('marshallVault'), which Chad never replaces.
let chadVaultWas = null;
function chadVaultMarshall(on){
  if (typeof VX_AVK === 'undefined' || !VX_AVK || !IMG || !IMG.marshallSprite) return;
  if (on) {
    if (chadVaultWas !== null) return;
    chadVaultWas = VX_AVK.m;
    if (VX_AVK.m !== 'marshall') return;               // a company coach already has its own Vault frames
    VX_AVK.m = 'marshallVault';
    const redraw = () => { try { if (typeof vxRenderDays === 'function' && $('vx-days')) vxRenderDays(); } catch (e) {} };
    if (avatarFrames.marshallVault) redraw();
    else buildAvatarFrames(IMG.marshallSprite).then(f => { avatarFrames.marshallVault = avatarFrames.marshallVault || f; redraw(); }).catch(() => {});
  } else if (chadVaultWas !== null) { VX_AVK.m = chadVaultWas; chadVaultWas = null; }
}
function chadApply(){
  const r = typeof repsData !== 'undefined' && repsData.marshall;
  if (!r) return;
  const on = chadOn();
  if (on === !!chadWas) return;
  if (on) {
    chadWas = { chatTitle:r.chatTitle, status:r.status, name:r.name, photo:r.photo, conversation:r.conversation, frames:avatarFrames.marshall };
    r.chatTitle = 'Chad GeePT';
    r.status = 'SLAB · knows the basics, allegedly';
    r.name = 'Chad';
    r.conversation = [{ who:'bot', text:CHAD_HELLO }];
    try { avatarFrames.marshall = chadFrames(); r.photo = avatarFrames.marshall[0].toDataURL('image/png'); } catch (e) { console.warn('[SLAB] Chad could not be drawn', e); }
    chadVaultMarshall(true);
  } else {
    Object.assign(r, { chatTitle:chadWas.chatTitle, status:chadWas.status, name:chadWas.name, photo:chadWas.photo, conversation:chadWas.conversation });
    if (chadWas.frames) avatarFrames.marshall = chadWas.frames;
    chadWas = null;
    chadVaultMarshall(false);
  }
  appCoachHistory.length = 0;      // a new coach starts a new conversation
  document.documentElement.classList.toggle('chad-chat', on);
  const box = $('chat-text-input'); if (box) { if (on) { box.dataset.ph = box.placeholder; box.placeholder = 'Text Message'; } else if (box.dataset.ph) box.placeholder = box.dataset.ph; }
  try {
    if (typeof activeChatRep === 'undefined' || activeChatRep === 'marshall') switchChatRep('marshall');
    const nav = document.querySelector('.nav-marshall'); if (nav) nav.setAttribute('aria-label', `Chat with ${on ? 'Chad' : coachName()}`);
    if (typeof navHead !== 'undefined' && navHead.draw && !$('phone').classList.contains('chat-open')) navHead.draw(0);
  } catch (e) { console.warn('[SLAB] chat could not switch coach', e); }
}
// Every so often, while nothing else is happening in the chat, he takes a sip
setInterval(() => {
  if (!chadWas || reduceMotion || avatar.state !== 'idle' || !$('phone').classList.contains('chat-open')) return;
  [2, 3, 3, 3, 2, 0].forEach((f, i) => setTimeout(() => { if (chadWas && avatar.state === 'idle') avatar.draw(f); }, i * 260));
}, 9000);
// who the app asks the coach service for (bridge.js appCoachReply)
appCoachWho = () => (chadOn() ? 'Chad' : null);

if (APP) {
  // the company coach's own sheet loads first (its frames are what Chad hands back), then Chad takes the tab
  const chadWait = setInterval(() => { if (avatarFrames.marshall) { clearInterval(chadWait); appSafe('chad', chadApply); } }, 200);
}

// One Pro link card sits under Chad's FIRST answer, the way a text with a link shows a preview. Nothing shows before
// he has answered, and later answers carry no card (Duncan, 2026-12-14): he still talks about Marshall, Kornfeld and
// Pro, and a rep who wants the link scrolls back up to it.
// The picture on the card: Duncan's flaming SLAB art (tools/game/chad-pro-icon.webp, put here by build.py)
const CHAD_PRO_ICON = /*CHAD_PRO_ICON*/null;
function chadProLinks(){
  const box = $('chat-bubbles'); if (!box || !chadOn()) return;
  const cards = box.querySelectorAll('.chad-pro');
  const first = box.querySelectorAll('.bubble.bot')[1];   // [0] is his hello
  if (!first) { cards.forEach(c => c.remove()); return; }
  if (cards.length === 1 && first.nextElementSibling === cards[0]) return;
  cards.forEach(c => c.remove());
  const a = document.createElement('button'); a.type = 'button'; a.className = 'chad-pro';
  a.innerHTML = (CHAD_PRO_ICON ? '<img src="' + CHAD_PRO_ICON + '" alt="">' : '<i class="ph-fill ph-lightning" aria-hidden="true"></i>') + '<span><b>SLAB Pro</b><span>Marshall, the whole Vault, no ads</span></span><em>Get it ›</em>';
  a.onclick = () => { haptic('tap'); openGoPro('Chad only knows the basics.'); };
  first.after(a);
}
if (APP) appSafe('chad pro links', () => {
  const box = $('chat-bubbles'); if (!box) return;
  let t = 0;
  // replies type themselves out, so wait until the text has stopped changing
  new MutationObserver(() => { clearTimeout(t); t = setTimeout(chadProLinks, 700); }).observe(box, { childList:true, subtree:true, characterData:true });
});
