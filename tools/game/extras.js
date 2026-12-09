// ============ MULTIPLE EXTRAS ============
// Alston 2026-12-09: in every company a rep can wear several extras at once, as long as they don't sit in the
// same place: shades, a chain, a watch and a cigar together, but never two pairs of glasses.
//
// The look keeps `extra` as before (the first one put on), so older app builds and the native sprite still draw
// a rep in one of them, and adds `extras`, the whole list in the order they went on. The list only counts while
// its first entry is still `extra`: any code that sets `extra` on its own (a tile preview, a costume swap, the
// native locker) quietly goes back to one extra, the way it always worked.
//
// Drawing: every gear module paints extras through composeSprite, one extra per look. This wrapper (the last
// one, so it runs first) draws the rep once with no extra and once with each extra on its own, then lays each
// extra's own pixels over the bare rep, bottom to top: face paint, neck, wrist, eyes, hair, mouth. No gear
// module had to change to take part.

// where each extra sits; two extras in the same place swap for each other. A module can set `part` on its gear.
const EXTRA_PARTS = {
  facepaint:'paint',
  chain:'neck', dogtags:'neck', sl_neon:'neck', pro_chain:'neck', zkpearls:'neck',
  watch:'wrist',
  glasses:'eyes', readers:'eyes', shades:'eyes', goggles:'eyes', ballistic:'eyes', nvg:'eyes', sl_goggles:'eyes', zkjackets:'eyes',
  curlers:'hair',
  zkcigar:'mouth',
};
const EXTRA_LAYERS = ['paint', 'neck', 'wrist', 'eyes', 'hair', 'mouth'];
function extraParts(id){
  if (id === 'both') return ['eyes', 'neck'];                     // the old "Shades and chain" piece takes both
  const g = (typeof GEAR !== 'undefined' && GEAR.extra || []).find(x => x.id === id);
  return [(g && g.part) || EXTRA_PARTS[id] || id];
}
// every extra a look has on, first one first
function extrasOf(look){
  if (!look || !look.extra || look.extra === 'none') return [];
  if (Array.isArray(look.extras) && look.extras[0] === look.extra) return look.extras.filter((id, i, a) => id && id !== 'none' && a.indexOf(id) === i);
  return [look.extra];
}
function hasExtra(look, id){ return extrasOf(look).includes(id); }
// the patch that puts a list of extras on a look
function extrasPatch(list){ return { extra:list[0] || 'none', extras:list.length > 1 ? list.slice() : undefined }; }
function withExtras(look, list){ return { ...look, ...extrasPatch(list) }; }
// put one on (taking off whatever sits in the same place) or take it off
function toggleExtra(list, id){
  if (id === 'none') return [];
  if (list.includes(id)) return list.filter(x => x !== id);
  const parts = extraParts(id);
  return [...list.filter(x => !extraParts(x).some(p => parts.includes(p))), id];
}

appSafe('multiple extras', () => {
  // ---- drawing ----
  const baseCompose = composeSprite;
  composeSprite = function(look, pose, mood){
    const list = extrasOf(look);
    if (list.length < 2) return baseCompose.call(this, list.length ? { ...look, extras:undefined } : look, pose, mood);
    const one = (id) => baseCompose.call(this, { ...look, extra:id, extras:undefined }, pose, mood);
    const bare = one('none'), out = bare.map(row => row.slice());
    const rank = (id) => Math.max(...extraParts(id).map(p => { const i = EXTRA_LAYERS.indexOf(p); return i < 0 ? EXTRA_LAYERS.length : i; }));
    list.slice().sort((a, b) => rank(a) - rank(b)).forEach(id => {
      const g = one(id);
      g.forEach((row, y) => row.forEach((c, x) => { if (c !== bare[y][x]) out[y][x] = c; }));
    });
    return out;
  };
  // Some gear is painted onto the finished sprite instead (the slot machine's goggles and beaker chain, holiday
  // and Pro pieces), by modules wrapping spriteCanvas. So the same layering happens there too, on pixels: this is
  // the outermost spriteCanvas, and each piece it asks for comes back through every module as a one-extra look.
  const baseSprite = spriteCanvas, layered = new Map();
  spriteCanvas = function(look, pose, mood, flash){
    const list = extrasOf(look);
    if (list.length < 2) return baseSprite.call(this, list.length && look.extras ? { ...look, extras:undefined } : look, pose, mood, flash);
    // the cigar's smoke and the rainbow fit move, so their frame is part of what's cached
    const zp = list.includes('zkcigar') && look._zp == null && typeof window.zkSmokePhase === 'function' ? window.zkSmokePhase() : look._zp;
    const tick = look.top === 'sl_rainbow' ? Math.floor(Date.now() / 180) % 12 : 0;
    const key = JSON.stringify([look, pose, mood, !!flash, zp, tick]);
    let c = layered.get(key); if (c) return c;
    const one = (id) => baseSprite.call(this, { ...look, extra:id, extras:undefined, ...(zp != null ? { _zp:zp } : {}) }, pose, mood, flash);
    const px = (cv) => cv.getContext('2d', { willReadFrequently:true }).getImageData(0, 0, SPR_W, SPR_H);
    const bare = px(one('none')), out = new ImageData(new Uint8ClampedArray(bare.data), SPR_W, SPR_H);
    const rank = (id) => Math.max(...extraParts(id).map(p => { const i = EXTRA_LAYERS.indexOf(p); return i < 0 ? EXTRA_LAYERS.length : i; }));
    list.slice().sort((a, b) => rank(a) - rank(b)).forEach(id => {
      const d = px(one(id)).data, B = bare.data, O = out.data;
      for (let i = 0; i < d.length; i += 4) if (d[i] !== B[i] || d[i + 1] !== B[i + 1] || d[i + 2] !== B[i + 2] || d[i + 3] !== B[i + 3]) { O[i] = d[i]; O[i + 1] = d[i + 1]; O[i + 2] = d[i + 2]; O[i + 3] = d[i + 3]; }
    });
    c = document.createElement('canvas'); c.width = SPR_W; c.height = SPR_H; c.getContext('2d').putImageData(out, 0, 0);
    if (layered.size > 400) layered.clear();
    layered.set(key, c);
    return c;
  };
  if (typeof spriteCache !== 'undefined') spriteCache.clear();

  // ---- the flex card's gear list counts every extra ----
  if (typeof flexItems === 'function') flexItems = function(rep){
    const on = (slot, id) => slot === 'extra' ? hasExtra(rep.look, id) : rep.look[slot] === id;
    return Object.entries(GEAR).flatMap(([slot, list]) => list.filter(g => g.xp > 0 && on(slot, g.id)).map(g => ({ ...g, slot, pct:RARITY[g.id] || 40 })))
      .sort((a, b) => a.pct - b.pct);
  };

  // ---- Pro pieces come off a rep who isn't on Pro (the single extra is handled where Pro is set up) ----
  if (typeof PRO_IDS !== 'undefined' && typeof planIsPro === 'function' && APP && !planIsPro() && ME.look && Array.isArray(ME.look.extras)) {
    Object.assign(ME.look, extrasPatch(extrasOf(ME.look).filter(id => !PRO_IDS.has(id))));
  }

  // ---- the locker: on the Extras tab a tap puts a piece on or takes it off, and every piece worn is selected ----
  const baseMount = mountCreator;
  mountCreator = function(el, getLook, onChange, opts){
    const api = baseMount.apply(this, arguments);
    let busy = false;
    const mark = () => {
      if (busy || api.tab() !== 'extra') return;
      busy = true;
      const look = getLook(), cur = extrasOf(look);
      el.querySelectorAll('.cr-tile').forEach(b => {
        const v = b.dataset.v, on = v === 'none' ? !cur.length : cur.includes(v);
        b.classList.toggle('sel', on); b.setAttribute('aria-pressed', String(on));
        // each tile shows the piece with whatever else is on (what you'd get by tapping it)
        const c = b.querySelector('canvas');
        if (c && v !== 'none' && !on) drawSprite(c, withExtras(look, toggleExtra(cur, v)), { crop:TAB_CROP.extra });
        else if (c && on) drawSprite(c, withExtras(look, cur), { crop:TAB_CROP.extra });
      });
      busy = false;
    };
    el.addEventListener('click', (e) => {
      const b = e.target.closest && e.target.closest('.cr-tile');
      if (!b || !el.contains(b) || api.tab() !== 'extra') return;
      const v = b.dataset.v;
      if (limitedLocked(v) || +b.dataset.xp > gearXP()) return;      // the locker's own toast says why
      e.stopPropagation();
      onChange(extrasPatch(toggleExtra(extrasOf(getLook()), v)));
      haptic('tap');
      api.render();
    }, true);
    new MutationObserver(mark).observe(el, { childList:true });
    mark();
    return api;
  };
});
