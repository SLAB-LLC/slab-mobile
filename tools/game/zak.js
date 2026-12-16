// ============ ZAK KORNFELD (company extras any company can switch on) ============
// Built for Zak's app (2026-12-08). Zak sells on his own, with no company behind him. Each piece is a tenant switch:
//   brand.skin 'zak'        warm blacks, greys and cream behind every page, with an orange neon flicker on his
//                           ZAK KORNFELD sign in the top bar. His whole wardrobe below comes with it.
//   features.extraGear      the wardrobe, for any other company. Tops: zklayer (white tee over a blue hoodie),
//                           zksand (sand tee, stitched logo), zkpolo (sky-blue knit polo), zkpaisley (orange paisley
//                           shirt). Hats: zkcap (dark green, backwards), zkscarf (purple head scarf). Pants: zkgrey.
//                           Extras: zkpearls (pearl necklace), zkjackets (black wraparound shades, grey frames),
//                           zkcigar (a lit cigar in the hand, smoking)
//   features.placeholders   "coming soon" stand-ins wherever content will go: numbered Lab houses, Vault cards with
//                           a placeholder first day and reels, and Library shelves of placeholder rows. For a brand
//                           set up before any of its content exists.
// Like Cade's tux, every company's app draws Zak's gear, so a rep wearing it shows that way everywhere; only a
// company with the switch can pick it.

const ZAK = !!(APP && APP.brand && APP.brand.skin === 'zak');

// ---- the wardrobe ----
appSafe('zak gear', () => {
  const mine = (APP && APP.features && Array.isArray(APP.features.extraGear)) ? APP.features.extraGear.slice() : [];
  const ITEMS = [
    { slot:'top',   id:'zklayer',   name:'Tee over hoodie' },
    { slot:'top',   id:'zksand',    name:'Sand tee' },
    { slot:'top',   id:'zkpolo',    name:'Sky knit polo' },
    { slot:'top',   id:'zkpaisley', name:'Paisley shirt' },
    { slot:'hat',   id:'zkcap',     name:'Green backwards cap' },
    { slot:'hat',   id:'zkscarf',   name:'Purple head scarf' },
    { slot:'pants', id:'zkgrey',    name:'Charcoal pants' },
    { slot:'extra', id:'zkpearls',  name:'Pearl necklace' },
    { slot:'extra', id:'zkjackets', name:'Wraparound shades' },
    { slot:'extra', id:'zkcigar',   name:'Cigar' },
  ];
  if (ZAK) ITEMS.forEach(it => { if (!mine.includes(it.id)) mine.push(it.id); });
  ITEMS.forEach(it => {
    if (GEAR[it.slot].some(g => g.id === it.id)) return;
    // free for the company that has them; 'limited' keeps them out of everyone else's random looks
    GEAR[it.slot].push({ id:it.id, name:it.name, xp:0, limited:'zak' });
    if (!mine.includes(it.id)) document.head.insertAdjacentHTML('beforeend', `<style>.cr-tile[data-v="${it.id}"]{ display:none; }</style>`);
  });

  // solid colors go in the sprite tables; everything else is painted over the composed sprite below
  TOPS.zklayer   = { body:'#eeede8', sleeve:'long', sleeveColor:'#3d8fd1' };
  TOPS.zksand    = { body:'#d6cab3', sleeve:'short' };
  TOPS.zkpolo    = { body:'#a7c1d9', sleeve:'short' };
  TOPS.zkpaisley = { body:'#f1e8d6', sleeve:'short' };
  TOPS.__zkA = { body:'#010101', sleeve:'long', sleeveColor:'#020202' };   // probes: arms vs. torso
  TOPS.__zkB = { body:'#010101', sleeve:'long', sleeveColor:'#fdfdfd' };
  PANTS.zkgrey = '#46474d';

  const ZK_TOP = new Set(['zklayer', 'zksand', 'zkpolo', 'zkpaisley']);
  const ZK_HAT = new Set(['zkcap', 'zkscarf']);
  const ZK_EXTRA = new Set(['zkpearls', 'zkjackets', 'zkcigar']);
  const isZk = (look) => look && (ZK_TOP.has(look.top) || ZK_HAT.has(look.hat) || ZK_EXTRA.has(look.extra));

  const rgb = (c) => { const n = parseInt(String(c).slice(1, 7), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
  const hex = (r, g, b) => '#' + [r, g, b].map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
  const lum = (c) => { if (!c || c[0] !== '#') return 300; const [r, g, b] = rgb(c); return r + g + b; };
  const hash = (x, y) => { let n = (x * 374761393 + y * 668265263) | 0; n = (n ^ (n >>> 13)) * 1274126177; return ((n ^ (n >>> 16)) >>> 0) / 4294967296; };

  // paisley: little teardrop curls on a staggered grid, in the shirt's orange, rust, purple and gold
  const PAIS = ['#e0782c', '#b5482a', '#7a4f9e', '#d9a441'];
  const CURL = ['.oo.', 'o..o', '.o.o', '..o.'];
  const paisley = (x, y) => {
    const cy = Math.floor(y / 5), cx = Math.floor((x + (cy % 2) * 3) / 6);
    const lx = (x + (cy % 2) * 3) % 6, ly = y % 5;
    if (lx < 4 && ly < 4 && CURL[ly][lx] === 'o') return PAIS[Math.floor(hash(cx, cy) * PAIS.length)];
    if (lx === 5 && ly === 4) return '#2f4466';
    return '#f1e8d6';
  };
  const scarf = (x, y) => (x * 3 + y * 5) % 7 === 0 ? '#5d3a86' : '#7448a6';

  const baseCompose = composeSprite;
  composeSprite = function(look, pose, mood){
    if (!isZk(look)) return baseCompose(look, pose, mood);
    const sub = { ...look };
    if (ZK_EXTRA.has(look.extra)) sub.extra = 'none';
    if (look.hat === 'zkcap') sub.hat = 'back';
    if (look.hat === 'zkscarf') sub.hat = 'none';
    const g0 = baseCompose(sub, pose, mood), g = g0.map(r => r.slice());   // masks compare against g0, paint goes on g
    const W = g[0].length, H = g.length;
    const dir = /^side|^knockside/.test(pose) ? 'side' : /^up|^knock-/.test(pose) ? 'up' : 'down';
    const step = +((/-(\d)$/.exec(pose || '') || [0, 0])[1]);
    const other = (patch) => baseCompose({ ...sub, ...patch }, pose, mood);
    const mask = (a, b) => a.map((row, y) => row.map((c, x) => !!c && c !== OUTLINE && c !== b[y][x]));
    const each = (m, f) => { for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (m[y][x]) f(x, y); };
    const bbox = (m, keep) => { let x0 = 99, y0 = 99, x1 = -1, y1 = -1; each(m, (x, y) => { if (keep && !keep(x, y)) return; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }); return { x0, y0, x1, y1, ok:x1 >= 0 }; };
    const inb = (x, y) => x >= 0 && y >= 0 && x < W && y < H;
    // recolor keeping the sprite's own shading
    const recolor = (m, pick) => {
      let ref = 0, n = 0; each(m, (x, y) => { ref += lum(g0[y][x]); n++; }); ref /= Math.max(1, n);
      each(m, (x, y) => { const s = Math.max(0.55, Math.min(1.25, lum(g0[y][x]) / ref)), [r, gg, b] = rgb(pick(x, y)); g[y][x] = hex(r * s, gg * s, b * s); });
    };
    const put = (x, y, c) => { if (inb(x, y)) g[y][x] = c; };
    // new pixels that may stick out past the old silhouette get the outline around them at the end
    const added = [];
    const add = (x, y, c) => { if (inb(x, y)) { g[y][x] = c; added.push([x, y]); } };
    const shirt = mask(g0, other({ top: look.top === 'oxford' ? 'crew' : 'oxford' }));
    const sb = bbox(shirt), t = sb.ok ? sb.y0 : 22, cx = sb.ok ? Math.round((sb.x0 + sb.x1) / 2) : 18;
    const skinM = () => mask(g0, other({ skin:(look.skin === 0 ? 4 : 0) }));
    const neckC = (g0[t - 1] && g0[t - 1][cx] && g0[t - 1][cx] !== OUTLINE) ? g0[t - 1][cx] : '#a56a45';

    // ---- tops ----
    if (look.top === 'zklayer') {
      // the white tee's short sleeves over the hoodie's blue ones, the hood around the neck, the hem below the tee
      const arms = mask(other({ top:'__zkB' }), other({ top:'__zkA' }));
      const upper = arms.map((row, y) => row.map(v => v && y <= t + 3));
      recolor(upper, () => '#eeede8');
      const B = '#3d8fd1', Bd = '#2f6fa6', Bl = '#5aa6e0';
      if (dir === 'down') {
        for (let x = sb.x0 + 2; x <= sb.x1 - 2; x++) put(x, t, x >= cx - 3 && x <= cx + 2 ? Bd : B);
        [cx - 5, cx - 4, cx + 3, cx + 4].forEach(x => add(x, t - 1, Bl));
      } else if (dir === 'up') {
        // the hood lies flat on the back
        [6, 5, 4, 3, 2].forEach((w, i) => { for (let x = cx - w; x <= cx + w - 1; x++) put(x, t + i, i === 0 || x === cx - w || x === cx + w - 1 ? Bd : B); });
      } else {
        for (let y = t - 1; y <= t + 3; y++) for (let x = sb.x0; x <= sb.x0 + 2; x++) (y < t ? add : put)(x, y, x === sb.x0 ? Bd : B);
      }
      if (sb.ok) for (let x = 0; x < W; x++) if (shirt[sb.y1][x]) put(x, sb.y1, Bd);
    }
    if (look.top === 'zksand') {
      if (dir === 'down') {
        for (let x = cx - 2; x <= cx + 1; x++) put(x, t, neckC);
        // the stitched wordmark across the chest: three panels in thread a shade darker than the tee
        const S = '#b5a78b', y0 = t + 5, y1 = t + 8;
        for (let x = cx - 6; x <= cx + 5; x++) { put(x, y0, S); put(x, y1, S); }
        [cx - 6, cx - 2, cx + 2, cx + 5].forEach(x => { for (let y = y0; y <= y1; y++) put(x, y, S); });
        put(cx + 3, y1 + 1, S); put(cx + 3, y1 + 2, S);
      } else if (dir === 'side') for (let x = sb.x1 - 3; x <= sb.x1 - 1; x++) put(x, t, neckC);
    }
    if (look.top === 'zkpolo') {
      // a knit: every few stitches a shade darker
      recolor(shirt, (x, y) => (x + 2 * y) % 4 === 0 ? '#8fabc6' : '#a7c1d9');
      if (dir === 'down') {
        [cx - 4, cx - 3, cx + 2, cx + 3].forEach(x => put(x, t, '#d9e6f1'));         // the collar
        for (let x = cx - 2; x <= cx + 1; x++) put(x, t, neckC);
        put(cx - 1, t + 1, neckC); put(cx, t + 1, neckC);
        put(cx - 1, t + 2, '#e8eef4'); put(cx, t + 2, '#c7d6e4'); put(cx - 1, t + 3, '#ffffff');   // placket and a button
      } else if (dir === 'up') { for (let x = cx - 4; x <= cx + 3; x++) put(x, t, '#d9e6f1'); }
      else { put(sb.x1 - 2, t, '#d9e6f1'); put(sb.x1 - 1, t, neckC); }
    }
    if (look.top === 'zkpaisley') {
      recolor(shirt, paisley);
      if (dir === 'down') {
        // open at the collar, laced across
        [[cx - 2, t], [cx - 1, t], [cx, t], [cx + 1, t], [cx - 1, t + 1], [cx, t + 1], [cx - 1, t + 2], [cx, t + 2], [cx, t + 3]].forEach(([x, y]) => put(x, y, neckC));
        put(cx - 1, t + 1, '#f6efe0'); put(cx, t + 2, '#f6efe0');
      } else if (dir === 'side') for (let x = sb.x1 - 3; x <= sb.x1 - 1; x++) put(x, t, neckC);
    }

    // ---- hats ----
    if (look.hat === 'zkcap') {
      // the backwards cap in dark green; the skin showing through the strap opening stays skin
      const sk = skinM(), cap = mask(g0, other({ hat:'none' })).map((row, y) => row.map((v, x) => v && !sk[y][x]));
      recolor(cap, () => '#2f4b36');
    }
    if (look.hat === 'zkscarf') {
      const hair = mask(g0, other({ hairColor:(look.hairColor === 3 ? 0 : 3) })), sk = skinM();
      const head = bbox(sk, (x, y) => y < t - 1), hb = bbox(hair);
      if (head.ok) {
        const top = hb.ok ? Math.min(hb.y0, head.y0) : head.y0;
        const gold = (x, y) => (y % 2 === 0 ? '#e0c068' : scarf(x, y));
        const band = (x, y, yEnd) => y > yEnd - 3 ? ((x + y) % 2 ? '#b8915e' : '#8a6038') : null;   // the patterned end
        // over the crown (and, from behind or the side, the whole head of hair), with a little bulk on top
        each(hair, (x, y) => { if (dir !== 'down' || y <= head.y0 + 5) put(x, y, scarf(x, y)); });
        if (dir !== 'side') for (let x = head.x0 + 4; x <= head.x1 - 4; x++) add(x, top - 1, scarf(x, top - 1));
        else for (let x = head.x0 + 3; x <= head.x1 - 4; x++) add(x, top - 1, scarf(x, top - 1));
        const yEnd = t + 8;
        if (dir === 'down') {
          // hanging down both sides of the face and over the shoulders
          [[head.x0 - 1, head.x0 + 1, -1], [head.x1 - 1, head.x1 + 1, 1]].forEach(([a, b, s]) => {
            for (let y = top + 3; y <= yEnd; y++) {
              const out = y >= t - 1 ? 1 : 0;
              for (let x = a - (s < 0 ? out : 0); x <= b + (s > 0 ? out : 0); x++) add(x, y, band(x, y, yEnd) || (x === a + 1 && y > top + 7 && y < t + 4 ? gold(x, y) : scarf(x, y)));
            }
            for (let x = a; x <= b; x += 2) add(x, yEnd + 1, '#d6b47e');   // fringe
          });
        } else if (dir === 'side') {
          // trailing down the back of the neck
          for (let y = top + 4; y <= yEnd - 1; y++) for (let x = head.x0 - 1; x <= head.x0 + 2; x++) add(x, y, band(x, y, yEnd - 1) || (x === head.x0 && y < t + 3 ? gold(x, y) : scarf(x, y)));
          for (let x = head.x0 - 1; x <= head.x0 + 2; x += 2) add(x, yEnd, '#d6b47e');
        } else {
          // from behind: a curtain down the back of the head to the shoulder blades
          for (let y = head.y1 - 6; y <= yEnd - 1; y++) for (let x = head.x0 + 1; x <= head.x1 - 1; x++) add(x, y, band(x, y, yEnd - 1) || (y === t + 1 ? gold(x, y) : scarf(x, y)));
          for (let x = head.x0 + 1; x <= head.x1 - 1; x += 2) add(x, yEnd, '#d6b47e');
        }
      }
    }

    // ---- extras ----
    if (look.extra === 'zkpearls') {
      // the gold chain's path, strung with pearls and dark beads between them so they read on light shirts (no pendant)
      const ch = mask(other({ extra:'chain' }), g0), b = bbox(ch), pts = [];
      each(ch, (x, y) => { if (dir === 'down' && y > b.y0 + 2) return; pts.push([x, y]); });
      pts.sort((p, q) => p[0] - q[0]).forEach(([x, y], i) => put(x, y, i % 3 === 2 ? '#3f3028' : i % 2 ? '#e3dacb' : '#fffbf2'));
    }
    if (look.extra === 'zkjackets') {
      // wraparound shades: black lenses, a heavy grey frame across the brow, temples back to the ears
      const e = bbox(mask(other({ extra:'shades' }), g0));
      const F = '#8d9298', Fd = '#62676e', L = '#0c0c0f', G = '#3a4049';
      if (e.ok && dir === 'down') {
        const X = e.x0, Y = e.y0;
        for (let x = X - 1; x <= X + 14; x++) put(x, Y, F);
        put(X - 2, Y, Fd); put(X + 15, Y, Fd);
        [1, 2].forEach(r => { put(X - 1, Y + r, F); put(X + 14, Y + r, F); for (let x = X; x <= X + 4; x++) put(x, Y + r, L); for (let x = X + 9; x <= X + 13; x++) put(x, Y + r, L); });
        for (let x = X + 5; x <= X + 8; x++) put(x, Y + 1, F);
        for (let x = X + 1; x <= X + 4; x++) put(x, Y + 3, Fd);
        for (let x = X + 9; x <= X + 12; x++) put(x, Y + 3, Fd);
        put(X + 1, Y + 1, G); put(X + 10, Y + 1, G);
      } else if (e.ok && dir === 'side') {
        const X = e.x0, Y = e.y0;
        for (let x = X; x <= X + 10; x++) add(x, Y, x < X + 5 ? Fd : F);
        [1, 2].forEach(r => { add(X + 5, Y + r, F); for (let x = X + 6; x <= X + 9; x++) put(x, Y + r, L); add(X + 10, Y + r, F); });
        for (let x = X + 6; x <= X + 9; x++) put(x, Y + 3, Fd);
        put(X + 7, Y + 1, G);
      }
    }
    let smoke = null;
    if (look.extra === 'zkcigar') {
      // held in the hand on the viewer's right (in front when walking side on), lit, with smoke curling up
      const sk = skinM(), hand = bbox(sk, (x, y) => y >= t + 9 && y <= t + 15 && (dir === 'side' || x >= W / 2));
      if (look._zpuff && dir === 'down' && hand.ok) {
        // a pull on the cigar: the arm comes up bent, hand at the mouth, the cigar in his lips, the ember flaring
        // (that ember color is unique, so the podium can find his mouth for the smoke rings)
        const sleeveC = g[t + 2] && g[t + 2][27], skinC = g[hand.y0 + 1] && g[hand.y0 + 1][hand.x0 + 1];
        for (let y = t; y <= t + 16; y++) for (let x = 26; x <= 31; x++) if (inb(x, y)) g[y][x] = null;
        for (let y = t; y <= t + 16; y++) if (inb(26, y) && g[y][25] && g[y][25] !== OUTLINE) g[y][26] = OUTLINE;
        const P = (x, y, c) => { if (inb(x, y)) { g[y][x] = c; added.push([x, y]); } };
        const long = ((TOPS[look.top] || {}).sleeve || 'short') === 'long', arm = sleeveC || '#444', fore = long ? arm : (skinC || '#a86a48');
        const dim = (c, k) => { const [r, gg, b] = rgb(c); return hex(r * (1 - k), gg * (1 - k), b * (1 - k)); };
        for (let y = t + 1; y <= t + 5; y++) for (let x = 26; x <= 28; x++) P(x, y, y <= t + 2 || long ? arm : fore);
        const my = 18;                                   // the mouth row, front view
        for (let i = 0; i <= 8; i++) { const x = Math.round(27 - i * 0.62), y = t + 5 - i; P(x, y, fore); P(x + 1, y, fore); P(x - 1, y, dim(fore, 0.2)); }
        for (let y = my - 1; y <= my + 1; y++) for (let x = 21; x <= 23; x++) P(x, y, skinC || fore);
        const C = ['#6a4120', '#6a4120', '#c9a43a', '#7a4b26', '#7a4b26', '#a19a90', '#ffb348'];
        C.forEach((c, i) => { P(19 + i, my + 1, c); P(19 + i, my + 2, i === C.length - 1 ? '#ff7a1a' : dim(c, 0.25)); });
      } else if (hand.ok) {
        const sx = hand.x1 + 1, cy = hand.y1 - 1;
        const top = ['#6a4120', '#c9a43a', '#7a4b26', '#7a4b26', '#a19a90', '#ff7a1a'];
        const bot = ['#4f2f16', '#a5852c', '#5a3618', '#5a3618', '#7d776f', '#e0561a'];
        top.forEach((c, i) => { add(sx + i, cy, c); add(sx + i, cy + 1, bot[i]); });
        smoke = { x:sx + 5, y:cy - 1 };
      }
    }

    // the outline around anything that grew past the old edge
    if (added.length) {
      const own = new Set(added.map(([x, y]) => x + ',' + y));
      added.forEach(([x, y]) => [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([a, b]) => { const X = x + a, Y = y + b; if (inb(X, Y) && !g[Y][X] && !own.has(X + ',' + Y)) g[Y][X] = OUTLINE; }));
    }
    // smoke goes on last, soft and with no outline, drifting with the walk cycle
    if (smoke) {
      const SM = ['rgba(232,228,220,0.9)', 'rgba(214,210,202,0.75)', 'rgba(196,192,184,0.55)', 'rgba(180,176,168,0.4)', 'rgba(170,166,158,0.28)'];
      // look._zp, a phase the page advances a few times a second, moves the puffs up the column and sways it
      const ph = look._zp || 0;
      for (let k = 0; k < 11; k++) {
        if ((((k - ph) % 4) + 4) % 4 === 3) continue;
        const x = smoke.x + Math.round(Math.sin((k - ph) * 0.8) * (0.5 + k * 0.13)), y = smoke.y - k;
        if (inb(x, y) && !g[y][x]) g[y][x] = SM[Math.min(SM.length - 1, Math.floor(k / 2.2))];
      }
    }
    return g;
  };

  // the locker's Extras tiles show the chest up; the cigar is down in the hand, so its tile shows the torso
  const baseDraw = drawSprite;
  drawSprite = function(canvas, look, opts){
    if (look && opts && opts.crop === 'bust' && canvas && canvas.closest && canvas.closest('.cr-tile') && canvas.closest('.cr-tile').dataset.v === 'zkcigar' && hasExtra(look, 'zkcigar')) opts = { ...opts, crop:'torso' };
    return baseDraw(canvas, look, opts);
  };

  // the page may have drawn a rep in this gear before it existed (start-up runs ahead of this file): drop those
  if (typeof spriteCache !== 'undefined') spriteCache.clear();
});

// ---- the skin: warm blacks, greys and cream, and the neon sign flickering in the top bar ----
if (ZAK) appSafe('zak skin', () => {
  document.documentElement.classList.add('skin-zak');
  const acc = (APP.brand && APP.brand.accent) || '#ff7a1a';
  const rs = document.documentElement.style;
  [['--bg', '#120f0c'], ['--surface', '#1b1713'], ['--surface-2', '#241e18'], ['--border', '#3a3028'], ['--hairline', '#2a221b'],
    ['--text', '#f4e9d4'], ['--text-dim', '#b8a78c']].forEach(([k, v]) => rs.setProperty(k, v));
  document.head.insertAdjacentHTML('beforeend', `<style>
    .skin-zak body, .skin-zak .phone{ background:#120f0c; color:#f4e9d4; }
    .skin-zak .topbar{ background:linear-gradient(rgba(18,15,12,.92), rgba(18,15,12,.6)); }
    .skin-zak .navbar{ background:rgba(16,13,10,.94); border-top:1px solid #2a221b; }
    .skin-zak .vx-rc, .skin-zak .vx-box{ background:#1b1713; }
    /* the sign hangs on two chains from the top of the screen, swaying a touch, the tubes flickering now and then */
    .skin-zak .topbar .brand img[data-img="ace"]{ height:44px; margin:-14px 0 -4px; transform-origin:50% 0; filter:drop-shadow(0 0 6px ${acc}40); animation:zkSway 7s ease-in-out infinite, zkNeon 9s infinite; }
    @keyframes zkSway{ 0%, 100%{ transform:rotate(-.8deg); } 50%{ transform:rotate(.8deg); } }
    @keyframes zkNeon{ 0%, 41%, 43.5%, 45%, 100%{ opacity:1; } 42%{ opacity:.6; } 44%{ opacity:.8; } 46%{ opacity:.94; } }
    @media (prefers-reduced-motion: reduce){ .skin-zak .topbar .brand img[data-img="ace"]{ animation:none; } }
  </style>`);
});

// ---- placeholders: show where everything will go, before any of it exists ----
if (APP && APP.features && APP.features.placeholders) appSafe('placeholders', () => {
  const full = (APP.me && APP.me.companyName) || 'Your coach';
  const first = String(full).split(' ')[0];
  const own = first + '’s';
  const soon = (what, icon) => { haptic('tap'); showToast(`${own} ${what} are coming soon`, icon); };

  // ---- the Lab: the standard street, its houses numbered and locked until the real lessons are in ----
  if (!APP.labOpen && typeof categories !== 'undefined') {
    let n = 0;
    categories.forEach((c, i) => { c.title = 'Unit ' + (i + 1); c.meta = c.subs.length + ' lessons'; c.subs.forEach(s => { s.title = 'Lesson ' + (++n); s.status = 'locked'; }); });
    const baseToast = showToast;
    showToast = function(text, icon){
      if (/training isn’t set up yet/.test(String(text))) text = `${own} lessons are coming soon`;
      return baseToast.call(this, text, icon);
    };
  }

  // ---- the Vault: the coach's own card (his alone, no other reps), a first day and reels to come. The card shows his
  // portrait from the coach sheet (Alston 2026-12-09) and his two Golden Door wins ----
  if (typeof vxRenderDays === 'function') {
    const ZAK_LOOK = { skin:3, eyes:0, eyeStyle:'dot', hair:'curly', hairColor:0, face:'stubble', top:'zkpaisley', hat:'zkcap', pants:'zkgrey', shoes:'sneaker', extra:'zkpearls', ride:'none' };
    // any other brand: its coach's card if it has its own coach sheet, else a "coming soon" silhouette under the company's name
    const coachCfg = (APP.brand && APP.brand.coach) || {};
    const cards = [
      ZAK ? { name:full, tag:'2x Golden Door Winner', sub:'Days on the way', look:ZAK_LOOK, av:'marshall' }
        : coachCfg.sprite ? { name:coachCfg.fullName || full, tag:coachCfg.vaultTag || 'Coming soon', sub:'Days on the way', look:null, av:'marshall' }
        : { name:full, tag:'Coming soon', sub:'Days on the way', look:null },
    ];
    // his face on the card: the coach in his own gear
    const face = (cv, look) => {
      const g = cv.getContext('2d'); g.clearRect(0, 0, cv.width, cv.height); g.imageSmoothingEnabled = false;
      const spr = spriteCanvas(look || { ...DEFAULT_LOOK, hair:'short' }, 'down-0', 'happy');
      const [sx, sy, sw, sh] = CROPS.bust, s = Math.min(cv.width / sw, cv.height / sh) * 1.25;
      g.drawImage(spr, sx, sy, sw, sh, Math.round((cv.width - sw * s) / 2), Math.round(cv.height - sh * s + 18), sw * s, sh * s);
      if (!look) { g.globalCompositeOperation = 'source-in'; g.fillStyle = '#2e261e'; g.fillRect(0, 0, cv.width, cv.height); g.globalCompositeOperation = 'source-over'; }
    };
    const KINDS = ['sale', 'callback', 'pitch'];
    vxRenderDays = function(){
      const el = $('vx-days'); if (!el) return;
      el.innerHTML = `<div class="vx-best"><span>Listen to the Best<i class="vx-ar l" aria-hidden="true"></i><i class="vx-ar r" aria-hidden="true"></i></span></div>
        <div class="vx-reps">${cards.map((c, i) => `<button class="vx-rc zk-ph" data-ph="card"><span class="vx-fwrap">${c.av ? `<canvas class="vx-face rise" data-av="${c.av}" width="92" height="84" aria-hidden="true"></canvas>` : `<canvas class="zk-face" data-i="${i}" width="92" height="84" aria-hidden="true"></canvas>`}</span><b>${vxEsc(c.name)}</b><em>${c.tag}</em><small>${c.sub}</small></button>`).join('')}</div>
        <div class="vx-h"><span>CONTINUE LISTENING</span><span></span></div>
        <button class="vx-cont zk-ph" data-ph="day"><span><b>${vxEsc(own)} first day drops soon</b><small>Full days at the door, redacted. Plug in and drive.</small></span><span class="vx-pb">${VX_I.play}</span></button>
        <div class="vx-h"><span>TRENDING IN REELS</span><span>Coming soon</span></div>
        <div class="vx-box">${KINDS.map((k, i) => `<button class="vx-tr zk-ph" data-ph="reel"><span class="rk">${i + 1}</span><span class="vx-th"><canvas data-k="${k}" data-s="${i + 3}"></canvas></span><span><b>Reel coming soon</b><small>${vxEsc(first)} · ${VX_KIND[k][0]}</small></span></button>`).join('')}</div>
        <div class="vx-h"><span>SAVED</span><span></span></div>
        <div class="vx-box"><div class="vx-empty"><span class="tv"></span><span>Save a reel and it lands here.</span></div></div>`;
      el.querySelectorAll('.vx-th canvas').forEach(cv => vxThumb(cv, cv.dataset.k, +cv.dataset.s));
      el.querySelectorAll('canvas.zk-face').forEach(cv => face(cv, cards[+cv.dataset.i].look));
      if (typeof vxFaces === 'function') vxFaces(el);   // his portrait from the coach sheet, blinking like the other reps' faces
      el.querySelectorAll('[data-ph]').forEach(b => b.onclick = () => {
        const k = b.dataset.ph;
        soon(k === 'reel' ? 'reels' : 'recorded days', k === 'reel' ? 'ph-film-strip' : 'ph-headphones');
      });
    };
    const baseView = vxSetView;
    vxSetView = function(v){
      if (v === 'reels') { soon('reels', 'ph-film-strip'); return; }
      return baseView.apply(this, arguments);
    };
  }

  // ---- the Library: the shelf and sections, every row a placeholder ----
  if (typeof ACE !== 'undefined' && APP.features.library !== false) {
    document.documentElement.classList.remove('not-ace');
    const SECTIONS = {
      start:    { blurb:`${own} playbook, script and fundamentals.`, groups:['Core playbook', 'Mindset'], k:['doc', 'pdf', 'form'] },
      weekly:   { blurb:'Recorded trainings and calls.', groups:['Call recordings', 'Training videos'], k:['call', 'video'] },
      scripts:  { blurb:'Audio for every stage of the pitch, every objection and every close.', groups:['The pitch', 'Objections', 'Closes'], k:['audio'] },
      doors:    { blurb:'Real sales, callbacks and misses, recorded at the door.', groups:['Video from the doors', 'Live audio'], k:['video', 'audio'] },
      checkout: { name:'Checkout', blurb:'Contracts, payment and the forms after the sale.', groups:['Contracts', 'Forms'], k:['pdf', 'form'] },
      partners: { name:'Pricing', blurb:'Price sheets and service scope.', groups:['Price sheets'], k:['sheet'] },
    };
    ACE.length = 0;
    ACE_SECTIONS.forEach(s => {
      const p = SECTIONS[s.id]; if (!p) return;
      if (p.name) s.name = p.name;
      s.blurb = p.blurb; s.groups = p.groups;
      p.groups.forEach((gname, gi) => { for (let j = 0; j < 2; j++) ACE.push({ id:`zk-${s.id}-${gi}-${j}`, t:'Coming soon', k:p.k[(gi + j) % p.k.length], s:s.id, g:gname, sub:s.id === 'partners' ? 'Price sheets' : undefined, d:`${own} file goes here.` }); });
    });
    ACE.forEach((it, i) => { it.i = i; });
    openAce = function(){ soon('resources', 'ph-books'); };
    openBooks = function(){ soon('book picks', 'ph-book-open'); };
    // the reading list's shelf: plain spines in warm greys, no count until the books are picked
    renderShelves = function(){
      const SP = ['#3a3028', '#4a3d31', '#2f2721', '#55463a'];
      document.querySelectorAll('[data-shelf]').forEach(el => { el.innerHTML = books.map((b, i) => `<span class="spine" style="height:${64 + (i * 37 + 11) % 34}%;--spine:${SP[i % SP.length]};background:${SP[i % SP.length]}"></span>`).join(''); });
      document.querySelectorAll('[data-shelf-count]').forEach(el => { el.textContent = 'Coming soon'; });
      if ($('shelf-btn')) $('shelf-btn').setAttribute('aria-label', 'Book Library, coming soon');
    };
    renderShelves();
    document.querySelectorAll('.lib-entry-sub').forEach(e => { e.textContent = `${own} reading list, coming soon.`; });
    const q = $('ace-q'); if (q) { q.placeholder = 'Search resources'; q.setAttribute('aria-label', 'Search resources'); }
    renderAce();
  }
});

// ============ A FLORIDA STREET AT THE TAIL END OF SUNSET ============
// Alston 2026-12-08: Zak's Lab is a high-end Florida neighborhood just after sunset, Christmas lights wrapped around
// the palm trees. White and cream stucco homes under terracotta tile roofs and flat-roofed modern ones, lush lawns
// and travertine walks in the last warm light, palms (royal and coconut) with lights spiraling up the trunks and
// twinkling, a strand along every roofline, and ponds holding the pink of the sky. No snow, frozen ponds or
// bundled-up neighbors in December here: the holiday dressing of other companies stays off this street.
if (ZAK && typeof renderStreet === 'function') appSafe('florida street', () => {
  if (typeof activeSeasons === 'function') activeSeasons = function(){ return []; };
  const BULBS = ['#ff3b3b', '#3bd16f', '#ffd34a', '#4aa8ff', '#fff1d6'];
  // Mediterranean mansions: stucco in cream and peach, terracotta barrel-tile roofs, arched windows,
  // wrought-iron balconies, columns at the door. Big enough that they run off the side of the screen.
  const arches = (n, z0, z1, from, step, w, rail) => { const out = []; for (let s = from; s + w <= n - 6; s += step) out.push({ k:'win', s0:s, s1:s + w, z0, z1, cols:2, arch:true, rail }); return out; };
  const medStyle = (o) => ({ roof:'hip', tex:'stucco', roofTex:'barrel', doorStyle:'panel', big:true, columns:true, ...o });
  Object.assign(ISO_STYLES, {
    medA:medStyle({ H:70, Hr:24, A:124, D:84, wall:'#f1dcc0', roofC:'#b8582f', trim:'#fff4e2', door:'#5a3520', base:'#d2b58e',
      front:(n) => [...arches(n, 8, 30, 40, 22, 12), ...arches(n, 42, 62, 40, 22, 12, true), { k:'win', s0:14, s1:26, z0:44, z1:64, cols:2, arch:true, rail:true }],
      side:(n) => [...arches(n, 8, 30, 10, 24, 12), ...arches(n, 42, 62, 10, 24, 12)] }),
    medB:medStyle({ H:64, Hr:22, A:116, D:80, wall:'#f0c9a4', roofC:'#a84a2a', trim:'#fff1dc', door:'#3e2a1c', base:'#caa27c',
      front:(n) => [...arches(n, 8, 28, 38, 26, 16), ...arches(n, 38, 56, 38, 26, 16, true), { k:'win', s0:14, s1:26, z0:40, z1:58, cols:2, arch:true }],
      side:(n) => [...arches(n, 8, 28, 12, 26, 14), ...arches(n, 38, 56, 12, 26, 14)] }),
    medC:medStyle({ H:68, Hr:20, A:128, D:86, wall:'#f6ead6', roofC:'#bf6436', trim:'#ffffff', door:'#2f4f52', base:'#d8c3a2',
      front:(n) => [...arches(n, 8, 30, 38, 20, 10), ...arches(n, 42, 60, 38, 20, 10, true), { k:'win', s0:13, s1:27, z0:42, z1:62, cols:3, arch:true, rail:true }],
      side:(n) => [...arches(n, 8, 30, 10, 22, 10), ...arches(n, 42, 60, 10, 22, 10)] }),
    medVilla:medStyle({ H:88, Hr:30, A:156, D:106, wall:'#f3e2c6', roofC:'#b05a36', trim:'#fffaf0', door:'#5a3a22', base:'#d0b28a',
      front:(n) => [...arches(n, 8, 34, 42, 24, 14), ...arches(n, 50, 78, 42, 24, 14, true), { k:'win', s0:13, s1:27, z0:52, z1:80, cols:2, arch:true, rail:true }],
      side:(n) => [...arches(n, 8, 34, 10, 26, 14), ...arches(n, 50, 78, 10, 26, 14, true)] }),
    medGrand:medStyle({ H:92, Hr:34, A:160, D:108, wall:'#efcfae', roofC:'#a9502f', trim:'#fff6e8', door:'#3a2a1e', base:'#c8a07a',
      front:(n) => [...arches(n, 8, 36, 40, 22, 12), ...arches(n, 52, 82, 40, 22, 12, true), { k:'win', s0:13, s1:27, z0:54, z1:84, cols:2, arch:true, rail:true }],
      side:(n) => [...arches(n, 8, 36, 10, 24, 12), ...arches(n, 52, 82, 10, 24, 12)] }),
  });
  HOUSE_SEQ.splice(0, HOUSE_SEQ.length, 'medA', 'medB', 'medC');
  BOSS_SEQ.splice(0, BOSS_SEQ.length, 'medVilla', 'medGrand');
  // their own footprint (A along the front, D deep), in place of the street's two fixed sizes
  const baseGeom = isoGeom;
  isoGeom = function(style, front, big){
    const sp = ISO_STYLES[style]; if (!sp || !sp.A) return baseGeom.apply(this, arguments);
    const A = sp.A, D = sp.D, U = front === 'L' ? A : D, V = front === 'L' ? D : A;
    const top = sp.H + (sp.Hr || 0) + 12, pad = 6;
    const W = U + V + 2 * pad + 1, Hh = Math.ceil((U + V) / 2) + top + 2 * pad, ox = V + pad, oy = top + pad;
    const sm = ISO_DOOR.s0 + ISO_DOOR.w / 2;
    const door = front === 'L' ? { x:sm - V + ox, y:Math.floor((sm + V) / 2) + oy } : { x:U - sm + ox, y:Math.floor((U + sm) / 2) + oy };
    return { style, front, big, A, D, U, V, W, H:Hh, ox, oy, door };
  };
  // teach the house painter arches, barrel tiles and balcony rails (its source, patched; if it ever changes shape, skip)
  try {
    let src = paintIsoHouse.toString();
    const archFn = 'const archOut = (o, s, z, p) => { if (!o.arch) return false; const r = (o.s1 - o.s0) / 2, cs = (o.s0 + o.s1) / 2, zc = o.z1 - r; return z > zc && (s - cs) * (s - cs) + (z - zc) * (z - zc) > (r + p) * (r + p); };\n';
    const reps = [
      ['const opening = (f, o) => {', archFn + '  const opening = (f, o) => {'],
      ['fill(fc, o.s0 - 1, o.s1 + 1, o.z0 - 1, o.z1 + 1, () => frame);', 'fill(fc, o.s0 - 1, o.s1 + 1, o.z0 - 1, o.z1 + 1, (s, z) => archOut(o, s, z, 1.2) ? tone(shadow(wallTex(s, z, sp.wall), sh)) : frame);'],
      ['fill(fc, o.s0, o.s1, o.z0, o.z1, (s, z) => {\n', 'fill(fc, o.s0, o.s1, o.z0, o.z1, (s, z) => {\n      if (archOut(o, s, z, 0.2)) return archOut(o, s, z, 1.2) ? tone(shadow(wallTex(s, z, sp.wall), sh)) : frame;\n'],
      ['fill(fc, o.s0 - 1, o.s1 + 1, o.z0 - 2, o.z0 - 1, () => tone(shadow(GOLD_LO, sh)));',
       'fill(fc, o.s0 - 1, o.s1 + 1, o.z0 - 2, o.z0 - 1, () => tone(shadow(o.arch ? sp.trim : GOLD_LO, sh)));\n    if (o.rail) for (let s = o.s0 - 3; s <= o.s1 + 3; s++) for (let z = o.z0 - 8; z <= o.z0 - 2; z++) if (z === o.z0 - 2 || z === o.z0 - 8 || s % 2 === 0) { const [x, y] = fc.map(s, z); put(x + (fc.shade ? 1 : -1), y + 1, tone(shadow(\'#2a2420\', sh))); }'],
      ["else if (sp.roofTex === 'gravel')",
       "else if (sp.roofTex === 'barrel') { const a = p === '+v' || p === '-v' ? u : v, m = Math.floor(a * 1.4) % 3; if (m === 0) c = shadow(c, 0.32); else if (m === 2) c = light(c, 0.16); if (Math.floor(z * 1.5) % 6 === 0) c = shadow(c, 0.2); }\n    else if (sp.roofTex === 'gravel')"],
    ];
    if (reps.every(([a]) => src.split(a).length === 2)) {
      reps.forEach(([a, b]) => { src = src.replace(a, () => b); });
      paintIsoHouse = new Function('return ' + src)();
    } else console.warn('[zak] house painter changed shape: plain windows');
  } catch (e) { console.warn('[zak] house patch', e); }
  STREET_NAMES.splice(0, STREET_NAMES.length, 'Royal Palm Way', 'Coral Ln', 'Bayshore Dr', 'Flamingo Ct', 'Ocean Blvd', 'Sea Grape Rd');

  // the houses in the last light: a touch warmer, the shadows a touch violet
  const baseHouse = paintIsoHouse;
  // while every house is a placeholder they'd all be dimmed as locked: keep them bright (the lock shows on the label)
  const ph = !!(APP.features && APP.features.placeholders);
  paintIsoHouse = function(canvas, geo, st){
    baseHouse.call(this, canvas, geo, ph && st ? { ...st, dim:false } : st);
    const g = canvas.getContext('2d'), im = g.getImageData(0, 0, canvas.width, canvas.height), d = im.data;
    for (let i = 0; i < d.length; i += 4) { if (!d[i + 3]) continue; const l = (d[i] + d[i + 1] + d[i + 2]) / 765;
      d[i] = Math.min(255, d[i] * (1.02 + 0.04 * l)); d[i + 1] = d[i + 1] * (0.95 + 0.02 * l); d[i + 2] = Math.min(255, d[i + 2] * (0.98 - 0.1 * l) + (1 - l) * 8); }
    g.putImageData(im, 0, 0);
  };
  // a strand of lights along every roofline
  const baseStop = paintStop;
  paintStop = function(s){
    baseStop(s);
    const c = s.canvas, g = c.getContext('2d'), W = c.width, H = c.height, d = g.getImageData(0, 0, W, H).data;
    const top = []; for (let x = 0; x < W; x++) { let y = 0; while (y < H && !d[(y * W + x) * 4 + 3]) y++; top[x] = y; }
    for (let x = 1; x < W - 1; x++) { const y = top[x]; if (y >= H || x % 4 !== 1 || Math.abs(top[x + 1] - y) > 2) continue;
      const col = BULBS[(((x / 4) | 0) + s.i) % BULBS.length];
      g.globalAlpha = 0.35; g.fillStyle = col; g.fillRect(x - 1, y, 4, 4); g.globalAlpha = 1; g.fillRect(x, y + 1, 2, 2); }
    s.alpha = g.getImageData(0, 0, W, H).data;
  };

  // lawns and walks: lush grass and travertine, keeping whatever light fell on them
  const hex = (c) => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
  const PAIRS = [['#2a3530', '#2e4a2c'], ['#2f3b35', '#335130'], ['#3a4740', '#456338'], ['#212a25', '#243a24'],
    ['#2c2c31', '#a08c78'], ['#28282d', '#988470'], ['#1d1d21', '#76655a'], ['#b28a45', '#e4cfa9'], ['#e3bd6e', '#f6e6c6'],
    ['#0b0b0d', '#3e3129'], ['#34343a', '#ab9782'], ['#232327', '#85735f']].map(([s, t]) => [hex(s), hex(t)]);
  const baseGround = paintGround;
  paintGround = function(){
    baseGround.apply(this, arguments);
    const cv = street.ground, g = cv.getContext('2d'), im = g.getImageData(0, 0, cv.width, cv.height), d = im.data;
    for (let i = 0; i < d.length; i += 4) {
      let best = null, bd = 1e9;
      for (const p of PAIRS) { const s = p[0], dd = Math.abs(d[i] - s[0]) + Math.abs(d[i + 1] - s[1]) + Math.abs(d[i + 2] - s[2]); if (dd < bd) { bd = dd; best = p; } }
      if (bd > 70) continue;
      const [s, t] = best; for (let k = 0; k < 3; k++) d[i + k] = Math.max(0, Math.min(255, t[k] + (d[i + k] - s[k])));
    }
    g.putImageData(im, 0, 0);
  };
  // the ponds hold the sky: pink and peach where they were blue
  const basePond = paintPond;
  paintPond = function(canvas){
    basePond.apply(this, arguments);
    const g = canvas.getContext('2d'), im = g.getImageData(0, 0, canvas.width, canvas.height), d = im.data, W = canvas.width;
    for (let i = 0; i < d.length; i += 4) { if (!d[i + 3] || !(d[i + 2] > d[i] + 10 && d[i + 2] >= d[i + 1] - 5)) continue;
      const y = (i / 4 / W) | 0, l = (d[i] + d[i + 1] + d[i + 2]) / 765, warm = y < canvas.height * 0.45;
      d[i] = 120 + l * 150; d[i + 1] = (warm ? 70 : 58) + l * 110; d[i + 2] = (warm ? 96 : 120) + l * 80; }
    g.putImageData(im, 0, 0);
  };

  // palms: a tall royal palm and a leaning coconut palm, lights spiraling up the trunk. The neighborhood's are big
  // (56x128); the ones along the far promenade (data-small) stay 32x72
  const PALM = { W:56, H:128, fx:28, fy:125 }, PALM_SM = { W:32, H:72, fx:16, fy:70 };
  window.ZK_PALM = PALM;
  let tick = 0;
  paintTree = function(canvas, kind, t){
    const small = canvas.dataset.small === '1', P = small ? PALM_SM : PALM, sc = small ? 1 : 1.75;
    const W = P.W, H = P.H, k = kind ? 1 : 0, ph = t == null ? tick : t, foot = P.fy, c0 = P.fx;
    canvas.dataset.kind = k;
    const bend = (y) => k ? Math.round(Math.sin((foot - y) / (34 * sc)) * 6 * sc) : 0;
    const crownY = Math.round((k ? 16 : 12) * sc), cx = c0 + bend(crownY), sp = small ? 4 : 6;
    const bulbs = [];
    const g = pixelCanvas(canvas, W, H, (put) => {
      // trunk: bark, not a pole. Warm grey-tan for the royal palm, ringed brown for the coconut; lit on the left,
      // dark on the right, leaf-scar rings up its length (offset row to row on the coconut so they read as a
      // crosshatch), a flared foot and a slight taper toward the crown, and a little grain in every pixel.
      const BARK = k ? ['#a8865f', '#8a6a4b', '#6b5039', '#4a3626'] : ['#c9b291', '#aa9373', '#86705a', '#5f4f40'];
      const grain = (x, y) => ((x * 73 + y * 151) ^ (y * 31)) % 7;
      for (let y = crownY + 2; y < foot; y++) {
        const up = (foot - y) / (foot - crownY);                  // 0 at the foot, 1 at the crown
        let tw = small ? (k ? 3 : 3) : (k ? 4 + (up < 0.55 ? 1 : 0) : 5 + (up > 0.35 && up < 0.7 ? 1 : 0));
        if (!small && y > foot - 7) tw += Math.round((y - (foot - 7)) / 2.5);   // the flared foot
        else if (small && y > foot - 4) tw += 1;
        const x0 = (small ? c0 - 2 : c0 - Math.floor(tw / 2)) + bend(y);
        const ringStep = small ? 3 : (k ? 4 : 3), ring = (y - crownY) % ringStep === 0;
        for (let x = x0; x < x0 + tw; x++) {
          const t = tw > 1 ? (x - x0) / (tw - 1) : 0.5;
          let i = t < 0.22 ? 0 : t < 0.6 ? 1 : t < 0.88 ? 2 : 3;
          if (ring) { const notch = k ? ((x + Math.floor((y - crownY) / ringStep)) % 2 === 0) : (x !== x0); if (notch) i = Math.min(3, i + 1); }
          else if (grain(x, y) === 0) i = Math.min(3, i + 1);
          else if (grain(x, y) === 3 && i > 0) i -= 1;
          put(x, y, BARK[i]);
        }
        if (y > crownY + 6 && (y - crownY) % sp === 0) bulbs.push([(y / sp) % 2 < 1 ? x0 - 1 : x0 + tw, y]);
      }
      // the old frond boots under a coconut palm's crown
      if (k && !small) for (let y = crownY + 2; y < crownY + 7; y++) { const x0 = c0 - 3 + bend(y); for (let x = x0; x < x0 + 6; x++) if ((x + y) % 2) put(x, y, (x + y) % 4 === 1 ? '#7a5a36' : '#5a4026'); }
      // the green crownshaft of the royal palm
      if (!k) { const h = small ? 9 : 16, w = small ? 4 : 6, x0 = cx - w / 2;
        for (let y = crownY - 1; y < crownY + h; y++) for (let x = x0; x < x0 + w; x++) put(x, y, x < x0 + w / 2 ? '#4f7a3c' : '#3a5e2e'); }
      // fronds, arching out and drooping, lit warm on top by the last of the sun; the big ones have leaflets hanging
      const fr = small
        ? (k ? [[-1, -0.25], [1, -0.25], [-1, 0.35], [1, 0.35], [-0.4, -1], [0.5, -0.9]] : [[-1, -0.35], [1, -0.35], [-1, 0.25], [1, 0.25], [0, -1], [-0.6, -0.8], [0.6, -0.8]])
        : (k ? [[-1, -0.55], [1, -0.55], [-1, -0.05], [1, -0.05], [-0.5, -1], [0.55, -0.95], [-0.85, 0.35], [0.85, 0.35], [0, -1]]
             : [[-1, -0.6], [1, -0.6], [-1, -0.1], [1, -0.1], [0, -1], [-0.6, -1], [0.6, -1], [-0.8, 0.3], [0.8, 0.3]]);
      const len = small ? (k ? 14 : 13) : (k ? 25 : 24), droop = small ? 0.07 : 0.046;
      fr.forEach(([dx, dy]) => {
        for (let s = 0; s < len; s++) {
          const x = cx + Math.round(dx * s), y = crownY + Math.round(dy * s + s * s * droop);
          put(x, y, s < 3 ? '#3f6a36' : '#2f5a30'); put(x, y + 1, '#244a28');
          if (dy < 0 || s > 4) put(x, y - 1, s % 3 === 0 ? '#9a8a4a' : '#3f6a36');
          if (!small && s > 2 && s < len - 2) { put(x, y + 2, s % 2 ? '#2a5029' : '#244a28'); if (s % 2 === 0) { put(x, y - 2, '#3f6a36'); put(x, y + 3, '#1f4224'); } }
        }
      });
      if (k) (small ? [[-1, 2], [1, 3], [0, 3]] : [[-2, 3], [0, 4], [2, 3], [-1, 5], [1, 5]]).forEach(([dx, dy]) => { put(cx + dx, crownY + dy, '#5a3e22'); if (!small) put(cx + dx, crownY + dy + 1, '#3e2a16'); });
    });
    // the lights: each bulb with a soft halo, a few dimmed at a time so the strand twinkles
    const b = small ? 1 : 2;
    bulbs.forEach(([x, y], n) => { const col = BULBS[(n + k * 2) % BULBS.length], on = ((n * 7 + ph) % 5) !== 0;
      g.globalAlpha = on ? 0.4 : 0.15; g.fillStyle = col; g.fillRect(x - 1, y - 1, b + 2, b + 2); g.globalAlpha = on ? 1 : 0.45; g.fillRect(x, y, b, b); g.globalAlpha = 1; });
    g.fillStyle = 'rgba(0,0,0,0.35)';
    if (small) { g.fillRect(10, 70, 12, 1); g.fillRect(12, 71, 8, 1); }
    else { g.fillRect(c0 - 12, foot, 24, 1); g.fillRect(c0 - 9, foot + 1, 18, 1); g.fillRect(c0 - 5, foot + 2, 10, 1); }
  };
  // the street places trees as 28x46 with their foot at (14, 44): stand the big palms on the same spot,
  // then line every walk with an avenue of them, just outside its hedges
  const baseRender = renderStreet;
  renderStreet = function(){
    baseRender.apply(this, arguments);
    const S = street.S, wrap = $('path-wrap'); if (!wrap) return;
    const place = (c, fx, fy) => Object.assign(c.style, { left:Math.round((fx - PALM.fx) * S) + 'px', top:Math.round((fy - PALM.fy) * S) + 'px', width:Math.round(PALM.W * S) + 'px', height:Math.round(PALM.H * S) + 'px' });
    wrap.querySelectorAll('canvas.st-tree').forEach(c => { place(c, parseFloat(c.style.left) / S + 14, parseFloat(c.style.top) / S + 44); paintTree(c, +c.dataset.kind); });
    // big crowns need room: a palm standing within a crown's width of another one makes way
    { const kept = []; wrap.querySelectorAll('canvas.st-tree').forEach(c => { const x = parseFloat(c.style.left) / S + PALM.fx, y = parseFloat(c.style.top) / S + PALM.fy;
      if (kept.some(p => Math.abs(p.x - x) < 30 && Math.abs(p.y - y) < 34)) c.remove(); else kept.push({ x, y }); }); }
    // keep the avenue clear of the ponds, gardens and the bench, and of the trees already standing in the yards
    const busy = [...wrap.querySelectorAll('.st-pond, .st-garden, .st-bench, .st-fisher, .st-frog, canvas.st-tree')].map(e => {
      const x = parseFloat(e.style.left) / S, y = parseFloat(e.style.top) / S, w = parseFloat(e.style.width) / S, h = parseFloat(e.style.height) / S;
      return e.classList.contains('st-tree') ? { x:x + PALM.fx, y:y + PALM.fy, r:22 } : { x:x + w / 2, y:y + h * 0.75, r:Math.max(w, h) * 0.55 + 8 };
    });
    const off = ST_PATH + 14, N = street.stops.length, L = street.L;
    for (let k = 0; k < N - 1; k++) {
      const p = street.verts[k], even = k % 2 === 0;
      [[k % 2 ? 124 : 58, k % 4 < 2 ? 1 : -1]].forEach(([t, side], n) => [0].forEach((m) => {
        const q = even ? { u:p.u + t, v:p.v + side * off } : { u:p.u + side * off, v:p.v + t };
        const s = isoPt(q.u, q.v);
        if (s.x < 8 || s.x > street.WW - 8 || busy.some(o => Math.hypot(o.x - s.x, o.y - s.y) < o.r)) return;
        const c = document.createElement('canvas'); c.className = 'st-tree'; c.setAttribute('aria-hidden', 'true');
        paintTree(c, (k + n + m) % 2); place(c, s.x, s.y); c.style.zIndex = objZ(q.u, q.v);
        wrap.appendChild(c); busy.push({ x:s.x, y:s.y, r:22 });
      }));
    }
  };
  if (!reduceMotion) setInterval(() => {
    if (document.hidden) return; const trees = document.querySelectorAll('#path-wrap canvas.st-tree'); if (!trees.length) return;
    tick = (tick + 1) % 5; trees.forEach(c => paintTree(c, +c.dataset.kind, tick));
  }, 650);
});

// ---- the sky over the street: the last of the sunset behind a skyline of palms and rooftops ----
// A pixel sky sits between the progress card and the street (rising behind the card), the sun half down at the
// horizon, a few stars out up top, far-off palms strung with lights; the lawn nearest the horizon catches its glow.
if (ZAK && typeof renderStreet === 'function') appSafe('florida sky', () => {
  const SKY_H = 56;
  const BANDS = [[0, '#17121c'], [8, '#1f1730'], [16, '#2e1c40'], [24, '#4a2149'], [31, '#76294f'], [37, '#a8394b'], [42, '#d2573f'], [47, '#ea7f43'], [51, '#f6a85e']];
  const paintSky = (c, W) => {
    c.width = W; c.height = SKY_H; const g = c.getContext('2d');
    const R = (x, y, w, h, col) => { g.fillStyle = col; g.fillRect(x, y, w, h); };
    for (let y = 0; y < SKY_H; y++) { let b = 0; while (b + 1 < BANDS.length && BANDS[b + 1][0] <= y) b++;
      R(0, y, W, 1, BANDS[b][1]);
      if (b + 1 < BANDS.length && BANDS[b + 1][0] - y === 1) for (let x = y % 2; x < W; x += 2) R(x, y, 1, 1, BANDS[b + 1][1]); }   // dithered seam
    // stars in the dark part
    for (let i = 0; i < 18; i++) { const h = (i * 2654435761) >>> 0, x = h % W, y = (h >>> 12) % 20; R(x, y, 1, 1, i % 4 ? 'rgba(244,233,212,.55)' : '#f4e9d4'); }
    // the sun, half set, with a glow
    const sx = Math.round(W * 0.66), sy = SKY_H - 2;
    for (let y = sy - 16; y < SKY_H; y++) for (let x = sx - 22; x <= sx + 22; x++) { const r = Math.hypot(x - sx, (y - sy) * 1.2);
      if (r < 9) R(x, y, 1, 1, r < 7 ? '#ffe3a1' : '#ffc874'); else if (r < 20 && (x + y) % 2 === 0) R(x, y, 1, 1, 'rgba(255,190,110,.28)'); }
    // the skyline: low roofs, then palms, in deep violet against the glow
    const SIL = '#2a1733', SIL2 = '#3a1f40';
    for (let x = 0; x < W; x++) { const h = (((x / 23) | 0) * 2654435761) >>> 0, roof = 4 + h % 6, hip = h % 3 === 0;
      const top = SKY_H - roof - (hip ? Math.max(0, 3 - Math.abs((x % 23) - 11) / 3) | 0 : 0); R(x, top, 1, SKY_H - top, h % 2 ? SIL : SIL2); }
    const palm = (px, ph, lean) => {
      for (let y = 0; y < ph; y++) R(px + Math.round(Math.sin(y / ph * 1.4) * lean), SKY_H - y, 1, 1, SIL);
      const cx = px + Math.round(Math.sin(1.4) * lean), cy = SKY_H - ph;
      [[-1, -0.3], [1, -0.3], [-1, 0.35], [1, 0.35], [-0.4, -0.9], [0.5, -0.8]].forEach(([dx, dy]) => { for (let s = 1; s < 7; s++) R(cx + Math.round(dx * s), cy + Math.round(dy * s + s * s * 0.09), 1, 1, SIL); });
      for (let y = 4; y < ph - 2; y += 3) R(px + Math.round(Math.sin(y / ph * 1.4) * lean) + (y % 6 ? 1 : -1), SKY_H - y, 1, 1, ['#ff3b3b', '#3bd16f', '#ffd34a', '#4aa8ff'][(y / 3 + px) % 4 | 0]);   // far-off lights
    };
    [[12, 26, 2], [34, 20, -1], [58, 30, 3], [96, 22, -2], [130, 28, 2], [176, 24, -2], [236, 31, -3], [262, 21, 2], [298, 27, -2]].forEach(([x, h, l]) => { if (x < W - 4) palm(Math.round(x * W / 320), h, l); });
  };
  document.head.insertAdjacentHTML('beforeend', `<style>
    .skin-zak #page-courses .stats{ position:relative; z-index:1; }
    .zk-sky{ display:block; width:calc(100% + 40px); margin:-30px -20px 0; image-rendering:pixelated; pointer-events:none; }
    .skin-zak .path-wrap::before{ background:linear-gradient(rgba(246,168,94,.38), rgba(234,127,67,.12) 45%, rgba(234,127,67,0)); height:70px; }
  </style>`);
  const baseRender = renderStreet;
  renderStreet = function(){
    baseRender.apply(this, arguments);
    const wrap = $('path-wrap'); if (!wrap || !street.WW) return;
    let c = wrap.parentElement.querySelector('canvas.zk-sky');
    if (!c) { c = document.createElement('canvas'); c.className = 'zk-sky'; c.setAttribute('aria-hidden', 'true'); wrap.parentElement.insertBefore(c, wrap); }
    paintSky(c, street.WW);
    c.style.height = Math.round(SKY_H * street.S) + 'px';
  };
  // the lawn nearest the horizon in the sunset's glow
  const baseGround = paintGround;
  paintGround = function(){
    baseGround.apply(this, arguments);
    const cv = street.ground, g = cv.getContext('2d'), Hh = Math.min(cv.height, 220), im = g.getImageData(0, 0, cv.width, Hh), d = im.data;
    for (let i = 0; i < d.length; i += 4) { const y = (i / 4 / cv.width) | 0, k = 0.3 * (1 - y / Hh) ** 1.6;
      d[i] += (226 - d[i]) * k; d[i + 1] += (128 - d[i + 1]) * k; d[i + 2] += (92 - d[i + 2]) * k; }
    g.putImageData(im, 0, 0);
  };
});

// ============ THE BAY, THE BEND, AND LIFE IN THE COMMUNITY ============
// Alston 2026-12-08, round 3: the road no longer runs straight into the horizon. It bends and winds off the left side
// of the screen, and the space between the sunset skyline and the neighborhood is a bay with boats on it (a lit
// yacht, a sailboat, a speedboat cutting across), behind a seawall and a palm-lined promenade. Supercars and sports
// cars drive by on the road (the manager's drop-off car follows the bend too). The neighborhood reads as a private
// community of multi-million dollar homes: mowed stripes in the lawns, a paver sidewalk, hedges along every walk with
// Christmas lights on top. And more going on: a pickleball rally on a lit court, golf carts driving the walks, a guy
// practicing his golf swing, an alligator sunning by a pond, and a NO SOLICITING sign beside the street sign.
if (ZAK && typeof renderStreet === 'function' && typeof roadV === 'function') appSafe('florida life', () => {
  const BULBS = ['#ff3b3b', '#3bd16f', '#ffd34a', '#4aa8ff', '#fff1d6'];
  const hexRGB = (c) => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
  const hash = (a, b) => (((a | 0) * 73856093) ^ ((b | 0) * 19349663)) >>> 0;

  // ---- the road's shape: straight along u past the first walkway, then a long gentle bend (BEND_A, not a right
  // angle) that levels it out, and straight on off the left side of the screen. s runs along the road (equal to u on
  // the straight), off across it (+ toward the neighborhood). ----
  const BEND_R = 130, BEND_A = 50 * Math.PI / 180, SA = Math.sin(BEND_A), CA = Math.cos(BEND_A);
  const geo = () => {
    const vR = roadV(), Cv = vR + BEND_R, s1 = Math.round(street.WW * 0.62) + vR - street.X0, s0 = s1 - BEND_R * BEND_A;
    return { vR, s1, s0, Cu:s1, Cv, Eu:s1 - BEND_R * SA, Ev:Cv - BEND_R * CA };
  };
  const toRoad = (u, v, G) => {
    if (u >= G.s1) return { off:v - G.vR, s:u };
    const du = u - G.Cu, dv = v - G.Cv, phi = Math.atan2(-du, -dv);
    if (phi >= 0 && phi <= BEND_A) return { off:BEND_R - Math.hypot(du, dv), s:G.s1 - BEND_R * phi };
    const eu = u - G.Eu, ev = v - G.Ev;      // past the bend: straight on
    return { off:eu * SA + ev * CA, s:G.s0 - (-eu * CA + ev * SA) };
  };
  const roadAt = (s, off, G) => {
    if (s >= G.s1) return { u:s, v:G.vR + off, th:0 };
    if (s <= G.s0) { const d = G.s0 - s; return { u:G.Eu + off * SA - d * CA, v:G.Ev + off * CA + d * SA, th:-BEND_A }; }
    const phi = (G.s1 - s) / BEND_R, rr = BEND_R - off;
    return { u:G.Cu - rr * Math.sin(phi), v:G.Cv - rr * Math.cos(phi), th:-phi };
  };
  // where the road leaves the screen, each end, in s
  const ends = (G) => { let a = G.s0; while (a > G.s0 - 2000) { const p = roadAt(a, 0, G); if (p.u - p.v + street.X0 < -70) break; a -= 4; } return { a, b:(street.WW - street.X0 + G.vR) + 70 }; };
  const RH = ROAD_HALF;
  const SIDEWALK = 8, HEDGE = 4, PROM = 8, WALL = 3;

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
    // shadow on the ground first
    g.fillStyle = 'rgba(0,0,0,0.38)';
    for (let x = -1; x <= M.len + 1; x += 0.5) for (let y = -1; y <= M.wid + 1; y += 0.5) { const lx = x - M.len / 2, ly = y - M.wid / 2, u = lx * co - ly * si, v = lx * si + ly * co; g.fillRect(Math.round(u - v + OX + 1), Math.floor((u + v) / 2 + OY + 1), 1, 1); }
    const buf = new Map();
    pts.forEach(([u, v, z, nu, nv, nz, col]) => {
      if (nz < 0.5 && nu < -0.05 && nv < -0.05) return;
      const k = col[0] === '!' ? 1 : nz > 0.5 ? 1.08 : nu > 0 && nu >= nv ? 0.74 : 0.95;
      buf.set(Math.round(u - v + OX) + ',' + Math.floor((u + v) / 2 - z + OY), col[0] === '!' ? col.slice(1) : shade(col, k));
    });
    buf.forEach((col, k) => { const [x, y] = k.split(',').map(Number); g.fillStyle = col; g.fillRect(x, y, 1, 1); });
    const edge = []; buf.forEach((_, k) => { const [x, y] = k.split(',').map(Number); [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([p, q]) => { if (!buf.has((x + p) + ',' + (y + q))) edge.push([x + p, y + q]); }); });
    g.fillStyle = '#120c10'; edge.forEach(([x, y]) => g.fillRect(x, y, 1, 1));
    if (voxCache.size > 400) voxCache.clear();
    voxCache.set(ck, c); return c;
  };
  // a model: solids with a height field; col(x, y, z, face) gives each surface point's color ('!' = lit, no shading)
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
    { kind:'super', color:'#d81e2b' }, { kind:'super', color:'#f2c230' }, { kind:'sport', color:'#f4f2ee' }, { kind:'super', color:'#8fdc2a' },
    { kind:'sport', color:'#1c1c22' }, { kind:'super', color:'#ff7a1a' }, { kind:'sport', color:'#2a6ad8' }, { kind:'sport', color:'#b9bcc2' },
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
      if (f === 'top' && sup && x > LEN - 9 && Math.abs(y - WID / 2) < 2.5 && (x * 2 | 0) % 3 === 0) return dark;   // hood vents
      return color; });
    // the cabin: low glass, a roof in the body color
    m.solid(cab0, cab1, 2, WID - 2, 6.5, (x) => sup ? 9.5 - Math.max(0, (x - (cab1 - 4)) * 0.5) - Math.max(0, (cab0 + 3 - x) * 0.5) : 10 - Math.max(0, (x - (cab1 - 3)) * 0.6),
      (x, y, z, f) => f === 'top' ? color : z > 7.2 ? glass : color);
    if (sup) m.solid(0, 2, 1, WID - 1, 6, 8, () => dark);    // the wing
    [5.5, LEN - 6.5].forEach(cx => { m.wheel(cx, -0.2, 3); m.wheel(cx, WID + 0.2, 3); });
    return m;
  };
  const buildCart = (shirt, skin) => () => {
    const LEN = 18, WID = 10, m = model(LEN, WID);
    m.solid(0, LEN, 0, WID, 1.5, (x) => x > 13 ? 5 : x < 4 ? 6 : 4.5, (x, y, z, f) => f !== 'top' && z < 2.5 ? '#bdb8ad' : f === 'front' && z > 3.5 && (y < 3 || y > WID - 3) ? '!#fff6c8' : '#f2f0ea');
    m.solid(5, 9, 1, WID - 1, 4.5, 8, (x, y, z, f) => f === 'top' ? '#c9a27a' : '#a8845e');     // the bench seat back
    m.solid(9, 12, 2, 5, 4.5, 9, (x, y, z) => z > 8 ? skin : shirt);                          // the driver
    m.solid(9.5, 11.5, 2.5, 4.5, 9, 11, () => skin);
    [[1, 1], [1, WID - 1], [14, 1], [14, WID - 1]].forEach(([x, y]) => m.solid(x, x + 0.5, y, y + 0.5, 5, 14, () => '#2a2a30'));   // roof posts
    m.solid(-1, 15, 0, WID, 14, 15, (x, y, z, f) => (f === 'top' || f === 'side') && ((x * 2 | 0) + (y * 2 | 0)) % 4 === 0 && (x < 0.6 || x > 15.4 || y < 0.6 || y > WID - 0.6) ? '!' + BULBS[((x + y) | 0) % BULBS.length] : f === 'top' ? '#ece4d2' : '#cfc6b2');   // roof, lights on its edge
    [3.5, 14].forEach(cx => { m.wheel(cx, -0.2, 2); m.wheel(cx, WID + 0.2, 2); });
    return m;
  };

  // ---- the ground: water, seawall, promenade, the bending road, the sidewalk and hedges, lawn stripes, the court ----
  const COURT = { a0:34, a1:128, b0:44, b1:88 };          // in yard 0: a along the first walkway, b back from it
  const courtUV = () => { const p = street.verts[0]; return { u0:p.u + COURT.a0, u1:p.u + COURT.a1, v0:p.v - COURT.b1, v1:p.v - COURT.b0 }; };
  const C = (h) => hexRGB(h);
  const COL = { asph:C('#2a2a30'), asph2:C('#323238'), dash:C('#d6aa46'), edgeL:C('#8a8a92'), curb:C('#8c8278'), curbD:C('#5e554c'),
    pav:C('#cbb79a'), pav2:C('#c2ad8f'), pavJ:C('#a8957c'), cap:C('#e2d3b6'), capJ:C('#bfae8e'), wallSh:C('#3a2a36'),
    hTop:C('#4f8a3c'), hTop2:C('#62a04a'), hSide:C('#2e5f2c'), hSide2:C('#244d24'), hShadow:C('#1d331c'),
    court:C('#2d6aa6'), court2:C('#2a64a0'), apron:C('#3a6e58'), line:C('#f2f2ee'), net:C('#1b1f25'), netTop:C('#f4f4f0'), post:C('#2a2a30') };
  paintRoad = function(){
    const cv = street.ground; if (!cv) return;
    const g = cv.getContext('2d'), Wc = cv.width, Hc = cv.height, id = g.getImageData(0, 0, Wc, Hc), d = id.data;
    const { X0, Y0, L } = street, G = geo(), N = street.stops.length, sunX = Math.round(Wc * 0.66);
    const set = (x, y, c, a) => { if (x < 0 || y < 0 || x >= Wc || y >= Hc) return; const i = (y * Wc + x) * 4;
      if (a == null || a >= 1) { d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; d[i + 3] = 255; }
      else { d[i] = d[i] + (c[0] - d[i]) * a; d[i + 1] = d[i + 1] + (c[1] - d[i + 1]) * a; d[i + 2] = d[i + 2] + (c[2] - d[i + 2]) * a; } };
    const scr = (u, v) => [Math.round(u - v + X0), Math.floor((u + v) / 2 + Y0)];
    // lawn stripes, like a fresh mow (every grass pixel, before anything is laid over it)
    for (let y = 0; y < Hc; y++) for (let x = 0; x < Wc; x++) { const i = (y * Wc + x) * 4, r = d[i], gg = d[i + 1], b = d[i + 2];
      if (!(gg > r + 8 && gg > b + 4)) continue;
      const a = x - X0, bb = 2 * (y - Y0), u = (bb + a) / 2; if (Math.floor(u / 12) % 2) { d[i] = r * 1.1; d[i + 1] = Math.min(255, gg * 1.1); d[i + 2] = b * 1.06; } }
    // the bay, the seawall, the promenade, the road and the sidewalk, by distance from the road's center
    const top = Math.min(Hc, 360);
    for (let y = 0; y < top; y++) for (let x = 0; x < Wc; x++) {
      const a = x - X0, b = 2 * (y - Y0), u = (b + a) / 2, v = (b - a) / 2, { off, s } = toRoad(u, v, G), ao = Math.abs(off), n = hash(x, y);
      if (off < -(RH + PROM + WALL)) {                   // water: the sky's colors, ripples, the sun's path
        const t = Math.min(1, y / 110), base = t < 0.4 ? [140 - t * 120, 74 - t * 40, 99 - t * 10] : [92 - (t - 0.4) * 80, 58 - (t - 0.4) * 30, 95 - (t - 0.4) * 30];
        set(x, y, base.map(Math.round));
        const rip = hash(Math.floor(x / 6) + (y % 3), y);
        if (rip % 9 === 0) set(x, y, t < 0.35 ? [240, 160, 112] : [154, 90, 122], 0.7);
        if (Math.abs(x - sunX) < 3 + y * 0.14 && y % 2 === 0 && n % 3) set(x, y, [255, 200, 116], Math.max(0, 0.85 - y / 120));
        continue;
      }
      if (off < -(RH + PROM)) { set(x, y, off < -(RH + PROM + WALL - 1) ? COL.wallSh : (Math.floor(s / 6) % 2 ? COL.cap : (Math.round(s) % 6 === 0 ? COL.capJ : COL.cap))); continue; }   // seawall cap
      if (ao <= RH) {                                    // the road
        if (RH - ao < 1) set(x, y, off > 0 ? COL.curb : COL.curbD);
        else if (ao < 0.6 && ((Math.floor(s) % 12) + 12) % 12 < 6) set(x, y, COL.dash);
        else if (RH - ao < 2) set(x, y, COL.edgeL);
        else set(x, y, n % 9 === 0 ? COL.asph2 : COL.asph);
        continue;
      }
      if (ao <= RH + (off > 0 ? SIDEWALK : PROM)) {      // paver sidewalk (near side) and promenade (far side)
        const along = ((s % 6) + 6) % 6, acr = ((ao % 4) + 4) % 4;
        set(x, y, along < 0.6 || acr < 0.5 ? COL.pavJ : (Math.floor(s / 6) + Math.floor(ao / 4)) % 2 ? COL.pav : COL.pav2);
      }
    }
    // the court: an apron, the blue court with its lines and kitchen, the net
    const cu = courtUV(), mid = (cu.u0 + cu.u1) / 2, kit = 15;
    for (let u = cu.u0 - 4; u <= cu.u1 + 4; u += 0.5) for (let v = cu.v0 - 4; v <= cu.v1 + 4; v += 0.5) {
      const [x, y] = scr(u, v), inC = u >= cu.u0 && u <= cu.u1 && v >= cu.v0 && v <= cu.v1;
      if (!inC) { set(x, y, COL.apron); continue; }
      const line = u - cu.u0 < 1 || cu.u1 - u < 1 || v - cu.v0 < 1 || cu.v1 - v < 1 || Math.abs(u - mid - kit) < 0.5 || Math.abs(u - mid + kit) < 0.5 || (Math.abs(v - (cu.v0 + cu.v1) / 2) < 0.5 && Math.abs(u - mid) > kit);
      set(x, y, line ? COL.line : (Math.abs(u - mid) < kit ? COL.court2 : COL.court));
    }
    // court lights: four posts at the apron's corners and a sagging strand between each pair
    const posts = [[cu.u0 - 4, cu.v0 - 4], [cu.u1 + 4, cu.v0 - 4], [cu.u1 + 4, cu.v1 + 4], [cu.u0 - 4, cu.v1 + 4]];
    const strand = [];
    posts.forEach(([u, v], i) => { const [u2, v2] = posts[(i + 1) % 4]; for (let t = 0; t <= 1.001; t += 0.04) { const [x, y] = scr(u + (u2 - u) * t, v + (v2 - v) * t); strand.push([x, Math.round(y - 16 + Math.sin(t * Math.PI) * 5), (i * 25 + Math.round(t * 25))]); } });
    // the net, a dark band with white tape, standing between its two posts
    for (let v = cu.v0 - 1; v <= cu.v1 + 1; v += 0.5) { const [x, y] = scr(mid, v); for (let z = 0; z < 4; z++) set(x, y - z, COL.net, (x + z) % 2 ? 0.85 : 0.55); set(x, y - 4, COL.netTop); }
    [cu.v0 - 1.5, cu.v1 + 1.5].forEach(v => { const [x, y] = scr(mid, v); for (let z = 0; z < 6; z++) set(x, y - z, COL.post); });
    // hedges: a low clipped box hedge along both sides of every walk, the road's sidewalk, and around the court,
    // with gaps for the corners, the front walks and the gate
    const hedge = (u0, u1, v0, v1, gapFn) => {
      const cols = []; for (let u = u0; u <= u1; u += 0.5) for (let v = v0; v <= v1; v += 0.5) { if (gapFn && gapFn(u, v)) continue; cols.push([u, v]); }
      cols.sort((p, q) => (p[0] + p[1]) - (q[0] + q[1]));
      cols.forEach(([u, v]) => { const [x, y] = scr(u, v), h = 5, n = hash(u * 2, v * 2);
        set(x + 1, y + 1, COL.hShadow, 0.5);
        for (let z = 0; z < h; z++) set(x, y - z, z < 2 ? COL.hSide2 : COL.hSide);
        set(x, y - h, n % 5 === 0 ? COL.hTop2 : COL.hTop); });
      // lights along the top, down its middle
      const lu = (u0 + u1) / 2, lv = (v0 + v1) / 2, along = (u1 - u0) > (v1 - v0);
      for (let t = along ? u0 + 2 : v0 + 2, k = 0; t <= (along ? u1 : v1) - 2; t += 5, k++) {
        const u = along ? t : lu, v = along ? lv : t; if (gapFn && gapFn(u, v)) continue;
        const [x, y] = scr(u, v), c = C(BULBS[(((k + Math.round(u + v)) % BULBS.length) + BULBS.length) % BULBS.length]);
        [[-1, 0], [1, 0], [0, -1], [0, 1]].forEach(([p, q]) => set(x + p, y - 6 + q, c, 0.35)); set(x, y - 6, c);
      }
    };
    const w = ST_PATH;
    for (let k = -1; k < N - 1; k++) {
      const p = street.verts[k], even = (k & 1) === 0, A0 = 20, A1 = L - 20;
      [[w + 2, w + 5], [-(w + 5), -(w + 2)]].forEach(([c0, c1]) => {
        if (even) hedge(p.u + A0, p.u + A1, p.v + c0, p.v + c1); else hedge(p.u + c0, p.u + c1, p.v + A0, p.v + A1);
      });
    }
    // along the road: a hedge behind the sidewalk, open at the gate where the first walk comes in (and the signs)
    const g0 = street.verts[-1].u;
    for (let s = Math.max(G.s1, ends(G).a); s < ends(G).b; s += 30) {
      const s2 = Math.min(s + 30, ends(G).b);
      hedge(s, s2, G.vR + RH + SIDEWALK, G.vR + RH + SIDEWALK + HEDGE, (u) => u > g0 - w - 6 && u < g0 + 60);
    }
    for (let t = ends(G).a; t < G.s1; t += 3) { const p = roadAt(t, RH + SIDEWALK + 2, G); hedge(p.u - 1.5, p.u + 1.5, p.v - 1.5, p.v + 1.5); }   // and along the bend and on to the left
    // around the court, open at the gate side
    hedge(cu.u0 - 8, cu.u1 + 8, cu.v1 + 5, cu.v1 + 8, (u) => Math.abs(u - mid) < 6);
    g.putImageData(id, 0, 0);
    // the strand of court lights on top, with soft halos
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
    .zk-w{ position:absolute; left:0; top:0; image-rendering:pixelated; pointer-events:none; }
    .zk-ball{ position:absolute; width:calc(var(--S) * 2px); height:calc(var(--S) * 2px); background:#e6f24a; border-radius:1px; box-shadow:0 0 0 calc(var(--S) * .5px) #1a1a10; pointer-events:none; }
  </style>`);
  const mk = (wrap, cls) => { const c = document.createElement('canvas'); c.className = 'zk-w ' + (cls || ''); c.setAttribute('aria-hidden', 'true'); wrap.appendChild(c); return c; };
  const at = (el, x, y, w, h, z) => { const S = street.S; Object.assign(el.style, { transform:`translate(${Math.round(x * S)}px, ${Math.round(y * S)}px)`, width:Math.round(w * S) + 'px', height:Math.round(h * S) + 'px' }); if (z != null) el.style.zIndex = z; };
  const toUV = (x, y) => { const a = x - street.X0, b = 2 * (y - street.Y0); return { u:(b + a) / 2, v:(b - a) / 2 }; };
  const OUTL = (c) => { const g = c.getContext('2d'), W = c.width, H = c.height, im = g.getImageData(0, 0, W, H), dd = im.data, A = (x, y) => x >= 0 && y >= 0 && x < W && y < H && dd[(y * W + x) * 4 + 3] > 200;
    const e = []; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (!A(x, y) && (A(x - 1, y) || A(x + 1, y) || A(x, y - 1) || A(x, y + 1))) e.push([x, y]);
    g.fillStyle = '#120c10'; e.forEach(([x, y]) => g.fillRect(x, y, 1, 1)); };
  const R = (g, x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x, y, w, h); };

  // boats on the bay
  const paintYacht = (c, t) => { c.width = 74; c.height = 34; const g = c.getContext('2d');
    R(g, 4, 20, 64, 6, '#f2efe8'); R(g, 2, 18, 4, 3, '#f2efe8'); R(g, 66, 19, 6, 2, '#f2efe8'); R(g, 6, 24, 60, 2, '#d8d2c6'); R(g, 4, 22, 64, 1, '#20283a');
    R(g, 14, 13, 44, 7, '#f6f3ec'); R(g, 16, 15, 40, 2, '#1c2430'); R(g, 22, 8, 26, 5, '#f6f3ec'); R(g, 24, 9, 22, 2, '#1c2430'); R(g, 30, 4, 10, 4, '#eeeae2');
    R(g, 35, 0, 1, 4, '#b9bcc2'); R(g, 33, 1, 5, 1, '#b9bcc2');
    // warm cabin glow in a few windows
    [[18, 15], [28, 15], [44, 15], [27, 9], [38, 9]].forEach(([x, y]) => R(g, x, y, 3, 2, '#ffd78a'));
    OUTL(c);
    // string lights from bow to mast to stern, twinkling
    const pts = []; for (let i = 0; i <= 10; i++) pts.push([3 + i * 3.2, 18 - i * 1.7]); for (let i = 0; i <= 10; i++) pts.push([35 + i * 3.4, 1 + i * 1.7]);
    pts.forEach(([x, y], i) => { const on = (i + t) % 4 !== 0; g.fillStyle = BULBS[i % BULBS.length]; g.globalAlpha = on ? 1 : 0.35; g.fillRect(Math.round(x), Math.round(y), 1, 1); });
    g.globalAlpha = 1;
    // reflection
    g.fillStyle = 'rgba(255,230,200,0.18)'; for (let x = 6; x < 66; x += 2) g.fillRect(x, 28 + (x % 4 === 0 ? 1 : 0), 1, 1);
  };
  const paintSail = (c, t) => { c.width = 28; c.height = 40; const g = c.getContext('2d');
    R(g, 13, 2, 1, 30, '#c9c2b6');
    for (let y = 4; y < 30; y++) { const w = Math.round((y - 4) * 0.42); R(g, 14, y, w, 1, y % 5 ? '#f6e3d0' : '#e9c9b0'); }
    for (let y = 8; y < 28; y++) { const w = Math.round((y - 8) * 0.3); R(g, 12 - w, y, w, 1, '#efd2bc'); }
    R(g, 4, 31, 22, 3, '#1e2f52'); R(g, 6, 34, 18, 1, '#16223c'); R(g, 3, 30, 3, 2, '#1e2f52');
    OUTL(c);
    [[13, 2], [13, 10], [13, 18]].forEach(([x, y], i) => { g.fillStyle = BULBS[(i + t) % BULBS.length]; g.fillRect(x, y, 1, 1); });
    g.fillStyle = 'rgba(255,220,190,0.18)'; for (let x = 6; x < 24; x += 2) g.fillRect(x, 37, 1, 1);
  };
  const paintSpeed = (c, t) => { c.width = 64; c.height = 16; const g = c.getContext('2d');
    R(g, 36, 8, 24, 4, '#f4f2ee'); R(g, 58, 7, 4, 3, '#f4f2ee'); R(g, 36, 10, 24, 1, '#c42a2a'); R(g, 44, 4, 8, 4, '#1c2430'); R(g, 43, 4, 1, 4, '#b9bcc2');
    R(g, 46, 3, 3, 2, '#c58a5e');
    OUTL(c);
    // the wake behind it
    for (let x = 0; x < 36; x++) { const sp = Math.round(x * 0.12), k = (x + t) % 3; g.fillStyle = `rgba(255,240,226,${(0.15 + x / 36 * 0.6).toFixed(2)})`; g.fillRect(x, 11 - sp + (k === 0 ? 1 : 0), 1, 1); g.fillRect(x, 12 + sp, 1, 1); }
  };

  // the gator: lying on the bank, tail swinging, jaws opening now and then
  const paintGator = (c, open, tail) => { c.width = 48; c.height = 16; const g = c.getContext('2d');
    const B = '#4d6a32', D = '#36502a', Lt = '#7d8f4a', bel = '#c9c08a';
    for (let x = 0; x < 16; x++) { const y = 10 + Math.round(Math.sin(x / 5 + tail) * 1.5 * (1 - x / 16)), th = Math.max(1, Math.round(x / 5)); R(g, x, y - th + 1, 1, th + 1, x % 3 ? B : D); }
    R(g, 14, 7, 20, 6, B); R(g, 14, 12, 20, 1, bel);
    for (let x = 15; x < 34; x += 2) R(g, x, 6, 1, 1, D);
    [[17, 12], [29, 12]].forEach(([x, y]) => { R(g, x, y, 2, 3, D); R(g, x - 1, y + 2, 1, 1, D); R(g, x + 2, y + 2, 1, 1, D); });
    // head and snout; the top jaw lifts when it opens
    R(g, 33, 8, 6, 4, B); R(g, 34, 7, 2, 1, Lt); R(g, 35, 7, 1, 1, '#e8d86a'); R(g, 35, 6, 1, 1, '#120c10');
    if (open) { R(g, 38, 5, 9, 2, B); R(g, 38, 7, 9, 1, '#d9505a'); R(g, 39, 7, 1, 1, '#f4f4f0'); R(g, 42, 7, 1, 1, '#f4f4f0'); R(g, 45, 7, 1, 1, '#f4f4f0'); R(g, 38, 10, 9, 2, B); R(g, 38, 9, 9, 1, '#d9505a'); }
    else { R(g, 38, 8, 9, 3, B); R(g, 38, 10, 9, 1, D); [40, 43, 46].forEach(x => R(g, x, 10, 1, 1, '#f4f4f0')); R(g, 46, 8, 1, 1, '#120c10'); }
    OUTL(c); g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(4, 15, 40, 1);
  };

  // the golfer: polo and cap, a mat and a bucket of balls; address, backswing, top, impact, follow-through
  const GOLFER = { skin:1, eyes:0, eyeStyle:'dot', hair:'short', hairColor:2, face:'none', top:'zkpolo', hat:'cap', pants:'slacks', shoes:'loafers', extra:'none', ride:'none' };
  const CLUB = [[[20, 33], [28, 49]], [[20, 33], [9, 40]], [[20, 31], [8, 18]], [[20, 33], [27, 49]], [[20, 31], [30, 16]]];
  const paintGolfer = (c, f, ballX) => { c.width = 64; c.height = 56; const g = c.getContext('2d');
    R(g, 8, 50, 34, 4, '#3f8a4a'); R(g, 8, 50, 34, 1, '#57a85e');              // the mat
    R(g, 44, 46, 7, 7, '#2a2a30'); R(g, 45, 45, 5, 1, '#f4f4f0'); R(g, 46, 44, 2, 1, '#f4f4f0');   // the bucket
    if (f < 3) R(g, 28, 49, 2, 1, '#ffffff');
    g.drawImage(spriteCanvas(GOLFER, 'side-0', 'happy'), 2, 2);
    const [[x0, y0], [x1, y1]] = CLUB[f];
    const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0));
    for (let i = 0; i <= n; i++) R(g, Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n), 1, 1, i > n - 2 ? '#d9dce0' : '#8d9298');
    R(g, x0 - 1, y0 - 1, 3, 3, '#e0b088');        // the hands on the grip
    if (ballX != null) R(g, Math.round(ballX), Math.round(48 - Math.sin(Math.min(1, ballX / 64) * Math.PI) * 30), 1, 1, '#ffffff');
  };

  // the pickleball players
  const PB = [
    { skin:3, eyes:0, eyeStyle:'dot', hair:'buzz', hairColor:0, face:'none', top:'zksand', hat:'none', pants:'zkgrey', shoes:'sneaker', extra:'none', ride:'none', paddle:'#e0482a' },
    { skin:0, eyes:1, eyeStyle:'dot', hair:'short', hairColor:5, face:'none', top:'zkpolo', hat:'cap', pants:'slacks', shoes:'sneaker', extra:'zkjackets', ride:'none', paddle:'#2a7ad8' },
  ];
  const paintPlayer = (c, look, swing) => { c.width = 44; c.height = 54; const g = c.getContext('2d');
    const { paddle, ...L } = look;
    g.drawImage(spriteCanvas(L, swing ? 'attack' : 'down-0', 'happy'), 2, 2);
    if (swing) { R(g, 37, 17, 5, 6, paddle); R(g, 37, 17, 5, 1, '#f4f4f0'); R(g, 36, 22, 2, 2, '#2a2a30'); }
    else { R(g, 30, 29, 5, 6, paddle); R(g, 30, 29, 5, 1, '#f4f4f0'); R(g, 29, 34, 2, 2, '#2a2a30'); }
  };

  // the NO SOLICITING sign, painted fine like the street sign so it reads
  const SK = 4, SW = 40, SH = 60;
  const paintNoSolicit = (cv) => { cv.width = SW * SK; cv.height = SH * SK; const g = cv.getContext('2d');
    const P = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x * SK, y * SK, w * SK, h * SK); };
    P(16, SH - 2, 9, 2, 'rgba(0,0,0,.22)');
    P(19, 12, 2, SH - 13, '#9a9ea5'); P(19, 12, 1, SH - 13, '#c9ccd1');
    P(4, 4, 32, 21, '#7a0f16'); P(5, 5, 30, 19, '#f7f4ee'); P(6, 6, 28, 17, '#c8202a'); P(7, 7, 26, 15, '#f7f4ee');
    g.fillStyle = '#c8202a'; g.textAlign = 'center'; g.textBaseline = 'alphabetic';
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
    wrap.querySelectorAll('.zk-w, .zk-ball').forEach(e => e.remove());
    const S = street.S, G = geo(), E = ends(G), N = street.stops.length, WW = street.WW;
    const treeFoot = (t) => toUV((parseFloat(t.style.left) / S) + ZK_PALM.fx, (parseFloat(t.style.top) / S) + ZK_PALM.fy);
    const clearTrees = (fn) => wrap.querySelectorAll('canvas.st-tree').forEach(t => { const q = treeFoot(t); if (fn(q.u, q.v)) t.style.display = 'none'; });

    // palms along the waterfront promenade, lit like the rest
    for (let s = E.a + 40, i = 0; s < E.b - 30; s += 44, i++) {
      const p = roadAt(s, -(RH + PROM / 2), G), q = isoPt(p.u, p.v); if (q.x < 6 || q.x > WW - 6) continue;
      const c = document.createElement('canvas'); c.className = 'st-tree zk-w'; c.setAttribute('aria-hidden', 'true'); wrap.appendChild(c); c.dataset.small = '1';
      paintTree(c, i % 2); at(c, q.x - 16, q.y - 70, 32, 72, objZ(p.u, p.v));
    }
    // boats: the yacht at anchor, a sailboat on the far side, a speedboat crossing now and then
    const yacht = mk(wrap), sail = mk(wrap), speed = mk(wrap);
    let tw = 0;
    paintYacht(yacht, 0); paintSail(sail, 0); paintSpeed(speed, 0);
    const yx = WW * 0.72, sx = WW * 0.08;
    at(yacht, yx - 37, 10, 74, 34, 5); at(sail, sx, 0, 28, 40, 5);
    let sp = { x:-80, dir:1, wait:2 };
    every(() => {
      tw = (tw + 1) % 20;
      const bob = tw % 4 < 2 ? 0 : 1;
      if (tw % 2 === 0) { paintYacht(yacht, tw >> 1); paintSail(sail, tw >> 1); }
      at(yacht, yx - 37, 10 + bob, 74, 34); at(sail, sx, 1 - bob, 28, 40);
      if (sp.wait > 0) { sp.wait--; speed.style.opacity = '0'; return; }
      speed.style.opacity = '1'; sp.x += sp.dir * 5; paintSpeed(speed, tw);
      at(speed, sp.x, 4, 64, 16, 6); speed.style.transform += sp.dir < 0 ? ' scaleX(-1)' : '';
      if (sp.x > WW + 20 || sp.x < -90) { sp.dir *= -1; sp.wait = 30 + Math.floor(Math.random() * 40); }
    }, 160);

    // the court: clear the palms off it, then two players rallying, the ball bouncing in the kitchen
    const cu = courtUV();
    clearTrees((u, v) => u > cu.u0 - 30 && u < cu.u1 + 40 && v > cu.v0 - 24 && v < cu.v1 + 60);
    { const cs = [[cu.u0, cu.v0], [cu.u1, cu.v0], [cu.u0, cu.v1], [cu.u1, cu.v1]].map(([u, v]) => isoPt(u, v)), x0 = Math.min(...cs.map(p => p.x)), x1 = Math.max(...cs.map(p => p.x)), y0 = Math.min(...cs.map(p => p.y)), y1 = Math.max(...cs.map(p => p.y));
      wrap.querySelectorAll('canvas.st-tree').forEach(t => { const fx = parseFloat(t.style.left) / S + ZK_PALM.fx, fy = parseFloat(t.style.top) / S + ZK_PALM.fy; if (fx > x0 - 18 && fx < x1 + 18 && fy > y0 && fy < y1 + 110) t.style.display = 'none'; }); }   // and the ones standing in front of it
    const mid = (cu.u0 + cu.u1) / 2, vm = (cu.v0 + cu.v1) / 2;
    const pl = PB.map((look, i) => ({ look, el:mk(wrap), u:i ? cu.u1 - 14 : cu.u0 + 14, v:vm, tv:vm, swing:0 }));
    const ball = document.createElement('i'); ball.className = 'zk-ball'; ball.setAttribute('aria-hidden', 'true'); wrap.appendChild(ball);
    const drawPl = (p) => { paintPlayer(p.el, p.look, p.swing > 0); const q = isoPt(p.u, p.v); at(p.el, q.x - 22, q.y - 52, 44, 54, objZ(p.u, p.v)); };
    pl.forEach(drawPl);
    let rally = { from:0, t:0, v0:vm, v1:vm + 6 };
    every(() => {
      if (reduceMotion) return;
      rally.t += 0.05;
      const A = pl[rally.from], B = pl[1 - rally.from];
      if (rally.t >= 1) { B.swing = 3; rally = { from:1 - rally.from, t:0, v0:rally.v1, v1:cu.v0 + 5 + Math.random() * (cu.v1 - cu.v0 - 10) }; pl[1 - rally.from].tv = rally.v1; }
      const t = rally.t, ua = A.u + (rally.from ? -4 : 4), ub = B.u + (rally.from ? 4 : -4), u = ua + (ub - ua) * t, v = rally.v0 + (rally.v1 - rally.v0) * t;
      // up, a bounce in the kitchen on the far side of the net, up again to the paddle
      const h = t < 0.72 ? Math.sin(t / 0.72 * Math.PI) * 24 + 4 * (1 - t / 0.72) : Math.sin((t - 0.72) / 0.28 * Math.PI) * 9;
      const q = isoPt(u, v);
      ball.style.transform = `translate(${Math.round((q.x - 1) * S)}px, ${Math.round((q.y - 12 - h) * S)}px)`; ball.style.zIndex = objZ(u, v) + 5;
      pl.forEach(p => { p.v += Math.max(-1.2, Math.min(1.2, p.tv - p.v)); if (p.swing > 0) p.swing--; drawPl(p); });
    }, 50);

    // golf carts on the walks: each drives a run of walkway back and forth, turning at the bends
    const CARTS = [{ from:1, to:5, shirt:'#e0482a', skin:'#c58a5e' }, { from:6, to:10, shirt:'#2a7ad8', skin:'#e0b088' }].filter(c => c.to < N - 1);
    CARTS.forEach((cfg, ci) => {
      const el = mk(wrap), key = 'cart' + ci, build = buildCart(cfg.shirt, cfg.skin);
      const pts = []; for (let k = cfg.from; k <= cfg.to; k++) pts.push(street.verts[k]);
      const segs = []; let total = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i].u - pts[i - 1].u, pts[i].v - pts[i - 1].v); segs.push({ a:pts[i - 1], b:pts[i], d, t0:total }); total += d; }
      let pos = ci * 90, dir = 1, pause = 0;
      const step = () => {
        if (pause > 0) pause--; else if (!reduceMotion) { pos += dir * 2.2; if (pos >= total || pos <= 0) { pos = Math.max(0, Math.min(total, pos)); dir *= -1; pause = 40; } }
        const sg = segs.find(s => pos <= s.t0 + s.d) || segs[segs.length - 1], f = (pos - sg.t0) / sg.d;
        const du = sg.b.u - sg.a.u, dv = sg.b.v - sg.a.v, side = 2.2;          // keep right on the walk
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
      let f = 0, tick = 0, ballX = null;
      const SEQ = [0, 0, 0, 0, 0, 0, 1, 2, 2, 3, 4, 4, 4, 4, 0, 0];
      const draw = () => { paintGolfer(el, SEQ[f], ballX); at(el, q.x - 24, q.y - 54, 64, 56, objZ(gq.u, gq.v)); };
      draw();
      every(() => { if (reduceMotion) return; tick++; f = (f + 1) % SEQ.length; if (SEQ[f] === 3) ballX = 30; if (ballX != null) { ballX += 6; if (ballX > 64) ballX = null; } draw(); }, 170);
    }

    // the gator, sunning on the bank of the first pond
    const pond = wrap.querySelector('.st-pond');
    if (pond) {
      { const x0 = parseFloat(pond.style.left) / S, y0 = parseFloat(pond.style.top) / S, x1 = x0 + parseFloat(pond.style.width) / S + 50, y1 = y0 + parseFloat(pond.style.height) / S;   // keep the palms from standing in front of him
        wrap.querySelectorAll('canvas.st-tree').forEach(t => { const fx = parseFloat(t.style.left) / S + ZK_PALM.fx, fy = parseFloat(t.style.top) / S + ZK_PALM.fy; if (fx > x0 - 20 && fx < x1 + 10 && fy > y0 && fy < y1 + 110) t.style.display = 'none'; }); }
      const el = mk(wrap), px0 = parseFloat(pond.style.left) / S, py0 = parseFloat(pond.style.top) / S, z = (parseInt(pond.style.zIndex, 10) || 0) + 420;
      let x = 0, dir = 1, open = 0, tail = 0, rest = 30;
      const draw = () => { paintGator(el, open > 0, tail); at(el, px0 + 40 + x, py0 + 18, 48, 16, z); el.style.transform += dir < 0 ? ' scaleX(-1)' : ''; };
      draw();
      every(() => {
        if (reduceMotion) return;
        tail += 0.35; if (open > 0) open--;
        if (rest > 0) { rest--; if (Math.random() < 0.02) open = 12; } else { x += dir * 0.6; if (x > 14 || x < -6) { dir *= -1; rest = 40 + Math.floor(Math.random() * 60); } }
        draw();
      }, 120);
    }

    // NO SOLICITING, just past the street sign, at the gate
    {
      const q = { u:street.verts[-1].u + 50, v:G.vR + RH + SIDEWALK - 1 }, p = isoPt(q.u, q.v);
      const c = document.createElement('canvas'); c.className = 'zk-w st-nosolicit'; c.setAttribute('role', 'img'); c.setAttribute('aria-label', 'Sign: No soliciting');
      paintNoSolicit(c); wrap.appendChild(c);
      c.style.transform = ''; c.style.left = Math.round((p.x - 20) * S) + 'px'; c.style.top = Math.round((p.y - SH + 1) * S) + 'px';
      c.style.width = Math.round(SW * S) + 'px'; c.style.height = Math.round(SH * S) + 'px'; c.style.zIndex = objZ(q.u, q.v); c.style.imageRendering = 'auto';
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (document.contains(c)) paintNoSolicit(c); });
    }

    // supercars and sports cars driving by, one at a time, now and then, either way
    const car = mk(wrap, 'zk-car'); car.style.display = 'none';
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

// ============ THE CIGAR SMOKES: SMOKE THAT RISES, AND ON THE PODIUM HE PUFFS AND BLOWS O'S ============
// The smoke off the cigar is drawn from a phase (look._zp), advanced a few times a second, so it rises in puffs
// wherever the rep is drawn (the street, the locker, cards). On the leaderboard's podium a rep holding the cigar
// takes a pull every few seconds (hand up to his mouth, the ember flaring) and blows smoke rings. First place
// skips the usual hand-in-the-air so the puff reads.
appSafe('cigar smoke', () => {
  let ph = 0;
  const withPhase = (look) => look && hasExtra(look, 'zkcigar') && look._zp == null ? { ...look, _zp:ph } : look;
  window.zkSmokePhase = () => ph;   // the extras layering (extras.js) caches by it, so the smoke keeps moving
  const baseSC = spriteCanvas;
  spriteCanvas = function(look, pose, mood, flash){ return baseSC.call(this, withPhase(look), pose, mood, flash); };
  if (typeof riderCanvas === 'function') { const baseRC = riderCanvas; riderCanvas = function(look){ return baseRC.apply(this, [withPhase(look)].concat([].slice.call(arguments, 1))); }; }
  // canvases last drawn with the cigar, redrawn as the smoke moves
  const smokers = new Map();
  const baseDraw = drawSprite;
  drawSprite = function(canvas, look, opts){
    if (canvas && !(canvas.dataset && canvas.dataset.puff)) { if (look && hasExtra(look, 'zkcigar') && !look._zpuff) smokers.set(canvas, { look, opts }); else smokers.delete(canvas); }
    return baseDraw.apply(this, arguments);
  };
  if (!reduceMotion) setInterval(() => {
    if (document.hidden) return;
    ph = (ph + 1) % 8;
    smokers.forEach((e, c) => { if (!document.contains(c)) { smokers.delete(c); return; } baseDraw(c, e.look, e.opts); });
    if (typeof street !== 'undefined' && street.el && street.me && document.contains(street.el) && ME.look && hasExtra(ME.look, 'zkcigar')) drawMe(0);
  }, 170);

  // ---- the podium: puff, then rings ----
  const findEmber = (canvas) => {
    const g = canvas.getContext('2d'), W = canvas.width, H = canvas.height, d = g.getImageData(0, 0, W, H).data;
    let x0 = W, y0 = H, x1 = -1;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = (y * W + x) * 4; if (d[i] === 255 && d[i + 1] === 179 && d[i + 2] === 72 && d[i + 3] > 200) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); } }
    return x1 < 0 ? null : { x:x0, y:y0, s:Math.max(1, x1 - x0 + 1) };
  };
  const mountPuff = (canvas, lookFn) => {
    if (canvas.dataset.puff) return;
    canvas.dataset.puff = '1';
    const rank = +canvas.dataset.rank || 1, t0 = performance.now() - rank * 1700, CYC = 5600;
    let mouth = null;
    const g = canvas.getContext('2d');
    const frame = () => {
      if (!document.contains(canvas)) { clearInterval(id); return; }
      const look = lookFn(); if (!look) return;
      const el = (performance.now() - t0) % CYC, puff = !reduceMotion && el > 1400 && el < 2500;
      const bob = reduceMotion ? 0 : Math.floor(performance.now() / 480) % 2;
      baseDraw(canvas, puff ? { ...look, _zpuff:1, _zp:Math.floor(el / 120) % 2 } : withPhase(look), { pose:'down-0', ride:true, bob });
      if (puff) { const e = findEmber(canvas); if (e) mouth = { x:e.x - 7 * e.s, y:e.y, s:e.s }; }
      if (!mouth || reduceMotion) return;
      // three rings after each pull, drifting up and out, opening as they go
      [2650, 3150, 3650].forEach(t => { const a = (el - t) / 1900; if (a < 0 || a > 1) return;
        const s = mouth.s, cx = mouth.x + (5 + a * 15) * s, cy = mouth.y - (1 + a * 15) * s, rx = (1.4 + a * 3.6) * s, ry = rx * 0.75;
        g.fillStyle = `rgba(236,232,224,${(0.9 * (1 - a)).toFixed(2)})`;
        for (let k = 0; k < 28; k++) { const ang = k / 28 * Math.PI * 2; g.fillRect(Math.round((cx + Math.cos(ang) * rx) / s) * s, Math.round((cy + Math.sin(ang) * ry) / s) * s, s, s); } });
    };
    frame();
    const id = setInterval(frame, 70);
  };
  const isPuffer = (canvas, look) => canvas && canvas.classList && canvas.classList.contains('pd-rep') && look && hasExtra(look, 'zkcigar') && look.ride !== 'skateboard' && look.ride !== 'goat';
  const baseLive = liveSprite;
  liveSprite = function(canvas, lookFn, opts){
    if (isPuffer(canvas, lookFn())) { mountPuff(canvas, lookFn); return { canvas, look:lookFn, opts:opts || {} }; }
    return baseLive.apply(this, arguments);
  };
  const baseLeader = mountLeaderPrize;
  mountLeaderPrize = function(canvas, look){
    if (isPuffer(canvas, look)) { mountPuff(canvas, () => look); return; }
    return baseLeader.apply(this, arguments);
  };
});
