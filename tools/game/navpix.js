// ============ PIXEL APP BAR ============
// Duncan 2026-12-17: the bottom bar's labels are Press Start 2P and its icons are 16x16 pixel art
// (beaker, vault door, trophy, books; drawn in /tmp/icons/draw.py + vault.py). The Lab's beaker is a still frame of
// the orange streak beaker (Duncan 2026-12-17), 22x22. Chat keeps the coach in his circle.
// Not selected: gray. Selected: full color with a glow in the company color (--amber).
// Skinned companies (Militia, Zak) keep their own bar.
const NAV_PIX = {
  courses:'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABYAAAAWCAYAAADEtGw7AAABAElEQVR4nGNgoBFgJEbRziNn/iPz3W1MCOpjIaTgxbtP/y0sLHvRLSJkOBMhg8kFA2uwnY11MU0MJgcMrMGHjhztJayKDIPRQXpSfC962ibJ4BfvPv0vKykhy3D6hzHMtfjCF5+rcWbLF+8+/Rd/NIOgy3Z9ccJadmA1+MW7T//F5+hiN8ktm4Fh11RUw63WYhiOO4wV7FD5mSehpkzFVIsFYBj84t2n/+J7shkYHhxClbi7iIHBIhSrIW7HgjGKVoLFJhwQ6VIYQAmXF+8+/b+TIYtTsXVVNcPRtlac8jarPsLNIykd4zMUHaAEhYQQH2Nt1xS8WRUvWJVDtlaiAQDIdV+C3fNlOAAAAABJRU5ErkJggg==',
  recordings:'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAA/UlEQVR4nJWTPY7CMBBGXyzfyRJynZomROmoouREIKrtENBsnTpCmgbEJeAY3iKK5RgnsNPYif29+fEMLJixuTM2d0t3spQIwKwsbVOz2x8AkGs/rH030eg3jys77I3hdn9gjIl9uBCiY3FC4IEpiF5vtu71fBKKL6djElKUVQhy0neZii9dTkeKsqIoq4mwKKskWP2ef7Kl0OfSGWuljc1d29Tc7o9JFHFUSZDNnQL8U/3H2qYGQMXvCszWILTd/oD0XabWm62Ta4+IfO1dRHxj6fgwVe3xO44Cglb+1Eixd99I/mD44QcnBo0phuK3FGII4AdqbpgW7Ztx/gN1bYSf8Kp0ngAAAABJRU5ErkJggg==',
  leaderboard:'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAqUlEQVR42mNgoBAwInNONHH9J0aTRd03uD4WZI3mbnIMDBp5DAw3JuE14ATDo/8wg5hONHH9RzaRWGBR943xRBPXfyZKw4CJKoGIHHiEwuHkrkco3sDw+4kmrv+4DDm56xEDenhhDTy4IQQ044+qJq7//09o/P9/QuM/sekDAxCjmYmqSZmcMMAQCNAVwevkDZffoOhhwaZIQ5ILq+Ybz79hiLEQqxAXAAAgLU7XJVEwiQAAAABJRU5ErkJggg==',
  library:'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAvUlEQVR42mNgGGjAiMzpkZT8T6zGkufPGRkYGBhYkDUHSEoSpXnD8+dwNguyhNy+pUQZkMfAwMCg6fS/5PlzRhQDJmk6kRcGcm7T/pOi6dGuLEYML8jZBBCn+cgG7C64s8qRJKerhO1neLQrCxEGKmH7KU8HknlGJIXF80nnEC6QzDP6r+ymQbTmu7tuMDAwMDAwYZM8LGfEcFjOiCiDUNLBPptaBgYGBobfML6cN06N8ruiMQ2Qr4umf24EAHnTL1nWqMswAAAAAElFTkSuQmCC',
};
if (!(APP && APP.brand && APP.brand.skin)) appSafe('pixel nav', () => {
  document.documentElement.classList.add('pixnav');
  document.head.insertAdjacentHTML('beforeend', `<style>
  .pixnav .navbtn{ font-family:'Press Start 2P', ui-monospace, monospace; font-weight:400; font-size:min(7px, 1.85vw); line-height:1.2; letter-spacing:0; white-space:nowrap; gap:6px; }
  .pixnav .navbtn.has-pix > svg, .pixnav .navbtn.has-pix > i{ display:none !important; }
  .pixnav .nav-pix{ width:28px; height:28px; image-rendering:pixelated; image-rendering:crisp-edges; filter:grayscale(1) brightness(.8); opacity:.75; transition:filter .2s ease, opacity .2s ease, transform .25s var(--ease-spring); }
  .pixnav .navbtn:active .nav-pix{ transform:scale(.9); }
  .pixnav .navbtn.active .nav-pix{ filter:drop-shadow(0 0 1px var(--amber)) drop-shadow(0 0 5px var(--amber)); opacity:1; }
  .pixnav .navbtn.active{ text-shadow:0 0 6px var(--amber); }
  </style>`);
  document.querySelectorAll('.navbar .navbtn').forEach(b => {
    const src = NAV_PIX[b.dataset.page];
    if (!src) return;
    const img = document.createElement('img');
    img.className = 'nav-pix'; img.src = src; img.alt = ''; img.setAttribute('aria-hidden', 'true');
    b.classList.add('has-pix');
    b.insertBefore(img, b.firstChild);
  });
});


// ============ PIXEL PROGRESS BAR ============
// Duncan 2026-12-17 (option C): the Lab's Overall progress bar is a pixel loading bar: thick frame in the company
// color, moving stripes, a spark at the front edge. One bar only: while the Vault is still locked, a small pixel
// vault door sits on the bar where it opens (Free Rookie and company rookies: the end; Free Vet: after one
// lesson) and disappears once it's open. An XP-gated Vault has no spot on a lesson bar, so it gets no door.
function pixVaultAt(total){
  if (!(currentXP < audioUnlockXP)) return null;
  try { if (basicsVaultLocked()) return basicsIsVet() ? Math.min(1, 1 / Math.max(1, total)) : 1; } catch (e) {}
  try { if (labVaultLocked()) return 1; } catch (e) {}
  return null;
}
if (!(APP && APP.brand && APP.brand.skin)) appSafe('pixel progress bar', () => {
  document.documentElement.classList.add('pixbar');
  document.head.insertAdjacentHTML('beforeend', `<style>
  /* the card itself: square, a 4px pixel frame with notched corners (box-shadow, so the corners stay open), a bevel */
  .pixbar .stats, .pixbar #page-courses .stats{ border:0; border-radius:0; margin:4px 4px 30px; background:#16161a;
    box-shadow:0 -4px 0 0 #55555f, 0 4px 0 0 #55555f, -4px 0 0 0 #55555f, 4px 0 0 0 #55555f,
      0 -8px 0 0 #000, 0 8px 0 0 #000, -8px 0 0 0 #000, 8px 0 0 0 #000,
      inset 4px 4px 0 rgba(255,255,255,.06), inset -4px -4px 0 rgba(0,0,0,.35), 0 18px 24px -14px rgba(4,6,10,.9); }
  .pixbar .stats .stat-streak{ border-left:0; box-shadow:-4px 0 0 0 #000; }
  .pixbar .stats .streak-num{ font:400 22px/1 'Press Start 2P', ui-monospace, monospace; text-shadow:3px 3px 0 #000; }
  .pixbar .stats .streak-label{ font:400 7px/1.4 'Press Start 2P', ui-monospace, monospace; text-transform:uppercase; margin-top:6px; }
  .pixbar .stats .streak-mult{ font:400 8px/1 'Press Start 2P', ui-monospace, monospace; border-radius:0; padding:5px 6px; box-shadow:inset -2px -2px 0 rgba(0,0,0,.35); }
  .pixbar .stat-progress .stat-label{ font:400 9px/1.4 'Press Start 2P', ui-monospace, monospace; letter-spacing:0; text-transform:uppercase; color:var(--text-dim); }
  .pixbar .stat-progress .vet-chip{ font:400 7px/1 'Press Start 2P', ui-monospace, monospace; border-radius:0; padding:4px 5px; box-shadow:inset -2px -2px 0 rgba(0,0,0,.3); }
  .pixbar .stat-progress .stat-big{ font:400 24px/1 'Press Start 2P', ui-monospace, monospace; margin:10px 0 14px; gap:8px; color:var(--amber); text-shadow:3px 3px 0 #000, 0 0 10px color-mix(in srgb, var(--amber) 50%, transparent); }
  .pixbar .stat-progress .stat-big small{ font:400 8px/1.3 'Press Start 2P', ui-monospace, monospace; color:var(--text-dim); text-shadow:none; text-transform:uppercase; }
  .pixbar .stat-progress .pb-wrap{ position:relative; margin:8px 5px 2px; }
  .pixbar .stat-progress .unit-bar{ height:16px; gap:0; background:#141418; box-shadow:0 0 0 3px #000, 0 0 0 5px var(--amber); }
  .pixbar .stat-progress .unit-seg{ border-radius:0; background:transparent; overflow:hidden; }
  .pixbar .stat-progress .unit-seg + .unit-seg{ border-left:2px solid #000; }
  .pixbar .stat-progress .unit-seg b{ border-radius:0; background:repeating-linear-gradient(-45deg, var(--amber) 0 6px, rgba(255,255,255,.35) 6px 7px, var(--amber) 7px 12px); background-size:17px 17px; animation:pb-move .8s linear infinite; box-shadow:inset 0 3px 0 rgba(255,255,255,.25), inset 0 -3px 0 rgba(0,0,0,.25); }
  .pixbar .stat-progress .unit-seg b::after{ display:none; }
  .pixbar .stat-progress .unit-seg.full b{ box-shadow:inset 0 3px 0 rgba(255,255,255,.25), inset 0 -3px 0 rgba(0,0,0,.25); }
  @keyframes pb-move{ to{ background-position:17px 0; } }
  .pb-spark{ position:absolute; top:3px; width:5px; height:5px; background:#fff; box-shadow:0 0 6px #fff, 0 0 12px var(--amber); transform:translateX(-5px); transition:left .9s var(--ease-out); animation:pb-twinkle 1s steps(2) infinite; pointer-events:none; }
  @keyframes pb-twinkle{ 50%{ opacity:.45; } }
  .pb-vault{ position:absolute; top:50%; width:26px; height:26px; image-rendering:pixelated; transform:translate(-50%, -50%); filter:drop-shadow(0 0 3px #000) drop-shadow(0 0 4px var(--amber)); pointer-events:none; transition:left .9s var(--ease-out), opacity .4s ease; }
  .pb-vault.end{ transform:translate(-70%, -50%); }
  @media (prefers-reduced-motion: reduce){ .pixbar .stat-progress .unit-seg b, .pb-spark{ animation:none; } }
  </style>`);
  const bar = $('unit-bar'); if (!bar) return;
  const wrap = document.createElement('div'); wrap.className = 'pb-wrap';
  bar.parentNode.insertBefore(wrap, bar); wrap.appendChild(bar);
  wrap.insertAdjacentHTML('beforeend', `<i class="pb-spark" aria-hidden="true" hidden></i><img class="pb-vault" src="${NAV_PIX.recordings}" alt="" aria-hidden="true" hidden>`);
  const spark = wrap.querySelector('.pb-spark'), door = wrap.querySelector('.pb-vault');
  const place = () => {
    const all = categories.flatMap(c => c.subs), total = all.length || 1;
    const f = all.filter(s => s.status === 'done').length / total;
    spark.hidden = !(f > 0 && f < 1); spark.style.left = (f * 100) + '%';
    const at = pixVaultAt(total);
    door.hidden = at == null;
    if (at != null) { door.style.left = (at * 100) + '%'; door.classList.toggle('end', at >= 1); }
  };
  const baseUpdate = updateProgressUI;
  updateProgressUI = function(){ const r = baseUpdate.apply(this, arguments); try { place(); } catch (e) {} return r; };
  const baseLocks = applyLockStates;
  applyLockStates = function(){ const r = baseLocks.apply(this, arguments); try { place(); } catch (e) {} return r; };
  place();
});

// Duncan 2026-12-17: on a neighborhood's first lesson the Lab stays at the top instead of scrolling to the rep, so the
// whole progress card shows (scrolled down, it pins and gets cut in half before it pops up)
if (typeof scrollToActiveLesson === 'function') appSafe('first lesson top', () => {
  const baseScroll = scrollToActiveLesson;
  const onFirst = window.labOnFirstLesson = () => {
    if (typeof street === 'undefined' || !street || !street.stops || !street.stops.length) return false;
    const lessons = street.stops.filter(x => x.kind === 'lesson');
    return !!lessons.length && lessons[0].ref && lessons[0].ref.status === 'active';
  };
  // nor does the camera follow the rep down the walk there (the walk up from the car after a ride)
  if (typeof followMe === 'function') { const baseFollow = followMe; followMe = function(){ if (onFirst()) return; return baseFollow.apply(this, arguments); }; }
  scrollToActiveLesson = function(smooth, delay){
    if (!onFirst()) return baseScroll.apply(this, arguments);
    setTimeout(() => {
      if (!$('page-courses').classList.contains('visible') || !onFirst()) return;
      $('screen').scrollTo({ top:0, behavior: smooth && !reduceMotion ? 'smooth' : 'auto' });
    }, delay || 0);
  };
});
