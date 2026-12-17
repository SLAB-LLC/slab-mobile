// ============ FORGE ENTERPRISES (Alston's own company, Tucson, Arizona) ============
// Built 2026-12-15 on the layout of Zak's app (tools/game/zak.js): the same road sweeping through a bend and off the
// left side of the screen, the same placeholders, the same life on the street. Everything else is Tucson at night in
// the monsoon:
//   brand.skin 'forge'   near-black desert night, cream text, the orange of the Forge logo, the logo glowing like an
//                        ember in the top bar.
//   The sky              deep night full of stars, the Milky Way rising through it, and the Santa Catalina mountains
//                        along the horizon; far off over the range a monsoon storm flashes now and then.
//   Between              where Zak has the bay: open Sonoran desert gone green with the monsoon. Tall saguaros, palo
//                        verdes, creosote, prickly pear, aloe, ocotillo and barrel cactus, and a neon saguaro sign
//                        standing up out of it, its marquee bulbs chasing.
//   The neighborhood     a very high-end Tucson community: pueblo revival homes with vigas, desert modern glass
//                        houses, a Spanish colonial hacienda. Desert landscaping in monsoon green, flagstone walks,
//                        uplit saguaros and palo verdes, luminarias along the rooflines and walls (Tucson's December).
//                        The pickleball court, golf carts, the golfer and the supercars stay; the gator is now a
//                        family of javelinas.
// Every module checks the skin, so no other company's app changes.
{
const FORGE = !!(APP && APP.brand && APP.brand.skin === 'forge');

// ---- shared pixel helpers and the desert's plants ----
const fgHex = (c) => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
const fgCss = (r, g, b) => '#' + [r, g, b].map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
const fgMix = (a, b, t) => { const p = fgHex(a), q = fgHex(b); return fgCss(p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, p[2] + (q[2] - p[2]) * t); };
const fgHash = (a, b) => { let n = ((a | 0) * 374761393 + (b | 0) * 668265263) | 0; n = (n ^ (n >>> 13)) * 1274126177; return ((n ^ (n >>> 16)) >>> 0) / 4294967296; };
// a seeded random stream
const fgRand = (seed) => { let s = (seed >>> 0) || 1; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; };
// smooth value noise
const fgNoise = (x, y) => { const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, sx = xf * xf * (3 - 2 * xf), sy = yf * yf * (3 - 2 * yf);
  const a = fgHash(xi, yi), b = fgHash(xi + 1, yi), c = fgHash(xi, yi + 1), d = fgHash(xi + 1, yi + 1);
  return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy; };
const fgFbm = (x, y) => fgNoise(x, y) * 0.55 + fgNoise(x * 2.1 + 17, y * 2.1 + 5) * 0.3 + fgNoise(x * 4.3 + 3, y * 4.3 + 31) * 0.15;

// Saguaro: a ribbed column with a rounded top and arms that turn up. Uplit (lit) from a fixture at its foot, warm on
// the lower trunk; otherwise moonlit. h is the trunk's height, w its width.
const FG_SAG = { lit:['#7fa76a', '#5f8a52', '#45703f', '#2f5330'], moon:['#6a9070', '#557d5e', '#406a4c', '#2c5038'] };
const fgSaguaro = (put, cx, foot, h, w, seed, lit, arms) => {
  const r = fgRand(seed), P = lit ? FG_SAG.lit : FG_SAG.moon;
  const col = (x0, ww, y, yTop, yBot) => {
    // a cross-section: ribs every 2px, lit on the left, dark on the right
    for (let x = 0; x < ww; x++) {
      const t = ww > 1 ? x / (ww - 1) : 0.5;
      let i = t < 0.25 ? 0 : t < 0.55 ? 1 : t < 0.82 ? 2 : 3;
      if (ww > 3 && x % 2 === 1) i = Math.min(3, i + 1);
      let c = P[i];
      if (lit) { const up = (yBot - y) / Math.max(1, yBot - yTop); if (up < 0.45 && i < 3) c = fgMix(c, '#e8b46a', (0.45 - up) * (i === 0 ? 0.8 : 0.5)); }
      if (ww > 3 && i === 1 && fgHash(x0 + x, y) < 0.06) c = '#c9c58e';   // a glint on the spines
      put(x0 + x, y, c);
    }
  };
  const top = foot - h;
  for (let y = top; y < foot; y++) {
    const d = y - top, inset = d === 0 ? Math.ceil(w * 0.3) : d === 1 ? (w > 4 ? 1 : 0) : 0;
    col(cx - Math.floor(w / 2) + inset, w - 2 * inset, y, top, foot);
  }
  // arms (Alston 2026-12-15: a mix of none, one and two, shaped like the real thing). Each leaves the trunk a
  // third to halfway up, swings out in a smooth rounded elbow and turns straight up, stopping short of the crown,
  // a bit thinner than the trunk with a rounded tip. arms: a count to force, else picked by height.
  const nArms = arms != null ? arms : h < 18 ? (r() < 0.5 ? 1 : 0) : h < 34 ? 1 + (r() < 0.6 ? 1 : 0) : 2 + (r() < 0.45 ? 1 : 0);
  const aw = Math.max(2, Math.round(w * 0.75)), half = aw / 2;
  const firstSide = r() < 0.5 ? 1 : -1, used = [];
  for (let a = 0; a < nArms; a++) {
    const side = a % 2 ? -firstSide : firstSide;
    // two arms on one side sit at different heights
    let ay = foot - Math.round(h * (0.34 + r() * 0.18)); if (used.some(v => Math.abs(v - ay) < aw + 3)) ay -= aw + 4; used.push(ay);
    const R = Math.max(aw, Math.round(w * (0.7 + r() * 0.5)) + 1);              // the elbow's radius
    const tipY = Math.min(ay - R - 2, foot - Math.round(h * (0.62 + r() * 0.2)));  // never above the crown
    const xs = cx + side * (w / 2 - 0.5);                                           // where it leaves the trunk
    const xa = xs + side * R;                                                       // the upright part's center
    const disc = (px, py) => { for (let y = Math.floor(py - half); y <= py + half; y++) for (let x = Math.floor(px - half); x <= px + half; x++) {
      const dx = x - px, dy = y - py; if (dx * dx + dy * dy > half * half + 0.3) continue;
      put(x, y, dx < -half * 0.4 ? P[0] : dx > half * 0.5 ? P[3] : dy > half * 0.4 ? P[2] : P[1]); } };
    // the elbow: a quarter circle from sideways to straight up
    for (let t = 0; t <= Math.PI / 2 + 0.01; t += 0.08) disc(xs + side * R * Math.sin(t), ay - R * (1 - Math.cos(t)));
    // the upright part, ribbed like the trunk, rounded at the tip
    for (let y = tipY; y <= ay - R; y++) { const d = y - tipY; col(Math.round(xa - half) + (d === 0 && aw > 2 ? 1 : 0), aw - (d === 0 && aw > 2 ? 2 : 0), y, tipY, foot); }
  }
};
// Mexican fan palm, the tall skinny Tucson kind: a slender ringed trunk, a skirt of dead fronds under a small round
// crown of fan leaves. Uplit from the foot.
const fgFanPalm = (put, cx, foot, h, seed, lit) => {
  const r = fgRand(seed), top = foot - h, lean = (r() - 0.5) * 6;
  const xAt = (y) => Math.round(cx + lean * ((foot - y) / h) ** 2);
  for (let y = top + 6; y < foot; y++) {
    const x0 = xAt(y) - 1, up = (foot - y) / h, wide = y > foot - 5 ? 4 : 3;
    for (let x = 0; x < wide; x++) { let c = x === 0 ? '#a89478' : x === 1 ? '#86745e' : '#5e5244';
      if ((y - top) % 3 === 0) c = fgMix(c, '#3e342a', 0.35);
      if (lit && up < 0.5) c = fgMix(c, '#f0b868', (0.5 - up) * (x === 0 ? 0.9 : 0.5));
      put(x0 + x - (wide > 3 ? 1 : 0), y, c); }
  }
  const cxT = xAt(top + 6);
  // the skirt of old fronds, hanging down the trunk under the crown
  for (let y = top + 6; y < top + 18; y++) { const w = 1 + Math.round((y - top - 6) * 0.18); for (let x = -w; x <= w; x++) if (fgHash(x + seed, y) < 0.75) put(cxT + x, y, (x + y) % 3 ? '#5e4630' : '#7a5e3c'); }
  // the crown: fronds radiating all the way round, each a stiff stalk ending in a splayed fan; the lower ones droop
  const LEAF = lit ? ['#8fbf62', '#5f9448', '#3e6a34'] : ['#6a9a58', '#4a7a44', '#2e5432'];
  const cy = top + 5, n = 20;
  for (let k = 0; k < n; k++) {
    const a = k / n * Math.PI * 2 + (r() - 0.5) * 0.2, down = Math.sin(a) > 0, len = (down ? 11 : 13) + r() * 4;
    let x = cxT, y = cy;
    for (let s = 1; s <= len; s++) {
      x = cxT + Math.cos(a) * s; y = cy + Math.sin(a) * s * 0.7 + (down ? (s / len) ** 2 * 5 : Math.abs(Math.cos(a)) * (s / len) ** 2 * 4);
      put(Math.round(x), Math.round(y), LEAF[s < 3 ? 0 : 1]);
    }
    // the fan at the tip: a few short rays splaying out
    [-0.45, 0, 0.45].forEach(d => { for (let s = 1; s <= 3; s++) put(Math.round(x + Math.cos(a + d) * s), Math.round(y + Math.sin(a + d) * s * 0.7 + (down ? s * 0.6 : 0)), LEAF[2]); });
  }
  for (let y = cy - 2; y <= cy + 2; y++) for (let x = -2; x <= 2; x++) if (x * x + y * y - 2 * cy * y + cy * cy < 6) put(cxT + x, y, (x + y) & 1 ? LEAF[1] : LEAF[2]);};
// Palo verde: green bark, low branching trunks, an airy yellow-green canopy (s = scale, 1 = a full tree)
const fgPaloVerde = (put, cx, foot, s, seed, lit) => {
  const r = fgRand(seed), BARK = ['#8aa648', '#6f8c38', '#56702c'], LEAF = lit ? ['#b6cf5a', '#93b046', '#6f8e36', '#4e6c2a'] : ['#7f9a44', '#68833a', '#516b30', '#3a5226'];
  const trunks = s < 0.5 ? 2 : 3, hgt = Math.round(30 * s), spread = Math.round(28 * s);
  const tips = [];
  for (let t = 0; t < trunks; t++) {
    const dir = (t - (trunks - 1) / 2) * 0.9 + (r() - 0.5) * 0.4, len = hgt * (0.75 + r() * 0.3);
    for (let k = 0; k < len; k++) { const x = Math.round(cx + dir * k * 0.55 + Math.sin(k / 5 + t) * 0.6), y = foot - 1 - k;
      put(x, y, BARK[k % 5 === 0 ? 2 : 0]); if (s > 0.6 && k < len * 0.5) put(x + 1, y, BARK[1]); }
    tips.push([cx + dir * len * 0.55, foot - len]);
  }
  // the canopy: clumps of tiny leaves around and over the branch tips, with gaps so it reads airy
  const blobs = []; tips.forEach(([x, y]) => { for (let k = 0; k < 4; k++) blobs.push([x + (r() - 0.5) * spread * 0.7, y + (r() - 0.5) * hgt * 0.35, (6 + r() * 6) * s + 2]); });
  blobs.push([cx, foot - hgt * 0.95, spread * 0.45]);
  let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; blobs.forEach(([x, y, rr]) => { x0 = Math.min(x0, x - rr); x1 = Math.max(x1, x + rr); y0 = Math.min(y0, y - rr * 0.6); y1 = Math.max(y1, y + rr * 0.6); });
  for (let y = Math.floor(y0); y <= y1; y++) for (let x = Math.floor(x0); x <= x1; x++) {
    let inside = 0; blobs.forEach(([bx, by, rr]) => { const d = ((x - bx) / rr) ** 2 + ((y - by) / (rr * 0.6)) ** 2; if (d < 1) inside = Math.max(inside, 1 - d); });
    if (!inside) continue;
    const n = fgHash(x * 3 + seed, y * 7);
    if (n < 0.28 - inside * 0.2) continue;                         // the gaps
    const shade = (y - y0) / Math.max(1, y1 - y0);
    let i = shade < 0.3 ? 0 : shade < 0.6 ? 1 : shade < 0.85 ? 2 : 3;
    if (n > 0.9) i = Math.max(0, i - 1);
    let c = LEAF[i]; if (lit && shade > 0.7) c = fgMix(c, '#e0b468', 0.25);   // the uplight on the underside
    put(x, y, c);
  }
};
// the small plants, each its own little sprite: [width, height, draw(put, seed)]; the foot sits at the bottom middle
const FG_PLANTS = {
  creosote:[22, 15, (put, seed) => { const r = fgRand(seed);
    for (let k = 0; k < 6; k++) { const x0 = 6 + k * 2 + Math.round(r() * 2); for (let y = 14; y > 7 + r() * 3; y--) put(x0 + (y < 10 ? (k < 3 ? -1 : 1) : 0), y, '#6e6a5c'); }
    for (let y = 0; y < 14; y++) for (let x = 0; x < 22; x++) { const d = ((x - 11) / 10.5) ** 2 + ((y - 8) / 7.5) ** 2; if (d > 1) continue; const n = fgHash(x + seed, y * 5 + seed);
      if (n < 0.25 + d * 0.3) continue; const i = y < 5 ? 0 : y < 10 ? 1 : 2;
      put(x, y, n > 0.975 ? '#d6c64a' : ['#8eae3e', '#6f9132', '#4f6e28'][i]); } }],
  prickly:[18, 16, (put, seed) => { const r = fgRand(seed);
    const pads = [[9, 11, 4.5, 3.4], [5, 7, 3.6, 2.8], [13, 6, 3.4, 2.8], [8, 3, 3, 2.4]].slice(0, 3 + (r() < 0.6 ? 1 : 0));
    pads.forEach(([px, py, rx, ry]) => { for (let y = Math.floor(py - ry); y <= py + ry; y++) for (let x = Math.floor(px - rx); x <= px + rx; x++) { const d = ((x - px) / rx) ** 2 + ((y - py) / ry) ** 2; if (d > 1) continue;
      put(x, y, d > 0.7 ? '#3a5e2c' : (x - px) < -1 ? '#6e9a4a' : '#558040'); if (d < 0.7 && (x * 3 + y * 5) % 7 === 0) put(x, y, '#c9c08a'); } });
    pads.forEach(([px, py, rx, ry], i) => { if (i && r() < 0.3) { put(Math.round(px - 1), Math.round(py - ry) - 1, '#b0284e'); put(Math.round(px + 1), Math.round(py - ry), '#8e1f40'); } });   // the tunas, ripe in monsoon
    for (let x = 6; x < 13; x++) put(x, 15, '#3a5e2c'); }],
  aloe:[14, 16, (put, seed) => { const r = fgRand(seed);
    const leaves = [[-6, -3], [-4, -6], [-1, -7], [2, -7], [4, -6], [6, -3], [-3, -4], [3, -4]];
    leaves.forEach(([dx, dy]) => { for (let k = 0; k <= 7; k++) { const t = k / 7, x = Math.round(7 + dx * t), y = Math.round(15 + dy * t - (1 - t) * 0); put(x, y, t > 0.8 ? '#a6c48a' : dx < 0 ? '#6f9e78' : '#55836a'); if (t < 0.5) put(x + (dx < 0 ? 1 : -1), y, '#4a7a5c'); } });
    if (r() < 0.55) { for (let y = 1; y < 9; y++) put(7, y, '#7a8a4a'); for (let y = 0; y < 4; y++) put(7 + (y % 2), y, y < 2 ? '#ff8a3a' : '#e0642a'); } }],
  barrel:[10, 11, (put, seed) => {
    for (let y = 1; y < 11; y++) for (let x = 0; x < 10; x++) { const d = ((x - 4.5) / 4.6) ** 2 + ((y - 6) / 5) ** 2; if (d > 1) continue; put(x, y, x % 2 ? '#3f6a34' : x < 4 ? '#6a9448' : '#517c3c'); if (x % 2 === 0 && (y * 3 + x) % 4 === 0) put(x, y, '#d0b06a'); }
    put(4, 0, '#e2c24a'); put(5, 0, '#c9a83a'); put(3, 1, '#e2c24a'); }],
  agave:[18, 11, (put) => {
    const leaves = [[-8, -2], [-6, -6], [-2, -9], [2, -9], [6, -6], [8, -2], [-4, -3], [4, -3]];
    leaves.forEach(([dx, dy]) => { for (let k = 0; k <= 8; k++) { const t = k / 8, x = Math.round(9 + dx * t), y = Math.round(10 + dy * t); put(x, y, t > 0.85 ? '#3a3a32' : dx < 0 ? '#9ab4ae' : '#7a9690'); if (t < 0.6) put(x + (dx < 0 ? 1 : -1), y, '#6a8680'); } }); }],
  // ---- the yard plants from Alston's photo (2026-12-16) ----
  // a granite boulder or two, rounded, lit from the upper left
  boulder:[14, 9, (put, seed) => { const r = fgRand(seed);
    const rocks = [[6, 8, 5.5, 4.2]]; if (r() < 0.6) rocks.push([11, 8, 2.8, 2.2]);
    rocks.forEach(([cx, fy, rx, ry]) => { const cy = fy - ry; for (let y = Math.floor(cy - ry); y <= fy; y++) for (let x = Math.floor(cx - rx); x <= cx + rx; x++) {
      const d = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2; if (d > 1) continue; const l = (cx - x) / rx + (cy - y) / ry, n = fgHash(x + seed, y);
      const P = seed % 2 ? ['#a87a5e', '#8a5e46', '#583a2c', '#704a38', '#b88c70'] : ['#9a8a76', '#7c6c5a', '#4a4036', '#625446', '#a89884'];
      put(x, y, l > 0.7 ? P[0] : l > 0 ? P[1] : d > 0.75 ? P[2] : P[3]); if (n < 0.08) put(x, y, P[4]); } }); }],
  // golden barrels, a cluster of three of different sizes, gold spines and a woolly crown
  barrelCluster:[22, 13, (put, seed) => { const r = fgRand(seed);
    const one = (cx, fy, rx, ry) => { const cy = fy - ry; for (let y = Math.floor(cy - ry); y <= fy; y++) for (let x = Math.floor(cx - rx); x <= cx + rx; x++) {
      const d = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2; if (d > 1) continue;
      put(x, y, (x - Math.round(cx)) % 2 ? '#56763a' : x < cx ? '#86a44c' : '#6c8c42'); if ((x - Math.round(cx)) % 2 === 0 && (x * 5 + y * 3) % 3 === 0) put(x, y, '#e8c85a'); }
      put(Math.round(cx), Math.round(cy - ry), '#ead690'); put(Math.round(cx) - 1, Math.round(cy - ry) + 1, '#e0c870'); };
    one(7, 12, 5, 4.6); one(15, 12, 4, 3.6 + r()); one(11, 12, 2.6, 2.4); }],
  // desert spoon / sotol: a dense ball of thin straplike leaves bursting out of the gravel, straw at the tips
  sotol:[22, 18, (put, seed) => { const r = fgRand(seed);
    for (let k = 0; k < 30; k++) { const a = -Math.PI * (0.06 + 0.88 * k / 29) + (r() - 0.5) * 0.1, len = 9 + r() * 7 - Math.abs(Math.cos(a)) * 2;
      for (let s = 1; s <= len; s++) { const t = s / len, x = Math.round(11 + Math.cos(a) * s), y = Math.round(17 + Math.sin(a) * s * 0.95 + t * t * Math.abs(Math.cos(a)) * 3);
        put(x, y, t > 0.85 ? '#c8c08e' : k % 3 === 0 ? '#9cb07c' : k % 3 === 1 ? '#7e9864' : '#62804e'); } } }],
  // organ pipe: a clump of tall ribbed columns rising straight out of one base
  organPipe:[20, 36, (put, seed) => { const r = fgRand(seed);
    const cols = 5 + (r() * 3 | 0);
    for (let k = 0; k < cols; k++) { const off = (k - (cols - 1) / 2) * 3, h = 18 + r() * 16 * (1 - Math.abs(off) / 12), w = 3;
      for (let s = 0; s < h; s++) { const x0 = Math.round(10 + off * Math.min(1, 0.4 + s / 8)), y = 35 - s;
        for (let x = 0; x < w; x++) if (!(s > h - 2 && x !== 1)) put(x0 + x - 1, y, x === 0 ? '#6e9a54' : x === 1 ? '#52803e' : '#3a6230');
        if (s % 3 === 1) put(x0, y, '#c8c48a'); } } }],
  // Texas sage: a dense round shrub, deep green, flowering purple after the rain
  sage:[20, 14, (put, seed) => {
    for (let y = 0; y < 14; y++) for (let x = 0; x < 20; x++) { const d = ((x - 10) / 9.5) ** 2 + ((y - 7.5) / 6.5) ** 2; if (d > 1) continue; const n = fgHash(x + seed * 3, y * 7 + seed);
      if (n < d * 0.25) continue; const i = y < 4 ? 0 : y < 9 ? 1 : 2;
      put(x, y, n > 0.95 ? '#b48ad0' : n > 0.91 ? '#9a6ab8' : ['#6e9a52', '#527e40', '#3a6030'][i]); } }],
  // a terracotta pot with an agave in it, like the pair at the gate
  pot:[14, 17, (put) => {
    for (let y = 9; y < 17; y++) { const w = y < 10 ? 6 : 5 - Math.max(0, y - 13) * 0.5; for (let x = Math.round(7 - w); x <= Math.round(6 + w); x++) put(x, y, y < 10 ? '#d07a4c' : x < 6 ? '#b8603a' : '#8e4628'); }
    [[-6, -3], [-4, -7], [-1, -9], [2, -8], [5, -6], [6, -2]].forEach(([dx, dy]) => { for (let k = 0; k <= 7; k++) { const t = k / 7; put(Math.round(7 + dx * t), Math.round(9 + dy * t), t > 0.85 ? '#3a3a32' : dx < 0 ? '#9ab4ae' : '#7a9690'); } }); }],
  // the big ocotillo for the yards: a vase of long whips, leafed out green from foot to tip after the rain
  ocotilloBig:[28, 48, (put, seed) => { const r = fgRand(seed);
    for (let k = 0; k < 11; k++) { const a = -0.62 + k * 0.124 + (r() - 0.5) * 0.08, len = 34 + r() * 12, bow = (r() - 0.5) * 0.6;
      for (let s = 0; s < len; s++) { const t = s / len, x = Math.round(14 + Math.sin(a) * s * 0.55 + Math.sin(t * Math.PI) * bow * 3), y = Math.round(47 - s);
        put(x, y, '#5e5a44');
        const n = fgHash(k * 53 + s, seed);
        if (s > 2 && n < 0.8) put(x + (s % 2 ? 1 : -1), y, n < 0.3 ? '#a9cf62' : n < 0.6 ? '#86b04a' : '#62903a');
        if (s > 4 && n > 0.55) put(x + (s % 2 ? -1 : 1), y, '#73a042'); } }
    for (let x = 9; x < 20; x++) put(x, 47, '#3a4a2a'); }],
  ocotillo:[16, 28, (put, seed) => { const r = fgRand(seed);
    for (let k = 0; k < 7; k++) { const a = -0.75 + k * 0.25 + (r() - 0.5) * 0.12, len = 20 + r() * 7;
      for (let s = 0; s < len; s++) { const x = Math.round(8 + Math.sin(a) * s * 0.45), y = Math.round(27 - s); put(x, y, '#5a5040');
        if (s > 3 && fgHash(k * 31 + s, seed) < 0.55) put(x + (s % 2 ? 1 : -1), y, s % 3 ? '#5f8a3a' : '#7aa446'); }   // leafed out after the rain
      const tx = Math.round(8 + Math.sin(a) * len * 0.45), ty = Math.round(27 - len); put(tx, ty, '#ff4a3a'); put(tx, ty + 1, '#d0302a'); } }],
};
const fgPlantCache = new Map();
const fgPlant = (type, seed) => {
  const k = type + ':' + (seed % 6); let c = fgPlantCache.get(k); if (c) return c;
  const [W, H, draw] = FG_PLANTS[type]; c = document.createElement('canvas');
  pixelCanvas(c, W, H, (put) => draw(put, seed % 6 + 1));
  fgPlantCache.set(k, c); return c;
};
// a sprite drawn with put(), outlined, on its own canvas
const fgSprite = (W, H, draw, outline) => { const c = document.createElement('canvas'); pixelCanvas(c, W, H, draw, outline); return c; };

// ---- the skin: desert-night blacks, cream text, the Forge orange; the logo glowing like an ember ----
if (FORGE) appSafe('forge skin', () => {
  document.documentElement.classList.add('skin-forge');
  const acc = (APP.brand && APP.brand.accent) || '#ff5c10';
  const rs = document.documentElement.style;
  [['--bg', '#0e0c12'], ['--surface', '#17141c'], ['--surface-2', '#201c27'], ['--border', '#342d3a'], ['--hairline', '#241f2a'],
    ['--text', '#f4eee6'], ['--text-dim', '#ad9f95']].forEach(([k, v]) => rs.setProperty(k, v));
  document.head.insertAdjacentHTML('beforeend', `<style>
    .skin-forge body, .skin-forge .phone{ background:#0e0c12; color:#f4eee6; }
    .skin-forge .topbar{ background:linear-gradient(rgba(14,12,18,.94), rgba(14,12,18,.62)); }
    .skin-forge .navbar{ background:rgba(12,10,16,.95); border-top:1px solid #241f2a; }
    .skin-forge .vx-rc, .skin-forge .vx-box{ background:#17141c; }
    .skin-forge .topbar .brand img[data-img="ace"]{ height:24px; margin:0; animation:fgEmber 6s ease-in-out infinite; }
    @keyframes fgEmber{ 0%, 100%{ filter:drop-shadow(0 0 3px ${acc}38); } 50%{ filter:drop-shadow(0 0 8px ${acc}80); } }
    @media (prefers-reduced-motion: reduce){ .skin-forge .topbar .brand img[data-img="ace"]{ animation:none; filter:drop-shadow(0 0 5px ${acc}55); } }
  </style>`);
});

// ============ THE NEIGHBORHOOD: A TUCSON FOOTHILLS COMMUNITY AT NIGHT ============
if (FORGE && typeof renderStreet === 'function') appSafe('tucson street', () => {
  if (typeof activeSeasons === 'function') activeSeasons = function(){ return []; };
  // pueblo revival (flat roofs behind a parapet, round viga ends under it, deep-set windows), desert modern (white
  // stucco, walls of glass, wood slats) and Spanish colonial (barrel-tile roofs, arches). Big, running off the screen.
  const vigas = (n, z, from, to) => { const out = []; for (let s = from; s <= to; s += 7) if (s < 10 || s > 30) out.push({ k:'slats', s0:s, s1:s + 1, z0:z, z1:z + 2 }); return out; };
  const arches = (n, z0, z1, from, step, w, rail) => { const out = []; for (let s = from; s + w <= n - 6; s += step) out.push({ k:'win', s0:s, s1:s + w, z0, z1, cols:2, arch:true, rail }); return out; };
  const pueblo = (o) => ({ roof:'flat', Hr:0, tex:'stucco', roofTex:'gravel', doorStyle:'panel', big:true, accent:'#4a2f1c', ...o });
  const modern = (o) => ({ roof:'flat', Hr:0, tex:'stucco', roofTex:'gravel', doorStyle:'bar', big:true, ...o });
  const mission = (o) => ({ roof:'hip', tex:'stucco', roofTex:'barrel', doorStyle:'panel', big:true, columns:true, ...o });
  // (Alston 2026-12-16, from his photos) Santa Fe / pueblo revival: soft stucco, parapets that step and round over
  // the roofline, vigas, canales, dark wood or turquoise window frames, red tile awnings, and on every third house a
  // portal: a covered porch on wood posts. Four colors in turn: cream, white, salmon, light brown.
  // a parapet profile: spans [from, to (fractions of the wall), height, corner radius] above the roof's 4px lip
  const bump = (spans) => (s, n) => { let h = 0; spans.forEach(([a, b, hh, r]) => { const s0 = a * n, s1 = b * n; if (s < s0 || s > s1) return;
    const d = Math.min(s - s0, s1 - s), rr = Math.min(r, hh), cut = d < rr ? rr - Math.sqrt(rr * rr - (rr - d) ** 2) : 0; h = Math.max(h, hh - cut); }); return h > 0.5 ? 4 + Math.round(h) : 0; };
  const win = (s0, s1, z0, z1, cols, more) => ({ k:'win', s0:Math.round(s0), s1:Math.round(s1), z0, z1, cols, ...more });
  const adobe = (o) => ({ roof:'flat', Hr:0, tex:'stucco', roofTex:'gravel', doorStyle:'panel', big:true, accent:'#4a2f1c', ...o });
  const BASES = [
    // cream: the two-story revival, curving parapet, red tile over the big arched window
    adobe({ H:58, A:124, D:84, wall:'#e6d4b2', roofC:'#a89272', trim:'#d2bc98', lip:'#d2bc98', frame:'#3a2a1e', door:'#5a3520', tileC:'#a64a2c',
      parapet:{ front:bump([[0, 0.42, 12, 5], [0.42, 0.64, 5, 7], [0.78, 1, 7, 5]]), side:bump([[0.68, 1, 7, 5]]) },
      tiles:(n, side) => side ? [{ s0:8, s1:Math.round(n * 0.5), z:30, out:6 }] : [{ s0:Math.round(n * 0.6), s1:n - 5, z:34, out:7 }],
      canales:[44, 70],
      front:(n) => [...vigas(n, 50, 36, Math.round(n * 0.4)), win(n - 42, n - 12, 8, 30, 3, { arch:true }), win(38, 50, 10, 28, 1, { arch:true }), win(12, 30, 38, 50, 2)],
      side:(n) => [win(12, 28, 10, 26, 2), win(n - 30, n - 12, 10, 26, 2), win(n - 30, n - 14, 36, 48, 2)] }),
    // white: squared pueblo steps, vigas the whole way, dark wood frames
    adobe({ H:54, A:118, D:80, wall:'#ece6da', roofC:'#9c9284', trim:'#d8d0c2', lip:'#d8d0c2', frame:'#4a3020', door:'#5a3520',
      parapet:{ front:bump([[0, 0.3, 9, 2], [0.3, 0.55, 4, 2], [0.74, 1, 9, 2]]), side:bump([[0, 0.38, 4, 2], [0.7, 1, 9, 2]]) },
      canales:[50, 90],
      front:(n) => [...vigas(n, 47, 4, n - 4), win(n - 34, n - 10, 10, 28, 3), win(38, 56, 10, 28, 2), win(n - 34, n - 10, 34, 44, 3)],
      side:(n) => [...vigas(n, 47, 4, n - 4), win(12, n - 12, 12, 28, 3)] }),
    // salmon: the low adobe with turquoise windows
    adobe({ H:46, A:126, D:82, wall:'#d69a7c', roofC:'#9a7058', trim:'#c08468', lip:'#c08468', frame:'#2f8f8f', door:'#6a4028',
      parapet:{ front:bump([[0.04, 0.5, 3, 8], [0.56, 1, 5, 8]]), side:bump([[0.6, 1, 5, 8]]) },
      canales:[40, 84],
      front:(n) => [...vigas(n, 39, 4, n - 4), win(38, 58, 10, 30, 2), win(n - 40, n - 12, 10, 30, 3)],
      side:(n) => [...vigas(n, 39, 4, n - 4), win(14, 32, 10, 30, 2), win(n - 32, n - 14, 10, 30, 2)] }),
    // light brown: the old pueblo, a tower stepped up in the middle, blue door
    adobe({ H:60, A:116, D:80, wall:'#bc966e', roofC:'#8e6e50', trim:'#a8825c', lip:'#a8825c', frame:'#3e2a1c', door:'#4a74a6',
      parapet:{ front:bump([[0.32, 0.74, 14, 3]]), side:bump([[0.22, 0.6, 14, 3]]) },
      canales:[30, 100],
      front:(n) => [...vigas(n, 40, 4, n - 4), win(40, 54, 10, 28, 2), win(n - 34, n - 12, 10, 28, 2), win(44, 62, 44, 56, 2)],
      side:(n) => [...vigas(n, 40, 4, n - 4), win(12, 28, 10, 28, 2), win(n - 28, n - 12, 10, 28, 2)] }),
  ];
  const portal = (sp, big) => ({ s0:4, s1:big ? 60 : 46, z:Math.min(big ? 44 : 34, sp.H - 12), out:big ? 13 : 11, mid:big ? [32] : [] });
  const names = [];
  for (let i = 0; i < 12; i++) { const b = BASES[i % 4]; ISO_STYLES['fgH' + i] = { ...b, porch:i % 3 === 0 ? portal(b, false) : null }; names.push('fgH' + i); }
  // the bosses: a big cream hacienda with tile and a portal, and a light-brown great house
  ISO_STYLES.fgHacienda = { ...BASES[0], H:86, A:156, D:106,
    front:(n) => [...vigas(n, 78, 40, n - 40), win(n - 50, n - 14, 10, 38, 3, { arch:true }), win(70, 86, 12, 36, 1, { arch:true }), win(14, 34, 56, 74, 2), win(n - 50, n - 14, 54, 72, 3)],
    side:(n) => [win(12, 34, 12, 36, 2), win(n - 36, n - 12, 12, 36, 2), win(12, 34, 54, 72, 2), win(n - 36, n - 12, 54, 72, 2)],
    tiles:(n, side) => side ? [{ s0:8, s1:Math.round(n * 0.55), z:46, out:7 }] : [{ s0:Math.round(n * 0.64), s1:n - 5, z:48, out:8 }] };
  ISO_STYLES.fgHacienda.porch = portal(ISO_STYLES.fgHacienda, true);
  ISO_STYLES.fgGrand = { ...BASES[3], H:84, A:160, D:108, wall:'#c4a07a', trim:'#ae8a64', lip:'#ae8a64',
    front:(n) => [...vigas(n, 64, 4, n - 4), win(40, 60, 12, 36, 2), win(n - 40, n - 12, 12, 36, 3), win(40, 60, 48, 66, 2), win(n - 40, n - 12, 48, 66, 3)],
    side:(n) => [...vigas(n, 64, 4, n - 4), win(12, 34, 12, 36, 2), win(n - 36, n - 12, 12, 36, 2), win(n - 36, n - 12, 48, 66, 2)] };
  ISO_STYLES.fgGrand.porch = portal(ISO_STYLES.fgGrand, true);
  HOUSE_SEQ.splice(0, HOUSE_SEQ.length, ...names);
  BOSS_SEQ.splice(0, BOSS_SEQ.length, 'fgHacienda', 'fgGrand');
  const baseGeom = isoGeom;
  isoGeom = function(style, front, big){
    const sp = ISO_STYLES[style]; if (!sp || !sp.A) return baseGeom.apply(this, arguments);
    const A = sp.A, D = sp.D, U = front === 'L' ? A : D, V = front === 'L' ? D : A;
    const top = sp.H + (sp.Hr || 0) + 30, pad = 16;   // room for parapets above, porches and awnings out front
    const W = U + V + 2 * pad + 1, Hh = Math.ceil((U + V) / 2) + top + 2 * pad, ox = V + pad, oy = top + pad;
    const sm = ISO_DOOR.s0 + ISO_DOOR.w / 2;
    const door = front === 'L' ? { x:sm - V + ox, y:Math.floor((sm + V) / 2) + oy } : { x:U - sm + ox, y:Math.floor((U + sm) / 2) + oy };
    return { style, front, big, A, D, U, V, W, H:Hh, ox, oy, door };
  };
  // teach the house painter arches, barrel tiles, balcony rails and a parapet in the wall's own color (its source,
  // patched; if it ever changes shape, the houses keep plain windows and a gold roof edge)
  try {
    let src = paintIsoHouse.toString();
    const archFn = 'const archOut = (o, s, z, p) => { if (!o.arch) return false; const r = (o.s1 - o.s0) / 2, cs = (o.s0 + o.s1) / 2, zc = o.z1 - r; return z > zc && (s - cs) * (s - cs) + (z - zc) * (z - zc) > (r + p) * (r + p); };\n';
    const extras = `
  // the back parapets, seen from inside, a rim around the whole roof (the same profile as the wall across from each)
  if (sp.parapet) { const pL = frontF === 'L' ? sp.parapet.front : sp.parapet.side, pR = frontF === 'R' ? sp.parapet.front : sp.parapet.side, inC = shadow(sp.wall, 0.18);
    for (let u = 0; u <= U; u++) { const b = Math.max(2, pL(u, U)); for (let z = H + 1; z < H + b; z++) put(u + ox, Math.floor(u / 2) - z + oy, tone(z === H + b - 1 ? light(sp.wall, 0.1) : inC)); }
    for (let v = 0; v <= V; v++) { const b = Math.max(2, pR(v, V)); for (let z = H + 1; z < H + b; z++) put(-v + ox, Math.floor(v / 2) - z + oy, tone(z === H + b - 1 ? light(sp.wall, 0.1) : shadow(inC, 0.1))); } }
  if (sp.parapet) ['L', 'R'].forEach(f => { const fc = face(f), prof = f === frontF ? sp.parapet.front : sp.parapet.side;
    for (let s = 0; s <= fc.len; s++) { const b = prof(s, fc.len); for (let z = H; z < H + b; z++) { const [x, y] = fc.map(s, z); put(x, y, tone(shadow(z === H + b - 1 ? light(sp.wall, 0.1) : wallTex(s, z, sp.wall), fc.shade))); } } });
  if (sp.canales) { const fc = face(frontF); sp.canales.forEach(cs => { if (cs >= fc.len - 2) return; for (let k = 1; k <= 4; k++) { const [x, y] = fc.map(cs, H + 1); put(x + (frontF === 'L' ? -k : k), y + Math.floor(k / 2), tone(k === 4 ? '#3a2418' : '#6a4a30')); } }); }
  if (sp.tiles) [frontF, sideF].forEach(f => { const fc = face(f), sh = fc.shade, dir = f === 'L' ? -1 : 1;
    sp.tiles(fc.len, f !== frontF).forEach(t => { const s1 = Math.min(fc.len - 1, t.s1);
      for (let k = 0; k <= t.out; k++) for (let s = t.s0; s <= s1; s++) { const z = t.z + Math.round((t.out - k) * 0.6), [x, y] = fc.map(s, z), m = Math.floor(s * 1.4) % 3;
        let c = m === 0 ? shadow(sp.tileC, 0.32) : m === 2 ? light(sp.tileC, 0.16) : sp.tileC; if (k === t.out) c = shadow(sp.tileC, 0.45); else if (k % 3 === 0) c = shadow(c, 0.15);
        put(x + dir * k, y + Math.floor(k / 2), tone(shadow(c, sh * 0.6))); }
      for (let s = t.s0 + 2; s < s1; s += 4) { const [x, y] = fc.map(s, t.z - 1); put(x + dir * t.out, y + Math.floor(t.out / 2) + 1, tone('#3a2418')); } }); });
  if (sp.porch) { const P = sp.porch, fc = face(frontF), sh = fc.shade, dir = frontF === 'L' ? -1 : 1;
    const at = (s, z, k) => { const [x, y] = fc.map(s, z); return [x + dir * k, y + Math.floor(k / 2)]; };
    for (let s = P.s0; s <= P.s1; s++) for (let z = 0; z < P.z; z++) { const [x, y] = fc.map(s, z), i = Math.round(y) * W + Math.round(x); if (buf[i]) buf[i] = shadow(buf[i], 0.2); }
    for (let k = 1; k <= P.out; k++) for (let s = P.s0; s <= P.s1; s++) { const [x, y] = at(s, 0, k); put(x, y + 1, tone(shadow((Math.floor(s / 4) + Math.floor(k / 3)) % 2 ? '#8a5a40' : '#7a4e38', sh * 0.5))); }
    for (let k = 0; k <= P.out; k++) for (let s = P.s0 - 1; s <= P.s1 + 1; s++) { const [x, y] = at(s, P.z, k); put(x, y, tone(shadow(k === P.out ? '#4a3020' : s % 4 === 0 ? '#6a4a30' : '#9a7656', sh * 0.4))); }
    for (let s = P.s0 - 1; s <= P.s1 + 1; s++) for (let z = P.z - 3; z < P.z; z++) { const [x, y] = at(s, z, P.out); put(x, y, tone(shadow(z === P.z - 3 ? '#3a2418' : '#5a3a24', sh))); }
    for (let s = P.s0 + 1; s <= P.s1; s += 5) { const [x, y] = at(s, P.z - 1, P.out + 1); put(x, y, tone('#5a3a24')); const [x2, y2] = at(s, P.z - 1, P.out + 2); put(x2, y2, tone('#7a5638')); }
    [P.s0, ...P.mid, P.s1 - 1].forEach(ps => { for (let z = 0; z < P.z - 3; z++) for (let w = 0; w < 2; w++) { const [x, y] = at(ps + w, z, P.out - 1); put(x, y, tone(shadow(w ? '#5a3a24' : '#7a5638', sh))); } }); }
`;
    const reps = [
      ['  // ---- outline ----', extras + '  // ---- outline ----'],
      ["const frame = tone(shadow(sp.trim === GOLD ? '#0e0e10' : sp.trim, sh));", "const frame = tone(shadow(sp.frame || (sp.trim === GOLD ? '#0e0e10' : sp.trim), sh));"],
      ['const opening = (f, o) => {', archFn + '  const opening = (f, o) => {'],
      ['fill(fc, o.s0 - 1, o.s1 + 1, o.z0 - 1, o.z1 + 1, () => frame);', 'fill(fc, o.s0 - 1, o.s1 + 1, o.z0 - 1, o.z1 + 1, (s, z) => archOut(o, s, z, 1.2) ? tone(shadow(wallTex(s, z, sp.wall), sh)) : frame);'],
      ['fill(fc, o.s0, o.s1, o.z0, o.z1, (s, z) => {\n', 'fill(fc, o.s0, o.s1, o.z0, o.z1, (s, z) => {\n      if (archOut(o, s, z, 0.2)) return archOut(o, s, z, 1.2) ? tone(shadow(wallTex(s, z, sp.wall), sh)) : frame;\n'],
      ['fill(fc, o.s0 - 1, o.s1 + 1, o.z0 - 2, o.z0 - 1, () => tone(shadow(GOLD_LO, sh)));',
       'fill(fc, o.s0 - 1, o.s1 + 1, o.z0 - 2, o.z0 - 1, () => tone(shadow(o.arch || sp.lip ? sp.trim : GOLD_LO, sh)));\n    if (o.rail) for (let s = o.s0 - 3; s <= o.s1 + 3; s++) for (let z = o.z0 - 8; z <= o.z0 - 2; z++) if (z === o.z0 - 2 || z === o.z0 - 8 || s % 2 === 0) { const [x, y] = fc.map(s, z); put(x + (fc.shade ? 1 : -1), y + 1, tone(shadow(\'#2a2420\', sh))); }'],
      ["else if (sp.roofTex === 'gravel')",
       "else if (sp.roofTex === 'barrel') { const a = p === '+v' || p === '-v' ? u : v, m = Math.floor(a * 1.4) % 3; if (m === 0) c = shadow(c, 0.32); else if (m === 2) c = light(c, 0.16); if (Math.floor(z * 1.5) % 6 === 0) c = shadow(c, 0.2); }\n    else if (sp.roofTex === 'gravel')"],
      ['(Math.min(u, v, U - u, V - v) < 0.6) ? GOLD_LO : shadow(rc, 0.1)', '(Math.min(u, v, U - u, V - v) < 0.6) ? (sp.lip ? light(sp.lip, 0.12) : GOLD_LO) : (sp.lip ? sp.lip : shadow(rc, 0.1))'],
    ];
    if (reps.every(([a]) => src.split(a).length === 2)) {
      reps.forEach(([a, b]) => { src = src.replace(a, () => b); });
      paintIsoHouse = new Function('return ' + src)();
    } else console.warn('[forge] house painter changed shape: plain windows');
  } catch (e) { console.warn('[forge] house patch', e); }
  STREET_NAMES.splice(0, STREET_NAMES.length, 'Camino del Cielo', 'Calle Saguaro', 'Palo Verde Way', 'Ocotillo Ct', 'Sabino Vista Dr', 'Javelina Trl');

  // the houses at night: every window lit warm, everything else in cool moonlight
  const baseHouse = paintIsoHouse;
  const ph = !!(APP.features && APP.features.placeholders);
  const glowing = (r, g, b) => r > 190 && g > 110 && r - b > 60;
  paintIsoHouse = function(canvas, geo, st){
    baseHouse.call(this, canvas, geo, st ? { ...st, lit:true, dim:ph ? false : st.dim } : st);
    const g = canvas.getContext('2d'), im = g.getImageData(0, 0, canvas.width, canvas.height), d = im.data;
    for (let i = 0; i < d.length; i += 4) { if (!d[i + 3] || glowing(d[i], d[i + 1], d[i + 2])) continue;
      d[i] = d[i] * 0.8 + 2; d[i + 1] = d[i + 1] * 0.74 + 4; d[i + 2] = d[i + 2] * 0.72 + 12; }   // moonlight, light enough that the four colors still read
    g.putImageData(im, 0, 0);
  };
  // luminarias along every roofline: paper bags glowing from the candle inside
  const baseStop = paintStop;
  paintStop = function(s){
    baseStop(s);
    const c = s.canvas, g = c.getContext('2d'), W = c.width, H = c.height, d = g.getImageData(0, 0, W, H).data;
    const top = []; for (let x = 0; x < W; x++) { let y = 0; while (y < H && !d[(y * W + x) * 4 + 3]) y++; top[x] = y; }
    for (let x = 2; x < W - 2; x++) { const y = top[x]; if (y >= H || x % 6 !== 2 || Math.abs(top[x + 1] - y) > 1 || Math.abs(top[x - 1] - y) > 1) continue;
      g.globalAlpha = 0.28; g.fillStyle = '#ffb04a'; g.fillRect(x - 2, y - 4, 6, 6);
      g.globalAlpha = 1; g.fillStyle = '#e6c48e'; g.fillRect(x, y - 2, 2, 3); g.fillStyle = '#ffd27a'; g.fillRect(x, y - 1, 2, 1); }
    s.alpha = g.getImageData(0, 0, W, H).data;
  };

  // the yards: decomposed granite, the tan crushed rock of every Catalina Foothills yard (Alston 2026-12-16, from his
  // photo), pebbled light and dark; walks in flagstone
  const PAIRS = [['#2a3530', '#5e5042'], ['#2f3b35', '#665646'], ['#3a4740', '#5a5444'], ['#212a25', '#54473a'],
    ['#2c2c31', '#6a5d50'], ['#28282d', '#625649'], ['#1d1d21', '#463c34'], ['#b28a45', '#8a7258'], ['#e3bd6e', '#a88c6c'],
    ['#0b0b0d', '#2a2420'], ['#34343a', '#6e6254'], ['#232327', '#4e443a']].map(([s, t]) => [fgHex(s), fgHex(t)]);
  const baseGround = paintGround;
  paintGround = function(){
    baseGround.apply(this, arguments);
    const cv = street.ground, g = cv.getContext('2d'), im = g.getImageData(0, 0, cv.width, cv.height), d = im.data, W = cv.width;
    const yard = street._fgYard = new Uint8Array(cv.width * cv.height);
    // flagstone: irregular sandstone slabs (a jittered grid of cells, nearest wins) with gravel in the joints
    const FLAG = [[138, 114, 86], [124, 102, 78], [150, 124, 94], [112, 92, 70], [132, 100, 80]];
    const flag = (x, y) => { const a = x - street.X0, b = 2 * (y - street.Y0), u = (b + a) / 2, v = (b - a) / 2, cu = Math.floor(u / 7), cv2 = Math.floor(v / 7);
      let d1 = 1e9, d2 = 1e9, id = 0; for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) { const gu = cu + i, gv = cv2 + j, pu = (gu + fgHash(gu, gv * 3 + 11)) * 7, pv = (gv + fgHash(gu * 5 + 2, gv)) * 7, dd = (u - pu) ** 2 + (v - pv) ** 2;
        if (dd < d1) { d2 = d1; d1 = dd; id = gu * 131 + gv; } else if (dd < d2) d2 = dd; }
      if (Math.sqrt(d2) - Math.sqrt(d1) < 0.9) return [58, 48, 40]; const c = FLAG[(fgHash(id, 7) * FLAG.length) | 0], n = (fgHash(x, y + 3) - 0.5) * 10; return [c[0] + n, c[1] + n, c[2] + n]; };
    const FLAGGED = new Set([4, 5, 6, 10, 11]);
    for (let i = 0; i < d.length; i += 4) {
      let best = null, bd = 1e9;
      for (const p of PAIRS) { const s = p[0], dd = Math.abs(d[i] - s[0]) + Math.abs(d[i + 1] - s[1]) + Math.abs(d[i + 2] - s[2]); if (dd < bd) { bd = dd; best = p; } }
      if (bd > 70) continue;
      const [s, t] = best; for (let k = 0; k < 3; k++) d[i + k] = Math.max(0, Math.min(255, t[k] + (d[i + k] - s[k])));
      const bi = PAIRS.indexOf(best);
      if (FLAGGED.has(bi)) { const x = (i / 4) % W, y = (i / 4 / W) | 0, c = flag(x, y); d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; continue; }
      if (bi <= 3) yard[i / 4] = 1;
      // granite and green growth through the yards
      if (best === PAIRS[0] || best === PAIRS[1] || best === PAIRS[3]) { const x = (i / 4) % W, y = (i / 4 / W) | 0, n = fgHash(x, y);
        if (n < 0.1) { d[i] += 22; d[i + 1] += 18; d[i + 2] += 14; } else if (n < 0.19) { d[i] = 112; d[i + 1] = 66; d[i + 2] = 50; } else if (n < 0.23) { d[i] = 132; d[i + 1] = 84; d[i + 2] = 62; } else if (n > 0.88) { d[i] -= 18; d[i + 1] -= 16; d[i + 2] -= 14; } else if (n > 0.85) { d[i] += 10; d[i + 1] -= 4; d[i + 2] -= 8; } }
    }
    g.putImageData(im, 0, 0);
    street._fgYardPx = new Uint8ClampedArray(d);
  };
  // the ponds hold the night sky, a star or two in them
  const basePond = paintPond;
  paintPond = function(canvas){
    basePond.apply(this, arguments);
    const g = canvas.getContext('2d'), im = g.getImageData(0, 0, canvas.width, canvas.height), d = im.data, W = canvas.width;
    for (let i = 0; i < d.length; i += 4) { if (!d[i + 3] || !(d[i + 2] > d[i] + 10 && d[i + 2] >= d[i + 1] - 5)) continue;
      const x = (i / 4) % W, y = (i / 4 / W) | 0, l = (d[i] + d[i + 1] + d[i + 2]) / 765;
      d[i] = 10 + l * 40; d[i + 1] = 20 + l * 50; d[i + 2] = 40 + l * 80;
      if (fgHash(x, y) < 0.025) { d[i] = 210; d[i + 1] = 222; d[i + 2] = 255; } }
    g.putImageData(im, 0, 0);
  };

  // the yard trees: uplit saguaros and palo verdes. Big ones stand in a 64x120 box, foot at (32, 117); the small ones
  // along the desert's edge (data-small) in 36x64
  const TREE = { W:64, H:120, fx:32, fy:117 }, TREE_SM = { W:36, H:64, fx:18, fy:62 };
  window.FG_TREE = TREE;
  paintTree = function(canvas, kind){
    const small = canvas.dataset.small === '1', P = small ? TREE_SM : TREE, k = kind === 2 && !small ? 2 : kind ? 1 : 0;
    canvas.dataset.kind = k;
    if (!canvas.dataset.seed) canvas.dataset.seed = String((Math.random() * 1e6) | 0);
    const seed = +canvas.dataset.seed;
    const g = pixelCanvas(canvas, P.W, P.H, (put) => {
      if (k === 2) fgFanPalm(put, P.fx, P.fy, 104 + seed % 10, seed, true);
      else if (k === 0) fgSaguaro(put, P.fx, P.fy, small ? 40 + seed % 12 : 82 + seed % 24, small ? 5 : 9, seed, !small);
      else fgPaloVerde(put, P.fx, P.fy, small ? 0.62 : 1.05, seed, !small);
    });
    // the uplight: a fixture at the foot and a soft pool of light
    if (!small) { g.globalAlpha = 0.16; g.fillStyle = '#ffc070'; g.fillRect(P.fx - 9, P.fy - 3, 18, 4); g.globalAlpha = 0.3; g.fillRect(P.fx - 4, P.fy - 2, 8, 3); g.globalAlpha = 1; g.fillStyle = '#2a2622'; g.fillRect(P.fx - 5, P.fy - 1, 2, 2); g.fillStyle = '#fff0c8'; g.fillRect(P.fx - 5, P.fy - 2, 2, 1); }
    g.fillStyle = 'rgba(0,0,0,0.35)'; g.fillRect(P.fx - 10, P.fy + 1, 20, 1); g.fillRect(P.fx - 6, P.fy + 2, 12, 1);
  };
  // the street places trees as 28x46 with their foot at (14, 44): stand ours on the same spot, line every walk with
  // them, then plant the yards with the small stuff (prickly pear, agave, aloe, barrel cactus, creosote)
  const baseRender = renderStreet;
  renderStreet = function(){
    baseRender.apply(this, arguments);
    const S = street.S, wrap = $('path-wrap'); if (!wrap) return;
    const place = (c, fx, fy, P) => Object.assign(c.style, { left:Math.round((fx - P.fx) * S) + 'px', top:Math.round((fy - P.fy) * S) + 'px', width:Math.round(P.W * S) + 'px', height:Math.round(P.H * S) + 'px' });
    wrap.querySelectorAll('canvas.st-tree').forEach(c => { place(c, parseFloat(c.style.left) / S + 14, parseFloat(c.style.top) / S + 44, TREE); paintTree(c, +c.dataset.kind); });
    { const kept = []; wrap.querySelectorAll('canvas.st-tree').forEach(c => { const x = parseFloat(c.style.left) / S + TREE.fx, y = parseFloat(c.style.top) / S + TREE.fy;
      if (kept.some(p => Math.abs(p.x - x) < 30 && Math.abs(p.y - y) < 34)) c.remove(); else kept.push({ x, y }); }); }
    wrap.querySelectorAll('.st-garden').forEach(e => e.remove());   // no flower beds in the desert
    const busy = [...wrap.querySelectorAll('.st-pond, .st-bench, .st-fisher, .st-frog, .st-light, .st-prop, canvas.st-tree')].map(e => {
      const x = parseFloat(e.style.left) / S, y = parseFloat(e.style.top) / S, w = parseFloat(e.style.width) / S, h = parseFloat(e.style.height) / S;
      return e.classList.contains('st-tree') ? { x:x + TREE.fx, y:y + TREE.fy, r:22 } : { x:x + w / 2, y:y + h * 0.75, r:Math.max(w, h) * 0.55 + 8 };
    });
    const off = ST_PATH + 14, N = street.stops.length;
    for (let k = 0; k < N - 1; k++) {
      const p = street.verts[k], even = k % 2 === 0, t = k % 2 ? 124 : 58, side = k % 4 < 2 ? 1 : -1;
      const q = even ? { u:p.u + t, v:p.v + side * off } : { u:p.u + side * off, v:p.v + t };
      const s = isoPt(q.u, q.v);
      if (s.x < 8 || s.x > street.WW - 8 || busy.some(o => Math.hypot(o.x - s.x, o.y - s.y) < o.r)) continue;
      const c = document.createElement('canvas'); c.className = 'st-tree'; c.setAttribute('aria-hidden', 'true');
      paintTree(c, k % 3 === 1 ? 2 : k % 2); place(c, s.x, s.y, TREE);   // every third one a tall fan palm c.style.zIndex = objZ(q.u, q.v);
      wrap.appendChild(c); busy.push({ x:s.x, y:s.y, r:22 });
    }
    // desert landscaping over every yard (Alston 2026-12-16: spread out, up against the houses and out in the middle,
    // not bunched along the walks): a jittered grid over the gravel, off the walks and out from under the houses
    wrap.querySelectorAll('.fg-yard').forEach(e => e.remove());
    const mask = street._fgYard, GW = street.ground.width, GH = street.ground.height;
    const now = street.ground.getContext('2d').getImageData(0, 0, GW, GH).data, was = street._fgYardPx;
    const isYard = (x, y) => { x = Math.round(x); y = Math.round(y); if (x < 0 || y < 0 || x >= GW || y >= GH || !mask || !mask[y * GW + x]) return false;
      const i = (y * GW + x) * 4; return now[i] === was[i] && now[i + 1] === was[i + 1] && now[i + 2] === was[i + 2]; };
    const toUV = (x, y) => { const a = x - street.X0, b = 2 * (y - street.Y0); return { u:(b + a) / 2, v:(b - a) / 2 }; };
    const yard = [];
    const TYPES = ['barrelCluster', 'sotol', 'boulder', 'agave', 'organPipe', 'sage', 'prickly', 'boulder', 'ocotilloBig', 'sotol', 'barrel', 'sage', 'aloe', 'boulder', 'pot', 'barrelCluster', 'agave', 'sage'];
    for (let y = 16, row = 0; y < GH - 8; y += 19, row++) for (let x = (row % 2) * 17 + 8; x < street.WW - 6; x += 34) {
      if (fgHash(x * 3 + 7, y * 5 + 1) < 0.35) continue;
      const sx = Math.round(x + (fgHash(x, y) - 0.5) * 14), sy = Math.round(y + (fgHash(y, x) - 0.5) * 8);
      if (![[0, 0], [-7, 0], [7, 0], [0, -4], [0, 4]].every(([a, b]) => isYard(sx + a, sy + b))) continue;
      const q = toUV(sx, sy);
      if (street.stops.some(s => q.u > s.ub - 3 && q.u < s.U + 3 && q.v > s.vb - 3 && q.v < s.V + 3)) continue;
      if (busy.some(o => Math.hypot(o.x - sx, o.y - sy) < o.r)) continue;
      const type = TYPES[(fgHash(sx, sy * 7) * TYPES.length) | 0];
      yard.push({ x:sx, y:sy, z:objZ(q.u, q.v), src:fgPlant(type, (sx * 7 + sy) | 0) });
      busy.push({ x:sx, y:sy, r:type === 'boulder' ? 8 : 12 });
    }
    street.fgYard = yard;
    drawYard();
  };
  // The yard plants are drawn onto one layer per strip of yard between two houses, not a canvas each (Alston
  // 2026-12-16: ~250 little canvases made the page heavy enough that phones killed it, a black screen until the app
  // reloaded it). Each layer sits just above the house behind its strip and below the one in front, the same as the
  // plants did one by one; the rep and the rest of the street's life now always pass in front of the plants of
  // their own strip (they keep to the walks, so it rarely shows). Call it again after changing street.fgYard.
  const drawYard = () => {
    const wrap = $('path-wrap'); if (!wrap) return;
    const S = street.S;
    wrap.querySelectorAll('.fg-yard').forEach(e => e.remove());
    const bands = new Map();
    (street.fgYard || []).forEach(p => { const b = Math.floor(p.z / 10000); if (!bands.has(b)) bands.set(b, []); bands.get(b).push(p); });
    bands.forEach((list, b) => {
      list.sort((p, q) => p.z - q.z || p.x - q.x);
      const x0 = Math.floor(Math.min(...list.map(p => p.x - p.src.width / 2))), x1 = Math.ceil(Math.max(...list.map(p => p.x + p.src.width / 2)));
      const y0 = Math.floor(Math.min(...list.map(p => p.y - p.src.height + 1))), y1 = Math.ceil(Math.max(...list.map(p => p.y + 1)));
      const c = document.createElement('canvas'); c.className = 'fg-yard'; c.setAttribute('aria-hidden', 'true');
      c.width = x1 - x0; c.height = y1 - y0;
      const g = c.getContext('2d'); g.imageSmoothingEnabled = false;
      list.forEach(p => g.drawImage(p.src, Math.round(p.x - p.src.width / 2) - x0, Math.round(p.y - p.src.height + 1) - y0));
      Object.assign(c.style, { position:'absolute', imageRendering:'pixelated', pointerEvents:'none', left:Math.round(x0 * S) + 'px', top:Math.round(y0 * S) + 'px',
        width:Math.round(c.width * S) + 'px', height:Math.round(c.height * S) + 'px', zIndex:b * 10000 + 1000 });
      wrap.appendChild(c);
    });
  };
  street.fgYardDraw = drawYard;
});

// ============ THE SKY: STARS, THE MILKY WAY, THE SANTA CATALINAS ============
// A pixel sky above the street, rising behind the progress card: a deep night sky thick with stars, the Milky Way
// climbing through it from the horizon (its warm core low, a dark dust lane down the middle), the Santa Catalina
// range along the horizon in starlight, and the green foothills below it. A few stars twinkle, and now and then a
// monsoon storm far off behind the range lights up its clouds.
if (FORGE && typeof renderStreet === 'function') appSafe('tucson sky', () => {
  const SKY_H = 112;
  const BANDS = [[0, '#03050b'], [10, '#050813'], [22, '#070c19'], [36, '#09111f'], [50, '#0c1624'], [62, '#0f1d29'], [72, '#13262d'], [80, '#183031']];
  const ridgeAt = (x, W) => {
    // the Catalinas: a long rugged ridge, the high jagged crags right of center, a rounded summit on the left
    const t = x / W;
    const peak = (c, w, h) => h * Math.exp(-(((t - c) / w) ** 2));
    let h = 12 + peak(0.2, 0.12, 14) + peak(0.36, 0.06, 6) + peak(0.56, 0.05, 15) + peak(0.62, 0.035, 22) + peak(0.67, 0.03, 19) + peak(0.75, 0.06, 10) + peak(0.92, 0.08, 9);
    h += (fgNoise(x / 6, 3) - 0.5) * 5 + (fgNoise(x / 2.2, 9) - 0.5) * 2.4 * (0.4 + peak(0.63, 0.1, 1.6));
    return h;
  };
  const paintSky = (c, W) => {
    c.width = W; c.height = SKY_H; const g = c.getContext('2d');
    const im = g.createImageData(W, SKY_H), d = im.data;
    const set = (x, y, col, a) => { if (x < 0 || y < 0 || x >= W || y >= SKY_H) return; const i = (y * W + x) * 4; if (a == null) a = 1;
      d[i] += (col[0] - d[i]) * a; d[i + 1] += (col[1] - d[i + 1]) * a; d[i + 2] += (col[2] - d[i + 2]) * a; d[i + 3] = 255; };
    // the sky's bands, with a dithered seam between each
    const B = BANDS.map(([y, c]) => [y, fgHex(c)]);
    for (let y = 0; y < SKY_H; y++) { let b = 0; while (b + 1 < B.length && B[b + 1][0] <= y) b++;
      for (let x = 0; x < W; x++) { const seam = b + 1 < B.length && B[b + 1][0] - y <= 2 && (x + y) % (B[b + 1][0] - y + 1) === 0; set(x, y, seam ? B[b + 1][1] : B[b][1]); } }
    // the Milky Way: a band of light from low on the right of center up toward the top left
    const x0 = W * 0.5, y0 = SKY_H * 0.66, x1 = W * 0.22, y1 = -10, L = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L, bw = W * 0.085;
    const glowAt = new Float32Array(W * SKY_H);
    for (let y = 0; y < SKY_H; y++) for (let x = 0; x < W; x++) {
      const px = x - x0, py = y - y0, along = (px * ux + py * uy) / L, dd = px * -uy + py * ux;
      if (along < -0.05 || along > 1.1) continue;
      const wide = bw * (1.25 - along * 0.45), core = Math.exp(-((dd / wide) ** 2));
      const cloud = 0.45 + fgFbm(x / 9 + along * 3, y / 9) * 0.9;
      const lane = Math.exp(-(((dd - wide * 0.18 * Math.sin(along * 6 + 1)) / (wide * 0.2)) ** 2)) * (0.5 + fgFbm(x / 5, y / 5 + 7) * 0.7);
      let v = core * cloud * (0.45 + 0.55 * (1 - along)) - lane * core * 0.55;
      v = Math.max(0, v); glowAt[y * W + x] = v;
      const warm = Math.max(0, 1 - along * 1.8) ** 1.3;
      const col = [150 + warm * 80, 165 + warm * 40, 190 - warm * 60];
      set(x, y, col, Math.min(0.8, v * 0.78));
      if (warm > 0.3 && v > 0.55 && fgHash(x, y + 99) < 0.12) set(x, y, [255, 200, 150], 0.35);   // the bright knots near the core
    }
    // the stars: thick everywhere, thicker in the band; a few big ones
    const STAR = [[255, 255, 255], [206, 222, 255], [255, 236, 200], [188, 210, 255]];
    const tw = [];
    for (let y = 0; y < SKY_H; y++) for (let x = 0; x < W; x++) {
      const v = glowAt[y * W + x], n = fgHash(x * 7 + 1, y * 13 + 2);
      if (n > 0.05 + v * 0.16) continue;
      const k = fgHash(x, y * 3), col = STAR[(k * 4) | 0], a = k < 0.15 ? 1 : k < 0.5 ? 0.6 : 0.32;
      set(x, y, col, a);
      if (k < 0.012 && y < SKY_H * 0.7) { [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([p, q]) => set(x + p, y + q, col, 0.35)); }
      if (k < 0.06 && tw.length < 60) tw.push([x, y, col]);
    }
    // the mountains: the far range in haze, then the Catalinas in starlight, rock ribs running down from the crest
    const crest = [], far = [];
    for (let x = 0; x < W; x++) { crest[x] = Math.round(SKY_H - 24 - ridgeAt(x, W) * 1.35); far[x] = Math.round(SKY_H - 30 - 8 * fgNoise(x / 14, 1) - 6 * fgNoise(x / 33 + 4, 2)); }
    const ROCK = [fgHex('#111825'), fgHex('#19222f'), fgHex('#212c3b'), fgHex('#2b3849'), fgHex('#394a5e')];
    for (let x = 0; x < W; x++) {
      for (let y = far[x]; y < SKY_H; y++) set(x, y, [26, 36, 46], y === far[x] ? 0.5 : 0.8);
      for (let y = crest[x]; y < SKY_H; y++) {
        const depth = y - crest[x], slope = (crest[Math.min(W - 1, x + 1)] - crest[Math.max(0, x - 1)]);
        // ribs and gullies: streaks running down and out from the crest
        const rib = fgFbm(x / 3.2 - depth / 5.5, depth / 14);
        let i = rib > 0.62 ? 3 : rib > 0.5 ? 2 : rib > 0.36 ? 1 : 0;
        if (slope > 1 && depth < 6) i = Math.min(4, i + 1);           // faces turned toward the light
        if (depth === 0) i = 4;                                           // the crest caught in starlight
        set(x, y, ROCK[i]);
      }
    }
    // the foothills, green with the monsoon, and saguaros along their tops in silhouette
    const hill = []; for (let x = 0; x < W; x++) hill[x] = Math.round(SKY_H - 9 - 6 * fgNoise(x / 18, 5) - 3 * fgNoise(x / 7, 6));
    for (let x = 0; x < W; x++) for (let y = hill[x]; y < SKY_H; y++) { const n = fgHash(x, y + 40); set(x, y, y === hill[x] ? [40, 58, 42] : n < 0.2 ? [30, 46, 32] : [22, 36, 26]); }
    for (let x = 3; x < W - 3; x++) { if (fgHash(x, 77) > 0.12) continue; const h = 3 + (fgHash(x, 78) * 5 | 0), y = hill[x];
      for (let k = 0; k < h; k++) set(x, y - k, [14, 22, 18]);
      if (h > 4) { const a = fgHash(x, 79) < 0.5 ? -1 : 1; set(x + a, y - 2, [14, 22, 18]); set(x + a, y - 3, [14, 22, 18]); } }
    // homes up in the foothills (Alston 2026-12-15, like the Catalina Foothills): white desert modern and terracotta
    // adobe, stepped up the slope below the range, lights on inside. A few small clusters, tiny with the distance.
    const HOUSE = [[[190, 184, 172], [150, 144, 134]], [[176, 128, 100], [134, 94, 72]], [[200, 192, 178], [160, 152, 140]], [[160, 112, 86], [120, 82, 62]]];
    const LITE = [[255, 214, 130], [255, 186, 96], [255, 232, 180]];
    for (let x = 4; x < W - 10; x++) {
      if (fgHash(x, 501) > 0.09) continue;
      const n = (fgHash(x, 502) * 3 | 0) + 1;                                // a cluster of 1 to 3
      for (let k = 0; k < n; k++) {
        const hx = x + k * (6 + (fgHash(x + k, 503) * 4 | 0)), w = 4 + (fgHash(hx, 504) * 5 | 0), hh = 2 + (fgHash(hx, 505) * 2 | 0);
        if (hx + w >= W) break;
        const base = hill[Math.min(W - 1, hx + (w >> 1))] - 1 - (fgHash(hx, 506) * 9 | 0);   // somewhere up the slope
        if (base - hh < crest[hx] + 3) continue;
        const [lit, side] = HOUSE[(fgHash(hx, 507) * 4) | 0];
        for (let y = base - hh; y <= base; y++) for (let xx = hx; xx < hx + w; xx++) set(xx, y, xx >= hx + w - 1 ? side : lit, 0.9);
        for (let xx = hx; xx < hx + w; xx++) set(xx, base - hh - 1, [70, 62, 56], 0.7);     // the roofline
        for (let xx = hx + 1; xx < hx + w - 1; xx += 2) if (fgHash(xx, base) < 0.7) set(xx, base - (hh > 2 ? 1 : 0), LITE[(fgHash(xx, 9) * 3) | 0]);
        if (fgHash(hx, 508) < 0.5) set(hx + w, base, [255, 200, 120], 0.6);            // a yard light
        // a step of desert scrub around it
        for (let xx = hx - 1; xx <= hx + w; xx++) if (fgHash(xx, 509) < 0.5) set(xx, base + 1, [34, 54, 36]);
      }
      x += 14;
    }
    g.putImageData(im, 0, 0);
    c._fg = { base:g.getImageData(0, 0, W, SKY_H), tw, crest };
  };
  // a star or two dims and brightens; far off, the storm flashes
  if (!reduceMotion) {
    let n = 0;
    setInterval(() => {
      if (document.hidden) return;
      const c = document.querySelector('canvas.fg-sky'); if (!c || !c._fg) return;
      const g = c.getContext('2d'), { tw } = c._fg; n++;
      tw.forEach(([x, y, col], i) => { const on = ((i * 5 + n) % 7) !== 0; g.fillStyle = on ? `rgb(${col.join(',')})` : 'rgba(40,50,70,1)'; g.globalAlpha = on ? (i % 3 ? 0.75 : 1) : 0.8; g.fillRect(x, y, 1, 1); });
      g.globalAlpha = 1;
    }, 520);
    const flash = () => {
      const c = document.querySelector('canvas.fg-sky');
      if (c && c._fg && !document.hidden) {
        const g = c.getContext('2d'), W = c.width, { base, crest } = c._fg, cx = Math.round(W * (fgHash(Date.now() & 1023, 3) < 0.5 ? 0.12 : 0.86)), cy = crest[cx] - 6;
        const lit = (k) => { g.putImageData(base, 0, 0);
          const gr = g.createRadialGradient(cx, cy, 0, cx, cy, 34); gr.addColorStop(0, `rgba(200,190,255,${0.32 * k})`); gr.addColorStop(1, 'rgba(200,190,255,0)');
          g.save(); g.beginPath(); for (let x = 0; x < W; x++) g.rect(x, 0, 1, crest[x]); g.clip(); g.fillStyle = gr; g.fillRect(cx - 34, cy - 34, 68, 68);
          if (k > 0.8) { g.fillStyle = '#efeaff'; let x = cx + 2, y = cy - 18; while (y < cy + 2) { g.fillRect(x, y, 1, 1); y++; if (fgHash(x, y) < 0.4) x += fgHash(y, x) < 0.5 ? -1 : 1; } }
          g.restore(); };
        lit(1); setTimeout(() => lit(0.4), 90); setTimeout(() => lit(0.9), 170); setTimeout(() => { if (c._fg) g.putImageData(c._fg.base, 0, 0); }, 300);
      }
      setTimeout(flash, 9000 + Math.random() * 14000);
    };
    setTimeout(flash, 6000);
  }
  document.head.insertAdjacentHTML('beforeend', `<style>
    .skin-forge #page-courses .stats{ position:relative; z-index:1; }
    .fg-sky{ display:block; width:calc(100% + 40px); margin:-30px -20px 0; image-rendering:pixelated; pointer-events:none; }
    /* the saguaros and the sign stand up in front of the mountains */
    .skin-forge #page-courses .path-wrap{ overflow-x:clip !important; overflow-y:visible !important; background:#16241a; }
    .skin-forge #page-courses .path-wrap::before{ display:none; }
  </style>`);
  const baseRender = renderStreet;
  renderStreet = function(){
    baseRender.apply(this, arguments);
    const wrap = $('path-wrap'); if (!wrap || !street.WW) return;
    let c = wrap.parentElement.querySelector('canvas.fg-sky');
    if (!c) { c = document.createElement('canvas'); c.className = 'fg-sky'; c.setAttribute('aria-hidden', 'true'); wrap.parentElement.insertBefore(c, wrap); }
    paintSky(c, street.WW);
    c.style.height = Math.round(SKY_H * street.S) + 'px';
  };
});

// ============ THE DESERT, THE BEND, AND LIFE IN THE COMMUNITY ============
// The road's shape is Zak's (a long gentle bend off the left side of the screen). Where his bay is, open desert:
// saguaros, palo verdes, creosote, prickly pear, aloe, ocotillo and barrel cactus, green from the monsoon, behind a
// low dry-stacked stone wall, and the neon saguaro sign standing up out of it. A desert shoulder runs along the far
// side of the road, a flagstone sidewalk and a creosote border with luminarias along the near side.
if (FORGE && typeof renderStreet === 'function' && typeof roadV === 'function') appSafe('tucson life', () => {
  const BULBS = ['#ffd27a', '#ffb04a', '#fff1d6', '#ffc368'];
  const hexRGB = fgHex;
  const hash = (a, b) => (((a | 0) * 73856093) ^ ((b | 0) * 19349663)) >>> 0;

  const BEND_R = 130, BEND_A = 50 * Math.PI / 180, SA = Math.sin(BEND_A), CA = Math.cos(BEND_A);
  const geo = () => {
    const vR = roadV(), Cv = vR + BEND_R, s1 = Math.round(street.WW * 0.62) + vR - street.X0, s0 = s1 - BEND_R * BEND_A;
    return { vR, s1, s0, Cu:s1, Cv, Eu:s1 - BEND_R * SA, Ev:Cv - BEND_R * CA };
  };
  const toRoad = (u, v, G) => {
    if (u >= G.s1) return { off:v - G.vR, s:u };
    const du = u - G.Cu, dv = v - G.Cv, phi = Math.atan2(-du, -dv);
    if (phi >= 0 && phi <= BEND_A) return { off:BEND_R - Math.hypot(du, dv), s:G.s1 - BEND_R * phi };
    const eu = u - G.Eu, ev = v - G.Ev;
    return { off:eu * SA + ev * CA, s:G.s0 - (-eu * CA + ev * SA) };
  };
  const roadAt = (s, off, G) => {
    if (s >= G.s1) return { u:s, v:G.vR + off, th:0 };
    if (s <= G.s0) { const d = G.s0 - s; return { u:G.Eu + off * SA - d * CA, v:G.Ev + off * CA + d * SA, th:-BEND_A }; }
    const phi = (G.s1 - s) / BEND_R, rr = BEND_R - off;
    return { u:G.Cu - rr * Math.sin(phi), v:G.Cv - rr * Math.cos(phi), th:-phi };
  };
  const ends = (G) => { let a = G.s0; while (a > G.s0 - 2000) { const p = roadAt(a, 0, G); if (p.u - p.v + street.X0 < -70) break; a -= 4; } return { a, b:(street.WW - street.X0 + G.vR) + 70 }; };
  const RH = ROAD_HALF;
  const SIDEWALK = 8, HEDGE = 4, PROM = 8, WALL = 3;
  const isDesert = (x, y, G) => { const a = x - street.X0, b = 2 * (y - street.Y0), u = (b + a) / 2, v = (b - a) / 2; return toRoad(u, v, G).off < -(RH + PROM + WALL); };

  // ---- a small voxel renderer for anything that drives (cars, golf carts), turned to any heading ----
  const shade = (c, k) => { const [r, g, b] = hexRGB(c), f = (v) => Math.max(0, Math.min(255, Math.round(v * k))); return `rgb(${f(r)},${f(g)},${f(b)})`; };
  const voxCache = new Map();
  const vox = (key, build, th, W, H, OX, OY) => {
    const step = Math.round(((th % (2 * Math.PI)) + 2 * Math.PI) / (2 * Math.PI) * 32) % 32, ck = key + '|' + step;
    let c = voxCache.get(ck); if (c) return c;
    const a = step / 32 * 2 * Math.PI, co = Math.cos(a), si = Math.sin(a), M = build();
    const pts = [];
    M.pts.forEach(([x, y, z, nx, ny, nz, col]) => { const lx = x - M.len / 2, ly = y - M.wid / 2;
      pts.push([lx * co - ly * si, lx * si + ly * co, z, nx * co - ny * si, nx * si + ny * co, nz, col]); });
    pts.sort((p, q) => (p[0] + p[1]) - (q[0] + q[1]) || p[2] - q[2]);
    c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
    g.fillStyle = 'rgba(0,0,0,0.38)';
    for (let x = -1; x <= M.len + 1; x += 0.5) for (let y = -1; y <= M.wid + 1; y += 0.5) { const lx = x - M.len / 2, ly = y - M.wid / 2, u = lx * co - ly * si, v = lx * si + ly * co; g.fillRect(Math.round(u - v + OX + 1), Math.floor((u + v) / 2 + OY + 1), 1, 1); }
    const buf = new Map();
    pts.forEach(([u, v, z, nu, nv, nz, col]) => {
      if (nz < 0.5 && nu < -0.05 && nv < -0.05) return;
      const k = col[0] === '!' ? 1 : (nz > 0.5 ? 1.08 : nu > 0 && nu >= nv ? 0.74 : 0.95) * 0.78;   // a touch darker: it's night
      buf.set(Math.round(u - v + OX) + ',' + Math.floor((u + v) / 2 - z + OY), col[0] === '!' ? col.slice(1) : shade(col, k));
    });
    buf.forEach((col, k) => { const [x, y] = k.split(',').map(Number); g.fillStyle = col; g.fillRect(x, y, 1, 1); });
    const edge = []; buf.forEach((_, k) => { const [x, y] = k.split(',').map(Number); [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([p, q]) => { if (!buf.has((x + p) + ',' + (y + q))) edge.push([x + p, y + q]); }); });
    g.fillStyle = '#0a0a0e'; edge.forEach(([x, y]) => g.fillRect(x, y, 1, 1));
    if (voxCache.size > 400) voxCache.clear();
    voxCache.set(ck, c); return c;
  };
  const model = (len, wid) => {
    const pts = [];
    const add = (x, y, z, nx, ny, nz, col) => pts.push([x, y, z, nx, ny, nz, col]);
    const solid = (x0, x1, y0, y1, zb, zt, col) => {
      for (let x = x0; x <= x1; x += 0.5) for (let y = y0; y <= y1; y += 0.5) {
        const top = typeof zt === 'function' ? zt(x, y) : zt; if (top <= zb) continue;
        add(x, y, top, 0, 0, 1, col(x, y, top, 'top'));
        [[x === x0, -1, 0], [x >= x1 - 0.25, 1, 0], [y === y0, 0, -1], [y >= y1 - 0.25, 0, 1]].forEach(([on, nx, ny]) => { if (on) for (let z = zb; z < top; z += 0.5) add(x, y, z, nx, ny, 0, col(x, y, z, nx ? (nx > 0 ? 'front' : 'back') : 'side')); });
      }
    };
    const wheel = (cx, y, r) => { for (let a = 0; a < 6.3; a += 0.25) for (let rr = 0; rr <= r; rr += 0.5) add(cx + Math.cos(a) * rr, y, r + Math.sin(a) * rr, 0, y > wid / 2 ? 1 : -1, 0, rr < r * 0.45 ? '#9a9aa2' : '#141416'); };
    return { len, wid, pts, add, solid, wheel };
  };
  const CARS = [
    { kind:'super', color:'#d81e2b' }, { kind:'super', color:'#f2c230' }, { kind:'sport', color:'#f4f2ee' }, { kind:'super', color:'#ff5c10' },
    { kind:'sport', color:'#1c1c22' }, { kind:'super', color:'#8fdc2a' }, { kind:'sport', color:'#2a6ad8' }, { kind:'sport', color:'#b9bcc2' },
  ];
  const buildCar = (kind, color) => () => {
    const LEN = 32, WID = 14, m = model(LEN, WID), sup = kind === 'super';
    const dark = shade(color, 0.62), glass = '#1e2a38';
    const cab0 = sup ? 9 : 5, cab1 = sup ? 20 : 17;
    const hood = (x) => x > cab1 ? 4 + (LEN - x) / (LEN - cab1) * (sup ? 2.5 : 3) : x < cab0 ? (sup ? 6.5 : 6) : 7;
    m.solid(0, LEN, 0, WID, 1.5, (x, y) => hood(x) - (y < 1 || y > WID - 1 ? 0.8 : 0), (x, y, z, f) => {
      if (f === 'front' && z > 3 && z < 5 && (y < 4 || y > WID - 4)) return '!#fff6c8';
      if (f === 'back' && z > 3.5 && z < 5.5 && (y < 4 || y > WID - 4)) return '!#ff2a2a';
      if (f !== 'top' && z < 3) return dark;
      if (f === 'top' && sup && x > LEN - 9 && Math.abs(y - WID / 2) < 2.5 && (x * 2 | 0) % 3 === 0) return dark;
      return color; });
    m.solid(cab0, cab1, 2, WID - 2, 6.5, (x) => sup ? 9.5 - Math.max(0, (x - (cab1 - 4)) * 0.5) - Math.max(0, (cab0 + 3 - x) * 0.5) : 10 - Math.max(0, (x - (cab1 - 3)) * 0.6),
      (x, y, z, f) => f === 'top' ? color : z > 7.2 ? glass : color);
    if (sup) m.solid(0, 2, 1, WID - 1, 6, 8, () => dark);
    [5.5, LEN - 6.5].forEach(cx => { m.wheel(cx, -0.2, 3); m.wheel(cx, WID + 0.2, 3); });
    return m;
  };
  const buildCart = (shirt, skin) => () => {
    const LEN = 18, WID = 10, m = model(LEN, WID);
    m.solid(0, LEN, 0, WID, 1.5, (x) => x > 13 ? 5 : x < 4 ? 6 : 4.5, (x, y, z, f) => f !== 'top' && z < 2.5 ? '#bdb8ad' : f === 'front' && z > 3.5 && (y < 3 || y > WID - 3) ? '!#fff6c8' : '#f2f0ea');
    m.solid(5, 9, 1, WID - 1, 4.5, 8, (x, y, z, f) => f === 'top' ? '#c9a27a' : '#a8845e');
    m.solid(9, 12, 2, 5, 4.5, 9, (x, y, z) => z > 8 ? skin : shirt);
    m.solid(9.5, 11.5, 2.5, 4.5, 9, 11, () => skin);
    [[1, 1], [1, WID - 1], [14, 1], [14, WID - 1]].forEach(([x, y]) => m.solid(x, x + 0.5, y, y + 0.5, 5, 14, () => '#2a2a30'));
    m.solid(-1, 15, 0, WID, 14, 15, (x, y, z, f) => (f === 'top' || f === 'side') && ((x * 2 | 0) + (y * 2 | 0)) % 4 === 0 && (x < 0.6 || x > 15.4 || y < 0.6 || y > WID - 0.6) ? '!' + BULBS[((x + y) | 0) % BULBS.length] : f === 'top' ? '#ece4d2' : '#cfc6b2');
    [3.5, 14].forEach(cx => { m.wheel(cx, -0.2, 2); m.wheel(cx, WID + 0.2, 2); });
    return m;
  };

  // ---- the ground: desert, the stone wall, the shoulder, the bending road, the sidewalk and border, the court ----
  const COURT = { a0:34, a1:128, b0:44, b1:88 };
  const courtUV = () => { const p = street.verts[0]; return { u0:p.u + COURT.a0, u1:p.u + COURT.a1, v0:p.v - COURT.b1, v1:p.v - COURT.b0 }; };
  const C = (h) => hexRGB(h);
  const COL = { asph:C('#1f1f25'), asph2:C('#26262c'), dash:C('#c09a40'), edgeL:C('#6a6a72'), curb:C('#6e665c'), curbD:C('#46403a'),
    pav:C('#6d6052'), pav2:C('#665a4d'), pavJ:C('#4e443a'), dg:C('#4a4236'), dg2:C('#544b3e'),
    wall:C('#5a5048'), wall2:C('#4a423b'), wallJ:C('#2e2924'), wallTop:C('#6e6359'),
    hTop:C('#5f7d2e'), hTop2:C('#7a9838'), hSide:C('#3a5428'), hSide2:C('#2c4320'), hShadow:C('#121a10'),
    court:C('#2d6aa6'), court2:C('#2a64a0'), apron:C('#3a5e4c'), line:C('#f2f2ee'), net:C('#1b1f25'), netTop:C('#f4f4f0'), post:C('#2a2a30'),
    d1:C('#18281b'), d2:C('#1d3020'), d3:C('#243a26'), soil:C('#2b2a22'), soil2:C('#33302a'), wash:C('#3e3a30'), wash2:C('#48433a') };
  paintRoad = function(){
    const cv = street.ground; if (!cv) return;
    const g = cv.getContext('2d'), Wc = cv.width, Hc = cv.height, id = g.getImageData(0, 0, Wc, Hc), d = id.data;
    const { X0, Y0, L } = street, G = geo(), N = street.stops.length;
    const set = (x, y, c, a) => { if (x < 0 || y < 0 || x >= Wc || y >= Hc) return; const i = (y * Wc + x) * 4;
      if (a == null || a >= 1) { d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; d[i + 3] = 255; }
      else { d[i] = d[i] + (c[0] - d[i]) * a; d[i + 1] = d[i + 1] + (c[1] - d[i + 1]) * a; d[i + 2] = d[i + 2] + (c[2] - d[i + 2]) * a; } };
    const scr = (u, v) => [Math.round(u - v + X0), Math.floor((u + v) / 2 + Y0)];
    const top = Math.min(Hc, 360);
    for (let y = 0; y < top; y++) for (let x = 0; x < Wc; x++) {
      const a = x - X0, b = 2 * (y - Y0), u = (b + a) / 2, v = (b - a) / 2, { off, s } = toRoad(u, v, G), ao = Math.abs(off), n = hash(x, y);
      if (off < -(RH + PROM + WALL)) {                   // the desert: green growth over the soil, a sandy wash winding through
        const f = fgFbm(x / 11, y / 7), wash = Math.abs(y - (14 + Math.sin(x / 23) * 6 + Math.sin(x / 9) * 2)) < 2.2 + fgNoise(x / 5, 2);
        let c = wash ? (n % 3 ? COL.wash : COL.wash2) : f > 0.62 ? COL.d3 : f > 0.46 ? COL.d2 : f > 0.34 ? COL.d1 : (n % 2 ? COL.soil : COL.soil2);
        if (!wash && n % 13 === 0) c = COL.d3;
        set(x, y, c);
        if (y < 8) set(x, y, [24, 42, 34], (8 - y) / 16);    // a little haze toward the foothills
        continue;
      }
      if (off < -(RH + PROM)) {                          // the low stone wall
        const k = Math.floor(s / 4) + Math.floor(-off);
        set(x, y, off < -(RH + PROM + WALL - 1) ? COL.wallJ : ((Math.round(s) % 4 === 0) ? COL.wallJ : (k % 3 ? COL.wall : COL.wall2)));
        if (off > -(RH + PROM + 1)) set(x, y, COL.wallTop);
        continue;
      }
      if (ao <= RH) {
        if (RH - ao < 1) set(x, y, off > 0 ? COL.curb : COL.curbD);
        else if (ao < 0.6 && ((Math.floor(s) % 12) + 12) % 12 < 6) set(x, y, COL.dash);
        else if (RH - ao < 2) set(x, y, COL.edgeL);
        else set(x, y, n % 9 === 0 ? COL.asph2 : COL.asph);
        continue;
      }
      if (off > 0 && ao <= RH + SIDEWALK) {              // flagstone sidewalk on the near side
        const along = ((s % 6) + 6) % 6, acr = ((ao % 4) + 4) % 4;
        set(x, y, along < 0.6 || acr < 0.5 ? COL.pavJ : (Math.floor(s / 6) + Math.floor(ao / 4)) % 2 ? COL.pav : COL.pav2);
      } else if (off < 0 && ao <= RH + PROM) set(x, y, n % 5 ? COL.dg : COL.dg2);   // a granite shoulder on the far side
    }
    // the court: an apron, the blue court with its lines and kitchen, the net
    const cu = courtUV(), mid = (cu.u0 + cu.u1) / 2, kit = 15;
    for (let u = cu.u0 - 4; u <= cu.u1 + 4; u += 0.5) for (let v = cu.v0 - 4; v <= cu.v1 + 4; v += 0.5) {
      const [x, y] = scr(u, v), inC = u >= cu.u0 && u <= cu.u1 && v >= cu.v0 && v <= cu.v1;
      if (!inC) { set(x, y, COL.apron); continue; }
      const line = u - cu.u0 < 1 || cu.u1 - u < 1 || v - cu.v0 < 1 || cu.v1 - v < 1 || Math.abs(u - mid - kit) < 0.5 || Math.abs(u - mid + kit) < 0.5 || (Math.abs(v - (cu.v0 + cu.v1) / 2) < 0.5 && Math.abs(u - mid) > kit);
      set(x, y, line ? COL.line : (Math.abs(u - mid) < kit ? COL.court2 : COL.court));
    }
    const posts = [[cu.u0 - 4, cu.v0 - 4], [cu.u1 + 4, cu.v0 - 4], [cu.u1 + 4, cu.v1 + 4], [cu.u0 - 4, cu.v1 + 4]];
    const strand = [];
    posts.forEach(([u, v], i) => { const [u2, v2] = posts[(i + 1) % 4]; for (let t = 0; t <= 1.001; t += 0.04) { const [x, y] = scr(u + (u2 - u) * t, v + (v2 - v) * t); strand.push([x, Math.round(y - 16 + Math.sin(t * Math.PI) * 5), (i * 25 + Math.round(t * 25))]); } });
    for (let v = cu.v0 - 1; v <= cu.v1 + 1; v += 0.5) { const [x, y] = scr(mid, v); for (let z = 0; z < 4; z++) set(x, y - z, COL.net, (x + z) % 2 ? 0.85 : 0.55); set(x, y - 4, COL.netTop); }
    [cu.v0 - 1.5, cu.v1 + 1.5].forEach(v => { const [x, y] = scr(mid, v); for (let z = 0; z < 6; z++) set(x, y - z, COL.post); });
    // borders of creosote along the walks and the sidewalk, luminarias set along them
    const lums = [];
    const hedge = (u0, u1, v0, v1, gapFn) => {
      const cols = []; for (let u = u0; u <= u1; u += 0.5) for (let v = v0; v <= v1; v += 0.5) { if (gapFn && gapFn(u, v)) continue; cols.push([u, v]); }
      cols.sort((p, q) => (p[0] + p[1]) - (q[0] + q[1]));
      cols.forEach(([u, v]) => { const [x, y] = scr(u, v), n = hash(u * 2, v * 2), h = 3 + n % 3;   // ragged, not clipped
        set(x + 1, y + 1, COL.hShadow, 0.5);
        for (let z = 0; z < h; z++) set(x, y - z, z < 2 ? COL.hSide2 : COL.hSide);
        set(x, y - h, n % 4 === 0 ? COL.hTop2 : COL.hTop); if (n % 31 === 0) set(x, y - h, [200, 184, 70]); });
      const lu = (u0 + u1) / 2, lv = (v0 + v1) / 2, along = (u1 - u0) > (v1 - v0);
      for (let t = along ? u0 + 3 : v0 + 3; t <= (along ? u1 : v1) - 3; t += 9) {
        const u = along ? t : lu, v = along ? lv : t; if (gapFn && gapFn(u, v)) continue; lums.push(scr(u, v)); }
    };
    const w = ST_PATH;
    for (let k = -1; k < N - 1; k++) {
      const p = street.verts[k], even = (k & 1) === 0, A0 = 20, A1 = L - 20;
      [[w + 2, w + 5], [-(w + 5), -(w + 2)]].forEach(([c0, c1]) => {
        if (even) hedge(p.u + A0, p.u + A1, p.v + c0, p.v + c1); else hedge(p.u + c0, p.u + c1, p.v + A0, p.v + A1);
      });
    }
    const g0 = street.verts[-1].u;
    for (let s = Math.max(G.s1, ends(G).a); s < ends(G).b; s += 30) {
      const s2 = Math.min(s + 30, ends(G).b);
      hedge(s, s2, G.vR + RH + SIDEWALK, G.vR + RH + SIDEWALK + HEDGE, (u) => u > g0 - w - 6 && u < g0 + 60);
    }
    for (let t = ends(G).a; t < G.s1; t += 3) { const p = roadAt(t, RH + SIDEWALK + 2, G); hedge(p.u - 1.5, p.u + 1.5, p.v - 1.5, p.v + 1.5); }
    hedge(cu.u0 - 8, cu.u1 + 8, cu.v1 + 5, cu.v1 + 8, (u) => Math.abs(u - mid) < 6);
    // luminarias on top of the walls along the road, too
    for (let s = ends(G).a + 4; s < ends(G).b; s += 11) { const p = roadAt(s, -(RH + PROM + 1.5), G); lums.push(scr(p.u, p.v).map((v, i) => i ? v - 2 : v)); }
    g.putImageData(id, 0, 0);
    // the luminarias: a soft pool of candlelight, the bag, its glow
    lums.forEach(([x, y]) => { g.globalAlpha = 0.14; g.fillStyle = '#ffb04a'; g.fillRect(x - 4, y - 5, 9, 7); g.globalAlpha = 0.3; g.fillRect(x - 2, y - 4, 5, 4);
      g.globalAlpha = 1; g.fillStyle = '#d8b680'; g.fillRect(x - 1, y - 6, 2, 3); g.fillStyle = '#ffd88a'; g.fillRect(x - 1, y - 5, 2, 1); });
    strand.forEach(([x, y, k]) => { const c = BULBS[k % BULBS.length]; if (k % 2) { g.fillStyle = c; g.globalAlpha = 0.35; g.fillRect(x - 1, y - 1, 3, 3); g.globalAlpha = 1; g.fillRect(x, y, 1, 1); } else { g.fillStyle = 'rgba(30,26,30,.7)'; g.fillRect(x, y, 1, 1); } });
    g.globalAlpha = 1;
    posts.forEach(([u, v]) => { const [x, y] = scr(u, v); g.fillStyle = '#26262c'; g.fillRect(x, y - 17, 1, 17); g.fillStyle = '#fff1d6'; g.fillRect(x, y - 18, 1, 1); });
  };

  // ---- the drop-off follows the bend: the manager rolls up in a black supercar ----
  const MGR = buildCar('super', '#1c1c22');
  const CAR_W = 72, CAR_H = 58, CAR_OX = 36, CAR_OY = 38, CK = 1.3;
  const placeCar = (el, key, build, s, dir, G) => {
    const p = roadAt(s, dir > 0 ? RH / 2 : -RH / 2, G), th = p.th + (dir > 0 ? 0 : Math.PI);
    const src = vox(key, build, th, CAR_W, CAR_H, CAR_OX, CAR_OY), S = street.S, q = isoPt(p.u, p.v);
    if (el.width !== CAR_W) { el.width = CAR_W; el.height = CAR_H; }
    const g = el.getContext('2d'); g.clearRect(0, 0, CAR_W, CAR_H); g.drawImage(src, 0, 0);
    el.style.width = Math.round(CAR_W * CK * S) + 'px'; el.style.height = Math.round(CAR_H * CK * S) + 'px';
    el.style.transform = `translate(${Math.round((q.x - CAR_OX * CK) * S)}px, ${Math.round((q.y - CAR_OY * CK) * S)}px)`;
    el.style.zIndex = objZ(p.u, p.v) + 2;
  };
  driveCar = function(car, from, to, ms, ease){
    return new Promise(resolve => {
      const G = geo(), t0 = performance.now();
      const tick = (now) => {
        if (!document.contains(car)) { resolve(); return; }
        const f = Math.min(1, (now - t0) / ms), s = from + (to - from) * ease(f);
        placeCar(car, 'mgr', MGR, s, 1, G);
        if (f < 1) requestAnimationFrame(tick); else resolve();
      };
      requestAnimationFrame(tick);
    });
  };

  // ---- sprites placed in the world ----
  document.head.insertAdjacentHTML('beforeend', `<style>
    .fg-w{ position:absolute; left:0; top:0; image-rendering:pixelated; pointer-events:none; }
    .fg-ball{ position:absolute; width:calc(var(--S) * 2px); height:calc(var(--S) * 2px); background:#e6f24a; border-radius:1px; box-shadow:0 0 0 calc(var(--S) * .5px) #1a1a10; pointer-events:none; }
  </style>`);
  const mk = (wrap, cls) => { const c = document.createElement('canvas'); c.className = 'fg-w ' + (cls || ''); c.setAttribute('aria-hidden', 'true'); wrap.appendChild(c); return c; };
  const at = (el, x, y, w, h, z) => { const S = street.S; Object.assign(el.style, { transform:`translate(${Math.round(x * S)}px, ${Math.round(y * S)}px)`, width:Math.round(w * S) + 'px', height:Math.round(h * S) + 'px' }); if (z != null) el.style.zIndex = z; };
  const toUV = (x, y) => { const a = x - street.X0, b = 2 * (y - street.Y0); return { u:(b + a) / 2, v:(b - a) / 2 }; };
  const OUTL = (c) => { const g = c.getContext('2d'), W = c.width, H = c.height, im = g.getImageData(0, 0, W, H), dd = im.data, A = (x, y) => x >= 0 && y >= 0 && x < W && y < H && dd[(y * W + x) * 4 + 3] > 200;
    const e = []; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (!A(x, y) && (A(x - 1, y) || A(x + 1, y) || A(x, y - 1) || A(x, y + 1))) e.push([x, y]);
    g.fillStyle = '#0a0a0e'; e.forEach(([x, y]) => g.fillRect(x, y, 1, 1)); };
  const R = (g, x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x, y, w, h); };

  // ---- the neon saguaro: a green neon cactus over a red marquee, bulbs chasing up its right edge, on a tall pole ----
  // Painted at 3x the street's pixels so the tubes read thin. Units below are street pixels.
  const SG = { W:44, H:104, K:3 };
  const FONT = { M:['10001', '11011', '10101', '10001', '10001'], I:['111', '010', '010', '010', '111'], R:['1110', '1001', '1110', '1010', '1001'], A:['0110', '1001', '1111', '1001', '1001'],
    C:['0111', '1000', '1000', '1000', '0111'], L:['1000', '1000', '1000', '1000', '1111'], E:['1111', '1000', '1110', '1000', '1111'], ' ':['00', '00', '00', '00', '00'] };
  const SIGN_TEXT = 'MIRACLE MILE';
  // the cactus as rounded boxes (x0, y0, x1, y1, radius) in street px
  const CAC = [[14, 6, 27, 56, 6.5], [3, 16, 12, 42, 4.5], [3, 34, 16, 42, 4], [29, 26, 37, 44, 4], [24, 37, 37, 45, 4]];
  const inBox = (x, y, [x0, y0, x1, y1, r]) => { const cx = Math.max(x0 + r, Math.min(x1 - r, x)), cy = Math.max(y0 + r, Math.min(y1 - r, y)); return (x - cx) ** 2 + (y - cy) ** 2 <= r * r; };
  const inCactus = (x, y) => CAC.some(b => inBox(x, y, b));
  let signBase = null;
  const buildSign = () => {
    const K = SG.K, W = SG.W * K, H = SG.H * K;
    const body = document.createElement('canvas'); body.width = W; body.height = H; const b = body.getContext('2d');
    const tubes = document.createElement('canvas'); tubes.width = W; tubes.height = H; const t = tubes.getContext('2d');
    // the pole, lit from above by the marquee
    for (let y = 58 * K; y < H; y++) { const lit = Math.max(0, 1 - (y - 58 * K) / (30 * K));
      R(b, 18 * K, y, 2 * K, 1, fgMix('#4a4f57', '#8a6a5a', lit * 0.5)); R(b, 20 * K, y, 3 * K, 1, fgMix('#3a3e45', '#6a4a44', lit * 0.5)); R(b, 23 * K, y, 2 * K, 1, '#262a30'); }
    // the cactus body: a dark green panel behind the tubes, a lighter edge on its right where the bulbs run
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const X = x / K, Y = y / K; if (!inCactus(X, Y)) continue;
      const edge = !inCactus(X + 1.2, Y); R(b, x, y, 1, 1, edge ? '#3a2a1a' : '#0c2412'); }
    // the tubes: the outline inset a little, and the ribs down the trunk and arms
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const X = x / K, Y = y / K; if (!inCactus(X, Y)) continue;
      const nearEdge = !inCactus(X + 1, Y) || !inCactus(X - 1, Y) || !inCactus(X, Y - 1) || !inCactus(X, Y + 1);
      const deep = !inCactus(X + 1.6, Y) || !inCactus(X - 1.6, Y) || !inCactus(X, Y - 1.6) || !inCactus(X, Y + 1.6);
      const rib = (X > 14 && X < 27 && Y > 10 && Y < 54 && [17.5, 20.5, 23.5].some(r => Math.abs(X - r) < 0.4)) ||
        (X > 3 && X < 12 && Y > 19 && Y < 38 && Math.abs(X - 7.5) < 0.4) || (X > 29 && X < 37 && Y > 29 && Y < 40 && Math.abs(X - 33) < 0.4);
      if ((deep && !nearEdge) || rib) R(t, x, y, 1, 1, '#b8ff9a'); }
    // the marquee: a cream frame, the red panel, the letters in orange neon
    R(b, 1 * K, 56 * K, 42 * K, 13 * K, '#7b7f84'); R(b, 1 * K, 56 * K, 42 * K, 1 * K, '#a3a7ab'); R(b, 2 * K, 57 * K, 40 * K, 11 * K, '#5a1014'); R(b, 2 * K, 67 * K, 40 * K, 1 * K, '#3a0a0e');
    R(b, 0, 69 * K, 44 * K, 2 * K, '#5d6168');
    const chars = SIGN_TEXT.split(''), cw = chars.reduce((s, ch) => s + (FONT[ch] || FONT[' '])[0].length + 1, -1), px = 2, x0 = Math.round((W - cw * px) / 2), y0 = 60 * K;
    let cx = x0; chars.forEach(ch => { const f = FONT[ch] || FONT[' ']; f.forEach((row, ry) => row.split('').forEach((v, rx) => { if (v === '1') R(t, cx + rx * px, y0 + ry * px, px, px, '#ffe2a0'); })); cx += (f[0].length + 1) * px; });
    // put it together: the body, then the tubes twice, once blurred into a glow
    const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
    g.drawImage(body, 0, 0);
    const tint = (col, src) => { const k = document.createElement('canvas'); k.width = W; k.height = H; const kg = k.getContext('2d'); kg.drawImage(src, 0, 0); kg.globalCompositeOperation = 'source-in'; kg.fillStyle = col; kg.fillRect(0, 0, W, H); return k; };
    const green = document.createElement('canvas'); green.width = W; green.height = H; green.getContext('2d').drawImage(tubes, 0, 0, W, 56 * K, 0, 0, W, 56 * K);
    const orange = document.createElement('canvas'); orange.width = W; orange.height = H; orange.getContext('2d').drawImage(tubes, 0, 56 * K, W, H - 56 * K, 0, 56 * K, W, H - 56 * K);
    [[green, '#3cff3a', '#d6ffc4'], [orange, '#ff8a1a', '#fff0c8']].forEach(([src, glow, core]) => {
      g.save(); g.shadowColor = glow; g.shadowBlur = 10; g.drawImage(tint(glow, src), 0, 0); g.shadowBlur = 4; g.drawImage(tint(glow, src), 0, 0); g.restore();
      g.drawImage(tint(core, src), 0, 0);
    });
    // the bulbs' spots up the right edge of the trunk and the right arm
    const bulbs = [];
    for (let y = 9; y < 55; y += 2.2) { const x = [...Array(30)].map((_, i) => 40 - i * 0.5).find(X => inCactus(X, y)); if (x != null) bulbs.push([x + 0.3, y]); }
    for (let x = 30; x < 37; x += 2.2) bulbs.push([x, 25.6]);
    return { c, bulbs };
  };
  const paintSign = (el, tick, flick) => {
    if (!signBase) signBase = buildSign();
    const K = SG.K, W = SG.W * K, H = SG.H * K;
    if (el.width !== W) { el.width = W; el.height = H; }
    const g = el.getContext('2d'); g.clearRect(0, 0, W, H); g.globalAlpha = flick ? 0.72 : 1; g.drawImage(signBase.c, 0, 0); g.globalAlpha = 1;
    signBase.bulbs.forEach(([x, y], i) => { const on = (i + tick) % 3 !== 0;
      g.fillStyle = on ? 'rgba(255,190,90,.35)' : 'rgba(0,0,0,0)'; g.fillRect(Math.round(x * K) - 2, Math.round(y * K) - 2, 6, 6);
      g.fillStyle = on ? '#ffe7a8' : '#6a4a2a'; g.fillRect(Math.round(x * K), Math.round(y * K), 2, 2); });
  };

  // ---- the motel under the sign (Alston 2026-12-15): a one-story adobe motor court. An office with a red neon MOTEL
  // board on its roof, a row of rooms behind a covered portal on wood posts, vigas under the parapet, turquoise doors,
  // a lamp at each door and most rooms lit, a classic car parked on the gravel out front ----
  let motelCache = null;
  const paintMotel = () => {
    if (motelCache) return motelCache;
    const W = 64, H = 30, c = document.createElement('canvas'), T = 8;           // T: rows above the roof for the board
    const g = pixelCanvas(c, W, H, (put) => {
      const WALL = '#8f6a52', WALL2 = '#7f5d47', SH = '#5c4434', SIDE = '#6a4e3c', VIGA = '#3a2618';
      const rect = (x0, y0, x1, y1, col) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) put(x, y, typeof col === 'function' ? col(x, y) : col); };
      const stucco = (x, y) => fgHash(x, y + 7) < 0.1 ? WALL2 : WALL;
      // the office: taller, on the left
      rect(0, T + 2, 16, H - 4, stucco); rect(1, T + 1, 15, T + 1, stucco); rect(3, T, 13, T, stucco);
      for (let x = 2; x < 16; x += 4) put(x, T + 4, VIGA);
      rect(3, T + 8, 10, T + 13, (x, y) => y === T + 8 || x === 3 || x === 10 ? '#4a3020' : (x + y) % 5 ? '#ffd27a' : '#ffbf5e');   // the lit lobby window
      rect(12, T + 10, 14, H - 4, '#2f7f84');
      // the rooms
      rect(17, T + 7, W - 3, H - 4, stucco);
      for (let x = 17; x < W - 2; x++) { const step = Math.floor((x - 17) / 15) % 2; put(x, T + 6 - step, stucco); if (step) put(x, T + 6, stucco); }
      for (let x = 19; x < W - 3; x += 4) put(x, T + 8, VIGA);
      rect(W - 3, T + 8, W - 1, H - 4, SIDE);                                    // the end wall, turned away
      // the portal: a beam on posts, the wall in its shade
      rect(17, T + 11, W - 3, H - 4, (x, y) => fgHash(x, y) < 0.1 ? SH : '#664c3a');
      rect(17, T + 10, W - 2, T + 11, '#4a3020');
      for (let x = 18; x < W - 2; x += 8) rect(x, T + 12, x, H - 4, '#5a3a26');
      // the rooms' doors and windows, most lit
      for (let k = 0, x = 20; x + 6 < W - 3; x += 8, k++) {
        rect(x, T + 14, x + 1, H - 4, '#2f7f84'); put(x + 1, T + 18, '#c9a24a');
        const on = (k * 5 + 3) % 7 !== 0;
        rect(x + 3, T + 14, x + 5, T + 16, on ? '#ffcf7a' : '#2a2a30'); if (on) put(x + 4, T + 14, '#ffe6b0');
        put(x + 2, T + 13, '#fff0c8');                                            // the door lamp
      }
      // the gravel lot, and a classic car in turquoise and white
      rect(0, H - 3, W - 1, H - 1, (x, y) => fgHash(x, y + 3) < 0.25 ? '#4a4438' : '#3a352c');
      rect(34, H - 6, 45, H - 4, '#3fa8a8'); rect(36, H - 8, 42, H - 7, '#e8e4da'); rect(37, H - 7, 41, H - 7, '#1e2a38');
      put(45, H - 5, '#fff6c8'); put(34, H - 5, '#ff3a2a'); put(36, H - 3, '#141416'); put(43, H - 3, '#141416');
      // the board on its post
      rect(W - 12, T - 1, W - 12, T + 6, '#5d6168'); rect(W - 23, 0, W - 1, T - 2, '#2a0a0e');   // the board on the right end (Alston 2026-12-16)
    });
    // MOTEL in red neon on the board
    const F = { M:['10001', '11011', '10101', '10001', '10001'], O:['111', '101', '101', '101', '111'], T:['111', '010', '010', '010', '010'], E:['111', '100', '110', '100', '111'], L:['100', '100', '100', '100', '111'] };
    const tubes = [];
    let tx = W - 22; 'MOTEL'.split('').forEach((ch) => { F[ch].forEach((row, y) => row.split('').forEach((v, x) => { if (v === '1') tubes.push([tx + x, 1 + y]); })); tx += F[ch][0].length + 1; });
    g.save(); g.shadowColor = '#ff3050'; g.shadowBlur = 4; g.fillStyle = '#ff5a6a'; tubes.forEach(([x, y]) => g.fillRect(x, y, 1, 1)); g.restore();
    g.fillStyle = '#ffd0d6'; tubes.forEach(([x, y]) => g.fillRect(x, y, 1, 1));
    // the lamps' and windows' light spilling out under the portal and onto the lot
    g.globalAlpha = 0.16; g.fillStyle = '#ffb04a'; for (let x = 20; x < 60; x += 8) g.fillRect(x - 1, 22, 8, 6); g.fillRect(2, 24, 12, 4); g.globalAlpha = 1;
    motelCache = c; return c;
  };

  // the javelinas: a sow and her two piglets, trotting and rooting by the pond. Collared peccaries: bristly
  // grey-black, a pale collar, a pig's snout
  const paintJavelina = (c, small, step, root) => { const W = small ? 12 : 18, H = small ? 9 : 12; c.width = W; c.height = H; const g = c.getContext('2d');
    const B = '#3c3632', D = '#26221f', Lt = '#5a524a', col = '#9a9288';
    if (small) { R(g, 2, 3, 7, 4, '#5a4a3e'); R(g, 2, 3, 7, 1, '#6e5c4c'); R(g, 8, 4 + (root ? 1 : 0), 3, 2, '#5a4a3e'); R(g, 10, 5 + (root ? 1 : 0), 1, 1, '#2a201a'); R(g, 9, 4, 1, 1, '#120c10');
      [[3, 7], [7, 7]].forEach(([x, y], i) => R(g, x + ((step + i) % 2), y, 1, 2, D)); }
    else { R(g, 2, 3, 11, 6, B); R(g, 3, 2, 8, 1, Lt); for (let x = 3; x < 12; x += 2) R(g, x, 2, 1, 1, D);   // the bristly back
      R(g, 10, 4, 1, 4, col);                                            // the collar
      R(g, 11, 4 + (root ? 2 : 0), 5, 4, B); R(g, 15, 6 + (root ? 2 : 0), 2, 2, '#5a4a44'); R(g, 16, 7 + (root ? 2 : 0), 1, 1, '#1a1210');
      R(g, 13, 5 + (root ? 2 : 0), 1, 1, '#120c10'); R(g, 12, 3 + (root ? 2 : 0), 1, 1, D);
      [[3, 9], [5, 9], [9, 9], [11, 9]].forEach(([x, y], i) => R(g, x + ((step + i) % 2 ? 1 : 0), y, 1, 3, D)); }
    OUTL(c); g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(2, H - 1, W - 4, 1);
  };

  // the golfer and the pickleball players (Zak's gear is drawn in every company's app)
  const GOLFER = { skin:1, eyes:0, eyeStyle:'dot', hair:'short', hairColor:2, face:'none', top:'zkpolo', hat:'cap', pants:'slacks', shoes:'loafers', extra:'none', ride:'none' };
  const CLUB = [[[20, 33], [28, 49]], [[20, 33], [9, 40]], [[20, 31], [8, 18]], [[20, 33], [27, 49]], [[20, 31], [30, 16]]];
  const paintGolfer = (c, f, ballX) => { c.width = 64; c.height = 56; const g = c.getContext('2d');
    R(g, 8, 50, 34, 4, '#2f6a3a'); R(g, 8, 50, 34, 1, '#3f8a4a');
    R(g, 44, 46, 7, 7, '#2a2a30'); R(g, 45, 45, 5, 1, '#f4f4f0'); R(g, 46, 44, 2, 1, '#f4f4f0');
    if (f < 3) R(g, 28, 49, 2, 1, '#ffffff');
    g.drawImage(spriteCanvas(GOLFER, 'side-0', 'happy'), 2, 2);
    const [[x0, y0], [x1, y1]] = CLUB[f];
    const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0));
    for (let i = 0; i <= n; i++) R(g, Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n), 1, 1, i > n - 2 ? '#d9dce0' : '#8d9298');
    R(g, x0 - 1, y0 - 1, 3, 3, '#e0b088');
    if (ballX != null) R(g, Math.round(ballX), Math.round(48 - Math.sin(Math.min(1, ballX / 64) * Math.PI) * 30), 1, 1, '#ffffff');
  };
  const PB = [
    { skin:3, eyes:0, eyeStyle:'dot', hair:'buzz', hairColor:0, face:'none', top:'zksand', hat:'none', pants:'zkgrey', shoes:'sneaker', extra:'none', ride:'none', paddle:'#ff5c10' },
    { skin:0, eyes:1, eyeStyle:'dot', hair:'short', hairColor:5, face:'none', top:'zkpolo', hat:'cap', pants:'slacks', shoes:'sneaker', extra:'zkjackets', ride:'none', paddle:'#2a7ad8' },
  ];
  const paintPlayer = (c, look, swing) => { c.width = 44; c.height = 54; const g = c.getContext('2d');
    const { paddle, ...L } = look;
    g.drawImage(spriteCanvas(L, swing ? 'attack' : 'down-0', 'happy'), 2, 2);
    if (swing) { R(g, 37, 17, 5, 6, paddle); R(g, 37, 17, 5, 1, '#f4f4f0'); R(g, 36, 22, 2, 2, '#2a2a30'); }
    else { R(g, 30, 29, 5, 6, paddle); R(g, 30, 29, 5, 1, '#f4f4f0'); R(g, 29, 34, 2, 2, '#2a2a30'); }
  };
  const SK = 4, SW = 40, SH = 60;
  const paintNoSolicit = (cv) => { cv.width = SW * SK; cv.height = SH * SK; const g = cv.getContext('2d');
    const P = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x * SK, y * SK, w * SK, h * SK); };
    P(16, SH - 2, 9, 2, 'rgba(0,0,0,.22)');
    P(19, 12, 2, SH - 13, '#7a7e85'); P(19, 12, 1, SH - 13, '#9a9ca1');
    P(4, 4, 32, 21, '#5a0b10'); P(5, 5, 30, 19, '#d8d4cc'); P(6, 6, 28, 17, '#a81a22'); P(7, 7, 26, 15, '#d8d4cc');
    g.fillStyle = '#a81a22'; g.textAlign = 'center'; g.textBaseline = 'alphabetic';
    g.font = `800 ${7 * SK}px 'Barlow', 'Arial Narrow', sans-serif`; g.fillText('NO', 20 * SK, 14.5 * SK);
    g.font = `800 ${4.4 * SK}px 'Barlow', 'Arial Narrow', sans-serif`; g.fillText('SOLICITING', 20 * SK, 20 * SK);
  };

  // ---- everything that moves, started fresh with each street ----
  let timers = [];
  const every = (fn, ms) => { const id = setInterval(() => { if (document.hidden || !street.ground || !document.contains(street.ground)) return; fn(); }, ms); timers.push(id); };
  const baseRender = renderStreet;
  renderStreet = function(){
    baseRender.apply(this, arguments);
    timers.forEach(clearInterval); timers = [];
    const wrap = $('path-wrap'); if (!wrap || !street.ground) return;
    wrap.querySelectorAll('.fg-w, .fg-ball').forEach(e => e.remove());
    const S = street.S, G = geo(), E = ends(G), N = street.stops.length, WW = street.WW;
    const TF = window.FG_TREE;
    const treeFoot = (t) => toUV((parseFloat(t.style.left) / S) + TF.fx, (parseFloat(t.style.top) / S) + TF.fy);
    const clearTrees = (fn) => wrap.querySelectorAll('canvas.st-tree').forEach(t => { const q = treeFoot(t); if (fn(q.u, q.v)) t.style.display = 'none'; });

    // ---- the open desert between the mountains and the neighborhood ----
    const edge = []; let maxEdge = 0;
    for (let x = 0; x < WW; x++) { let y = 0; while (y < 220 && isDesert(x, y, G)) y++; edge[x] = y; maxEdge = Math.max(maxEdge, y); }
    const signX = Math.round(WW * 0.24), signFoot = Math.max(10, Math.round(edge[signX] * 0.55));
    const UP = 96;                                         // room above the street for what stands up in front of the mountains
    const back = mk(wrap), front = mk(wrap), sign = mk(wrap);
    [back, front].forEach(c => { c.width = WW; c.height = maxEdge + UP; });
    at(back, 0, -UP, WW, maxEdge + UP, 5); at(front, 0, -UP, WW, maxEdge + UP, 7);
    const bg = back.getContext('2d'), fg = front.getContext('2d');
    // the sign's green light on the ground around it
    { const gr = bg.createRadialGradient(signX, signFoot + UP, 0, signX, signFoot + UP, 30); gr.addColorStop(0, 'rgba(90,255,110,.2)'); gr.addColorStop(1, 'rgba(90,255,110,0)'); bg.fillStyle = gr; bg.fillRect(signX - 30, signFoot + UP - 20, 60, 40); }
    // scatter the plants, far ones small, near ones big, none on top of the sign's pole
    // (Alston 2026-12-15: packed thick, little ground showing, and every plant kept back off the road: nothing past
    // BACK street px above the stone wall)
    const rnd = fgRand(WW * 7 + maxEdge), plants = [], BACK = 6;
    // a carpet of bushes over the whole band, rows a few px apart, jittered so it doesn't read as a grid
    for (let y = 3, row = 0; y < maxEdge; y += 6, row++) for (let x = (row % 2) * 7 - 4; x < WW + 6; x += 14) {
      const px = Math.round(x + (rnd() - 0.5) * 6), py = Math.round(y + (rnd() - 0.5) * 3), e = edge[Math.max(0, Math.min(WW - 1, px))];
      if (py > e - BACK || py < 2 || rnd() < 0.25) continue;                // a few gaps, so some ground shows
      if (Math.abs(px - signX) < 6 && Math.abs(py - signFoot) < 4) continue;
      const roll = rnd();
      plants.push({ x:px, y:py, depth:py / Math.max(30, maxEdge), type:roll < 0.62 ? 'creosote' : roll < 0.78 ? 'prickly' : roll < 0.88 ? 'aloe' : roll < 0.95 ? 'agave' : 'barrel', seed:(rnd() * 1e6) | 0 });
    }
    // and standing up out of it: saguaros, palo verdes, ocotillo
    const count = Math.round(WW * maxEdge / 300);
    for (let i = 0, left = count; i < count * 3 && left > 0; i++) {
      const x = Math.round(rnd() * WW), e = edge[Math.max(0, Math.min(WW - 1, x))]; if (e < BACK + 4) continue;
      const y = Math.round(2 + rnd() * (e - BACK - 2)), depth = y / Math.max(30, maxEdge);   // 0 far .. 1 near
      if (Math.abs(x - signX) < 9 && Math.abs(y - signFoot) < 8) continue;
      const roll = rnd();
      plants.push({ x, y, depth, type:roll < 0.45 ? 'saguaro' : roll < 0.85 ? 'paloverde' : 'ocotillo', seed:(rnd() * 1e6) | 0 }); left--;
    }
    // the adobe motel at the sign's feet: clear the desert off its lot, then it takes its place by depth
    const MO = paintMotel(), mx0 = signX + 4, mFoot = signFoot - 2;   // the pole stands just left of the office
    for (let i = plants.length - 1; i >= 0; i--) { const p = plants[i]; if (p.x > mx0 - 4 && p.x < mx0 + MO.width + 4 && p.y > mFoot - MO.height + 4 && p.y < mFoot + (p.type === 'saguaro' || p.type === 'paloverde' ? 24 : 11)) plants.splice(i, 1); }   // and nothing tall standing in front of it
    plants.push({ x:mx0, y:mFoot, type:'motel' });
    plants.sort((a, b) => a.y - b.y).forEach(p => {
      const ctx = p.y < signFoot ? bg : fg, fy = p.y + UP;
      if (p.type === 'motel') { ctx.drawImage(MO, p.x, fy - MO.height + 1); return; }
      if (p.type === 'saguaro' || p.type === 'paloverde') {
        // smaller the farther back they stand, like the trees on the other streets; a mix of no arms, one and two
        const h = p.type === 'saguaro' ? Math.round(9 + p.depth * 30 + (p.seed % 5)) : 0, arms = [0, 1, 1, 2, 2, 0, 1, 2][p.seed % 8];
        const w = p.type === 'saguaro' ? (h > 30 ? 5 : h > 18 ? 4 : 3) : 0, box = p.type === 'saguaro' ? h + 4 : 40, bw = p.type === 'saguaro' ? 40 : 56;
        const spr = fgSprite(bw, box, (put) => p.type === 'saguaro' ? fgSaguaro(put, bw >> 1, box - 1, h, w, p.seed, false, arms) : fgPaloVerde(put, bw >> 1, box - 1, 0.25 + p.depth * 0.45, p.seed, false));
        ctx.drawImage(spr, p.x - (bw >> 1), fy - box + 1);
      } else {
        const spr = fgPlant(p.type, p.seed);
        const k = 0.5 + p.depth * 0.5;                                     // far off, the small stuff is smaller
        ctx.drawImage(spr, Math.round(p.x - spr.width * k / 2), Math.round(fy - spr.height * k + 1), Math.round(spr.width * k), Math.round(spr.height * k));
      }
    });
    // the sign: its foot in the desert, standing up in front of the mountains
    let st = 0;
    // older iPhone WebKit doesn't know overflow-x:clip, falls back to the street's overflow:hidden and cuts the sign and
    // the plants off at the street's top edge (Alston 2026-12-16, on his phone). So whatever stands above that edge is
    // mirrored into a layer of its own, outside the street, over the sky. (Where clip works the two just coincide.)
    const host = wrap.parentElement; host.querySelectorAll('canvas.fg-over').forEach(e => e.remove());
    const over = document.createElement('canvas'); over.className = 'fg-over'; over.setAttribute('aria-hidden', 'true'); over.width = WW; over.height = UP;
    Object.assign(over.style, { position:'absolute', pointerEvents:'none', imageRendering:'pixelated', zIndex:0, width:Math.round(WW * S) + 'px', height:Math.round(UP * S) + 'px' });
    host.insertBefore(over, wrap);
    const og = over.getContext('2d');
    const drawOver = () => {
      if (!over.isConnected) return;
      Object.assign(over.style, { left:wrap.offsetLeft + 'px', top:(wrap.offsetTop - Math.round(UP * S)) + 'px' });   // same offset parent as the street
      og.clearRect(0, 0, WW, UP);
      og.drawImage(back, 0, 0, WW, UP, 0, 0, WW, UP);
      og.imageSmoothingEnabled = true; og.drawImage(sign, signX - SG.W / 2, signFoot - SG.H + 1 + UP, SG.W, SG.H); og.imageSmoothingEnabled = false;
      og.drawImage(front, 0, 0, WW, UP, 0, 0, WW, UP);
    };
    const drawSign = (flick) => { paintSign(sign, st, flick); at(sign, signX - SG.W / 2, signFoot - SG.H + 1, SG.W, SG.H, 6); sign.style.imageRendering = 'auto'; drawOver(); };
    drawSign(false);
    sign.setAttribute('role', 'img'); sign.setAttribute('aria-label', 'A neon saguaro sign');
    every(() => { if (reduceMotion) return; st = (st + 1) % 3; drawSign(Math.random() < 0.03); }, 320);

    // the court: clear the trees off it, then two players rallying, the ball bouncing in the kitchen
    const cu = courtUV();
    clearTrees((u, v) => u > cu.u0 - 30 && u < cu.u1 + 40 && v > cu.v0 - 24 && v < cu.v1 + 60);
    { const cs = [[cu.u0, cu.v0], [cu.u1, cu.v0], [cu.u0, cu.v1], [cu.u1, cu.v1]].map(([u, v]) => isoPt(u, v)), x0 = Math.min(...cs.map(p => p.x)), x1 = Math.max(...cs.map(p => p.x)), y0 = Math.min(...cs.map(p => p.y)), y1 = Math.max(...cs.map(p => p.y));
      wrap.querySelectorAll('canvas.st-tree').forEach(t => { const fx = parseFloat(t.style.left) / S + parseFloat(t.style.width) / S / 2, fy = parseFloat(t.style.top) / S + parseFloat(t.style.height) / S; if (fx > x0 - 18 && fx < x1 + 18 && fy > y0 && fy < y1 + 110) t.style.display = 'none'; });
      if (street.fgYard && street.fgYardDraw) { street.fgYard = street.fgYard.filter(p => !(p.x > x0 - 18 && p.x < x1 + 18 && p.y > y0 && p.y < y1 + 110)); street.fgYardDraw(); } }
    const mid = (cu.u0 + cu.u1) / 2, vm = (cu.v0 + cu.v1) / 2;
    const pl = PB.map((look, i) => ({ look, el:mk(wrap), u:i ? cu.u1 - 14 : cu.u0 + 14, v:vm, tv:vm, swing:0 }));
    const ball = document.createElement('i'); ball.className = 'fg-ball'; ball.setAttribute('aria-hidden', 'true'); wrap.appendChild(ball);
    const drawPl = (p) => { paintPlayer(p.el, p.look, p.swing > 0); const q = isoPt(p.u, p.v); at(p.el, q.x - 22, q.y - 52, 44, 54, objZ(p.u, p.v)); };
    pl.forEach(drawPl);
    let rally = { from:0, t:0, v0:vm, v1:vm + 6 };
    every(() => {
      if (reduceMotion) return;
      rally.t += 0.05;
      const A = pl[rally.from], B = pl[1 - rally.from];
      if (rally.t >= 1) { B.swing = 3; rally = { from:1 - rally.from, t:0, v0:rally.v1, v1:cu.v0 + 5 + Math.random() * (cu.v1 - cu.v0 - 10) }; pl[1 - rally.from].tv = rally.v1; }
      const t = rally.t, ua = A.u + (rally.from ? -4 : 4), ub = B.u + (rally.from ? 4 : -4), u = ua + (ub - ua) * t, v = rally.v0 + (rally.v1 - rally.v0) * t;
      const h = t < 0.72 ? Math.sin(t / 0.72 * Math.PI) * 24 + 4 * (1 - t / 0.72) : Math.sin((t - 0.72) / 0.28 * Math.PI) * 9;
      const q = isoPt(u, v);
      ball.style.transform = `translate(${Math.round((q.x - 1) * S)}px, ${Math.round((q.y - 12 - h) * S)}px)`; ball.style.zIndex = objZ(u, v) + 5;
      pl.forEach(p => { p.v += Math.max(-1.2, Math.min(1.2, p.tv - p.v)); if (p.swing > 0) p.swing--; drawPl(p); });
    }, 50);

    // golf carts on the walks
    const CARTS = [{ from:1, to:5, shirt:'#ff5c10', skin:'#c58a5e' }, { from:6, to:10, shirt:'#2a7ad8', skin:'#e0b088' }].filter(c => c.to < N - 1);
    CARTS.forEach((cfg, ci) => {
      const el = mk(wrap), key = 'cart' + ci, build = buildCart(cfg.shirt, cfg.skin);
      const pts = []; for (let k = cfg.from; k <= cfg.to; k++) pts.push(street.verts[k]);
      const segs = []; let total = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i].u - pts[i - 1].u, pts[i].v - pts[i - 1].v); segs.push({ a:pts[i - 1], b:pts[i], d, t0:total }); total += d; }
      let pos = ci * 90, dir = 1, pause = 0;
      const step = () => {
        if (pause > 0) pause--; else if (!reduceMotion) { pos += dir * 2.2; if (pos >= total || pos <= 0) { pos = Math.max(0, Math.min(total, pos)); dir *= -1; pause = 40; } }
        const sg = segs.find(s => pos <= s.t0 + s.d) || segs[segs.length - 1], f = (pos - sg.t0) / sg.d;
        const du = sg.b.u - sg.a.u, dv = sg.b.v - sg.a.v, side = 2.2;
        const nu = -dv / sg.d, nv = du / sg.d, u = sg.a.u + du * f + nu * side * dir, v = sg.a.v + dv * f + nv * side * dir;
        const th = Math.atan2(dv, du) + (dir > 0 ? 0 : Math.PI);
        const src = vox(key, build, th, 48, 44, 24, 30);
        if (el.width !== 48) { el.width = 48; el.height = 44; }
        const g = el.getContext('2d'); g.clearRect(0, 0, 48, 44); g.drawImage(src, 0, 0);
        const q = isoPt(u, v); at(el, q.x - 24 * 1.15, q.y - 30 * 1.15, 48 * 1.15, 44 * 1.15, objZ(u, v) + 3);
      };
      step(); every(step, 60);
    });

    // the golfer, out in the yard past the bench
    if (N > 4) {
      const p = street.verts[3], gq = { u:p.u - 48, v:p.v + 70 };
      clearTrees((u, v) => Math.abs(u - gq.u) < 26 && Math.abs(v - gq.v) < 26);
      const el = mk(wrap), q = isoPt(gq.u, gq.v);
      let f = 0, ballX = null;
      const SEQ = [0, 0, 0, 0, 0, 0, 1, 2, 2, 3, 4, 4, 4, 4, 0, 0];
      const draw = () => { paintGolfer(el, SEQ[f], ballX); at(el, q.x - 24, q.y - 54, 64, 56, objZ(gq.u, gq.v)); };
      draw();
      every(() => { if (reduceMotion) return; f = (f + 1) % SEQ.length; if (SEQ[f] === 3) ballX = 30; if (ballX != null) { ballX += 6; if (ballX > 64) ballX = null; } draw(); }, 170);
    }

    // the javelinas, by the first pond: the sow leads, the piglets follow, now and then they stop to root
    const pond = wrap.querySelector('.st-pond');
    if (pond) {
      const px0 = parseFloat(pond.style.left) / S, py0 = parseFloat(pond.style.top) / S, z = (parseInt(pond.style.zIndex, 10) || 0) + 420;
      { const x1 = px0 + parseFloat(pond.style.width) / S + 50, y1 = py0 + parseFloat(pond.style.height) / S;
        wrap.querySelectorAll('canvas.st-tree').forEach(t => { const fx = parseFloat(t.style.left) / S + TF.fx, fy = parseFloat(t.style.top) / S + TF.fy; if (fx > px0 - 20 && fx < x1 + 10 && fy > py0 && fy < y1 + 110) t.style.display = 'none'; }); }
      const herd = [{ small:false, dx:0 }, { small:true, dx:-13 }, { small:true, dx:-24 }].map(h => ({ ...h, el:mk(wrap) }));
      let x = 0, dir = 1, step = 0, rest = 20;
      const draw = () => herd.forEach((h, i) => { paintJavelina(h.el, h.small, step + i, rest > 0 && (rest + i * 5) % 14 < 7);
        const w = h.small ? 12 : 18, hh = h.small ? 9 : 12; at(h.el, px0 + 44 + x + h.dx * dir, py0 + 14 + (h.small ? 4 : 0) + i, w, hh, z + i); h.el.style.transform += dir < 0 ? ' scaleX(-1)' : ''; });
      draw();
      every(() => {
        if (reduceMotion) return;
        if (rest > 0) rest--; else { x += dir * 0.8; step++; if (x > 22 || x < -10) { dir *= -1; rest = 30 + Math.floor(Math.random() * 50); } }
        draw();
      }, 130);
    }

    // NO SOLICITING, just past the street sign, at the gate
    {
      const q = { u:street.verts[-1].u + 50, v:G.vR + RH + SIDEWALK - 1 }, p = isoPt(q.u, q.v);
      const c = document.createElement('canvas'); c.className = 'fg-w st-nosolicit'; c.setAttribute('role', 'img'); c.setAttribute('aria-label', 'Sign: No soliciting');
      paintNoSolicit(c); wrap.appendChild(c);
      c.style.transform = ''; c.style.left = Math.round((p.x - 20) * S) + 'px'; c.style.top = Math.round((p.y - SH + 1) * S) + 'px';
      c.style.width = Math.round(SW * S) + 'px'; c.style.height = Math.round(SH * S) + 'px'; c.style.zIndex = objZ(q.u, q.v); c.style.imageRendering = 'auto';
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (document.contains(c)) paintNoSolicit(c); });
    }

    // supercars and sports cars driving by, headlights on
    const car = mk(wrap, 'fg-car'); car.style.display = 'none';
    let drive = null, nextAt = performance.now() + 2500;
    every(() => {
      if (reduceMotion) return;
      const now = performance.now();
      if (!drive) {
        if (now < nextAt || (typeof dropoffRunning !== 'undefined' && dropoffRunning)) return;
        const pick = CARS[Math.floor(Math.random() * CARS.length)], dir = Math.random() < 0.5 ? 1 : -1;
        drive = { key:pick.kind + pick.color, build:buildCar(pick.kind, pick.color), dir, s:dir > 0 ? E.a : E.b, v:(pick.kind === 'super' ? 5.2 : 4.2) };
        car.style.display = '';
      }
      drive.s += drive.dir * drive.v;
      if (drive.s > E.b || drive.s < E.a) { drive = null; car.style.display = 'none'; nextAt = now + 3500 + Math.random() * 7000; return; }
      placeCar(car, drive.key, drive.build, drive.s, drive.dir, G);
    }, 33);
  };
});
}
// ============ END FORGE ============
