// ============ CHAD GEEPT: THE FREE PLAN'S COACH ============
// A Free rep (no company, no Pro) doesn't get Ask Marshall. They get Chad: a cartoon sales bro who works
// for SLAB, knows the basics, and sends every hard question to the Pro coaches. The chat tab becomes his
// while the plan is Free and goes back to the company's coach the moment it isn't (plan.js calls chadApply
// whenever the plan changes). The answers, the 3-a-day limit and his excuses are the server's:
// slabtech src/utils/solo/chad.ts and src/app/api/app/coach. The app only asks for him by name.
// He is drawn with the same sprite engine as every rep, so he can walk into the intro and the lessons too.

const CHAD_LOOK = { skin:2, eyes:1, hair:'short', hairColor:3, face:'stubble', top:'tank', hat:'back', pants:'shorts', shoes:'sneaker', extra:'none', ride:'none' };
const CHAD_HELLO = 'Yo. Chad. I work for SLAB. You get three questions a day, rook, so make them count. What’s going on out there?';
function chadOn(){ return !!(APP && PLAN && PLAN.plan === 'free'); }

// his energy drink: a white can with four claw slashes (drawn here, on our own art)
function chadCan(g, x, y, u){
  const r = (c, a, b, w, h) => { g.fillStyle = c; g.fillRect(x + a * u, y + b * u, w * u, h * u); };
  r('#141416', 0, 0, 5, 9); r('#f4f4f0', 1, 1, 3, 7); r('#c9c9c4', 1, 0, 3, 1); r('#dcdcd6', 3, 1, 1, 7);
  r('#F4711E', 1, 3, 1, 3); r('#141416', 2, 3, 1, 1); r('#F4711E', 2, 4, 1, 2); r('#141416', 1, 6, 1, 1);
}
// The chat avatar wants 8 frames: idle, blink, thinking x2, mouth closed, talking x3
let chadFrameSet = null;
function chadFrames(){
  if (chadFrameSet) return chadFrameSet;
  const mk = (mood, bob, can) => {
    const c = document.createElement('canvas'); c.width = AVATAR_W; c.height = AVATAR_H;
    const g = c.getContext('2d'); g.imageSmoothingEnabled = false;
    const u = 6, w = 28 * u, h = 26 * u, dx = Math.round((AVATAR_W - w) / 2), dy = AVATAR_H - h + bob * u;
    g.drawImage(spriteCanvas(CHAD_LOOK, 'idle', mood), 4, 0, 28, 26, dx, dy, w, h);
    chadCan(g, dx + 22 * u, AVATAR_H - (9 + can) * u, u);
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
  chadFrameSet = [idle, blink, mk('happy', 0, 2), mk('happy', 1, 3), idle, mk('shout', 0, 0), mk('happy', -1, 1), mk('shout', -1, 1)];
  return chadFrameSet;
}

let chadWas = null;      // the company coach's chat, kept while Chad has the tab
function chadApply(){
  const r = typeof repsData !== 'undefined' && repsData.marshall;
  if (!r) return;
  const on = chadOn();
  if (on === !!chadWas) return;
  if (on) {
    chadWas = { chatTitle:r.chatTitle, status:r.status, name:r.name, photo:r.photo, conversation:r.conversation, frames:avatarFrames.marshall };
    r.chatTitle = 'Chad GeePT';
    r.status = 'Works for SLAB. Knows the basics. Allegedly.';
    r.name = 'Chad';
    r.conversation = [{ who:'bot', text:CHAD_HELLO }];
    try { avatarFrames.marshall = chadFrames(); r.photo = avatarFrames.marshall[0].toDataURL('image/png'); } catch (e) { console.warn('[SLAB] Chad could not be drawn', e); }
  } else {
    Object.assign(r, { chatTitle:chadWas.chatTitle, status:chadWas.status, name:chadWas.name, photo:chadWas.photo, conversation:chadWas.conversation });
    if (chadWas.frames) avatarFrames.marshall = chadWas.frames;
    chadWas = null;
  }
  appCoachHistory.length = 0;      // a new coach starts a new conversation
  try {
    if (typeof activeChatRep === 'undefined' || activeChatRep === 'marshall') switchChatRep('marshall');
    const nav = document.querySelector('.nav-marshall'); if (nav) nav.setAttribute('aria-label', `Chat with ${on ? 'Chad' : coachName()}`);
    if (typeof navHead !== 'undefined' && navHead.draw && !$('phone').classList.contains('chat-open')) navHead.draw(0);
  } catch (e) { console.warn('[SLAB] chat could not switch coach', e); }
}
// who the app asks the coach service for (bridge.js appCoachReply)
appCoachWho = () => (chadOn() ? 'Chad' : null);

if (APP) {
  // the company coach's own sheet loads first (its frames are what Chad hands back), then Chad takes the tab
  const chadWait = setInterval(() => { if (avatarFrames.marshall) { clearInterval(chadWait); appSafe('chad', chadApply); } }, 200);
}
