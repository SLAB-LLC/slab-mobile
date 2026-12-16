// ============ REELS: VIDEO REELS ============
// Filmed clips (Marshall Clip 1-4, Alston 2026-12-15) play in the Reels feed as they are: their own picture,
// sound and burned-in captions, so no gameplay background, no word-by-word captions and no "Hear the full
// door" (there's no door recording behind them). They're Ace training videos marked in_reels (slabtech
// sql/reel-videos-migration.sql), handed over as APP.reelVideos; the app signs each one's link (appCall
// 'videoUrl') when it comes up next. They also sit on Marshall's Vault page under Videos, like his other uploads.
// The feed spreads them through the door clips. Tune's rep switch covers them (they're Marshall's); a type,
// objection or Sales-only filter leaves them out, since they aren't tagged.
const RV_LIST = () => ((APP ? APP.reelVideos : window.RV_DEMO) || []).filter(v => v && v.id);
const rvUrls = {};   // video id -> Promise of a playable link
function rvItems(){
  if (!VX.people.some(p => p.id === 'm')) return [];
  return RV_LIST().map((v, k) => ({ vid:true, id:'rv-' + v.id, vidId:v.id, rep:'m', title:v.title || 'Marshall at the door',
    st:0, en:Math.max(1, v.duration || 60), thumb:v.thumb || '', base:0, cm:0 }));
}
function rvLink(c){
  if (!rvUrls[c.vidId]) rvUrls[c.vidId] = (APP ? appCall('videoUrl', { id:c.vidId }) : Promise.resolve(c.vidId)).catch(() => null);
  return rvUrls[c.vidId];
}
const rvEl = (i) => document.querySelector(`#vx-feed .vx-card[data-q="${i}"] video.rv-v`);
function rvCue(i){
  const c = vxQueue[i], v = rvEl(i);
  if (!c || !c.vid || !v || v.dataset.cued) return;
  v.dataset.cued = '1';
  rvLink(c).then(u => {
    if (!u) { const card = v.closest('.vx-card'); if (card) card.classList.add('rv-fail'); return; }
    if (!v.src) { v.src = u; v.load(); }
    if (vxActive === i && vxMode === 'reelv' && $('vx-reels').classList.contains('on')) v.play().catch(() => {});
  });
}
const rvStopAll = () => document.querySelectorAll('#vx-feed video.rv-v').forEach(v => v.pause());

// the feed: the videos join the door clips for as long as the feed is being built
const rvRenderFeed0 = vxRenderFeed;
vxRenderFeed = function(first, keepFrom){
  const clips = VX.clips, extra = rvItems();
  if (extra.length) VX.clips = clips.concat(extra);
  try { rvRenderFeed0(first, keepFrom); } finally { VX.clips = clips; }
};
// spread through the feed: the 2nd reel, then every 4th, rather than all at the end (door clips have no likes yet to sort by)
const rvOrder0 = vxOrder;
vxOrder = function(list, first){
  const vids = list.filter(c => c.vid), out = rvOrder0(list.filter(c => !c.vid), first);
  vids.forEach((c, k) => out.splice(Math.min(out.length, 1 + k * 4), 0, c));
  if (first) { const k = out.findIndex(c => c.id === first); if (k > 0) out.unshift(out.splice(k, 1)[0]); }
  return out;
};
const rvPass0 = vxPass;
vxPass = function(c){
  if (!c.vid) return rvPass0(c);
  const T = vxS.tune;
  return T.reps.includes('m') && !T.types.length && !T.objs.length && !T.sales;
};
const rvCardHTML0 = vxCardHTML;
vxCardHTML = function(c, i){
  if (!c.vid) return rvCardHTML0(c, i);
  const r = VX.people.find(p => p.id === 'm');
  return `<section class="vx-card vxv" data-q="${i}">
    <video class="rv-v" loop playsinline webkit-playsinline preload="none"${c.thumb ? ` poster="${vxEsc(c.thumb)}"` : ''}></video>
    <span class="rv-wait">Loading video...</span>
    <span class="vx-paused"><svg viewBox="0 0 12 14" shape-rendering="crispEdges" aria-hidden="true"><rect x="0" y="0" width="5" height="14" fill="#2a1d05"/><rect x="1" y="1" width="3" height="12" fill="#f2c94c"/><rect x="7" y="0" width="5" height="14" fill="#2a1d05"/><rect x="8" y="1" width="3" height="12" fill="#f2c94c"/></svg></span>
    <div class="vx-rail"><button class="lk${vxS.likes[c.id] ? ' on' : ''}"><i aria-hidden="true">${VX_I.heart}</i><span>${vxK(vxLikes(c))}</span></button><button class="cmb"><i aria-hidden="true">${VX_I.chat}</i><span>${c.cm + ((vxS.comments[c.id] || []).length)}</span></button><button class="sh"><i aria-hidden="true">${VX_I.share}</i><span>Share</span></button></div>
    <div class="vx-cb"><div class="vx-tags"><span class="vx-tag k" style="--c:#f2c94c">Video</span></div>
      <div class="t">${vxEsc(c.title)}</div><div class="m">${vxEsc(r ? r.name : 'Marshall')} · ${vxFmt(c.en)}</div>
      <div class="vx-cprog"><i></i></div></div></section>`;
};
const rvBindCard0 = vxBindCard;
vxBindCard = function(card){
  const i = +card.dataset.q, c = vxQueue[i];
  if (!c || !c.vid) return rvBindCard0(card);
  const v = card.querySelector('video.rv-v'), bar = card.querySelector('.vx-cprog i');
  const lk = card.querySelector('.lk');
  lk.onclick = (e) => { e.stopPropagation(); vxS.likes[c.id] = !vxS.likes[c.id]; lk.classList.toggle('on', !!vxS.likes[c.id]); lk.classList.remove('pop'); void lk.offsetWidth; if (vxS.likes[c.id]) lk.classList.add('pop'); lk.querySelector('span').textContent = vxK(vxLikes(c)); vxSave(); haptic('tap'); };
  card.querySelector('.cmb').onclick = (e) => { e.stopPropagation(); vxOpenComments({ ...c, d:{ title:c.title } }, card); };
  card.querySelector('.sh').onclick = (e) => { e.stopPropagation(); showToast('Link copied. Send it to your team.', 'ph-share-fat'); };
  card.addEventListener('click', (e) => {
    if (e.target.closest('button') || i !== vxActive) return;
    if (v.paused) { v.play().catch(() => {}); card.classList.remove('paused'); } else { v.pause(); card.classList.add('paused'); }
  });
  v.addEventListener('playing', () => card.classList.add('rv-on'));
  v.addEventListener('timeupdate', () => { bar.style.width = (v.duration ? Math.min(1, v.currentTime / v.duration) * 100 : 0) + '%'; });
};
const rvPlayCard0 = vxPlayCard;
vxPlayCard = function(i){
  if (i === vxActive || !vxQueue[i]) return;
  const c = vxQueue[i];
  rvStopAll();
  if (!c.vid) { if (vxMode === 'reelv') vxMode = null; rvPlayCard0(i); rvCue(i + 1); return; }
  // a video: the door audio and its background stop, and this card's own video plays with its sound
  vxActive = i;
  document.querySelectorAll('#vx-feed .vx-card').forEach(el => { el.classList.toggle('playing', +el.dataset.q === i); el.classList.remove('paused'); });
  if (!$('vx-reels').classList.contains('on')) return;
  cancelAnimationFrame(vxReelRaf);
  if (!vxAu.paused) vxAu.pause();
  if (typeof rbVid !== 'undefined') rbVid.forEach(v => v.pause());
  vxMode = 'reelv';
  const v = rvEl(i);
  if (v) { try { v.currentTime = 0; } catch (e) {} if (v.src) v.play().catch(() => {}); else rvCue(i); }
  rvCue(i + 1);
};
const rvReelStop0 = vxReelStop;
vxReelStop = function(){
  rvStopAll();
  if (vxMode === 'reelv') vxMode = null;
  rvReelStop0();
};
// opening a door from anywhere (Days, a coach link) stops a video that's still going
vxAu.addEventListener('play', () => { if (vxMode !== 'reelv') rvStopAll(); });

(function(){
  const st = document.createElement('style');
  st.textContent = `
  .vx-card.vxv{ background:#000; }
  .vx-card.vxv video.rv-v{ position:absolute; inset:0; width:100%; height:100%; object-fit:cover; z-index:0; background:#000; }
  .vx-card.vxv::after{ content:""; position:absolute; inset:0; z-index:1; pointer-events:none; background:linear-gradient(to bottom, rgba(0,0,0,.45), rgba(0,0,0,0) 20%, rgba(0,0,0,0) 62%, rgba(0,0,0,.6)); }
  .vx-card.vxv .rv-wait{ position:absolute; left:0; right:0; top:50%; z-index:1; text-align:center; font:700 13px 'Barlow', sans-serif; color:rgba(255,255,255,.7); text-shadow:0 1px 3px #000; opacity:0; transition:opacity .2s; pointer-events:none; }
  .vx-card.vxv.playing:not(.rv-on) .rv-wait{ opacity:1; transition-delay:.6s; }
  .vx-card.vxv.rv-fail .rv-wait{ opacity:1; font-size:0; } .vx-card.vxv.rv-fail .rv-wait::after{ content:"This video isn't available right now."; font-size:13px; }
  .vx-card.vxv .vx-rail button{ color:#fff; text-shadow:0 1px 3px rgba(0,0,0,.85); }
  .vx-card.vxv .vx-cb .t{ color:#fff; text-shadow:0 1px 4px rgba(0,0,0,.85); }
  .vx-card.vxv .vx-cb .m{ color:rgba(255,255,255,.86); text-shadow:0 1px 3px rgba(0,0,0,.85); }
  .vx-card.vxv .vx-cprog{ background:rgba(255,255,255,.3); } .vx-card.vxv .vx-cprog i{ background:#fff; }
  .vx-card.vxv .vx-cb{ bottom:26px; }`;
  document.head.appendChild(st);
})();
