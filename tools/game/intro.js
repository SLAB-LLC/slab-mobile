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

// ---- Rookie or Vet (Duncan 2026-12-17) ----
// A rep with no company picks one on the intro's first screen. The only difference is how the Vault opens:
// a rookie passes off every Sales Basics training and beats the boss, a vet passes off one training. That gate
// lives in tools/game/basics.js and reads soloLevel(); nothing else changes (lessons stay in order for both, so
// this is not ME.level, which would open every door). Kept on this phone and in the rep's own sign-in profile
// (user_metadata.solo_level via 'saveSoloLevel'), so it comes back after a reinstall. null until they pick.
// Listen for the 'slab:soloLevel' event on document to hear when it is picked or arrives from the server.
const SOLO_LEVEL_KEY = () => 'slab.soloLevel.' + ((APP && APP.me.id) || 'me');
let soloLevelNow = (() => { try { const v = localStorage.getItem(SOLO_LEVEL_KEY()); return v === 'vet' || v === 'rookie' ? v : null; } catch (e) { return null; } })();
function soloLevel(){ return soloLevelNow; }
function soloLevelKeep(v){
  soloLevelNow = v; try { localStorage.setItem(SOLO_LEVEL_KEY(), v); } catch (e) {}
  document.dispatchEvent(new CustomEvent('slab:soloLevel', { detail:v }));
}
function soloLevelSet(lv){
  soloLevelKeep(lv === 'vet' ? 'vet' : 'rookie');
  if (APP && typeof appCall === 'function') appCall('saveSoloLevel', { level:soloLevelNow }).catch(() => {});
}
if (APP && APP.me && APP.me.solo && typeof appCall === 'function') appCall('getSoloLevel').then(v => { if ((v === 'vet' || v === 'rookie') && v !== soloLevelNow) soloLevelKeep(v); }).catch(() => {});

// The question itself sits in the sign-up, between "What's your name?" and "Build your rep" (Duncan 2026-12-17):
// just the two words, each with a pixel icon. No skip: the Vault rule hangs on it. Uses the intro's card styles.
const SOLO_LV_ICON = { rookie: ['.##########.', '.#oooooooo#.', '.#o##oo##o#.', '.#o##oo##o#.', '.#oooooooo#.', '.#oooooooo#.', '.#ooooooKo#.', '.#oooooooo#.', '.#o##oo##o#.', '.#o##oo##o#.', '.#oooooooo#.', '############'],
  vet: ['GGGGGGGGGGGG', 'G.GHGGGGGD.G', 'G.GHGGGGGD.G', 'GG.GHGGGD.GG', '.GGGHGGGDGG.', '...GGGGGD...', '....GGGD....', '.....GD.....', '.....GD.....', '....GGDD....', '...DDDDDD...', '...DDDDDD...'] };
const SOLO_LV_INK = { '#':'#a8460c', o:'#F4711E', K:'#2a1405', G:'#f3c44e', H:'#fff1b8', D:'#b8862b' };
const soloLvIcon = (lv) => `<svg class="in-lvi" viewBox="0 0 12 12" shape-rendering="crispEdges" aria-hidden="true">${SOLO_LV_ICON[lv].map((r, y) => [...r].map((c, x) => SOLO_LV_INK[c] ? `<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="${SOLO_LV_INK[c]}"/>` : '').join('')).join('')}</svg>`;
// Arcade style (Duncan 2026-12-17, draft C): PLAYER 1 / SELECT CLASS, tap one, then SELECT.
function soloLevelAsk(el, next){
  el.classList.add('arc');
  el.innerHTML = `<div class="ob-screen"><div class="arc-k">PLAYER 1</div><h1 class="ob-title">SELECT CLASS</h1>
    <div class="arc-sel">${['rookie', 'vet'].map(lv => `<button type="button" data-lv="${lv}">${soloLvIcon(lv)}<span>${lv.toUpperCase()}</span></button>`).join('')}</div>
    <div class="ob-spacer"></div><button class="btn btn-disabled ob-cta" id="arc-lv-go" type="button" disabled>SELECT</button></div>`;
  let pick = null, done = false;
  el.querySelectorAll('[data-lv]').forEach(b => b.onclick = () => {
    pick = b.dataset.lv; haptic('tap'); if (typeof introSfx === 'function') introSfx('pop');
    el.querySelectorAll('[data-lv]').forEach(x => x.classList.toggle('on', x === b));
    const go = $('arc-lv-go'); go.disabled = false; go.className = 'btn btn-primary ob-cta';
  });
  $('arc-lv-go').onclick = () => {
    if (!pick || done) return; done = true;
    haptic('success'); soloLevelSet(pick); next();
  };
}
// a new rep with no company: after their name, before they build their rep
if (APP && APP.me && APP.me.solo && typeof basicsOn === 'function' && basicsOn() && typeof obLook === 'function') {
  const soloBaseLook = obLook;
  obLook = function(){ const ob = $('onboard'); if (ob && !soloLevel()) soloLevelAsk(ob, () => obLook()); else soloBaseLook.apply(this, arguments); };
}

// ---- the sign-up, arcade style (Duncan 2026-12-17, draft C) ----
// Every new rep: a title screen (START), PLAYER 1 / ENTER NAME (the porch heckler stays), SELECT CLASS (Free only,
// above), CUSTOMIZE (the same piece grid, so they see what they're changing into), SUMMER START (company rookies,
// tools/game/summer.js) and READY!, whose LET'S GO starts the story (Free: CHOOSE YOUR PATH) and then the tour.
// These are the base screens, relabelled as each one appears and restyled under #onboard.arc. Company reps get it in
// their own accent (--amber: Ace gold, ProTerra green...); Free reps in SLAB orange (Duncan 2026-12-17).
if (APP && APP.me && typeof obWelcome === 'function') appSafe('arcade sign-up', () => {
  document.head.insertAdjacentHTML('beforeend', `<style>
    #onboard.arc{ background:radial-gradient(120% 60% at 50% 0%, var(--arc-bg) 0%, #060504 70%); }
    #onboard.arc .ob-dots{ display:none; }
    #onboard.arc .arc-k{ font:400 10px/1.6 'Press Start 2P', monospace; color:var(--arc); text-align:center; margin:8px 0 6px; }
    #onboard.arc .ob-title{ font:400 21px/1.5 'Press Start 2P', monospace; text-align:center; color:#fff; text-shadow:3px 3px 0 var(--arc); margin:0 0 16px; }
    #onboard.arc .ob-welcome .ob-title{ margin-top:14px; }
    #onboard.arc .ob-sub{ font:400 10px/1.8 'Press Start 2P', monospace; color:var(--arc-l); text-align:center; margin:4px 0 22px; }
    #onboard.arc .arc-blink{ animation:arc-blink 1s steps(2) infinite; } @keyframes arc-blink{ 50%{ opacity:0; } }
    #onboard.arc .btn{ border-radius:0; font:400 13px/1 'Press Start 2P', monospace; text-transform:uppercase; padding:17px 10px; }
    #onboard.arc .btn i{ display:none; }
    #onboard.arc .btn-primary{ background:var(--arc); color:#0d0907; border:0; box-shadow:0 5px 0 var(--arc-d); }
    #onboard.arc .btn-primary:active{ transform:translateY(4px); box-shadow:0 1px 0 var(--arc-d); }
    #onboard.arc .btn-disabled, #onboard.arc .btn[disabled]{ background:var(--arc-dim); color:var(--arc-n); border:0; box-shadow:0 5px 0 #0a0705; }
    #onboard.arc .btn-quiet{ background:#0d0907; color:var(--arc-l); border:3px solid var(--arc); box-shadow:none; }
    #onboard.arc .ob-input{ border-radius:0; background:transparent; border:0; border-bottom:4px solid var(--arc); font:400 22px/1.3 'Press Start 2P', monospace; letter-spacing:.16em; text-align:center; color:#fff; text-transform:uppercase; padding:14px 4px; }
    #onboard.arc .ob-input::placeholder{ color:var(--arc-n); }
    #onboard.arc .ob-nameplate{ border-radius:0; font-family:'Press Start 2P', monospace; font-size:9px; padding-top:5px; }
    #onboard.arc .cr-tab{ border-radius:0; font:400 9px/1 'Press Start 2P', monospace; padding:10px 9px; border:2px solid var(--arc-line); background:#0d0907; color:var(--arc-l); text-transform:uppercase; }
    #onboard.arc .cr-tab.sel{ background:var(--arc); border-color:var(--arc); color:#0d0907; }
    #onboard.arc .cr-tile{ border-radius:0; border:3px solid var(--arc-line); background:#0f0c0a; font:400 8px/1.5 'Press Start 2P', monospace; text-transform:uppercase; text-align:center; }
    #onboard.arc .cr-tile.sel{ border-color:var(--arc); background:var(--arc-dim); box-shadow:0 0 12px var(--arc-glow); }
    #onboard.arc .cr-tile em{ border-radius:0; font:400 7px/1 'Press Start 2P', monospace; }
    #onboard.arc .cr-swatch{ border-radius:0; border:3px solid var(--arc-line); }
    #onboard.arc .cr-swatch.sel{ border-color:var(--arc); box-shadow:0 0 0 2px #0d0907, 0 0 12px var(--arc-glow); }
    #onboard.arc .ob-note{ font:400 8px/1.7 'Press Start 2P', monospace; color:var(--arc-n); }
    #onboard.arc #ob-dice{ display:flex; align-items:center; justify-content:center; gap:10px; color:var(--arc); }
    #onboard.arc #ob-dice span{ color:var(--arc-l); }
    #onboard.arc .arc-die{ width:26px; height:22px; flex:none; }
    #onboard.arc #ob-dice.roll .arc-die{ animation:arc-roll .45s steps(6); } @keyframes arc-roll{ 0%{ transform:rotate(0); } 50%{ transform:rotate(180deg) scale(1.2); } 100%{ transform:rotate(360deg); } }
    #onboard.arc .arc-sel{ display:grid; grid-template-columns:1fr 1fr; gap:12px; margin-top:28px; }
    #onboard.arc .arc-sel button{ display:flex; flex-direction:column; align-items:center; gap:18px; padding:24px 6px 18px; border:4px solid var(--arc-line); border-radius:0; background:#0f0c0a; color:#fff; font:400 12px/1 'Press Start 2P', monospace; cursor:pointer; }
    #onboard.arc .arc-sel button.on{ border-color:var(--arc); box-shadow:0 0 0 4px #0d0907, 0 0 18px var(--arc-glow); }
    #onboard.arc .arc-sel svg{ width:64px; height:64px; }
    #onboard.arc .arc-stats{ display:grid; gap:14px; margin-top:18px; }
    #onboard.arc .arc-stat{ display:flex; justify-content:space-between; font:400 9px/1 'Press Start 2P', monospace; color:var(--arc-l); }
    #onboard.arc .arc-bar{ height:12px; margin-top:7px; border:2px solid var(--arc); background:var(--arc-dim); }
    #onboard.arc .arc-bar i{ display:block; height:100%; background:var(--arc); }
    @media (prefers-reduced-motion: reduce){ #onboard.arc .arc-blink{ animation:none; } }
  </style>`);
  // the accent, and shades of it, from the page's own --amber (bridge.js sets it per company)
  const arcColors = () => {
    const hex = (getComputedStyle(document.documentElement).getPropertyValue('--amber') || '#F4711E').trim();
    const m = /^#?([0-9a-f]{6})$/i.exec(hex); const c = m ? [0, 2, 4].map(k => parseInt(m[1].slice(k, k + 2), 16)) : [244, 113, 30];
    const mix = (t, w) => '#' + c.map((v, k) => Math.round(v + (t[k] - v) * w).toString(16).padStart(2, '0')).join('');
    const r = document.documentElement.style;
    r.setProperty('--arc', '#' + c.map(v => v.toString(16).padStart(2, '0')).join(''));
    r.setProperty('--arc-d', mix([0, 0, 0], .45)); r.setProperty('--arc-l', mix([255, 255, 255], .4));
    r.setProperty('--arc-bg', mix([6, 5, 4], .78)); r.setProperty('--arc-dim', mix([12, 10, 8], .82));
    r.setProperty('--arc-line', mix([12, 10, 8], .7)); r.setProperty('--arc-n', mix([12, 10, 8], .45));
    r.setProperty('--arc-glow', `rgba(${c.join(',')},.6)`);
  };
  // a pixel die showing five, in the accent
  const arcDice = () => {
    const g = ['.##########.', '#oooooooooo#', '#o##oooo##o#', '#o##oooo##o#', '#oooo##oooo#', '#oooo##oooo#', '#o##oooo##o#', '#o##oooo##o#', '#oooooooooo#', '.##########.'];
    let r = ''; g.forEach((row, y) => [...row].forEach((ch, x) => { if (ch !== '.') r += `<rect x="${x}" y="${y}" width="1" height="1" fill="${ch === '#' ? 'currentColor' : '#fff'}"/>`; }));
    return `<svg class="arc-die" viewBox="0 0 12 10" shape-rendering="crispEdges" aria-hidden="true">${r}</svg>`;
  };
  const kick = (ob, text) => { const t = ob.querySelector('.ob-title'); if (t) t.insertAdjacentHTML('beforebegin', `<div class="arc-k">${text}</div>`); };
  const title = (ob, text) => { const t = ob.querySelector('.ob-title'); if (t) t.textContent = text; };
  const noSub = (ob) => { const sub = ob.querySelector('.ob-sub'); if (sub) sub.remove(); };
  // each screen is restyled as it appears, whoever drew it (the base sign-up, summer.js, the Rookie/Vet ask)
  const decorate = () => {
    const ob = $('onboard'); if (!ob) return;
    const scr = ob.querySelector('.ob-screen'); if (!scr || scr.dataset.arc) return;
    scr.dataset.arc = '1';
    arcColors(); ob.classList.add('arc');
    if ($('ob-go')) {
      title(ob, 'READY FOR THE SAUCE?');
      const sub = ob.querySelector('.ob-sub'); if (sub) sub.innerHTML = '<span class="arc-blink">PRESS START</span>';
      $('ob-go').textContent = 'START';
    } else if ($('ob-name')) {
      kick(ob, 'PLAYER 1'); title(ob, 'ENTER NAME'); noSub(ob);
      $('ob-next').textContent = 'OK';
      // the name they gave at sign-up is already filled in (first name only), so it's one tap on OK; the heckler
      // still has a go at it. A name that is just the email's start (no name on the account) is cleared.
      const inp = $('ob-name'), mail = String(APP.me.email || '').split('@')[0].toLowerCase();
      if (inp) {
        let v = inp.value.trim();
        if (v && mail && v.toLowerCase() === mail) v = '';
        v = v.split(' ')[0].slice(0, 20);
        if (v !== inp.value) { inp.value = v; inp.dispatchEvent(new Event('input')); }
      }
    } else if ($('ob-rep')) {
      kick(ob, 'PLAYER 1'); title(ob, 'CUSTOMIZE');
      // the last piece's button reads DONE
      const nx = $('ob-next');
      const done = () => { if (/looks good/i.test(nx.textContent) && nx.textContent !== 'DONE') nx.textContent = 'DONE'; };
      new MutationObserver(done).observe(nx, { childList:true }); done();
      // Skip build becomes the dice: one tap rolls a random rep right here, tap again to reroll (Duncan 2026-12-17).
      // The old skip panel (Randomize my rep / Keep it as is) is gone with it.
      const sk = $('ob-skipbuild');
      if (sk && typeof randomLook === 'function') {
        const dice = sk.cloneNode(false); dice.id = 'ob-dice'; dice.setAttribute('aria-label', 'Randomize my rep');
        dice.innerHTML = arcDice() + '<span>RANDOM</span>';
        sk.replaceWith(dice);
        dice.addEventListener('click', () => {
          ME.look = randomLook(); drawSprite($('ob-rep'), ME.look, { ride:true });
          if (typeof haptic === 'function') haptic('success');
          dice.classList.remove('roll'); void dice.offsetWidth; dice.classList.add('roll');
          // redraw the piece grid so the picked tiles match the new rep
          const tab = ob.querySelector('#ob-creator .cr-tab.sel'); if (tab) tab.click();
        });
      }
    } else if ($('sm-date')) {
      kick(ob, 'PLAYER 1'); title(ob, 'SUMMER START');
      const sub = ob.querySelector('.ob-sub'); if (sub) sub.textContent = 'WHEN DO YOU HEAD OUT? YOUR COUNTDOWN STARTS NOW.';
      const save = $('sm-save'); if (save) save.textContent = 'START COUNTDOWN';
    } else if ($('ob-tour')) {
      const vet = APP.me.solo ? (typeof soloLevel === 'function' && soloLevel() === 'vet') : ME.level === 'vet';
      const vaultOpen = !APP.me.solo && (vet || (typeof currentXP !== 'undefined' && typeof audioUnlockXP !== 'undefined' && currentXP >= audioUnlockXP));
      kick(ob, 'PLAYER 1 · ' + (vet ? 'VET' : 'ROOKIE')); title(ob, 'READY!'); noSub(ob);
      const steps = ob.querySelector('.ob-steps');
      if (steps) steps.outerHTML = `<div class="arc-stats">
        <div><div class="arc-stat"><span>XP</span><span>0</span></div><div class="arc-bar"><i style="width:3%"></i></div></div>
        <div><div class="arc-stat"><span>STREAK</span><span>0 DAYS</span></div><div class="arc-bar"><i style="width:0"></i></div></div>
        <div><div class="arc-stat"><span>VAULT</span><span>${vaultOpen ? 'OPEN' : 'LOCKED'}</span></div><div class="arc-bar"><i style="width:${vaultOpen ? 100 : 0}%"></i></div></div></div>`;
      // LET'S GO goes straight on (Free: into CHOOSE YOUR PATH, then the tour); no skipping past it
      $('ob-tour').textContent = 'LET\u2019S GO';
      const skip = $('ob-skip'); if (skip) skip.remove();
    }
  };
  // #onboard is made once per sign-up and each step replaces what's inside it
  let watched = null;
  const watch = () => { const ob = $('onboard'); if (ob && ob !== watched) { watched = ob; new MutationObserver(decorate).observe(ob, { childList:true }); } decorate(); };
  new MutationObserver(watch).observe($('phone'), { childList:true });
  watch();
});

const INTRO_W = 180, INTRO_H = 150, INTRO_GROUND = 132;
// First-person pictures. build.py fills this from tools/game/intro-art/<CODE>.webp (D1, C3, RIDE, DROP1 ...): one
// picture per scene, seen through the rep's own eyes. A scene with its picture shows that, with a slow push-in and
// whatever its `over` adds on top; a scene without one falls back to the side-view scene drawn in code below.
const INTRO_ART = /*INTRO_ART*/{};
const introImgs = {}, introSmall = {};
Object.keys(INTRO_ART).forEach(k => { const im = new Image(); im.onload = () => {
  introImgs[k] = im;
  // a tiny copy, stretched back up, is the blur for focus pulls, whip pans and speed
  const c = document.createElement('canvas'); c.width = 128; c.height = Math.round(128 * im.naturalHeight / im.naturalWidth);
  const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(im, 0, 0, c.width, c.height); introSmall[k] = c;
}; im.src = INTRO_ART[k]; });
const introHasArt = (s) => !!s.art && [].concat(s.art).every(a => introImgs[a]);

// ---- the camera: every picture is filmed, not just shown ----
// Points are in a 1024x768 picture (the size every intro picture is saved at). A shot's `cam` is a list of
// [p, x, y, zoom, tilt] keys the camera eases through over the shot (p 0..1); `move` is how the rep's head moves
// on top of that ('still' breathing, 'walk' steps, 'ride' Segway bumps, or [[p, kind], ...] to change mid-shot);
// `blur` is [[p, x, y, radius, amount], ...] for a focus pull (sharp inside the radius); `fxo(g, p, t, st)` draws
// on the picture in picture pixels, so whatever it draws moves with the camera; `beats` fire once at a point
// in the shot ({p}) or when the caption reaches a word ({word}).
const INTRO_REF_W = 1024;
const INTRO_CAM_DEFAULT = [[0, 512, 384, 1.04, 0], [1, 512, 384, 1.14, 0]];
const introSmooth = (p) => { p = Math.max(0, Math.min(1, p)); return p * p * (3 - 2 * p); };
function introKey(keys, p){
  if (!keys || !keys.length) return null;
  if (p <= keys[0][0]) return keys[0].slice(1);
  for (let i = 1; i < keys.length; i++) {
    const a = keys[i - 1], b = keys[i];
    if (p <= b[0]) { const q = introSmooth((p - a[0]) / ((b[0] - a[0]) || 1)); return a.slice(1).map((v, j) => v + (b[j + 1] - v) * q); }
  }
  return keys[keys.length - 1].slice(1);
}
function introHead(kind, t, W, H){
  if (kind === 'walk') return [Math.sin(t / 620) * W * .012, (.5 - Math.abs(Math.sin(t / 310))) * H * .03, Math.sin(t / 620) * .008];
  if (kind === 'ride') return [Math.sin(t / 370) * W * .009, (Math.sin(t / 105) * .006 + Math.sin(t / 47) * .0025) * H, Math.sin(t / 1150) * .016];
  if (kind === 'none') return [0, 0, 0];
  return [(Math.sin(t / 1900) * .004 + Math.sin(t / 730) * .0012) * W, Math.sin(t / 1400) * H * .005, Math.sin(t / 2600) * .004];
}
function introMove(s, p, t, W, H){
  if (reduceMotion) return [0, 0, 0];
  const m = typeof s.move === 'string' || !s.move ? [[0, s.move || 'still']] : s.move;
  let i = 0; while (i + 1 < m.length && p >= m[i + 1][0]) i++;
  const cur = introHead(m[i][1], t, W, H);
  if (!i) return cur;
  const prev = introHead(m[i - 1][1], t, W, H), w = introSmooth((p - m[i][0]) / .12);
  return cur.map((v, j) => prev[j] + (v - prev[j]) * w);
}
function introBlurOver(g, key, iw, ih, fx, fy, rad, amt, W, H){
  const off = introBlurOver.c || (introBlurOver.c = document.createElement('canvas'));
  if (off.width !== W || off.height !== H) { off.width = W; off.height = H; }
  const o = off.getContext('2d');
  o.setTransform(1, 0, 0, 1, 0, 0); o.globalCompositeOperation = 'source-over'; o.clearRect(0, 0, W, H);
  o.setTransform(g.getTransform()); o.imageSmoothingEnabled = true; o.drawImage(introSmall[key], 0, 0, iw, ih);
  if (rad > 0) {
    o.globalCompositeOperation = 'destination-out';
    const gr = o.createRadialGradient(fx, fy, rad * .35, fx, fy, rad); gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
    o.fillStyle = gr; o.fillRect(0, 0, iw, ih); o.globalCompositeOperation = 'source-over';
  }
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha *= amt; g.drawImage(off, 0, 0); g.restore();
}
// Layered shots: `layers:{ plate, parts:[...] }` draws a plate (the picture with the moving piece taken out) and then
// each part on top, in picture pixels: { art, x, y, w, h, pick(st, t, p) -> which art, par (how much closer than the
// plate it sits), enter (ms to lean into frame), bob (px of sway) }. Until every piece has loaded the shot shows `art`.
const introLayered = (s) => !!s.layers && !!introImgs[s.layers.plate] && s.layers.parts.every(pt => [].concat(pt.art).every(a => introImgs[a]));
function introPart(g, pt, p, t, st, camX){
  const a = pt.pick ? pt.pick(st, t, p) : [].concat(pt.art)[0], im = introImgs[a];
  if (!im) return;
  const w = pt.w || im.naturalWidth, h = pt.h || im.naturalHeight;
  let x = pt.x - (camX - 512) * (pt.par || 0), y = pt.y, sc = 1;
  if (pt.enter && !reduceMotion) { const e = introSmooth(t / pt.enter); y += (1 - e) * 70; sc = .95 + .05 * e; }
  if (pt.bob && !reduceMotion) y += Math.sin(t / 820) * pt.bob;
  g.save(); g.translate(x + w / 2, y + h); g.scale(sc, sc); g.drawImage(im, -w / 2, -h, w, h); g.restore();
}
// Chad at the drive-thru window: grins, blinks, flaps his mouth while his line types out, points on "six figures"
function introChadPick(st, t){
  if (st.pointAt != null && t - st.pointAt < 1200) return 'D4-chad7';
  if (t > 700 && t % 2900 < 150) return 'D4-chad1';
  if (st.talking) return (Math.floor(t / 110) + (Math.floor(t / 530) % 2)) % 2 ? 'D4-chad4' : 'D4-chad0';
  return 'D4-chad0';
}
function introArtDraw(g, S, s, p, t, st){
  st = st || {};
  const W = INTRO_W * S, H = INTRO_H * S, arts = [].concat(s.art);
  const lay = introLayered(s) && !(s.cut != null && p >= s.cut);
  const key = lay ? s.layers.plate : s.cut != null && p >= s.cut ? arts[arts.length - 1] : arts[0], im = introImgs[key];
  const iw = im.naturalWidth, ih = im.naturalHeight, k = iw / INTRO_REF_W;
  const [fx, fy, z, tilt] = introKey(reduceMotion ? [[0].concat(introKey(s.cam || INTRO_CAM_DEFAULT, 1))] : (s.cam || INTRO_CAM_DEFAULT), p);
  const [ox, oy, r] = introMove(s, p, t, W, H);
  const kick = st.kick ? st.kick(t) : 0, talk = st.talking && !lay && !reduceMotion ? Math.sin(t / 65) * .004 + Math.sin(t / 41) * .002 : 0;
  const zz = Math.max(W / iw, H / ih) * Math.max(1.04, z) * (1 + kick + talk);
  // keep the picture covering the whole stage, wherever the camera points
  const hw = (W / 2 + Math.abs(ox)) / zz + 4, hh = (H / 2 + Math.abs(oy)) / zz + 4;
  const cx = Math.max(hw, Math.min(iw - hw, fx * k)), cy = Math.max(hh, Math.min(ih - hh, fy * k));
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
  g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  g.translate(W / 2 + ox, H / 2 + oy); g.rotate((tilt || 0) + r); g.scale(zz, zz); g.translate(-cx, -cy);
  g.drawImage(im, 0, 0);
  if (lay) { g.save(); g.scale(k, k); s.layers.parts.forEach(pt => introPart(g, pt, p, t, st, cx / k)); g.restore(); }
  const bl = s.blur && !reduceMotion ? introKey(s.blur, p) : null;
  if (bl && bl[3] > .01 && introSmall[key]) introBlurOver(g, key, iw, ih, bl[0] * k, bl[1] * k, bl[2] * k, bl[3], W, H);
  if (s.fxo) { g.save(); g.scale(k, k); try { s.fxo(g, p, t, st); } catch (e) { console.warn('[SLAB] intro fx', e); } g.restore(); }
  g.restore();
  if (s.cut != null && p >= s.cut && p < s.cut + .06) { g.fillStyle = `rgba(255,255,255,${1 - (p - s.cut) / .06})`; g.fillRect(0, 0, W, H); }
  // soft dark edges so the caption box and the picture sit together
  const v = g.createRadialGradient(W / 2, H / 2, H * .45, W / 2, H / 2, H * .95); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.45)'); g.fillStyle = v; g.fillRect(0, 0, W, H);
  g.imageSmoothingEnabled = false;
}
// eyelids, for a blink between shots (a = 0 open, 1 shut)
function introLids(g, W, H, a){
  if (a <= 0) return;
  a = Math.min(1, a);
  // at a = 1 each lid passes the middle at its corners too, so the picture is fully covered
  const Y = H * .62 * a, b = H * .14 * a;
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const lid = (top) => {
    const gr = g.createLinearGradient(0, top ? 0 : H, 0, top ? Y + b : H - Y - b);
    gr.addColorStop(0, '#000'); gr.addColorStop(.85, '#140806'); gr.addColorStop(1, '#2a100b');
    g.fillStyle = gr; g.beginPath();
    if (top) { g.moveTo(-10, -10); g.lineTo(W + 10, -10); g.lineTo(W + 10, Y - b); g.quadraticCurveTo(W / 2, Y + b, -10, Y - b); }
    else { g.moveTo(-10, H + 10); g.lineTo(W + 10, H + 10); g.lineTo(W + 10, H - Y + b); g.quadraticCurveTo(W / 2, H - Y - b, -10, H - Y + b); }
    g.closePath(); g.fill();
  };
  lid(true); lid(false);
  if (a >= 1) { g.fillStyle = '#0c0504'; g.fillRect(0, 0, W, H); }
  g.restore();
}
// little sounds, made here (no audio files): Chad's talking blips, coins, a clock, knocks, a whoosh
const introSound = { on: (() => { try { return localStorage.getItem('slab.intro.sound') !== '0'; } catch (e) { return true; } })(), ac: null };
function introSfx(kind, n){
  if (!introSound.on) return;
  try {
    const ac = introSound.ac || (introSound.ac = new (window.AudioContext || window.webkitAudioContext)());
    if (ac.state === 'suspended') ac.resume();
    const t = ac.currentTime, out = ac.createGain(); out.connect(ac.destination);
    const tone = (type, f0, f1, dur, vol, at) => {
      const o = ac.createOscillator(), gn = ac.createGain(); o.type = type; o.connect(gn); gn.connect(out);
      o.frequency.setValueAtTime(f0, t + (at || 0)); if (f1) o.frequency.exponentialRampToValueAtTime(f1, t + (at || 0) + dur);
      gn.gain.setValueAtTime(0, t + (at || 0)); gn.gain.linearRampToValueAtTime(vol, t + (at || 0) + .005); gn.gain.exponentialRampToValueAtTime(.0001, t + (at || 0) + dur);
      o.start(t + (at || 0)); o.stop(t + (at || 0) + dur + .02);
    };
    const noise = (dur, vol, f, q, at) => {
      const b = ac.createBuffer(1, Math.ceil(ac.sampleRate * dur), ac.sampleRate), d = b.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
      const src = ac.createBufferSource(), bp = ac.createBiquadFilter(), gn = ac.createGain(); src.buffer = b; bp.type = 'bandpass'; bp.frequency.value = f; bp.Q.value = q || 1;
      src.connect(bp); bp.connect(gn); gn.connect(out); gn.gain.value = vol; src.start(t + (at || 0));
    };
    if (kind === 'blip') tone('square', 150 + ((n || 0) * 37) % 90, 0, .045, .025);
    else if (kind === 'coin') { tone('sine', 1500 + Math.random() * 300, 0, .12, .05); tone('sine', 2300, 0, .09, .025, .03); }
    else if (kind === 'tick') tone('square', 2400, 0, .012, .012);
    else if (kind === 'knock') { tone('sine', 140, 55, .16, .5); noise(.06, .35, 900, .8); }
    else if (kind === 'whoosh') noise(.35, .12, 700, .6);
    else if (kind === 'cash') { tone('sine', 1320, 0, .18, .05); tone('sine', 1760, 0, .3, .05, .08); noise(.08, .05, 5000, 1); }
    else if (kind === 'pop') tone('sine', 520, 880, .07, .05);
  } catch (e) {}
}
const introCoin = (k, x, y, s) => { k.R(x - s, y - s + 1, s * 2, s * 2 - 2, '#b8860b'); k.R(x - s + 1, y - s, s * 2 - 2, s * 2, '#b8860b'); k.R(x - s + 1, y - s + 1, s * 2 - 2, s * 2 - 2, '#f4c44e'); k.R(x - s + 1, y - s + 1, Math.max(1, s - 1), 1, '#fff1b8'); };

document.head.insertAdjacentHTML('beforeend', `<style>
  #intro{ position:absolute; inset:0; z-index:900; display:flex; flex-direction:column; background:#060608; color:#f3f2ee; opacity:0; transition:opacity .35s; }
  #intro.show{ opacity:1; }
  .in-top{ display:flex; align-items:center; justify-content:space-between; padding:calc(14px + env(safe-area-inset-top)) 16px 10px; font:700 11px/1 'Courier Prime', monospace; letter-spacing:.2em; color:#8a8a86; }
  .in-skip{ border:1px solid rgba(255,255,255,.2); border-radius:8px; background:none; color:#c9c9c4; padding:8px 12px; font:700 11px/1 'Courier Prime', monospace; letter-spacing:.14em; cursor:pointer; }
  .in-pick{ flex:1; display:flex; flex-direction:column; justify-content:center; gap:14px; padding:0 18px 40px; transition:opacity .3s; }
  .in-pick h2{ margin:0; text-align:center; font:400 20px/1.5 'Press Start 2P', 'Courier Prime', monospace; letter-spacing:.02em; color:#f3f2ee; text-shadow:3px 3px 0 #F4711E; }
  .in-pick p{ margin:0 0 10px; text-align:center; font:500 15px/1.45 'Barlow', sans-serif; color:#a9a9a4; }
  .in-card{ display:flex; align-items:center; gap:16px; width:100%; min-height:112px; padding:14px; border:2px solid rgba(255,255,255,.14); border-radius:18px; background:#131317; color:#f3f2ee; text-align:left; cursor:pointer; transition:opacity .3s, transform .15s; }
  .in-card:active{ transform:scale(.98); border-color:#F4711E; }
  .in-lv{ justify-content:center; gap:22px; min-height:120px; }
  #onboard .in-lvs{ background:#050507; padding-top:40px; }
  .in-lvi{ flex:none; width:60px; height:60px; image-rendering:pixelated; }
  .in-lv b{ font:400 22px/1.4 'Press Start 2P', 'Courier Prime', monospace !important; letter-spacing:.02em; min-width:6.2em; }
  .in-thumb{ flex:none; width:112px; height:82px; border-radius:12px; background-size:cover; background-repeat:no-repeat; image-rendering:pixelated; box-shadow:inset 0 0 0 2px rgba(255,255,255,.08); }
  .in-card b{ display:block; font:700 19px/1.2 'Barlow', sans-serif; } .in-card span span{ display:block; margin-top:4px; font:400 14px/1.35 'Barlow', sans-serif; color:#a9a9a4; }
  .in-zoom{ position:absolute; z-index:5; border-radius:12px; background-size:cover; background-repeat:no-repeat; image-rendering:pixelated; box-shadow:0 20px 60px rgba(0,0,0,.6);
    transition:left .55s cubic-bezier(.2,.8,.2,1), top .55s cubic-bezier(.2,.8,.2,1), width .55s cubic-bezier(.2,.8,.2,1), height .55s cubic-bezier(.2,.8,.2,1), background-position .55s cubic-bezier(.2,.8,.2,1), border-radius .55s, opacity .4s; }
  .in-zoom-t{ position:absolute; z-index:5; left:0; right:0; text-align:center; font:400 15px/1.5 'Press Start 2P', monospace; color:#f3f2ee; text-shadow:2px 2px 0 #F4711E; opacity:0; transform:translateY(8px); transition:opacity .4s .35s, transform .4s .35s; }
  .in-zoom-t.on{ opacity:1; transform:none; }
  .in-stage{ position:relative; margin:0 12px; border-radius:10px; overflow:hidden; background:#000; box-shadow:0 0 0 2px #26262c; }
  .in-stage canvas{ display:block; width:100%; height:auto; image-rendering:pixelated; }
  .in-cap{ margin:14px 16px 0; min-height:118px; padding:14px 16px; border-radius:14px; background:#131317; border:1px solid rgba(255,255,255,.1); font:500 16px/1.4 'Barlow', sans-serif; }
  .in-cap b{ display:block; margin-bottom:5px; font:700 11px/1 'Courier Prime', monospace; letter-spacing:.18em; color:#F4711E; }
  .in-next{ margin:12px 16px calc(18px + env(safe-area-inset-bottom)); border:0; border-radius:14px; padding:16px; background:#F4711E; color:#0b0b0d; font:700 16px/1 'Barlow', sans-serif; cursor:pointer; }
  .in-dots{ display:flex; gap:5px; margin:12px 16px 0; } .in-dots i{ position:relative; flex:1; height:3px; border-radius:2px; background:rgba(255,255,255,.14); overflow:hidden; }
  .in-dots s{ position:absolute; left:0; top:0; bottom:0; width:0; background:#F4711E; text-decoration:none; }
  .in-tr{ display:flex; gap:8px; }
  .in-cap{ cursor:pointer; transition:background .25s, border-color .25s; }
  .in-caret{ display:inline-block; width:2px; height:1em; margin-left:2px; vertical-align:-2px; background:currentColor; animation:in-caret 1s steps(2) infinite; }
  @keyframes in-caret{ 50%{ opacity:0; } }
  .in-hint{ margin:10px 16px 0; text-align:center; font:700 10px/1 'Courier Prime', monospace; letter-spacing:.2em; color:#55554f; cursor:pointer; }
  .in-hint[hidden], .in-next[hidden]{ display:none; }
  .in-next{ animation:in-rise .35s ease-out; } @keyframes in-rise{ from{ transform:translateY(12px); opacity:0; } }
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
// ---- what moves on top of each picture (picture pixels, 1024x768) ----
const introOnce = (st, key, fn) => { if (!st[key]) { st[key] = 1; fn(); } };
const INTRO_FX = {
  // the classroom clock keeps ticking; somebody in the middle row is asleep
  clock: (g, p, t, st) => {
    const sec = Math.floor(t / 1000);
    if (st.sec !== sec) { st.sec = sec; if (t > 200) introSfx('tick'); }
    const a = (sec * 6 + 90) * Math.PI / 180;
    g.strokeStyle = '#c8402c'; g.lineWidth = 2.5; g.lineCap = 'round';
    g.beginPath(); g.moveTo(512, 96); g.lineTo(512 - Math.cos(a) * 19, 96 - Math.sin(a) * 19); g.stroke();
    g.font = "700 22px 'Courier Prime', monospace"; g.textAlign = 'center';
    for (let i = 0; i < 3; i++) { const q = ((t / 1800) + i / 3) % 1; g.fillStyle = `rgba(255,255,255,${Math.sin(q * Math.PI) * .9})`; g.fillText('z', 530 + q * 40 + Math.sin(q * 9) * 6, 330 - q * 70); }
  },
  // the fryers steam behind him; coins clink into your hands
  coins: (g, p, t, st) => {
    for (let i = 0; i < 3; i++) {
      const q = ((t / 2600) + i / 3) % 1, x = 160 + i * 42 + Math.sin(q * 6 + i) * 10, y = 330 - q * 120;
      g.fillStyle = `rgba(255,255,255,${Math.sin(q * Math.PI) * .22})`; g.beginPath(); g.ellipse(x, y, 16 + q * 20, 10 + q * 12, 0, 0, Math.PI * 2); g.fill();
    }
    // the coins are already in your hands in the picture: each one you hear land nudges your hands down a touch
    for (let i = 0; i < 5; i++) if (p >= .5 + i * .06) introOnce(st, 'c' + i, () => { introSfx('coin'); haptic('tap'); st.kicks && st.kicks.push({ t, a: .006 }); });
  },
  // light slides across the drive-thru glass; his can catches the sun
  glass: (g, p, t) => {
    g.save(); g.beginPath(); g.rect(140, 40, 820, 640); g.clip();
    const x = -300 + ((t / 3200) % 1.4) * 1500;
    const gr = g.createLinearGradient(x, 0, x + 220, 0); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(.5, 'rgba(255,255,255,.16)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.transform(1, 0, -.35, 1, 0, 0); g.fillRect(x, 0, 220, 800); g.restore();
    if (p > .6) { const s = Math.max(0, Math.sin(t / 240)) * 10; g.fillStyle = 'rgba(255,255,255,.95)'; g.fillRect(493 - s, 186, s * 2, 2.5); g.fillRect(492, 187 - s, 2.5, s * 2); }
  },
  // money signs float off him once he says it
  cash: (g, p, t, st) => {
    if (st.cashAt == null) return;
    const e = t - st.cashAt; g.font = "700 34px 'Anton', 'Barlow', sans-serif"; g.textAlign = 'center';
    for (let i = 0; i < 9; i++) {
      const q = (e / 1400 - i * .12); if (q < 0 || q > 1) continue;
      const x = (i % 2 ? 690 : 230) + ((i * 97) % 120) + Math.sin(q * 5 + i) * 14, y = 420 - q * 260;
      g.fillStyle = `rgba(74,222,128,${Math.sin(q * Math.PI)})`; g.strokeStyle = `rgba(10,40,20,${Math.sin(q * Math.PI)})`; g.lineWidth = 4;
      g.strokeText('$', x, y); g.fillText('$', x, y);
    }
  },
  // wind lines stream past from the end of the road
  speed: (g, p, t) => {
    g.lineCap = 'round';
    for (let i = 0; i < 22; i++) {
      const side = i % 2 ? 1 : -1, ang = (side > 0 ? -.55 : Math.PI + .55) + side * (((i * 53) % 100) / 100) * .95;
      const q = ((t / 520) + i * .173) % 1, r0 = 70 + q * q * 760, len = 30 + q * 170;
      g.strokeStyle = `rgba(255,255,255,${q * .55})`; g.lineWidth = 1.5 + q * 3;
      g.beginPath(); g.moveTo(512 + Math.cos(ang) * r0, 330 + Math.sin(ang) * r0); g.lineTo(512 + Math.cos(ang) * (r0 + len), 330 + Math.sin(ang) * (r0 + len)); g.stroke();
    }
  },
  // ---- college path (where things sit in C1-C6: INTRO_COLLEGE_AT) ----
  // the crowd throws their caps on "diploma"
  caps: (g, p, t, st) => {
    const cap = introImgs['C1-cap'], dean = introImgs['C1-dean'];
    if (st.capsAt == null || !cap || !dean) return;
    const e = (t - st.capsAt) / 1000;
    // caps (the picture's own cap) come up from behind the crowd, fly high and drop back behind it
    g.save(); g.beginPath(); g.rect(-200, -400, 1424, 735); g.clip();
    for (let i = 0; i < 16; i++) {
      const d = e - (i % 6) * .09; if (d < 0) continue;
      const x0 = 50 + ((i * 263) % 930), vx = ((i * 37) % 60 - 30) * 1.2, vy = 720 + (i * 53) % 240;
      const x = x0 + vx * d, y = 345 - vy * d + 430 * d * d; if (y > 380) continue;
      const sc = .55 + ((i * 7) % 5) * .09, rot = Math.sin(d * (2.2 + i % 3) + i) * .35;
      g.save(); g.translate(Math.round(x), Math.round(y)); g.rotate(rot); g.scale(i % 2 ? -sc : sc, sc);
      g.drawImage(cap, -cap.naturalWidth / 2, -cap.naturalHeight / 2); g.restore();
    }
    g.restore();
    // the dean stays in front of them
    g.drawImage(dean, INTRO_COLLEGE_AT.dean[0], INTRO_COLLEGE_AT.dean[1]);
  },
  // the fluorescent tubes buzz and dip
  lab: (g, p, t, st) => {
    const fl = (Math.sin(t / 37) > .93 ? .1 : 0) + (t % 4300 < 90 ? .16 : 0);
    if (fl) { g.fillStyle = `rgba(20,24,18,${fl})`; g.fillRect(-200, -200, 1424, 1168); }
    g.fillStyle = 'rgba(240,255,235,.035)'; g.fillRect(-200, -200, 1424, 1168);
  },
  // the beaker he knocked over keeps dripping off the bench
  spill: (g, p, t) => {
    const [sx, sy] = INTRO_COLLEGE_AT.spill;
    for (let i = 0; i < 4; i++) {
      const q = ((t / 700) + i / 4) % 1, x = sx + (i % 2 ? 9 : -7) + i * 3, y = sy + q * q * 90;
      g.fillStyle = `rgba(205,232,255,${.9 - q * .7})`; g.beginPath(); g.ellipse(x, y, 3, 4 + q * 4, 0, 0, Math.PI * 2); g.fill();
    }
  },
  // the S lands: dust rolls out from the sign and chips of wall rain down
  slam: (g, p, t, st) => {
    if (st.slamAt == null) return;
    const e = (t - st.slamAt) / 1000, [sx, sy, sw] = INTRO_COLLEGE_AT.s;
    for (let i = 0; i < 12; i++) {
      const ang = Math.PI * (.05 + .9 * (i / 11)), q = Math.min(1, e / 1.4), rr = sw * (.4 + q * 1.1);
      const x = sx + Math.cos(ang) * rr * (i % 2 ? 1.2 : .9), y = sy + sw * .35 - Math.sin(ang) * rr * .35 + q * 18;
      g.fillStyle = `rgba(214,205,190,${(1 - q) * .7})`; g.beginPath(); g.arc(x, y, sw * (.12 + q * .3), 0, Math.PI * 2); g.fill();
    }
    for (let i = 0; i < 10; i++) {
      const x = sx + ((i * 61) % 100 - 50) / 50 * sw * .7 + ((i % 3) - 1) * 40 * e, y = sy + sw * .2 + 900 * e * e - (120 + i * 13) * e;
      if (y > 780) continue; g.fillStyle = i % 2 ? '#8a8a86' : '#c9c9c4'; g.fillRect(x, y, 6 + i % 4, 5 + i % 3);
    }
  },
  // ---- the mission path (pieces cut out of M1-M4 are drawn by introMis* below) ----
  // M1: mom's tears run, dad waves, the departure board flips
  depart: (g, p, t) => {
    introMisPart(g, 'M1-hand', { rot: Math.sin(t / 230) * .16, px: 770, py: 338 });
    for (const [x, ph] of [[392, 0], [466, .45]]) for (let i = 0; i < 2; i++) {
      const q = ((t / 1500) + ph + i * .5) % 1, y = 276 + q * 58;
      g.fillStyle = `rgba(190,230,255,${Math.sin(q * Math.PI) * .95})`; g.beginPath(); g.ellipse(x + Math.sin(q * 4) * 1.5, y, 2.6, 3.6, 0, 0, Math.PI * 2); g.fill();
    }
    const tick = Math.floor(t / 180);
    for (let i = 0; i < 6; i++) { const r = (tick * 7 + i * 13) % 24; g.fillStyle = 'rgba(20,20,28,.85)'; g.fillRect(918 + (r % 6) * 17, 112 + Math.floor(r / 6) * 18, 13, 7); }
  },
  // M2: the window frame sits closer than the wing, so it slides as your head moves; clouds stream past outside
  plane: (g, p, t, st) => {
    const sx = reduceMotion ? 0 : Math.sin(t / 1300) * 12 + Math.sin(t / 470) * 2, sy = reduceMotion ? 0 : Math.sin(t / 900) * 4 + Math.sin(t / 61) * .8;
    g.save(); introMisWindow(g); g.clip();
    for (let i = 0; i < 7; i++) {
      const q = ((t / 2300) + i * .37) % 1, y = 150 + ((i * 131) % 470), x = 1250 - q * 1600, w = 160 + (i % 3) * 90;
      const gr = g.createLinearGradient(x, 0, x + w, 0); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(.5, `rgba(255,255,255,${.14 + (i % 2) * .08})`); gr.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = gr; g.fillRect(x, y, w, 5 + (i % 3) * 3);
    }
    const lx = -400 + ((t / 4200) % 1.3) * 1700, lg = g.createLinearGradient(lx, 0, lx + 260, 0);
    lg.addColorStop(0, 'rgba(255,255,255,0)'); lg.addColorStop(.5, 'rgba(255,255,255,.13)'); lg.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = lg; g.transform(1, 0, -.4, 1, 0, 0); g.fillRect(lx, 0, 260, 800);
    g.restore();
    introMisPart(g, 'M2-frame', { dx: sx, dy: sy, sc: 1.03, ax: 512, ay: 384 });
  },
  // M3: confetti rains down, the balloons bob, your arms reach out as you walk to them
  homecoming: (g, p, t) => {
    const m = reduceMotion ? 0 : 1;
    introMisPart(g, 'M3-bal-l', { dx: Math.sin(t / 900) * 4 * m, dy: Math.sin(t / 640) * 7 * m });
    introMisPart(g, 'M3-bal-r', { dx: Math.sin(t / 820 + 2) * 4 * m, dy: Math.sin(t / 700 + 1) * 7 * m });
    introMissionConfetti(g, t);
    const reach = 1.02 + introSmooth(p / .8) * .05, step = Math.abs(Math.sin(t / 310)) * .025 * m;
    introMisPart(g, 'M3-hand-l', { sc: reach + step, ax: 0, ay: 768 });
    introMisPart(g, 'M3-hand-r', { sc: reach + .025 * m - step, ax: 1024, ay: 768 });
  },
  // M4: Chad bursts through the sign: paper flies, he talks, blinks, and throws the fist bump
  chad: (g, p, t, st) => {
    const m = reduceMotion ? 0 : 1;
    introMisPart(g, 'M4-bal-l', { dx: Math.sin(t / 300) * 6 * m, dy: Math.sin(t / 220) * 6 * m });
    introMisPart(g, 'M4-bal-r', { dx: Math.sin(t / 280 + 2) * 6 * m, dy: Math.sin(t / 240 + 1) * 6 * m });
    // he blinks every few seconds
    if (m && t > 600 && t % 2700 < 140) for (const x of [498, 525]) { g.fillStyle = '#d98a5e'; g.beginPath(); g.ellipse(x, 252, 8, 5, 0, 0, Math.PI * 2); g.fill(); g.fillStyle = '#5a2c1c'; g.fillRect(x - 7, 254, 14, 2); }
    // the fist: a jab toward you on "bump it"
    const e = st.bumpAt == null ? 9 : (t - st.bumpAt) / 1000, jab = e < .15 ? introSmooth(e / .15) : e < .5 ? 1 : e < 1 ? 1 - introSmooth((e - .5) / .5) * .8 : .2;
    introMisPart(g, 'M4-fist', { sc: 1 + (st.bumpAt == null ? Math.sin(t / 400) * .02 * m : jab * .6), ax: 462, ay: 372 });
    INTRO_FX.bump(g, p, t, st);
    // torn bits of the sign flutter down for the first moments
    if (m) for (let i = 0; i < 18; i++) {
      const q = (t / 2200) - i * .03; if (q < 0 || q > 1) continue;
      const x = 380 + ((i * 71) % 280) + Math.sin(q * 8 + i) * 30, y = 380 + ((i * 37) % 120) + q * 360;
      g.save(); g.translate(x, y); g.rotate(q * 9 + i); g.globalAlpha = 1 - q; g.fillStyle = i % 4 ? '#f5efe2' : '#2a3f8f'; g.fillRect(-7, -4, 14, 8); g.restore();
    }
    INTRO_FX.cash(g, p, t, st);
    // your hands flinch back when the fist comes in
    const fl = st.bumpAt == null ? 0 : Math.max(0, 1 - Math.abs(e - .1) / .3) * .06;
    introMisPart(g, 'M4-hand-l', { sc: 1.02 + Math.sin(t / 900) * .01 * m + fl, ax: 0, ay: 768 });
    introMisPart(g, 'M4-hand-r', { sc: 1.02 + Math.sin(t / 900 + 1) * .01 * m + fl, ax: 1024, ay: 768 });
  },
  // the fist bump lands (st.bumpAt), with lines bursting off his fist
  bump: (g, p, t, st) => {
    if (st.bumpAt == null) return;
    const e = (t - st.bumpAt) / 420; if (e > 1 || e < .2) return;
    g.strokeStyle = `rgba(255,255,255,${1 - e})`; g.lineWidth = 6; g.lineCap = 'round';
    for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2, r0 = 50 + e * 80, r1 = r0 + 36 * (1 - e) + 10; g.beginPath(); g.moveTo(430 + Math.cos(a) * r0, 362 + Math.sin(a) * r0); g.lineTo(430 + Math.cos(a) * r1, 362 + Math.sin(a) * r1); g.stroke(); }
  },
};
// Pieces cut out of the mission pictures (tools/game/intro-art/M*-*.webp), each with where it sits in its
// picture [x, y, w, h]. The pictures themselves are the plates: the hand, balloons and frame that move were
// painted out of them, so moving a piece never shows a ghost of it underneath.
const INTRO_MIS_POS = {"M1-hand": [710, 219, 108, 121], "M3-bal-l": [229, 37, 169, 212], "M3-bal-r": [615, 31, 172, 210], "M3-hand-l": [0, 453, 342, 317], "M3-hand-r": [682, 453, 344, 317], "M4-bal-l": [229, 37, 169, 212], "M4-bal-r": [614, 31, 173, 210], "M4-fist": [396, 334, 67, 58], "M4-hand-l": [0, 453, 340, 317], "M4-hand-r": [684, 455, 342, 315]};
function introMisPart(g, key, o){
  const im = introImgs[key], ps = INTRO_MIS_POS[key] || [0, 0, 1024, 768];
  if (!im) return; o = o || {};
  g.save();
  if (o.rot) { g.translate(o.px, o.py); g.rotate(o.rot); g.translate(-o.px, -o.py); }
  if (o.sc && o.sc !== 1) { g.translate(o.ax, o.ay); g.scale(o.sc, o.sc); g.translate(-o.ax, -o.ay); }
  g.drawImage(im, ps[0] + (o.dx || 0), ps[1] + (o.dy || 0), ps[2], ps[3]);
  g.restore();
}
// the glass of M2's window (a rounded rectangle in picture pixels)
function introMisWindow(g){
  const x0 = 196, y0 = 60, x1 = 834, y1 = 728, r = 150;
  g.beginPath(); g.moveTo(x0 + r, y0); g.arcTo(x1, y0, x1, y1, r); g.arcTo(x1, y1, x0, y1, r); g.arcTo(x0, y1, x0, y0, r); g.arcTo(x0, y0, x1, y0, r); g.closePath();
}
function introMissionConfetti(g, t){
  const cols = ['#F4711E', '#f4c44e', '#62c37a', '#4fb0e8', '#e84f8a', '#ffffff'];
  for (let i = 0; i < 46; i++) {
    const q = ((t / (2600 + (i % 5) * 380)) + i * .217) % 1, x = ((i * 89) % 1024) + Math.sin(t / 420 + i) * 22, y = -30 + q * 820;
    g.save(); g.translate(x, y); g.rotate(t / (180 + (i % 4) * 60) + i); g.scale(1, Math.abs(Math.sin(t / 160 + i)) + .15);
    g.fillStyle = cols[i % cols.length]; g.fillRect(-6, -3, 12, 6); g.restore();
  }
}
// mission sounds, made here like the rest: the airport chime, the cabin hum, the fist bump
function introMissionSfx(kind){
  if (!introSound.on) return;
  try {
    const ac = introSound.ac || (introSound.ac = new (window.AudioContext || window.webkitAudioContext)());
    if (ac.state === 'suspended') ac.resume();
    const t = ac.currentTime;
    const tone = (type, f, at, dur, vol) => { const o = ac.createOscillator(), gn = ac.createGain(); o.type = type; o.frequency.value = f; o.connect(gn); gn.connect(ac.destination);
      gn.gain.setValueAtTime(0, t + at); gn.gain.linearRampToValueAtTime(vol, t + at + .02); gn.gain.exponentialRampToValueAtTime(.0001, t + at + dur); o.start(t + at); o.stop(t + at + dur + .05); };
    if (kind === 'chime') { tone('sine', 784, 0, .9, .06); tone('sine', 659, .32, .9, .06); tone('sine', 523, .64, 1.3, .06); }
    else if (kind === 'hum') { const o = ac.createOscillator(), f = ac.createBiquadFilter(), gn = ac.createGain(); o.type = 'sawtooth'; o.frequency.value = 62; f.type = 'lowpass'; f.frequency.value = 180;
      o.connect(f); f.connect(gn); gn.connect(ac.destination); gn.gain.setValueAtTime(0, t); gn.gain.linearRampToValueAtTime(.05, t + .8); gn.gain.linearRampToValueAtTime(.05, t + 4); gn.gain.linearRampToValueAtTime(0, t + 5.5); o.start(t); o.stop(t + 5.6); }
    else if (kind === 'bump') { tone('sine', 120, 0, .18, .45); tone('triangle', 240, 0, .08, .12); }
  } catch (e) {}
}
// the back of the Segway, the same in every path
const INTRO_RIDE = { art:'RIDE', move:'ride', tin:'whip', cam:[[0, 512, 620, 1.22, 0], [.5, 512, 430, 1.12, -.012], [1, 512, 360, 1.1, .016]],
  blur:[[0, 512, 380, 470, .6]], fxo: INTRO_FX.speed, beats:[{ p:0, run:() => introSfx('whoosh') }] };
const introName = () => (String((typeof meName === 'function' ? meName() : ME.name) || '').trim().split(/\s+/)[0]) || 'rookie';

const INTRO_DROP = [
  { who:'CHAD', art:'DROP1', tin:'fade', move:[[0, 'ride'], [.14, 'still']], cam:[[0, 300, 420, 1.3, 0], [.4, 300, 400, 1.36, 0], [.72, 860, 340, 1.5, 0], [1, 880, 340, 1.55, 0]],
    beats:[{ word:'right here', run:(a) => { a.kick(.02); haptic('tap'); } }],
    say:'“First door’s right here. Text me if you get stuck or get the cops called.”', ms:2600, draw:(k, p) => {
      introStreet(k);
      const x = k.lerp(-50, 62, k.ease(p * 1.5)), on = p < .7;
      k.rider(CHAD_LOOK, x, k.G, false, p < .66, on ? introMe() : null);
      if (!on) k.spr(introMe(), k.lerp(x + 22, 122, (p - .7) * 3.4), k.G, { pose: p < .99 ? k.walk() : 'up-0' });
    } },
  { art:'DROP2', tin:'blink', move:[[0, 'walk'], [.6, 'still']], cam:[[0, 512, 440, 1.04, 0], [.6, 512, 392, 1.42, 0], [1, 512, 384, 1.46, 0]], say:'He rode off before you could ask a single question. The door was still there.', ms:2400, draw:(k, p) => {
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

// ---- college path helpers ----
// Where things sit in the college pictures (picture pixels, 1024x768)
const INTRO_COLLEGE_AT = {
  dean: [372, 144],                       // C1 where C1-dean (the dean cut out) sits, drawn over the flying caps
  clock: [512, 197, 56],                  // C3 wall clock: centre x, y and radius
  spill: [664, 690],                      // C4 the tipped beaker pouring off the bench
  chad: [296, 300],                       // C4 Chad rolling through the door
  s: [546, 259, 70],                      // C6 the slammed S: centre x, y and size
};

const INTRO_PATHS = {
  dropout: { name:'Drop out', pick:'PICK-dropout', focus:'52%', blurb:'School was never the plan.', shots:[
    { art:'D1', move:[[0, 'still'], [.8, 'walk']], fxo: INTRO_FX.clock, cam:[[0, 512, 560, 1.3, 0], [.28, 520, 330, 1.25, 0], [.55, 590, 290, 1.55, 0], [.78, 590, 290, 1.5, 0], [1, 620, 220, 1.18, -.02]],
      beats:[{ word:'walk out', run:(a) => { a.kick(.03); introSfx('whoosh'); haptic('tap'); } }],
      say:'One more lecture on something you’d never use. You decide that’s the last straw, so you get up and walk out of class.', ms:3000, draw:(k, p) => {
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
    { art:'D2', tin:'blink', fxo: INTRO_FX.coins, cam:[[0, 502, 290, 1.6, 0], [.36, 505, 320, 1.48, 0], [.55, 530, 560, 1.36, 0], [1, 530, 585, 1.44, 0]],
      beats:[{ word:'coins', run:(a) => a.kick(.025) }], say:'Six months later, you’ve traded the pencil for a potato peeler. You make $10 an hour and your manager counts it out in coins.', ms:2600, draw:(k, p, T) => {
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
    { art:'D3', tin:'fade', fxo: INTRO_FX.glass, cam:[[0, 640, 560, 1.35, 0], [.35, 625, 545, 1.38, 0], [.62, 445, 320, 1.62, 0], [1, 445, 300, 1.76, 0]],
      blur:[[0, 640, 580, 240, .9], [.35, 640, 580, 240, .9], [.62, 445, 320, 210, .85], [1, 445, 300, 210, .85]],
      beats:[{ word:'nothing', run:(a) => { a.kick(.03); introSfx('pop'); } }], say:'Until one day, a guy on a Segway rolled through the drive-thru. He ordered nothing.', ms:2800, draw:(k, p) => {
        k.R(0, 0, 180, 150, '#f7b267'); k.R(0, 0, 180, 54, '#f48c5a'); k.R(0, k.G - 4, 180, 30, '#3a3d46'); k.R(0, k.G + 6, 180, 2, '#f4c44e');
        k.R(96, 30, 84, k.G - 34, '#f0e4c8'); k.R(96, 26, 84, 8, '#c8402c'); k.R(118, 62, 34, 30, '#2b303b'); k.R(116, 92, 38, 4, '#d8cfbd');
        k.text('DRIVE THRU', 138, 46, 8, '#c8402c');
        g2: { const c = spriteCanvas(introMe({ top:'polo', hat:'cap' }), 'idle', 'grumpy'); k.R(0, 0, 0, 0, '#000'); introBlit(k, c, 135, 97, 30); }
        k.rider(CHAD_LOOK, k.lerp(-40, 84, k.ease(p)), k.G, false, p < 1);
      } },
    { who:'CHAD', art:'D4', tin:'whip', fxo: INTRO_FX.cash, cam:[[0, 512, 384, 1.1, 0], [.5, 505, 300, 1.28, 0], [1, 502, 270, 1.4, 0]],
      layers:{ plate:'D4-plate', parts:[{ art:['D4-chad0', 'D4-chad1', 'D4-chad4', 'D4-chad7'], pick:introChadPick, x:216, y:80, w:598, h:602, par:.06, enter:450, bob:3 }, { art:'D4-sill', x:0, y:632 }] },
      beats:[{ word:'six figures', run:(a) => { a.kick(.08); a.st.cashAt = a.t; a.st.pointAt = a.t; introSfx('cash'); haptic('big'); } }],
      say:'“Bro, how would you like to make six figures in four months?”', ms:1600, draw:(k, p, T) => {
        k.R(0, 0, 180, 150, '#f48c5a'); k.R(0, k.G - 4, 180, 30, '#3a3d46');
        k.R(100, 20, 80, k.G - 24, '#f0e4c8'); k.R(112, 52, 50, 44, '#2b303b'); k.R(108, 96, 58, 5, '#d8cfbd');
        introBlit(k, spriteCanvas(introMe({ top:'polo', hat:'cap' }), 'idle', 'happy'), 137, 101, 34);
        k.rider(CHAD_LOOK, 62, k.G, false, false);
        if (Math.floor(T / 260) % 2) k.text('$$$', 62, 50, 12, '#2e7d4f');
      } },
    { ...INTRO_RIDE, say:'Before you knew it, you crawled through the window and were on the back of his Segway. You didn’t even bother to clock out.', ms:2600, draw:(k, p) => {
        k.R(0, 0, 180, 150, '#f7b267'); k.R(0, k.G - 4, 180, 30, '#3a3d46'); k.R(0, k.G + 6, 180, 2, '#f4c44e');
        k.R(-10, 30, 70, k.G - 34, '#f0e4c8'); k.R(-10, 26, 70, 8, '#c8402c');
        k.R(40, k.G - 3, 14, 3, '#c8402c');
        const x = k.lerp(70, 240, k.ease(p));
        k.rider(CHAD_LOOK, x, k.G, false, true, introMe());
      } },
  ] },
  college: { name:'Go to college', pick:'PICK-college', focus:'36%', blurb:'Four years and a diploma.', shots:[
    { art:'C1', fxo: INTRO_FX.caps, move:[[0, 'still'], [.55, 'walk'], [.85, 'still']], cam:[[0, 509, 215, 1.55, 0], [.4, 505, 260, 1.4, 0], [.75, 490, 380, 1.3, 0], [1, 488, 400, 1.42, .01]],
      blur:[[0, 509, 215, 200, .6], [.4, 505, 260, 260, .4], [.75, 486, 370, 240, .5], [1, 486, 370, 220, .6]],
      beats:[{ word:'diploma', run:(a) => { a.kick(.05); a.st.capsAt = a.t; introSfx('pop'); haptic('tap'); } }],
      say:'You did it, you accomplished your dreams after 4 years: One Big Beautiful Diploma.', ms:2600, draw:(k, p, T) => {
        k.R(0, 0, 180, 150, '#274060'); k.R(0, k.G - 2, 180, 30, '#5a3d26'); k.R(10, 14, 160, 16, '#F4711E'); k.text('CONGRATS  GRADS', 90, 22, 9, '#141416');
        for (let i = 0; i < 7; i++) k.R(14 + i * 24, 30, 2, 10 + (i % 2) * 6, '#f4c44e');
        k.spr(introMe({ top:'vest', hat:'none' }), 90, k.G, { mood:'happy' });
        const up = Math.sin(Math.min(1, p * 1.3) * Math.PI);
        k.R(82, k.G - 56 - up * 46, 16, 3, '#141416'); k.R(86, k.G - 53 - up * 46, 8, 3, '#141416');
        k.R(104, k.G - 30, 12, 5, '#ffffff'); k.R(108, k.G - 30, 2, 5, '#c8402c');
        k.spr(INTRO_MOM, 30, k.G, { mood:'happy' }); k.spr(INTRO_DAD, 152, k.G, { mood:'happy' });
      } },
    // the camera reads down the bill to the red total
    { art:'C2', tin:'blink', move:'still', cam:[[0, 480, 160, 1.6, -.01], [.5, 520, 420, 1.45, 0], [1, 560, 650, 1.8, .012]],
      blur:[[0, 480, 160, 230, .5], [.5, 520, 420, 260, .4], [1, 560, 668, 190, .8]],
      beats:[{ word:'bill', run:(a) => { a.kick(.06); introSfx('knock'); haptic('hit'); } }],
      say:'...and one Big Bill too.', ms:3000, draw:(k, p) => {
        k.R(0, 0, 180, 150, '#17171b'); k.R(34, 14, 112, 122, '#f3f2ee'); k.R(34, 14, 112, 14, '#c8402c'); k.text('STUDENT LOAN STATEMENT', 90, 21, 6, '#ffffff');
        for (let i = 0; i < 5; i++) k.R(44, 40 + i * 9, 60 + (i * 17) % 30, 2, '#b9b9b4');
        k.text('AMOUNT DUE', 90, 96, 7, '#6a6a66');
        k.text('$' + Math.round(k.ease(p) * 48250).toLocaleString('en-US'), 90, 114, 17, '#c8402c');
      } },
    { art:'C3', tin:'fade', fxo: INTRO_FX.lab, cam:[[0, 650, 520, 1.5, 0], [.4, 600, 450, 1.3, 0], [.75, ...INTRO_COLLEGE_AT.clock.slice(0, 2), 1.75, 0], [1, ...INTRO_COLLEGE_AT.clock.slice(0, 2), 1.85, 0]],
      blur:[[0, 650, 520, 230, .6], [.45, 600, 450, 300, .3], [.75, ...INTRO_COLLEGE_AT.clock, .8], [1, ...INTRO_COLLEGE_AT.clock, .8]],
      beats:[{ word:'in a lab', run:(a) => { a.kick(.03); introSfx('pop'); } }],
      say:'So you got an unpaid internship in a lab.', ms:2400, draw:(k, p, T) => {
        introLab(k, T);
        k.spr(introMe({ top:'labcoat', extra:'goggles', hat:'none' }), 62, k.G, { mood:'grumpy' });
      } },
    // he rolls in, talks and blinks (C4-plate + his portrait-sheet frames, once the picture is cut up)
    { who:'CHAD', art:'C4', tin:'whip', fxo: INTRO_FX.spill, cam:[[0, 560, 560, 1.4, .02], [.18, 520, 470, 1.25, 0], [.42, ...INTRO_COLLEGE_AT.chad, 1.9, 0], [1, ...INTRO_COLLEGE_AT.chad, 2.15, -.01]],
      blur:[[0, 560, 560, 300, .3], [.18, 520, 470, 400, 0], [.42, ...INTRO_COLLEGE_AT.chad, 150, .7], [1, ...INTRO_COLLEGE_AT.chad, 140, .75]],
      beats:[{ word:'nerd', run:(a) => { a.kick(.04); haptic('tap'); } }, { word:'rich as me', run:(a) => { a.kick(.06); a.st.pointAt = a.t; introSfx('pop'); } }],
      say:'“Hey nerd, what do you say we get that tuition paid off. Who knows, you might end up as rich as me.”', ms:1500, draw:(k, p, T) => {
        introLab(k, T, Math.min(1, p * 3));
        k.spr(introMe({ top:'labcoat', extra:'goggles', hat:'none' }), 62, k.G, { mood:'happy' });
        k.rider(CHAD_LOOK, k.lerp(200, 132, k.ease(p * 1.5)), k.G, true, p < .66);
      } },
    // outside: he holds the giant S over his head ... (without C6, the drawn scene does the slam itself)
    { art:'C5', tin:'blink', move:[[0, 'walk'], [.5, 'still']], cam:[[0, 410, 520, 1.45, 0], [.45, 405, 330, 1.4, 0], [1, 500, 200, 1.32, -.01]],
      blur:[[0, 410, 520, 300, .3], [.45, 405, 330, 230, .4], [1, 400, 170, 260, .35]],
      beats:[{ word:'letter', run:(a) => { if (introImgs.C6) { a.kick(.03); return; } a.kick(.1); a.shake(); introSfx('knock'); introSfx('knock'); haptic('big'); } }],
      say:'Before he left, he said your building was missing a letter.', ms:3200, draw:(k, p, T) => {
        k.R(0, 0, 180, 150, '#7fb2d9'); k.R(0, k.G - 4, 180, 30, '#5f8f4a'); k.R(0, k.G + 8, 180, 20, '#3a3d46');
        k.R(46, 40, 120, k.G - 44, '#d8dde3'); k.R(46, 36, 120, 8, '#9aa3ad'); for (let i = 0; i < 4; i++) k.R(58 + i * 27, 80, 16, 18, '#274060'); k.R(98, k.G - 26, 16, 22, '#3a3d46');
        k.R(52, 46, 106, 26, '#141416'); k.text('LAB', 126, 60, 22, '#ffffff', 'center', "'Anton', 'Barlow', sans-serif");
        const held = p < .42, x = p < .55 ? 30 : k.lerp(30, 250, k.ease((p - .55) * 2.4));
        if (held) k.text('S', 30 + (p > .3 ? (p - .3) * 300 : 0), k.G - 76 + Math.sin(T / 160) * 2 - (p > .3 ? (p - .3) * 120 : 0), 30, '#F4711E', 'center', "'Anton', 'Barlow', sans-serif");
        else k.text('S', 80, 60, 26, '#F4711E', 'center', "'Anton', 'Barlow', sans-serif");
        if (p > .42 && p < .62) { const q = (p - .42) / .2; for (let i = 0; i < 8; i++) k.R(80 + Math.cos(i) * 18 * (1 + q), 66 + Math.sin(i * 2) * 6 + q * 8, 3, 3, `rgba(243,242,238,${1 - q})`); }
        k.rider(CHAD_LOOK, x, k.G, false, p > .55, p > .5 ? introMe() : null); if (p <= .5) k.spr(introMe(), 120, k.G, {});
      } },
    // ... and slams it in front of LAB
    { art:'C6', artOnly:true, tin:'whip', fxo: INTRO_FX.slam, move:'still', cam:[[0, ...INTRO_COLLEGE_AT.s.slice(0, 2), 2, .03], [.3, 560, 300, 1.3, 0], [1, 470, 380, 1.4, 0]],
      beats:[{ p:0, run:(a) => { a.kick(.14); a.shake(); a.st.slamAt = a.t; introSfx('knock'); setTimeout(() => introSfx('knock'), 70); haptic('big'); } }],
      say:'SLAB, as he flexes on you like he built the place.', ms:2600, draw:() => {} },
    { ...INTRO_RIDE, artOnly:true, say:'His confidence astounded you. Before you knew it, you were riding off into the sunset.', ms:2600, draw:() => {} },
  ] },
  mission: { name:'Serve a mission', pick:'PICK-mission', focus:'68%', blurb:'Two years, far from home.', shots:[
    { art:'M1', tin:'fade', move:'still',
      fxo: INTRO_FX.depart, cam:[[0, 512, 600, 1.18, 0], [.4, 560, 330, 1.3, 0], [1, 575, 300, 1.42, 0]], blur:[[0, 512, 640, 320, .5], [.4, 560, 320, 300, .6], [1, 575, 300, 280, .7]],
      beats:[{ p:0, run:() => introMissionSfx('chime') }, { word:'goodbye', run:(a) => { a.kick(.025); haptic('tap'); } }],
      say:'With your white shirt and tie, name tag, and suitcases, you said goodbye for 2 years.', ms:3000, draw:(k, p) => {
        introAirport(k);
        k.spr(INTRO_MOM, 28, k.G, { mood:'happy' }); k.spr(INTRO_DAD, 52, k.G, { mood:'happy' });
        const x = k.lerp(84, 170, k.ease(p)), me = introMe({ top:'oxford', pants:'slacks', hat:'none', shoes:'loafers' });
        k.spr(me, x, k.G, { pose: p < 1 ? k.walk() : 'idle' });
        k.R(x - 2, k.G - 26, 3, 2, '#141416'); k.R(x - 16, k.G - 12, 9, 12, '#5a3d26'); k.R(x + 9, k.G - 12, 9, 12, '#27406a');
      } },
    { art:'M2', tin:'blink', move:'none', fxo: INTRO_FX.plane, over: introMissionYears,
      cam:[[0, 512, 384, 1.06, -.02], [.5, 515, 384, 1.1, .008], [1, 520, 380, 1.16, .02]],
      beats:[{ p:0, run:() => introMissionSfx('hum') }, { p:.3, run:(a) => a.kick(.012) }, { p:.34, run:(a) => a.kick(.01) }, { word:'empty', run:(a) => { a.kick(.02); introSfx('pop'); } }],
      say:'Two years later you find your heart full but your pockets empty.', ms:4200, draw:(k, p) => {
        k.R(0, 0, 180, 150, '#1f4a6b');
        k.R(34, 14, 80, 46, '#5f8f4a'); k.R(22, 22, 20, 26, '#5f8f4a'); k.R(60, 60, 44, 22, '#6a9a52'); k.R(78, 82, 26, 26, '#c9a65a'); k.R(90, 108, 18, 22, '#c9a65a'); k.R(100, 128, 16, 14, '#5f8f4a');
        const out = p < .42, back = p > .58, q = out ? k.ease(p / .42) : back ? 1 - k.ease((p - .58) / .42) : 1;
        const ax = k.lerp(70, 94, q), ay = k.lerp(36, 112, q);
        for (let i = 0; i <= 10; i++) { const t = i / 10; if (t <= q) k.R(k.lerp(70, 94, t), k.lerp(36, 112, t), 2, 2, '#ffffff'); }
        k.R(68, 34, 5, 5, '#F4711E'); k.R(92, 110, 5, 5, '#F4711E');
        k.R(ax - 5, ay - 2, 12, 4, '#f3f2ee'); k.R(ax - 1, ay - 7, 4, 14, '#f3f2ee'); k.R(ax + (back ? -7 : 5), ay - 3, 3, 6, '#c8402c');
        if (!out && !back) k.text('2 YEARS LATER', 90, 74, 13, '#ffffff');
      } },
    { art:'M3', tin:'fade', move:[[0, 'walk'], [.8, 'still']], fxo: INTRO_FX.homecoming,
      cam:[[0, 512, 430, 1.04, 0], [.8, 512, 380, 1.2, 0], [1, 512, 375, 1.22, 0]],
      beats:[{ word:'poncho', run:(a) => { a.kick(.02); introSfx('pop'); } }],
      say:'Your family greets you as you step off with a tan, a poncho, and shoes without any soles left.', ms:3000, draw:(k, p) => {
        introAirport(k, true);
        k.spr(INTRO_MOM, 120, k.G, { mood:'happy' }); k.spr(INTRO_DAD, 150, k.G, { mood:'happy' });
        const x = k.lerp(-10, 84, k.ease(p));
        introPoncho(k, x, p < 1);
      } },
    { who:'CHAD', art:'M4', tin:'whip', move:'still', fxo: INTRO_FX.chad,
      cam:[[0, 512, 400, 1.04, 0], [.3, 505, 330, 1.2, 0], [1, 500, 320, 1.3, 0]],
      beats:[{ p:0, run:(a) => { a.kick(.06); a.shake(); introSfx('whoosh'); haptic('big'); } },
             { word:'paid', run:(a) => { a.kick(.05); a.shake(); a.st.bumpAt = a.t; introMissionSfx('bump'); haptic('hit'); } },
             { word:'doors', run:(a) => { a.kick(.06); a.st.cashAt = a.t; introSfx('cash'); haptic('big'); } }],
      say:(n) => `“Yo Elder ${n}, let’s get you paid for knocking all those doors.”`, ms:1800, draw:(k, p) => {
        introAirport(k, true);
        k.spr(INTRO_MOM, 120, k.G, { mood:'grumpy' }); k.spr(INTRO_DAD, 150, k.G, { mood:'grumpy' });
        introPoncho(k, 84, false);
        const x = k.lerp(-40, 54, k.ease(p * 1.4));
        k.rider(CHAD_LOOK, x, k.G, false, p < .7);
        if (p > .75) { k.R(70, k.G - 30, 8, 3, '#cf946b'); }
      } },
    { ...INTRO_RIDE, say:'You didn’t even get a chance to unpack.', ms:2800, draw:(k, p) => {
        introAirport(k, true);
        k.spr(INTRO_MOM, 120, k.G, { mood:'grumpy' }); k.spr(INTRO_DAD, 150, k.G, { mood:'grumpy' });
        const x = k.lerp(54, -70, k.ease(p));
        k.rider(CHAD_LOOK, x, k.G, true, true, { look: introPonchoLook(), over: (bx, fy) => introPonchoStripes(k, bx, fy - 30) }); if (!chadBody) introPonchoStripes(k, x + 20, k.G - 33);
      } },
  ] },
};
// M2's title card: 2 YEARS LATER, then a counter of doors knocked that racks up while the pay line stays at $0
function introMissionYears(k, p){
  if (p > .08 && p < .52) { const a = Math.min(1, (p - .08) / .06, (.52 - p) / .06); k.R(0, 58, 180, 30, `rgba(0,0,0,${.65 * a})`); if (a > .5) k.text('2 YEARS LATER', 90, 73, 13, '#ffffff', 'center', "'Anton', 'Barlow', sans-serif"); }
  if (p > .5) {
    const q = introSmooth((p - .52) / .4), doors = Math.round(q * 12480);
    k.R(10, 104, 92, 34, 'rgba(0,0,0,.6)');
    k.text('DOORS  ' + doors.toLocaleString('en-US'), 16, 114, 7, '#ffffff', 'left');
    k.text('PAID   $0', 16, 128, 7, q > .95 ? '#ff5a4f' : '#f4c44e', 'left');
  }
}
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
// Shots run on their own: the caption types itself out (Chad's lines with his talking blips), the camera keeps
// moving, and the next shot blends in (a blink, a whip pan or a fade) once there has been time to read. A tap
// finishes the line or moves on; a tap on the left quarter of the picture goes back. The last shot waits for
// the rep to knock.
const INTRO_TIN_MS = { fade:500, blink:1100, whip:460 };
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
    setTimeout(() => { wrap.remove(); if (typeof done === 'function') done(); else showToast('Knock on your first door', 'ph-door'); }, 360);
  };
  const soundBtn = () => `<button class="in-skip in-snd" type="button" aria-pressed="${introSound.on}">${introSound.on ? 'SOUND ON' : 'SOUND OFF'}</button>`;
  const wireTop = (path) => {
    wrap.querySelector('.in-skip:not(.in-snd)').onclick = () => finish(path);
    const sb = wrap.querySelector('.in-snd'); if (!sb) return;
    sb.onclick = () => { introSound.on = !introSound.on; try { localStorage.setItem('slab.intro.sound', introSound.on ? '1' : '0'); } catch (e) {} sb.outerHTML = soundBtn(); wireTop(path); if (introSound.on) introSfx('pop'); };
  };
  const pick = () => {
    wrap.innerHTML = `<div class="in-top"><span>YOUR STORY</span><span class="in-tr"><button class="in-skip" type="button">SKIP</button></span></div>
      <div class="in-pick"><h2>CHOOSE YOUR PATH</h2><p>How did you end up here, ${esc(introName())}? Every road ends at a door.</p>
      ${Object.entries(INTRO_PATHS).map(([id, p]) => `<button class="in-card" type="button" data-path="${id}"><i class="in-thumb" aria-hidden="true" style="${INTRO_ART[p.pick] ? `background-image:url(${INTRO_ART[p.pick]});` : ''}background-position:${p.focus} 50%"></i><span><b>${p.name}</b><span>${p.blurb}</span></span></button>`).join('')}</div>`;
    wireTop();
    let chosen = false;
    wrap.querySelectorAll('[data-path]').forEach(b => b.onclick = () => {
      if (chosen) return; chosen = true;
      haptic('tap'); introSfx('pop');
      const id = b.dataset.path, p = INTRO_PATHS[id], th = b.querySelector('.in-thumb'), im = introImgs[p.pick];
      if (!im || reduceMotion) { play(id); return; }
      // the little picture grows out of its card to show the whole scene, then the story starts
      const box = wrap.getBoundingClientRect(), r = th.getBoundingClientRect();
      const z = document.createElement('div'); z.className = 'in-zoom';
      Object.assign(z.style, { left:(r.left - box.left) + 'px', top:(r.top - box.top) + 'px', width:r.width + 'px', height:r.height + 'px', backgroundImage:`url(${INTRO_ART[p.pick]})`, backgroundPosition:`${p.focus} 50%` });
      const t = document.createElement('div'); t.className = 'in-zoom-t'; t.textContent = p.name.toUpperCase();
      wrap.append(z, t);
      th.style.visibility = 'hidden';
      wrap.querySelector('.in-pick').style.opacity = '0';
      const W = box.width - 24, H = W * im.naturalHeight / im.naturalWidth, top = (box.height - H) / 2 - 20;
      requestAnimationFrame(() => requestAnimationFrame(() => {
        Object.assign(z.style, { left:'12px', top:top + 'px', width:W + 'px', height:H + 'px', backgroundPosition:'50% 50%', borderRadius:'10px' });
        t.style.top = (top + H + 22) + 'px'; t.classList.add('on');
      }));
      setTimeout(() => { haptic('hit'); introSfx('whoosh'); }, 520);
      setTimeout(() => { z.style.opacity = '0'; t.style.opacity = '0'; }, 1700);
      setTimeout(() => play(id), 2050);
    });
  };
  const play = (path) => {
    const shots = INTRO_PATHS[path].shots.concat(INTRO_DROP).filter(s => !s.artOnly || introHasArt(s));
    const S = Object.keys(introImgs).length ? 6 : 3;          // real pictures want a sharper canvas
    wrap.innerHTML = `<div class="in-top"><span>${INTRO_PATHS[path].name.toUpperCase()}</span><span class="in-tr"><button class="in-skip" type="button">SKIP</button></span></div>
      <div class="in-stage"><canvas width="${INTRO_W * S}" height="${INTRO_H * S}"${S > 3 ? ' style="image-rendering:auto"' : ''}></canvas></div>
      <div class="in-dots">${shots.map(() => '<i><s></s></i>').join('')}</div>
      <div class="in-cap" aria-live="polite"></div><div class="in-hint">TAP TO CONTINUE</div><div style="flex:1"></div>
      <button class="in-next" type="button" hidden>Knock on the door</button>`;
    wireTop(path);
    const stage = wrap.querySelector('.in-stage'), cv = wrap.querySelector('canvas'), g = cv.getContext('2d'), cap = wrap.querySelector('.in-cap'), next = wrap.querySelector('.in-next'), hint = wrap.querySelector('.in-hint');
    const bars = [...wrap.querySelectorAll('.in-dots s')];
    const buf = document.createElement('canvas'); buf.width = cv.width; buf.height = cv.height; const bg = buf.getContext('2d');
    const W = cv.width, H = cv.height;
    introKit.S = S;
    let i = -1, prev = -1, trans = null, knocking = false;
    const st = [];                                   // per shot: start time, typing, beats fired, kicks
    const textOf = (s) => typeof s.say === 'function' ? s.say(introName()) : s.say;
    const cps = (s) => s.who ? 30 : 26;              // ms per letter
    const lenOf = (n) => { const s = shots[n], L = textOf(s).length; return Math.max(s.ms || 0, 250 + L * cps(s) + 1000 + L * 14); };
    const kickFn = (o) => (t) => o.kicks.reduce((a, k) => { const d = t - k.t; return d < 0 ? a : a + k.a * Math.min(1, d / 50) * Math.exp(-d / 240); }, 0);
    const shake = () => { stage.classList.remove('in-shake'); void stage.offsetWidth; stage.classList.add('in-shake'); };
    const show = (n, how) => {
      const now = performance.now();
      if (i >= 0 && n !== i) { prev = i; trans = { t0: now, type: reduceMotion ? 'fade' : (how || shots[n].tin || 'fade') }; trans.ms = reduceMotion ? 200 : INTRO_TIN_MS[trans.type] || 500; if (trans.type === 'whip') introSfx('whoosh'); }
      i = n;
      const s = shots[i], o = st[i] = { t0: now, kicks: [], fired: {}, typed: reduceMotion ? 1e9 : 0, L: lenOf(i) };
      o.kick = kickFn(o);
      o.text = textOf(s);
      cap.classList.toggle('chad', !!s.who);
      cap.innerHTML = (s.who ? `<b>${s.who}</b>` : '') + `<span class="in-say"></span><span class="in-caret"></span>`;
      cap.setAttribute('aria-label', (s.who ? s.who + ': ' : '') + o.text);
      o.say = cap.querySelector('.in-say');
      bars.forEach((d, k2) => { d.style.width = k2 < i ? '100%' : '0%'; });
      next.hidden = true; hint.hidden = false;
      if (s.who) { haptic('tap'); introSfx('pop'); }
    };
    const beat = (o, s, b, k, t) => {
      if (o.fired[k]) return; o.fired[k] = 1;
      try { b.run({ kick: (a) => o.kicks.push({ t, a }), shake, st: o, t }); } catch (e) {}
    };
    // one frame of shot n into ctx (its own clock keeps running while it blends out)
    const paint = (ctx, n, now) => {
      const s = shots[n], o = st[n], t = now - o.t0, p = reduceMotion ? 1 : Math.min(1, t / o.L);
      introKit.g = ctx;
      try {
        if (introHasArt(s)) { introArtDraw(ctx, S, s, p, t, o); if (s.over) { ctx.setTransform(S, 0, 0, S, 0, 0); s.over(introKit(ctx, now), p, now); } }
        else { ctx.setTransform(S, 0, 0, S, 0, 0); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, INTRO_W, INTRO_H); s.draw(introKit(ctx, now), Math.min(1, t / s.ms), now); }
      } catch (e) { console.warn('[SLAB] intro shot', n, e); }
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      return p;
    };
    const frame = (now) => {
      if (closed) return;
      const s = shots[i], o = st[i], t = now - o.t0;
      // the caption types itself out
      if (o.typed < o.text.length) {
        const n = Math.max(0, Math.floor((t - 250) / cps(s)));
        if (n > o.typed) {
          for (let c = o.typed; c < Math.min(n, o.text.length); c++) if (s.who && c % 2 === 0 && /\w/.test(o.text[c])) introSfx('blip', c);
          o.typed = Math.min(n, o.text.length); o.say.textContent = o.text.slice(0, o.typed);
        }
      } else if (o.say.textContent.length !== o.text.length) o.say.textContent = o.text;
      o.talking = !!s.who && o.typed < o.text.length;
      const said = o.text.slice(0, o.typed).toLowerCase();
      (s.beats || []).forEach((b, k) => { if (b.word ? said.includes(b.word) : t / o.L >= b.p) beat(o, s, b, k, t); });
      // the picture, blended with the last one while a transition runs
      if (trans && prev >= 0) {
        const q = Math.min(1, (now - trans.t0) / trans.ms);
        if (trans.type === 'blink') {
          if (q < .5) { paint(g, prev, now); introLids(g, W, H, introSmooth(q / .32)); }
          else { paint(g, i, now); introLids(g, W, H, 1 - introSmooth((q - .68) / .32)); }
        } else if (trans.type === 'whip') {
          const m = 1 - Math.abs(q - .5) * 2, n = q < .5 ? prev : i;
          paint(g, n, now);
          g.save(); g.globalAlpha = .28; for (let k = 1; k <= 5; k++) g.drawImage(cv, (q < .5 ? -1 : 1) * k * m * W * .05, 0); g.restore();
        } else {
          paint(g, prev, now); paint(bg, i, now);
          g.save(); g.globalAlpha = introSmooth(q); g.drawImage(buf, 0, 0); g.restore();
        }
        if (q >= 1) trans = null;
      } else paint(g, i, now);
      const p = Math.min(1, t / o.L);
      bars[i].style.width = (p * 100).toFixed(1) + '%';
      const last = i === shots.length - 1, read = o.typed >= o.text.length;
      if (last && read && next.hidden && !knocking) { next.hidden = false; hint.hidden = true; }
      if (!last && read && t >= o.L && !trans) show(i + 1);
      raf = requestAnimationFrame(frame);
    };
    const tap = (e) => {
      if (knocking || closed) return;
      const o = st[i], r = stage.getBoundingClientRect();
      if (o.typed < o.text.length) { o.typed = o.text.length; return; }
      if (e.currentTarget === stage && e.clientX < r.left + r.width / 4 && i > 0) { show(i - 1, 'fade'); return; }
      if (i < shots.length - 1) { haptic('tap'); show(i + 1); }
    };
    stage.addEventListener('click', tap); cap.addEventListener('click', tap); hint.addEventListener('click', tap);
    // the last tap is the rep's own: three knocks, then the door is theirs
    next.onclick = () => {
      if (knocking) return; knocking = true; next.disabled = true;
      const o = st[i];
      [0, 260, 520].forEach((d, k) => setTimeout(() => { o.kicks.push({ t: performance.now() - o.t0, a: .035 }); shake(); introSfx('knock'); haptic('hit'); }, d));
      setTimeout(() => finish(path), 1200);
    };
    show(0); raf = requestAnimationFrame(frame);
  };
  pick();
}

if (APP && basicsOn()) appSafe('intro', () => {
  // this replaces the older "here's what you get without a company" welcome
  try { localStorage.setItem(SOLO_SEEN, '1'); } catch (e) {}
  // new reps: the character builder ends on the tour; the story goes between the two
  const introBaseTour = runTour;
  runTour = function(){ freeTourWords(); if (introSeen()) introBaseTour(); else introOpen(introBaseTour); };
  // Free reps' tour (Duncan 2026-12-17): solo.js's tour runs after basics.js and talks about Marshall, three courses and a
  // manager, so a Free rep's lines are set here, when the tour starts. Pro and company reps keep theirs.
  const FREE_TOUR = {
    '#xp-pill': () => 'This is your XP. Every training, quiz and boss adds to it, and more XP unlocks more gear.',
    '#so-courses': () => 'This is the Lab. Sales Basics is yours: seven trainings with Chad, then the boss. The other neighborhoods open with SLAB Pro.',
    '#vx .vx-reps': () => 'This is the Vault: real pitches, full days of top reps knocking doors. ' + (typeof basicsVaultLocked === 'function' && basicsVaultLocked() ? basicsVaultLine() : 'Pick a rep and listen door by door while you drive.'),
    '.nav-marshall': () => 'Tap Chad to text him a question. He knows the basics and you get three a day. Marshall answers in SLAB Pro.',
  };
  const freeTourWords = () => {
    if (typeof chadOn !== 'function' || !chadOn() || typeof TOUR === 'undefined') return;
    TOUR.forEach(t => { const fn = FREE_TOUR[t.sel]; if (fn) Object.defineProperty(t, 'text', { configurable:true, get: fn, set(){} }); });
  };
  // reps who already have a look see it once, on their next open
  setTimeout(() => { if (!introSeen() && ME.onboarded && !document.querySelector('.coach, #onboard, #intro')) introOpen(); }, 1400);
  // SLAB admins can watch it again from the plan card
  const introBaseTest = planTestHTML;
  planTestHTML = function(){ const h = introBaseTest(); return h ? h.replace(/<\/div>$/, '<button type="button" data-intro-replay style="flex:none;padding:9px 10px">Intro</button></div>') : h; };
  document.addEventListener('click', (e) => { if (e.target.closest('[data-intro-replay]')) { haptic('tap'); introOpen(); } });
});
