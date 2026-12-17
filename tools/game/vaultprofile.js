// ============ VAULT: A REP'S PAGE FITS ON ONE SCREEN ============
// Alston, 2026-12-15: a rep's page in the Vault is just the rep and two tiles, with no scrolling:
//   Full days  the sun, "Listen to the entire process from start to finish" -> a page of their days in colored
//              blocks, with the color key at the very top
//   Videos     a pixel play button -> a page of their videos, as the section used to look
// Records sit between the rep and the tiles (Alston brought them back to fill the screen). A rep with no videos
// keeps the tile, greyed out.
// This replaces the demo's vxRenderRep and comes before pro.js and basics.js, which wrap it: they lock days
// (.vx-day[data-day]) on whichever page shows them.
// Duncan 2026-12-17: the back button (All reps, a rep's name) is a real button: a pixel box with a back arrow, in the
// Vault's own color (--g, the company's) and pixel font, small enough to stay out of the way
document.head.insertAdjacentHTML('beforeend', `<style>
  .vx-back{ display:inline-flex !important; align-items:center; gap:8px; margin:2px 0 4px; padding:8px 11px 7px 9px !important; border:2px solid var(--g, #daae5d) !important;
    border-radius:0; background:rgba(0,0,0,.45) !important; color:var(--g, #daae5d) !important; font:400 9px/1 'Press Start 2P', ui-monospace, monospace !important;
    letter-spacing:0; text-transform:uppercase; box-shadow:3px 3px 0 #000; cursor:pointer; -webkit-tap-highlight-color:transparent; transition:transform .08s, box-shadow .08s; }
  .vx-back:active{ transform:translate(2px, 2px); box-shadow:1px 1px 0 #000; }
  .vx-back > i{ display:none; }
  .vx-back::before{ content:''; flex:none; width:10px; height:10px; background:currentColor; image-rendering:pixelated;
    -webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 5 5' shape-rendering='crispEdges'%3E%3Cpath d='M2 0h1v1H2zM1 1h1v1H1zM0 2h5v1H0zM1 3h1v1H1zM2 4h1v1H2z'/%3E%3C/svg%3E") center/contain no-repeat;
            mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 5 5' shape-rendering='crispEdges'%3E%3Cpath d='M2 0h1v1H2zM1 1h1v1H1zM0 2h5v1H0zM1 3h1v1H1zM2 4h1v1H2z'/%3E%3C/svg%3E") center/contain no-repeat; }
</style>`);
const VX_REC = { m:['Most personal commission earnings in a single season', 'Most retained commissionable revenue in a single season',
  'Highest retention on $1.5M+ in serviced revenue', '2,100+ serviced subscriptions across 1,730 households'] };
let vxRepSub = null, vxRepSubFor = null;   // which page of the rep is open: null (their page), 'days' or 'videos'
const vxRepVideoCount = (rid) => APP ? appVaultVideoCount(rid) : 0;
function vxPaintPlay(cv){
  // the sun's palette (vxPaintSun): cream highlight, yellow, orange and red toward the bottom-right corner
  vxGrid(cv, 16, 16, (P) => {
    const W = '#f4ecdb', Y = '#dcc87a', O = '#dc9a62', R = '#d4735a', D = '#c3504a', T = '#5a2a1e';
    for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
      if ((x === 0 || x === 15) && (y === 0 || y === 15)) continue;   // clipped corners
      const s = x + y;
      P(x, y, s >= 24 ? D : s >= 19 ? R : s >= 13 ? O : Y);
    }
    P(2, 1, W, 4, 1); P(1, 2, W, 1, 4); P(2, 2, W);
    // the triangle, pointing right
    for (let x = 0; x < 7; x++) { const h = 9 - Math.round(x * 9 / 7); if (h > 0) P(5 + x, 8 - Math.ceil(h / 2), T, 1, h); }
  });
}
function vxRenderRep(el, rid){
  if (vxRepSubFor !== rid) { vxRepSub = null; vxRepSubFor = rid; }
  const days = vxDaysOf(rid), r = VX.people.find(p => p.id === rid), ds = days.flatMap(x => x.days[0].doors), first = r.name.split(' ')[0];
  const nv = vxRepVideoCount(rid);
  const back = (label) => `<button class="vx-back" id="vx-back"><i class="ph ph-caret-left" aria-hidden="true"></i>${label}</button>`;
  const toRep = () => { vxRepSub = null; vxRenderDays(); $('screen').scrollTo({ top:0 }); updateChatDock(); };
  if (vxRepSub === 'days') {
    el.innerHTML = `${back(vxEsc(r.name))}${vxLegend()}
      <div class="vx-h"><span>FULL DAYS</span><span>Tap a door to start there</span></div>
      <div class="vx-box">${days.map(x => { const day = x.days[0], dd = day.doors; return `<div class="vx-day" data-day="${x.id}"><b>${day.t}, ${day.date}</b><small>${day.area ? day.area + ' · ' : ''}${vxFmt(day.mins * 60)} · ${dd.length} doors · ${dd.filter(d => d.kind === 'sale').length} sales</small><div class="vx-chunks">${vxChunks(x.id)}</div></div>`; }).join('')}</div>
      ${APP ? '' : `<div class="vx-h"><span>DOORS</span><span>${ds.length}</span></div>
      <div class="vx-box">${ds.map((d, i) => `<button class="vx-tr" data-n="${d.n}" style="grid-template-columns:22px 42px minmax(0,1fr) auto"><span class="rk">${d.n}</span><span class="vx-th"><canvas data-k="${d.kind}" data-s="${i}"></canvas></span><span><b>${vxEsc(d.title)}</b><small>${VX_KIND[d.kind][0]}${d.objs.length ? ' · ' + d.objs.filter(o => VX_OBJ[o]).map(o => VX_OBJ[o]).join(', ') : ''}</small></span><span class="lk">${vxFmt(d.dur)}</span></button>`).join('')}</div>`}`;
    el.querySelectorAll('.vx-th canvas').forEach(cv => vxThumb(cv, cv.dataset.k, +cv.dataset.s));
    $('vx-back').onclick = toRep;
    el.querySelectorAll('[data-day]').forEach(b => b.onclick = (e) => {
      const id = b.dataset.day, c = e.target.closest('[data-i]'), p = vxS.prog && vxS.prog.rid === id ? vxS.prog : null;
      if (c) vxOpenDay(id, +c.dataset.i + 1, 0); else vxOpenDay(id, p ? p.n : 1, p ? p.t : 0);
    });
    el.querySelectorAll('[data-n]').forEach(b => b.onclick = () => vxOpenDay(rid, +b.dataset.n, 0));
    return;
  }
  if (vxRepSub === 'videos') {
    el.innerHTML = `${back(vxEsc(r.name))}
      <div class="vx-h"><span>VIDEOS</span><span>${nv || ''}</span></div>
      ${nv ? appVaultVideosHTML() : `<div class="vx-box"><div class="vx-empty"><span class="tv"></span><span>No videos from ${vxEsc(first)} yet. When they're uploaded, they show up right here.</span></div></div>`}`;
    $('vx-back').onclick = toRep;
    if (APP) appBindVaultVideos(el);
    return;
  }
  el.innerHTML = `${back('All reps')}
    <div class="vx-rephead"><span class="vx-fwrap sm"><canvas class="vx-face" data-av="${VX_AVK[rid]}" width="92" height="84" aria-hidden="true"></canvas></span><span><b>${r.name}</b><em class="vx-tagl">${(VX_TAG[rid] || '')}</em><small>${ds.filter(d => d.kind === 'sale').length} sales on tape · redacted</small></span></div>
    ${VX_REC[rid] ? `<div class="vx-h"><span>RECORDS</span><span></span></div><div class="vx-box vx-rec">${VX_REC[rid].map(t => `<div><i class="ph-fill ph-trophy" aria-hidden="true"></i><span>${t}</span></div>`).join('')}</div>` : ''}
    <button class="vx-tile" data-sub="days" type="button"${days.length ? '' : ' disabled'}><canvas class="vx-tsun vx-tico" aria-hidden="true"></canvas><span><b>Full days</b><small>Listen to the entire process from start to finish</small><em>${days.length ? `${days.length} ${days.length === 1 ? 'day' : 'days'} · ${ds.length} doors` : 'No days yet'}</em></span><i class="ph ph-caret-right" aria-hidden="true"></i></button>
    <button class="vx-tile" data-sub="videos" type="button"${nv ? '' : ' disabled'}><canvas class="vx-play vx-tico" aria-hidden="true"></canvas><span><b>Videos</b><small>${nv ? `Watch ${vxEsc(first)} on camera` : `No videos from ${vxEsc(first)} yet`}</small>${nv ? `<em>${nv} ${nv === 1 ? 'video' : 'videos'}</em>` : ''}</span><i class="ph ph-caret-right" aria-hidden="true"></i></button>`;
  el.querySelectorAll('canvas.vx-tsun').forEach(vxPaintSun);
  el.querySelectorAll('canvas.vx-play').forEach(vxPaintPlay);
  $('vx-back').onclick = () => { vxRepOpen = null; vxRepSub = null; vxRenderDays(); updateChatDock(); };
  vxFaces(el);
  el.querySelectorAll('.vx-tile[data-sub]').forEach(b => b.onclick = () => {
    if (b.disabled) return;
    haptic('tap'); vxRepSub = b.dataset.sub; vxRenderDays(); $('screen').scrollTo({ top:0 }); updateChatDock();
  });
}
(function(){
  const st = document.createElement('style');
  st.textContent = `
  .vx-tile{ display:grid; grid-template-columns:44px minmax(0,1fr) 18px; gap:14px; align-items:center; width:100%; margin-top:14px; padding:16px 14px;
    text-align:left; background:#17140f; box-shadow:0 0 0 2px var(--pxb), var(--pxs); border:0; color:inherit; font:inherit; cursor:pointer; }
  .vx-tile:active:not(:disabled){ transform:translate(2px, 2px); box-shadow:0 0 0 2px var(--pxb); }
  .vx-tile .vx-tico{ width:44px; height:44px; image-rendering:pixelated; }
  .vx-tile b{ display:block; font:400 11px/1.2 'Press Start 2P', monospace; color:var(--g); letter-spacing:.5px; text-transform:uppercase; }
  .vx-tile small{ display:block; margin-top:7px; font:600 14px/1.3 'Barlow', sans-serif; color:#e9e2d3; }
  .vx-tile em{ display:block; margin-top:5px; font:600 12px/1 'Barlow', sans-serif; font-style:normal; color:#8d8577; }
  .vx-tile > i{ color:#8d8577; font-size:18px; }
  .vx-tile:disabled{ cursor:default; opacity:.45; filter:grayscale(1); }
  .vx-tile:disabled > i{ visibility:hidden; }
  .vx-rec{ padding:4px 12px; } .vx-rec > div{ display:flex; gap:10px; align-items:center; padding:8px 0; font:600 13px/1.3 'Barlow', sans-serif; color:#e9e2d3; }
  .vx-rec > div + div{ border-top:2px solid #221e18; } .vx-rec i{ color:var(--g); font-size:16px; flex:none; }`;
  document.head.appendChild(st);
})();
