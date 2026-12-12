// ============ THE INTRO: PICK A PATH, MEET CHAD ============
// A new rep with no company builds their rep, picks how they got here (dropped out, went to college, or
// served a mission), and watches a short cutscene. Every path ends the same way: Chad shows up, recruits
// them and drops them off at the first door of Sales Basics. The path is immersion only; nothing else
// changes. The scenes are drawn here in the page with the same sprites the rest of the app uses, so the
// rep in the cutscene is the rep they just built. All of the art is ours.
// Shown once per rep (localStorage), after the character builder for new reps and on the next open for
// reps who already have a look. SLAB admins can replay it from the plan card's test row.

const INTRO_KEY = () => 'slab.intro.' + ((APP && APP.me.id) || 'me');
const introSeen = () => { try { return !!localStorage.getItem(INTRO_KEY()); } catch (e) { return true; } };
const INTRO_W = 180, INTRO_H = 150, INTRO_GROUND = 132;
// First-person pictures. build.py fills this from tools/game/intro-art/<CODE>.webp (D1, C3, RIDE, DROP1 ...): one
// picture per scene, seen through the rep's own eyes. A scene with its picture shows that, with a slow push-in and
// whatever its `over` adds on top; a scene without one falls back to the side-view scene drawn in code below.
const INTRO_ART = /*INTRO_ART*/{};
const introImgs = {};
Object.keys(INTRO_ART).forEach(k => { const im = new Image(); im.onload = () => { introImgs[k] = im; }; im.src = INTRO_ART[k]; });
const introHasArt = (s) => !!s.art && [].concat(s.art).every(a => introImgs[a]);
// fx: 'ride' bounces like the back of a Segway and streaks the edges; 'in' slides the picture in from the side
function introArtDraw(g, S, s, p, t){
  const arts = [].concat(s.art), im = introImgs[s.cut != null && p >= s.cut ? arts[arts.length - 1] : arts[0]];
  const W = INTRO_W * S, H = INTRO_H * S, z0 = Math.max(W / im.naturalWidth, H / im.naturalHeight);
  const z = z0 * (1.02 + .06 * Math.min(1, t / 9000) + (s.fx === 'ride' ? .03 : 0));
  let ox = 0, oy = 0;
  if (s.fx === 'ride') { oy = Math.sin(t / 110) * 1.2 * S; ox = Math.sin(t / 370) * 1.5 * S; }
  if (s.fx === 'in') ox = (1 - Math.min(1, p * 1.6)) ** 2 * -18 * S;
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
  g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  const w = im.naturalWidth * z, h = im.naturalHeight * z;
  g.drawImage(im, (W - w) / 2 + ox, (H - h) / 2 + oy, w, h);
  if (s.fx === 'ride') { g.fillStyle = 'rgba(255,255,255,.5)'; for (let i = 0; i < 10; i++) { const q = ((t / 420 + i * .37) % 1), side = i % 2 ? 1 : -1, y = H * (.2 + (i * .13) % .6); g.fillRect(W / 2 + side * W * (.3 + q * .25), y, W * .05 * (1 + q), Math.max(1, S * .5)); } }
  if (s.cut != null && p >= s.cut && p < s.cut + .08) { g.fillStyle = `rgba(255,255,255,${1 - (p - s.cut) / .08})`; g.fillRect(0, 0, W, H); }
  // soft dark edges so the caption box and the picture sit together
  const v = g.createRadialGradient(W / 2, H / 2, H * .45, W / 2, H / 2, H * .95); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.45)'); g.fillStyle = v; g.fillRect(0, 0, W, H);
  g.imageSmoothingEnabled = false; g.restore();
}
const introCoin = (k, x, y, s) => { k.R(x - s, y - s + 1, s * 2, s * 2 - 2, '#b8860b'); k.R(x - s + 1, y - s, s * 2 - 2, s * 2, '#b8860b'); k.R(x - s + 1, y - s + 1, s * 2 - 2, s * 2 - 2, '#f4c44e'); k.R(x - s + 1, y - s + 1, Math.max(1, s - 1), 1, '#fff1b8'); };

document.head.insertAdjacentHTML('beforeend', `<style>
  #intro{ position:absolute; inset:0; z-index:900; display:flex; flex-direction:column; background:#060608; color:#f3f2ee; opacity:0; transition:opacity .35s; }
  #intro.show{ opacity:1; }
  .in-top{ display:flex; align-items:center; justify-content:space-between; padding:calc(14px + env(safe-area-inset-top)) 16px 10px; font:700 11px/1 'Courier Prime', monospace; letter-spacing:.2em; color:#8a8a86; }
  .in-skip{ border:1px solid rgba(255,255,255,.2); border-radius:8px; background:none; color:#c9c9c4; padding:8px 12px; font:700 11px/1 'Courier Prime', monospace; letter-spacing:.14em; cursor:pointer; }
  .in-pick{ flex:1; display:flex; flex-direction:column; justify-content:center; gap:12px; padding:0 20px 40px; }
  .in-pick h2{ margin:0; font:400 34px/1 'Anton', 'Barlow', sans-serif; letter-spacing:.02em; }
  .in-pick p{ margin:0 0 8px; font:500 14.5px/1.4 'Barlow', sans-serif; color:#a9a9a4; }
  .in-card{ display:flex; align-items:center; gap:14px; width:100%; padding:16px; border:2px solid rgba(255,255,255,.14); border-radius:16px; background:#131317; color:#f3f2ee; text-align:left; cursor:pointer; }
  .in-card:active{ transform:scale(.98); border-color:#F4711E; }
  .in-card i{ flex:none; display:grid; place-items:center; width:52px; height:52px; border-radius:12px; background:rgba(244,113,30,.16); color:#F4711E; font-size:28px; }
  .in-card b{ display:block; font:700 17px/1.2 'Barlow', sans-serif; } .in-card span span{ display:block; margin-top:3px; font:400 13px/1.35 'Barlow', sans-serif; color:#a9a9a4; }
  .in-stage{ position:relative; margin:0 12px; border-radius:10px; overflow:hidden; background:#000; box-shadow:0 0 0 2px #26262c; }
  .in-stage canvas{ display:block; width:100%; height:auto; image-rendering:pixelated; }
  .in-cap{ margin:14px 16px 0; min-height:118px; padding:14px 16px; border-radius:14px; background:#131317; border:1px solid rgba(255,255,255,.1); font:500 16px/1.4 'Barlow', sans-serif; }
  .in-cap b{ display:block; margin-bottom:5px; font:700 11px/1 'Courier Prime', monospace; letter-spacing:.18em; color:#F4711E; }
  .in-next{ margin:12px 16px calc(18px + env(safe-area-inset-bottom)); border:0; border-radius:14px; padding:16px; background:#F4711E; color:#0b0b0d; font:700 16px/1 'Barlow', sans-serif; cursor:pointer; }
  .in-dots{ display:flex; gap:5px; margin:12px 16px 0; } .in-dots i{ flex:1; height:3px; border-radius:2px; background:rgba(255,255,255,.14); } .in-dots i.on{ background:#F4711E; }
  .in-shake{ animation:in-shake .35s steps(5); } @keyframes in-shake{ 20%{ transform:translate(-4px, 2px); } 40%{ transform:translate(4px, -2px); } 60%{ transform:translate(-3px, -1px); } 80%{ transform:translate(3px, 2px); } }
</style>`);

// ---- drawing helpers (g is scaled so one unit is one stage pixel) ----
function introKit(g, T){
  const R = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), w, h); };
  const text = (s, x, y, size, c, align, font) => { g.fillStyle = c; g.font = `700 ${size}px ${font || "'Courier Prime', monospace"}`; g.textAlign = align || 'center'; g.textBaseline = 'middle'; g.fillText(s, x, y); };
  const spr = (look, x, y, o) => {
    o = o || {};
    const c = spriteCanvas(look, o.pose || 'idle', o.mood || 'happy');
    g.save(); g.translate(Math.round(x), Math.round(y) - SPR_H + (o.sink || 0));
    if (o.flip) { g.translate(0, 0); g.scale(-1, 1); g.drawImage(c, -SPR_W / 2 - 0, 0); } else g.drawImage(c, -SPR_W / 2, 0);
    g.restore();
  };
  const walk = () => 'side-' + (Math.floor(T / 150) % 2);
  let rideCv = introKit.ride; if (!rideCv) { rideCv = introKit.ride = document.createElement('canvas'); rideCv.width = RIDER_W; rideCv.height = RIDER_H; }
  const rider = (look, x, y, flip, moving, buddy) => {
    if (look === CHAD_LOOK && (chadBody || chadSeg.front)) {           // his real art, with room for a passenger
      const S = introKit.S || 3;
      g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
      chadRide(g, Math.round(x) * S, Math.round(y) * S, S, { dir: flip ? -1 : 1, moving, T, buddy: buddy && buddy.look ? buddy.look : buddy,
        buddyOver: buddy && buddy.over ? (bx, fy) => { g.setTransform(S, 0, 0, S, 0, 0); buddy.over(bx / S, fy / S); g.setTransform(1, 0, 0, 1, 0, 0); } : null });
      g.restore(); return;
    }
    if (buddy) spr(buddy.look || buddy, x + (flip ? 20 : -20), y - 3, {});
    drawSprite(rideCv, { ...look, ride:'segway' }, { ride:true, pose: 'idle', flip:false });
    g.save(); g.translate(Math.round(x), Math.round(y) - RIDER_OY + (moving ? Math.round(Math.sin(T / 90)) : 0));
    if (flip) { g.scale(-1, 1); } g.drawImage(rideCv, -RIDER_OX, 0); g.restore();
  };
  const lerp = (a, b, p) => a + (b - a) * Math.max(0, Math.min(1, p));
  const ease = (p) => { p = Math.max(0, Math.min(1, p)); return p * p * (3 - 2 * p); };
  const house = (x, y, w, h, wall, roof) => { R(x, y, w, h, wall); R(x - 3, y - 6, w + 6, 7, roof); R(x + w / 2 - 5, y + h - 18, 10, 18, '#3b2a22'); R(x + 5, y + 8, 9, 9, '#ffd98a'); R(x + w - 14, y + 8, 9, 9, '#ffd98a'); };
  return { R, text, spr, walk, rider, lerp, ease, house, G:INTRO_GROUND };
}
const introSkin = () => SKINS[(ME.look && ME.look.skin)] || SKINS[2];
const introMe = (o) => Object.assign({ ...DEFAULT_LOOK }, ME.look || {}, { ride:'none' }, o || {});
const INTRO_MOM = { skin:1, hair:'bob', hairColor:2, face:'none', top:'cardigan', hat:'none', pants:'jeans', shoes:'loafers', extra:'none', ride:'none' };
const INTRO_DAD = { skin:1, hair:'short', hairColor:5, face:'mustache', top:'flannel', hat:'none', pants:'khaki', shoes:'boots', extra:'none', ride:'none' };
const INTRO_BOSS = { skin:3, hair:'buzz', hairColor:0, face:'goatee', top:'oxford', hat:'none', pants:'black', shoes:'runner', extra:'none', ride:'none' };

// Each shot: who (the speaker, optional), say (the caption), ms (how long its motion runs), draw(kit, p, T)
// with p the shot's progress 0..1 and T the clock for idle motion.
const INTRO_DROP = [
  { who:'CHAD', art:'DROP1', fx:'in', say:'“First door’s right there. Hit me up in the chat if you get stuck. I will not be much help.”', ms:2600, draw:(k, p) => {
      introStreet(k);
      const x = k.lerp(-50, 62, k.ease(p * 1.5)), on = p < .7;
      k.rider(CHAD_LOOK, x, k.G, false, p < .66, on ? introMe() : null);
      if (!on) k.spr(introMe(), k.lerp(x + 22, 122, (p - .7) * 3.4), k.G, { pose: p < .99 ? k.walk() : 'up-0' });
    } },
  { art:'DROP2', say:'He rode off before you could ask a single question. The door was still there.', ms:2400, draw:(k, p) => {
      introStreet(k);
      k.rider(CHAD_LOOK, k.lerp(62, 240, k.ease(p)), k.G, false, true);
      k.spr(introMe(), 122, k.G, { pose:'up-0' });
    } },
];
function introStreet(k){
  // broad daylight: blue sky, a sun, a couple of clouds, lawns
  k.R(0, 0, 180, 150, '#8fd0f5'); k.R(0, 0, 180, 26, '#7cc4f0');
  k.R(150, 10, 14, 14, '#ffe27a'); k.R(152, 8, 10, 18, '#ffe27a'); k.R(148, 12, 18, 10, '#ffe27a');
  [[18, 18], [84, 30], [124, 12]].forEach(([cx, cy]) => { k.R(cx, cy, 26, 6, '#ffffff'); k.R(cx + 5, cy - 4, 14, 5, '#ffffff'); });
  k.R(0, k.G - 12, 180, 10, '#6fb35a'); k.R(0, k.G - 4, 180, 30, '#5b6470'); k.R(0, k.G - 4, 180, 3, '#c9c9c4'); k.R(0, k.G + 6, 180, 2, '#f4c44e');
  k.R(68, k.G - 30, 5, 22, '#6b4a2e'); k.R(60, k.G - 46, 21, 20, '#3f8f4a'); k.R(64, k.G - 51, 13, 8, '#4fa85a');
  k.house(8, k.G - 62, 52, 58, '#8ea3bb', '#3a4250'); k.house(104, k.G - 70, 60, 66, '#b9a27c', '#5a3d26');
  k.R(128, k.G - 22, 12, 22, '#F4711E'); k.R(137, k.G - 12, 2, 2, '#ffd98a');
  k.R(98, k.G - 87, 72, 13, '#141416'); k.text('SALES BASICS', 134, k.G - 80, 7, '#F4711E');
}

const INTRO_PATHS = {
  dropout: { name:'Drop out', icon:'ph-door-open', blurb:'School was never the plan.', shots:[
    { art:'D1', say:'One more lecture on something you would never use. You stood up in the middle of it.', ms:3000, draw:(k, p) => {
        k.R(0, 0, 180, 150, '#3b4a3f'); k.R(0, k.G - 2, 180, 30, '#6b5a45');
        k.R(20, 22, 96, 44, '#22302a'); k.R(18, 20, 100, 2, '#8a6b45'); k.R(18, 66, 100, 3, '#8a6b45'); k.text('x = ?', 68, 44, 12, '#cfe3d4');
        k.R(150, 40, 24, k.G - 42, '#2a2017'); k.R(153, 44, 18, k.G - 46, '#0c0c0f');
        for (let i = 0; i < 3; i++) { k.R(18 + i * 38, k.G - 20, 26, 4, '#8a6b45'); k.R(20 + i * 38, k.G - 16, 3, 16, '#5a4630'); k.R(39 + i * 38, k.G - 16, 3, 16, '#5a4630'); }
        k.R(128, k.G - 16, 14, 16, '#4a4f58'); k.R(126, k.G - 18, 18, 3, '#6a707a');
        const x = k.lerp(50, 168, k.ease(p));
        const bx = k.lerp(x, 135, (p - .45) * 3), by = k.G - 26 - Math.sin(Math.max(0, Math.min(1, (p - .45) * 3)) * Math.PI) * 30;
        if (p > .45 && p < .8) k.R(bx - 4, by, 9, 10, '#a6372d');
        k.spr(introMe(), x, k.G, { pose: p < 1 ? k.walk() : 'idle' });
      } },
    { art:'D2', over:(k, p) => { for (let i = 0; i < 7; i++) { const q = Math.max(0, Math.min(1, p * 2.2 - i * .13)); if (q > 0 && q < 1) introCoin(k, 78 + (i * 11) % 26, k.lerp(34, 112, q * q), 3); } }, say:'Six months later. Paper hat, a fryer, and payday. Your manager counted it out in coins.', ms:2600, draw:(k, p, T) => {
        k.R(0, 0, 180, 150, '#f0e4c8'); k.R(0, 0, 180, 30, '#c8402c'); k.text('BURGER  BARN', 90, 15, 11, '#ffe9b0');
        k.R(0, k.G - 2, 180, 30, '#8f8f8f'); for (let i = 0; i < 9; i++) k.R(i * 20, k.G + 6, 10, 10, '#a9a9a9');
        k.R(128, 46, 40, 46, '#9aa3ad'); k.R(132, 50, 32, 14, '#3a3d46'); k.R(134, 70 + Math.round(Math.sin(T / 120)), 28, 3, '#f4c44e');
        k.spr(INTRO_BOSS, 34, k.G, { mood: Math.floor(T / 300) % 2 ? 'shout' : 'grumpy' });
        k.spr(introMe({ top:'polo', hat:'cap' }), 92, k.G, { mood:'grumpy' });
        k.R(0, k.G - 30, 180, 9, '#d8cfbd'); k.R(0, k.G - 21, 180, 21, '#b84f0e');
        // the manager drops a handful of coins across the counter, then we see what payday came to
        const coin = (x, y, s) => { k.R(x - s, y - s + 1, s * 2, s * 2 - 2, '#b8860b'); k.R(x - s + 1, y - s, s * 2 - 2, s * 2, '#b8860b'); k.R(x - s + 1, y - s + 1, s * 2 - 2, s * 2 - 2, '#f4c44e'); k.R(x - s + 1, y - s + 1, Math.max(1, s - 1), 1, '#fff1b8'); };
        for (let i = 0; i < 6; i++) { const q = Math.max(0, Math.min(1, p * 2.6 - i * .12)); if (q > 0 && q < 1) coin(k.lerp(46, 78 + i * 2, q), k.G - 40 - Math.sin(q * Math.PI) * (14 + i * 2), 2); }
        const y = k.lerp(-52, 40, k.ease((p - .45) * 2.2));
        if (p > .45) {
          k.R(52, y, 76, 48, '#141416'); k.R(54, y + 2, 72, 44, '#2b303b'); k.text('PAYDAY', 90, y + 9, 7, '#f4c44e');
          k.R(66, y + 24, 48, 16, '#8a5a3c'); k.R(68, y + 22, 44, 16, introSkin()); k.R(62, y + 26, 8, 10, introSkin()); k.R(74, y + 36, 34, 2, '#8a5a3c');
          [[76, 28, 4], [87, 25, 4], [98, 29, 4], [82, 33, 3], [93, 34, 3], [105, 27, 3]].forEach(([cx, cy, s]) => coin(cx, y + cy, s));
        }
      } },
    { art:'D3', fx:'in', say:'A guy on a Segway rolled through the drive-thru. He ordered nothing.', ms:2800, draw:(k, p) => {
        k.R(0, 0, 180, 150, '#f7b267'); k.R(0, 0, 180, 54, '#f48c5a'); k.R(0, k.G - 4, 180, 30, '#3a3d46'); k.R(0, k.G + 6, 180, 2, '#f4c44e');
        k.R(96, 30, 84, k.G - 34, '#f0e4c8'); k.R(96, 26, 84, 8, '#c8402c'); k.R(118, 62, 34, 30, '#2b303b'); k.R(116, 92, 38, 4, '#d8cfbd');
        k.text('DRIVE THRU', 138, 46, 8, '#c8402c');
        g2: { const c = spriteCanvas(introMe({ top:'polo', hat:'cap' }), 'idle', 'grumpy'); k.R(0, 0, 0, 0, '#000'); introBlit(k, c, 135, 97, 30); }
        k.rider(CHAD_LOOK, k.lerp(-40, 84, k.ease(p)), k.G, false, p < 1);
      } },
    { who:'CHAD', art:'D4', say:'“Bro. You smell like fries and you make eleven bucks an hour. Want to make six figures in four months?”', ms:1600, draw:(k, p, T) => {
        k.R(0, 0, 180, 150, '#f48c5a'); k.R(0, k.G - 4, 180, 30, '#3a3d46');
        k.R(100, 20, 80, k.G - 24, '#f0e4c8'); k.R(112, 52, 50, 44, '#2b303b'); k.R(108, 96, 58, 5, '#d8cfbd');
        introBlit(k, spriteCanvas(introMe({ top:'polo', hat:'cap' }), 'idle', 'happy'), 137, 101, 34);
        k.rider(CHAD_LOOK, 62, k.G, false, false);
        if (Math.floor(T / 260) % 2) k.text('$$$', 62, 50, 12, '#2e7d4f');
      } },
    { art:'RIDE', fx:'ride', say:'You did not clock out. The apron is probably still on the floor.', ms:2600, draw:(k, p) => {
        k.R(0, 0, 180, 150, '#f7b267'); k.R(0, k.G - 4, 180, 30, '#3a3d46'); k.R(0, k.G + 6, 180, 2, '#f4c44e');
        k.R(-10, 30, 70, k.G - 34, '#f0e4c8'); k.R(-10, 26, 70, 8, '#c8402c');
        k.R(40, k.G - 3, 14, 3, '#c8402c');
        const x = k.lerp(70, 240, k.ease(p));
        k.rider(CHAD_LOOK, x, k.G, false, true, introMe());
      } },
  ] },
  college: { name:'Go to college', icon:'ph-graduation-cap', blurb:'Four years and a diploma.', shots:[
    { art:'C1', say:'You did everything right. Four years. One diploma.', ms:2600, draw:(k, p, T) => {
        k.R(0, 0, 180, 150, '#274060'); k.R(0, k.G - 2, 180, 30, '#5a3d26'); k.R(10, 14, 160, 16, '#F4711E'); k.text('CONGRATS  GRADS', 90, 22, 9, '#141416');
        for (let i = 0; i < 7; i++) k.R(14 + i * 24, 30, 2, 10 + (i % 2) * 6, '#f4c44e');
        k.spr(introMe({ top:'vest', hat:'none' }), 90, k.G, { mood:'happy' });
        const up = Math.sin(Math.min(1, p * 1.3) * Math.PI);
        k.R(82, k.G - 56 - up * 46, 16, 3, '#141416'); k.R(86, k.G - 53 - up * 46, 8, 3, '#141416');
        k.R(104, k.G - 30, 12, 5, '#ffffff'); k.R(108, k.G - 30, 2, 5, '#c8402c');
        k.spr(INTRO_MOM, 30, k.G, { mood:'happy' }); k.spr(INTRO_DAD, 152, k.G, { mood:'happy' });
      } },
    { art:'C2', say:'And one bill.', ms:3000, draw:(k, p) => {
        k.R(0, 0, 180, 150, '#17171b'); k.R(34, 14, 112, 122, '#f3f2ee'); k.R(34, 14, 112, 14, '#c8402c'); k.text('STUDENT LOAN STATEMENT', 90, 21, 6, '#ffffff');
        for (let i = 0; i < 5; i++) k.R(44, 40 + i * 9, 60 + (i * 17) % 30, 2, '#b9b9b4');
        k.text('AMOUNT DUE', 90, 96, 7, '#6a6a66');
        k.text('$' + Math.round(k.ease(p) * 48250).toLocaleString('en-US'), 90, 114, 17, '#c8402c');
      } },
    { art:'C3', say:'You got a job in a lab. The clock on the wall did not move.', ms:2400, draw:(k, p, T) => {
        introLab(k, T);
        k.spr(introMe({ top:'labcoat', extra:'goggles', hat:'none' }), 62, k.G, { mood:'grumpy' });
      } },
    { who:'CHAD', art:'C4', fx:'in', say:'“Nice degree, nerd. What’s it pay?”', ms:1500, draw:(k, p, T) => {
        introLab(k, T, Math.min(1, p * 3));
        k.spr(introMe({ top:'labcoat', extra:'goggles', hat:'none' }), 62, k.G, { mood:'happy' });
        k.rider(CHAD_LOOK, k.lerp(200, 132, k.ease(p * 1.5)), k.G, true, p < .66);
      } },
    { art:['C5', 'C6'], cut:.42, say:'On the way out, Chad fixed the sign.', ms:3200, shake:.42, draw:(k, p) => {
        k.R(0, 0, 180, 150, '#7fb2d9'); k.R(0, k.G - 4, 180, 30, '#5f8f4a'); k.R(0, k.G + 8, 180, 20, '#3a3d46');
        k.R(46, 40, 120, k.G - 44, '#d8dde3'); k.R(46, 36, 120, 8, '#9aa3ad'); for (let i = 0; i < 4; i++) k.R(58 + i * 27, 80, 16, 18, '#274060'); k.R(98, k.G - 26, 16, 22, '#3a3d46');
        k.R(84, 46, 74, 26, '#141416'); k.text('LAB', 126, 60, 22, '#ffffff', 'center', "'Anton', 'Barlow', sans-serif");
        const d = Math.min(1, p / .42), y = k.lerp(-40, 60, d * d);
        k.text('S', 70, y, 30, '#F4711E', 'center', "'Anton', 'Barlow', sans-serif");
        if (p > .42 && p < .6) { for (let i = 0; i < 6; i++) k.R(52 + i * 7, 74 + (i % 2) * 3, 3, 3, '#f3f2ee'); }
        const x = k.lerp(40, 250, k.ease((p - .55) * 2.4));
        k.rider(CHAD_LOOK, x, k.G, false, p > .55, p > .5 ? introMe() : null); if (p <= .5) k.spr(introMe(), 24, k.G, {});
      } },
    { artOnly:true, art:'RIDE', fx:'ride', say:'You left the lab coat on the bench and got on the back.', ms:2600, draw:() => {} },
  ] },
  mission: { name:'Serve a mission', icon:'ph-airplane-tilt', blurb:'Two years, far from home.', shots:[
    { art:'M1', say:'White shirt, name tag, two suitcases. You said goodbye for two years.', ms:3000, draw:(k, p) => {
        introAirport(k);
        k.spr(INTRO_MOM, 28, k.G, { mood:'happy' }); k.spr(INTRO_DAD, 52, k.G, { mood:'happy' });
        const x = k.lerp(84, 170, k.ease(p)), me = introMe({ top:'oxford', pants:'slacks', hat:'none', shoes:'loafers' });
        k.spr(me, x, k.G, { pose: p < 1 ? k.walk() : 'idle' });
        k.R(x - 2, k.G - 26, 3, 2, '#141416'); k.R(x - 16, k.G - 12, 9, 12, '#5a3d26'); k.R(x + 9, k.G - 12, 9, 12, '#27406a');
      } },
    { art:'M2', over:(k, p) => { if (p > .35 && p < .9) { k.R(0, 62, 180, 26, 'rgba(0,0,0,.6)'); k.text('2 YEARS LATER', 90, 75, 13, '#ffffff'); } }, say:'Two years. A lot of doors. Not one of them paid.', ms:4200, draw:(k, p) => {
        k.R(0, 0, 180, 150, '#1f4a6b');
        k.R(34, 14, 80, 46, '#5f8f4a'); k.R(22, 22, 20, 26, '#5f8f4a'); k.R(60, 60, 44, 22, '#6a9a52'); k.R(78, 82, 26, 26, '#c9a65a'); k.R(90, 108, 18, 22, '#c9a65a'); k.R(100, 128, 16, 14, '#5f8f4a');
        const out = p < .42, back = p > .58, q = out ? k.ease(p / .42) : back ? 1 - k.ease((p - .58) / .42) : 1;
        const ax = k.lerp(70, 94, q), ay = k.lerp(36, 112, q);
        for (let i = 0; i <= 10; i++) { const t = i / 10; if (t <= q) k.R(k.lerp(70, 94, t), k.lerp(36, 112, t), 2, 2, '#ffffff'); }
        k.R(68, 34, 5, 5, '#F4711E'); k.R(92, 110, 5, 5, '#F4711E');
        k.R(ax - 5, ay - 2, 12, 4, '#f3f2ee'); k.R(ax - 1, ay - 7, 4, 14, '#f3f2ee'); k.R(ax + (back ? -7 : 5), ay - 3, 3, 6, '#c8402c');
        if (!out && !back) k.text('2 YEARS LATER', 90, 74, 13, '#ffffff');
      } },
    { art:'M3', say:'You came home with a tan, a poncho and shoes with no soles left.', ms:3000, draw:(k, p) => {
        introAirport(k, true);
        k.spr(INTRO_MOM, 120, k.G, { mood:'happy' }); k.spr(INTRO_DAD, 150, k.G, { mood:'happy' });
        const x = k.lerp(-10, 84, k.ease(p));
        introPoncho(k, x, p < 1);
      } },
    { who:'CHAD', art:['M3', 'M4'], cut:.3, say:'“Two years knocking doors for free. Want to get paid for it?”', ms:1800, draw:(k, p) => {
        introAirport(k, true);
        k.spr(INTRO_MOM, 120, k.G, { mood:'grumpy' }); k.spr(INTRO_DAD, 150, k.G, { mood:'grumpy' });
        introPoncho(k, 84, false);
        const x = k.lerp(-40, 54, k.ease(p * 1.4));
        k.rider(CHAD_LOOK, x, k.G, false, p < .7);
        if (p > .75) { k.R(70, k.G - 30, 8, 3, '#cf946b'); }
      } },
    { art:'RIDE', fx:'ride', say:'Mom was still holding the sign when the Segway left.', ms:2800, draw:(k, p) => {
        introAirport(k, true);
        k.spr(INTRO_MOM, 120, k.G, { mood:'grumpy' }); k.spr(INTRO_DAD, 150, k.G, { mood:'grumpy' });
        const x = k.lerp(54, -70, k.ease(p));
        k.rider(CHAD_LOOK, x, k.G, true, true, { look: introPonchoLook(), over: (bx, fy) => introPonchoStripes(k, bx, fy - 30) }); if (!chadBody) introPonchoStripes(k, x + 20, k.G - 33);
      } },
  ] },
};
function introBlit(k, c, x, y, h){ const g = c.getContext ? introKit.g : null; if (!g) return; g.drawImage(c, 6, 0, 24, h * 24 / 24 > 34 ? 34 : h, x - 12, y - h, 24, h); }
function introLab(k, T, open){
  k.R(0, 0, 180, 150, '#dfe7ea'); k.R(0, k.G - 2, 180, 30, '#9aa3ad'); for (let i = 0; i < 9; i++) k.R(i * 20, k.G + 8, 10, 10, '#b5bdc5');
  k.R(8, k.G - 30, 96, 6, '#f3f2ee'); k.R(12, k.G - 24, 4, 24, '#6a707a'); k.R(96, k.G - 24, 4, 24, '#6a707a');
  [['#4fb0e8', 18], ['#F4711E', 34], ['#62c37a', 84]].forEach(([c, x], i) => { k.R(x, k.G - 44, 8, 14, 'rgba(255,255,255,.55)'); k.R(x + 1, k.G - 38 + Math.round(Math.sin(T / 400 + i)), 6, 7, c); k.R(x + 2, k.G - 48, 4, 4, 'rgba(255,255,255,.55)'); });
  k.R(118, 18, 22, 22, '#ffffff'); k.R(118, 18, 22, 2, '#141416'); k.R(118, 38, 22, 2, '#141416'); k.R(118, 18, 2, 22, '#141416'); k.R(138, 18, 2, 22, '#141416'); k.R(129, 22, 1, 8, '#141416'); k.R(129, 29, 5, 1, '#141416');
  k.R(150, 44, 26, k.G - 46, '#6a707a'); k.R(153, 48, 20, k.G - 50, open ? '#141416' : '#8a929c');
  if (open) k.R(153 - 18 * open, 48, 4, k.G - 50, '#8a929c');
}
function introAirport(k, home){
  k.R(0, 0, 180, 150, '#cfe3f0'); k.R(0, 0, 180, 70, '#9cc7e6'); for (let i = 0; i < 4; i++) k.R(8 + i * 44, 8, 2, 62, '#f3f2ee');
  k.R(0, 70, 180, 3, '#f3f2ee'); k.R(96, 34, 50, 8, '#f3f2ee'); k.R(112, 26, 8, 24, '#f3f2ee'); k.R(140, 30, 6, 6, '#c8402c');
  k.R(0, k.G - 2, 180, 30, '#b5bdc5'); for (let i = 0; i < 9; i++) k.R(i * 20 + 4, k.G + 10, 12, 1, '#9aa3ad');
  k.R(6, 78, 44, 14, '#27406a'); k.text(home ? 'ARRIVALS' : 'DEPARTURES', 28, 85, 6, '#f4c44e');
  if (home) { k.R(108, k.G - 74, 56, 20, '#ffffff'); k.R(108, k.G - 74, 56, 2, '#F4711E'); k.text('WELCOME HOME', 136, k.G - 63, 6.5, '#c8402c'); k.R(118, k.G - 54, 2, 12, '#8a6b45'); k.R(152, k.G - 54, 2, 12, '#8a6b45'); }
}
const introPonchoLook = () => introMe({ top:'oxford', pants:'slacks', hat:'none', shoes:'boots', skin: Math.min(5, ((ME.look && ME.look.skin) || 2) + 1) });
function introPoncho(k, x, walking, sink){
  const me = introMe({ top:'oxford', pants:'slacks', hat:'none', shoes:'boots', skin: Math.min(5, ((ME.look && ME.look.skin) || 2) + 1) });
  k.spr(me, x, k.G - (sink || 0), { pose: walking ? k.walk() : 'idle' });
  const y = k.G - (sink || 0) - 30;
  introPonchoStripes(k, x, y);
}
function introPonchoStripes(k, x, y){
  for (let i = 0; i < 13; i++) { const w = 12 + i * 1.3; k.R(x - w / 2, y + i, Math.round(w), 1, ['#c8402c', '#f4c44e', '#2e7d4f', '#c8402c', '#27406a'][Math.floor(i / 3) % 5]); }
}

// ---- the player ----
function introOpen(done){
  if ($('intro')) return;
  const wrap = document.createElement('div'); wrap.id = 'intro';
  $('phone').appendChild(wrap);
  requestAnimationFrame(() => wrap.classList.add('show'));
  let raf = 0, closed = false;
  const finish = (path) => {
    if (closed) return; closed = true;
    cancelAnimationFrame(raf);
    try { localStorage.setItem(INTRO_KEY(), path || 'skipped'); } catch (e) {}
    wrap.classList.remove('show');
    setTimeout(() => { wrap.remove(); if (typeof done === 'function') done(); else showToast('Knock on your first door', 'ph-door-open'); }, 360);
  };
  const pick = () => {
    wrap.innerHTML = `<div class="in-top"><span>YOUR STORY</span><button class="in-skip" type="button">SKIP</button></div>
      <div class="in-pick"><h2>CHOOSE YOUR PATH</h2><p>How did you end up here? Every road ends at a door.</p>
      ${Object.entries(INTRO_PATHS).map(([id, p]) => `<button class="in-card" type="button" data-path="${id}"><i class="ph-fill ${p.icon}" aria-hidden="true"></i><span><b>${p.name}</b><span>${p.blurb}</span></span></button>`).join('')}</div>`;
    wrap.querySelector('.in-skip').onclick = () => finish();
    wrap.querySelectorAll('[data-path]').forEach(b => b.onclick = () => { haptic('tap'); play(b.dataset.path); });
  };
  const play = (path) => {
    const shots = INTRO_PATHS[path].shots.concat(INTRO_DROP).filter(s => !s.artOnly || introHasArt(s));
    const S = Object.keys(introImgs).length ? 6 : 3;          // real pictures want a sharper canvas
    wrap.innerHTML = `<div class="in-top"><span>${INTRO_PATHS[path].name.toUpperCase()}</span><button class="in-skip" type="button">SKIP</button></div>
      <div class="in-stage"><canvas width="${INTRO_W * S}" height="${INTRO_H * S}"${S > 3 ? ' style="image-rendering:auto"' : ''}></canvas></div>
      <div class="in-dots">${shots.map(() => '<i></i>').join('')}</div>
      <div class="in-cap" aria-live="polite"></div><div style="flex:1"></div><button class="in-next" type="button">Next</button>`;
    const cv = wrap.querySelector('canvas'), g = cv.getContext('2d'), cap = wrap.querySelector('.in-cap'), next = wrap.querySelector('.in-next');
    g.imageSmoothingEnabled = false; introKit.g = g; introKit.S = S;
    let i = -1, t0 = 0, shook = false;
    const show = (n) => {
      i = n; t0 = performance.now(); shook = false;
      const s = shots[i];
      cap.innerHTML = (s.who ? `<b>${s.who}</b>` : '') + esc(s.say);
      wrap.querySelectorAll('.in-dots i').forEach((d, k2) => d.classList.toggle('on', k2 <= i));
      next.textContent = i === shots.length - 1 ? 'Start knocking' : 'Next';
      if (s.who) haptic('tap');
    };
    const frame = (now) => {
      if (closed) return;
      const s = shots[i], p = reduceMotion ? 1 : Math.min(1, (now - t0) / s.ms);
      g.setTransform(S, 0, 0, S, 0, 0); g.clearRect(0, 0, INTRO_W, INTRO_H);
      try {
        if (introHasArt(s)) { introArtDraw(g, S, s, p, now - t0); if (s.over) s.over(introKit(g, now), p, now); }
        else s.draw(introKit(g, now), p, now);
      } catch (e) { console.warn('[SLAB] intro shot', i, e); }
      if (s.cut != null && introHasArt(s) && p >= s.cut && !shook) { shook = true; haptic('big'); const st = wrap.querySelector('.in-stage'); st.classList.remove('in-shake'); void st.offsetWidth; st.classList.add('in-shake'); }
      if (s.shake && p >= s.shake && !shook) { shook = true; haptic('big'); const st = wrap.querySelector('.in-stage'); st.classList.remove('in-shake'); void st.offsetWidth; st.classList.add('in-shake'); }
      raf = requestAnimationFrame(frame);
    };
    next.onclick = () => { haptic('tap'); if (i >= shots.length - 1) finish(path); else show(i + 1); };
    wrap.querySelector('.in-skip').onclick = () => finish(path);
    show(0); raf = requestAnimationFrame(frame);
  };
  pick();
}

if (APP && basicsOn()) appSafe('intro', () => {
  // this replaces the older "here's what you get without a company" welcome
  try { localStorage.setItem(SOLO_SEEN, '1'); } catch (e) {}
  // new reps: the character builder ends on the tour; the story goes between the two
  const introBaseTour = runTour;
  runTour = function(){ if (introSeen()) introBaseTour(); else introOpen(introBaseTour); };
  // reps who already have a look see it once, on their next open
  setTimeout(() => { if (!introSeen() && ME.onboarded && !document.querySelector('.coach, #onboard, #intro')) introOpen(); }, 1400);
  // SLAB admins can watch it again from the plan card
  const introBaseTest = planTestHTML;
  planTestHTML = function(){ const h = introBaseTest(); return h ? h.replace(/<\/div>$/, '<button type="button" data-intro-replay style="flex:none;padding:9px 10px">Intro</button></div>') : h; };
  document.addEventListener('click', (e) => { if (e.target.closest('[data-intro-replay]')) { haptic('tap'); introOpen(); } });
});
