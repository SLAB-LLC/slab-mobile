// ============ SOLO: A COOKIE-CUTTER SUBURB AT GOLDEN HOUR ============
// Alston 2026-12-11: the first piece of the Solo revamp. A rep with no company gets their own Lab street: the same
// layout as Zak's (tools/game/zak.js: the road sweeps through a long bend and runs off the left side of the screen,
// a skyline sits on the horizon), but nowhere near Florida. Where Zak has the bay there is a tree line, with a city
// standing up behind it. The neighborhood is a stereotypical upper-middle-class subdivision: two-story homes that are
// all the same model in three paint schemes (siding, shutters, a two-car garage), round shade trees and spruces,
// clipped bushes along the walks, concrete sidewalks, mowed lawns. The cars that drive by are ordinary ones:
// sedans, SUVs, a minivan, a pickup, a hatchback.
// Alston 2026-12-11, round 2: three courses, each its own neighborhood, picked under the progress card. Sales basics
// is the suburb above; Selling DIY is a newer subdivision of ranch homes on the edge of town at midday (hills, a
// water tower and a barn on the horizon); Switchovers is an old established neighborhood in the fall (brick and
// craftsman homes, maples turning, an old downtown with a steeple). Switching courses is a ride: the manager rolls up
// in his electric car, yells GET IN ROOKIE!, drives the rep down a winding road (an old pseudo-3D racing game, the
// car held in the middle of the screen) and drops them off at the new neighborhood.
// No holiday dressing on these streets (Alston 2026-12-11): no snow, lights, frozen ponds or bundled-up neighbors,
// any time of year. The holidays themselves stay on, so solo reps still earn the limited hats and outfits.
const SOLO_HOOD = !!(APP && APP.me && APP.me.solo) && !(APP.brand && APP.brand.skin);
// Alston 2026-12-14: Ace's Lab wears the Solo look too: the Sales basics suburb at golden hour, its sky, woods, bend
// and cars (with the holidays on, unlike Solo). Look only: Ace keeps its own lessons, bosses, logos and everything else. The courses, the
// rides between them and the course ads stay Solo-only. Home base is Ace's too.
const ACE_SUBURB = !SOLO_HOOD && !!(APP && APP.brand && APP.brand.isAce && !APP.brand.skin);
const SUBURB = SOLO_HOOD || ACE_SUBURB;
if (SUBURB) document.documentElement.classList.add('suburb');

// ---- the three courses and the neighborhoods they live in ----
// Selling DIY and Switchovers have no lessons recorded yet: their titles are a starting outline, edit freely.
const SO_COURSE_KEY = 'slab.soloCourse';
const SOLO_COURSES = [
  { id:'basics', title:'Sales basics', theme:'suburb', units:null },     // the standard levels (categories)
  { id:'diy', title:'Selling DIY', theme:'starter', units:[
    { title:'Spotting the DIYer', subs:['Reading the garage and the yard', 'Why they do it themselves', 'Respecting the work they’ve done'] },
    { title:'What the store can’t do', subs:['Store-bought vs. professional products', 'The barrier, not the bug', 'Ladders, eaves and the time it takes'] },
    { title:'Making it easy to hand off', subs:['Doing the math on DIY', 'Keeping them involved', 'Closing the DIYer'] },
  ] },
  { id:'switch', title:'Switchovers', theme:'oldtown', units:[
    { title:'Finding the switchover', subs:['Spotting the other company’s sticker', 'Asking who they use', 'Never trash the other guy'] },
    { title:'Finding the gap', subs:['What they wish was better', 'Service, not just spraying', 'Comparing plans side by side'] },
    { title:'Making the switch', subs:['Handling the contract question', 'Timing the switch', 'Closing the switchover'] },
  ] },
  // Body language: SLAB Pro. Anyone can ride out to the beach; starting a lesson there asks a Free rep to go Pro
  { id:'beach', title:'Body language', theme:'beach', paid:true, units:[
    { title:'Reading them', subs:['Arms crossed, door half shut', 'Where their feet point', 'The glance back inside'] },
    { title:'Your body at the door', subs:['Where to stand on the porch', 'Open hands, easy shoulders', 'Smiling with your eyes'] },
    { title:'Moving them to yes', subs:['Mirroring without copying', 'Leaning in at the right time', 'Handing over the pen'] },
  ] },
];
// Duncan 2026-12-15: for reps on a plan, the Pro neighborhoods (tools/game/prohoods.js) take over from the outlines
// above: Objections (five units) on the DIY ranch streets, Switchovers in old town (coming soon: it waits on Zak's
// pitch), Working your area, Body language at the beach, Closing and Mentality (those three on the suburb for now).
if (SOLO_HOOD && typeof PRO_COURSES !== 'undefined' && typeof basicsOn === 'function' && basicsOn()) {
  const sw = SOLO_COURSES.find(c => c.id === 'switch');
  SOLO_COURSES.splice(1, SOLO_COURSES.length - 1, ...PRO_COURSES.map(c => c.soon ? { ...sw, paid:true, soon:true } : { ...c, pro:true }));
}
const SO_THEMES = {
  suburb:{ houses:['subA', 'subB', 'subC'], bosses:['subBrick', 'subGrand'], bg:'#1b3a2b',
    streets:['Meadowbrook Ln', 'Stonegate Dr', 'Willow Creek Ct', 'Fox Run Rd', 'Heritage Oaks Blvd', 'Briarwood Way'] },
  starter:{ houses:['dyA', 'dyB', 'dyC'], bosses:['dyFarm', 'dyFarmB'], bg:'#24512d',
    streets:['Sawgrass Ln', 'Copper Creek Dr', 'Prairie View Ct', 'Juniper Way', 'Red Barn Rd', 'Saddle Ridge Dr'] },
  oldtown:{ houses:['otBrick', 'otCraft', 'otVic'], bosses:['otManor', 'otGrand'], bg:'#2f3320',
    streets:['Elm St', 'Chestnut Ave', 'Church St', 'Linden Pl', 'Mill St', 'Walnut Ave'] },
  beach:{ houses:['bhA', 'bhD', 'bhE', 'bhB', 'bhF', 'bhG', 'bhC', 'bhH'], bosses:['bhBig', 'bhBigB'], bg:'#e3cf9c',
    streets:['Seagrass Walk', 'Driftwood Ln', 'Sand Dollar Way', 'Pelican Pt', 'Tidepool Ct', 'Conch Shell Rd'] },
  // Mentality (Alston 2026-12-16): an old western town under the Superstitions. False-front storefronts in weathered
  // boards, porches and boardwalks, a dirt street, saguaros; cowboys, a sheriff, tumbleweeds, rattlers and armadillos
  western:{ houses:['wStore', 'wSheriff', 'wBarber', 'wBank', 'wAssay', 'wPhoto'], bosses:['wSaloon', 'wHotel'], bg:'#c9a46e',
    streets:['Dusty Trail', 'Rattlesnake Rd', 'Gold Rush Ln', 'Tumbleweed Way', 'Coyote Pass', 'Silver Spur St'] },
  // Working your area (Alston 2026-12-16): a bayou. Weathered shacks up on stilts in duckweed water, a crushed-shell road
  // and a plank boardwalk, the swamp across the road with cypress and Spanish moss; gators, frogs, an egret, a pirogue
  bayou:{ houses:['byA', 'byB', 'byC', 'byD', 'byE', 'byF'], bosses:['byBig', 'byBigB'], bg:'#4e6a2c',
    streets:['Cypress Bend', 'Gator Gulch Rd', 'Bayou Ln', 'Spanish Moss Way', 'Crawfish Ct', 'Heron Pt'] },
  // Closing (Alston 2026-12-16): lake houses. Log A-frames and cabins with metal roofs on decks, a pine forest, a
  // gravel road along a lake with its pines reflected, boulders, a dock; canoes, ducks, a loon, jumping fish, deer
  lake:{ houses:['lkA', 'lkB', 'lkC', 'lkD', 'lkE', 'lkF'], bosses:['lkLodge', 'lkBigA'], bg:'#3e5e34',
    streets:['Pine Hollow', 'Lakeshore Dr', 'Timber Ln', 'Loon Call Rd', 'Cedar Point', 'Driftwood Trl'] },
};
let soloCourse = SOLO_COURSES[0], SO_T = SO_THEMES.suburb, SO_TK = 'suburb';
function soloSetCourse(id){
  const c = SOLO_COURSES.find(x => x.id === id) || SOLO_COURSES[0];
  soloCourse = c; SO_TK = c.theme; SO_T = SO_THEMES[c.theme];
  categories.splice(0, categories.length, ...c.units);
  HOUSE_SEQ.splice(0, HOUSE_SEQ.length, ...SO_T.houses);
  BOSS_SEQ.splice(0, BOSS_SEQ.length, ...SO_T.bosses);
  // Duncan 2026-12-17: each unit's sign names what the unit is (Smokescreens, Price...), not a made-up street
  const unitNames = c.units.map(u => String((u && u.title) || '').replace(/^Objection:\s*/i, '')).filter(Boolean);
  STREET_NAMES.splice(0, STREET_NAMES.length, ...(unitNames.length ? unitNames : SO_T.streets));
  if (typeof normalizePath === 'function') normalizePath();
  try { localStorage.setItem(SO_COURSE_KEY, c.id); } catch (e) {}
  document.documentElement.dataset.soCourse = c.id;
}
if (SOLO_HOOD && typeof categories !== 'undefined') appSafe('solo courses', () => {
  const done = new Set((APP && APP.doneLessons) || []);
  SOLO_COURSES[0].units = categories.slice();
  SOLO_COURSES.slice(1).forEach(c => {
    if (c.pro) { c.units = proCourseUnits(c); return; }
    c.units = c.units.map(u => ({ title:u.title, meta:c.soon ? 'Coming soon' : u.subs.length + ' lessons',
      subs:u.subs.map(t => ({ title:t, status:APP.labOpen && done.has(t) ? 'done' : 'locked', ...(c.soon ? { soon:true } : {}) })) }));
  });
  if (SOLO_COURSES.some(c => c.pro) && typeof BOSSES !== 'undefined') proBossesInto(BOSSES);
  let saved = null; try { saved = localStorage.getItem(SO_COURSE_KEY); } catch (e) {}
  soloSetCourse(saved || 'basics');
});

if (ACE_SUBURB && typeof HOUSE_SEQ !== 'undefined') appSafe('ace suburb', () => {
  HOUSE_SEQ.splice(0, HOUSE_SEQ.length, ...SO_T.houses);
  BOSS_SEQ.splice(0, BOSS_SEQ.length, ...SO_T.bosses);
  STREET_NAMES.splice(0, STREET_NAMES.length, ...SO_T.streets);
  if (typeof normalizePath === 'function') normalizePath();
});

if (SUBURB && typeof renderStreet === 'function') appSafe('suburb street', () => {
  // ---- the homes. Each neighborhood: one builder's models in three paint schemes, and two bigger ones for bosses ----
  const win = (s0, s1, z0, z1, o) => ({ k:'win', s0, s1, z0, z1, cols:2, rows:2, ...o });
  const garage = (s0, s1, z1) => ({ k:'garage', s0, s1, z0:0, z1:z1 || 26 });
  const sub = (o) => ({ H:62, Hr:22, A:92, D:60, roof:'gable', ridge:'par', tex:'siding', roofTex:'shingle', trim:'#f4f1ea', doorStyle:'panel', garage:'#ece8df', ...o });
  // Sales basics: two-story, siding, shutters, a two-car garage
  const front = (sh, more) => (n) => [win(34, 46, 10, 30, { sh }), garage(n - 36, n - 6),
    win(12, 24, 40, 56, { sh }), win(34, 46, 40, 56, { sh }), win(58, 68, 40, 56, { sh }), win(76, 86, 40, 56, { sh }), ...(more ? more(n) : [])];
  const side = (attic) => (n) => [win(10, 22, 10, 30), win(38, 50, 10, 30), win(10, 22, 40, 56), win(38, 50, 40, 56),
    ...(attic ? [win(Math.round(n / 2) - 4, Math.round(n / 2) + 4, 66, 76, { rows:1, gable:true })] : [])];
  // Selling DIY: single-story ranches, a two-car garage on every one
  const ranch = (o) => sub({ H:40, Hr:18, A:100, D:60, trim:'#ffffff', garage:'#f4f2ec',
    front:(n) => [win(32, 44, 10, 28, { sh:!!o.shutters }), win(50, 62, 10, 28, { sh:!!o.shutters }), garage(n - 34, n - 6, 26)],
    side:(n) => [win(10, 22, 10, 28), win(n - 22, n - 10, 10, 28), ...(o.roof === 'hip' ? [] : [win(Math.round(n / 2) - 4, Math.round(n / 2) + 4, 46, 54, { rows:1, gable:true })])], ...o });
  // Switchovers: older homes, no garages out front
  const colonialFront = (n) => [win(34, 46, 10, 30, { sh:true }), win(56, 68, 10, 30, { sh:true }), win(n - 18, n - 6, 10, 30, { sh:true }),
    win(12, 24, 42, 60, { sh:true }), win(34, 46, 42, 60, { sh:true }), win(56, 68, 42, 60, { sh:true }), win(n - 18, n - 6, 42, 60, { sh:true })];
  // Body language: beach huts in sherbet colors, board-and-batten under tin roofs, shuttered windows, no garages
  const hut = (o) => sub({ H:36, Hr:20, A:80, D:58, tex:'batten', roofTex:'metal', trim:'#ffffff', doorStyle:'panel', stilts:8, boards:true,
    front:(n) => [win(34, 46, 10, 28, { sh:true }), win(n - 24, n - 10, 10, 28, { sh:true })],
    side:(n) => [win(12, 24, 10, 28, { sh:true }), win(n - 24, n - 12, 10, 28, { sh:true })], ...o });
  const beachHouse = (o) => sub({ H:62, Hr:26, A:116, D:78, tex:'batten', roofTex:'metal', trim:'#ffffff', doorStyle:'panel', stilts:8, big:true,
    front:(n) => [win(36, 50, 10, 32, { sh:true }), win(60, 74, 10, 32, { sh:true }), win(n - 22, n - 8, 10, 32, { sh:true }),
      win(12, 26, 42, 58, { sh:true }), win(36, 50, 42, 58, { sh:true }), win(60, 74, 42, 58, { sh:true }), win(n - 22, n - 8, 42, 58, { sh:true })],
    side:(n) => [win(12, 26, 10, 32), win(n - 26, n - 12, 10, 32), win(12, 26, 42, 58), win(n - 26, n - 12, 42, 58)], ...o });
  Object.assign(ISO_STYLES, {
    bhA:hut({ wall:'#56c2bf', roofC:'#c3cdd1', shutters:'#ffffff', door:'#f4f1ea' }),
    bhB:hut({ roof:'hip', Hr:16, wall:'#9fd8c6', roofC:'#d3dadd', shutters:'#ffffff', door:'#3d9fb0' }),
    bhC:hut({ ridge:'perp', Hr:24, wall:'#b9a283', roofC:'#7d6f5c', trim:'#4fb3b5', shutters:'#4fb3b5', door:'#4fb3b5' }),
    bhD:hut({ wall:'#f6c3cc', roofC:'#d3dadd', shutters:'#ffffff', door:'#4fb3b5' }),                         // light pink
    bhE:hut({ roof:'hip', Hr:16, wall:'#f7e3a0', roofC:'#d3dadd', shutters:'#ffffff', door:'#3d8fb0' }),     // light yellow
    bhF:hut({ ridge:'perp', Hr:24, wall:'#f3ebd8', roofC:'#c3cdd1', trim:'#ffffff', shutters:'#4fb3b5', door:'#4fb3b5' }),   // cream
    bhG:hut({ wall:'#a9d3ea', roofC:'#d3dadd', shutters:'#ffffff', door:'#f4f1ea' }),                         // light blue
    bhH:hut({ roof:'hip', Hr:16, wall:'#f6b89c', roofC:'#d3dadd', shutters:'#ffffff', door:'#2f8f9a' }),     // coral
    bhBig:beachHouse({ wall:'#56c2bf', roofC:'#c3cdd1', shutters:'#ffffff', door:'#f4f1ea' }),
    bhBigB:beachHouse({ roof:'hip', Hr:22, wall:'#9fd8c6', roofC:'#d3dadd', shutters:'#ffffff', door:'#3d9fb0' }),
  });
  // Mentality: false-front storefronts, board-and-batten gone grey and brown in the sun, rusted tin roofs, a porch on posts
  // over a boardwalk, and the name of the place painted across the top
  const store = (o) => sub({ H:44, Hr:14, A:84, D:60, tex:'batten', roofTex:'metal', trim:'#5a4330', doorStyle:'panel', west:true, ff:22, awn:true,
    roofC:'#8a5a3a', base:'#5e4632', sign:'#e9dcc0', ink:'#3a2a1c',
    front:(n) => [win(32, 44, 10, 28, { rows:2 }), win(n - 24, n - 10, 10, 28, { rows:2 })], side:(n) => [win(14, 24, 12, 28, { rows:1 })], ...o });
  const saloon = (o) => sub({ H:66, Hr:16, A:112, D:72, tex:'batten', roofTex:'metal', trim:'#4a3626', doorStyle:'panel', west:true, ff:18, awn:true, balcony:true, big:true,
    roofC:'#7a4e32', base:'#5e4632', sign:'#2a1e16', ink:'#f2d27a',
    front:(n) => [win(32, 46, 8, 28, { rows:2 }), win(n - 24, n - 8, 8, 28, { rows:2 }), win(14, 26, 40, 58), win(38, 50, 40, 58), win(62, 74, 40, 58), win(n - 22, n - 10, 40, 58)],
    side:(n) => [win(12, 24, 10, 28), win(12, 24, 40, 58), win(n - 26, n - 14, 40, 58)], ...o });
  // the lake: log cabins and A-frames under metal roofs, each up on a low deck with a wood railing
  const aFrame = (o) => sub({ H:22, Hr:48, A:70, D:66, roof:'gable', ridge:'perp', tex:'siding', roofTex:'metal', trim:'#5a3e26', doorStyle:'panel', stilts:5, logs:true,
    front:(n) => [win(30, n - 8, 4, 18, { cols:3, rows:1 }), win(Math.round(n / 2) - 11, Math.round(n / 2) + 11, 26, 48, { cols:3, rows:2, gable:true })],
    side:(n) => [win(16, 28, 6, 18, { rows:1 }), win(n - 28, n - 16, 6, 18, { rows:1 })], ...o });
  const cabin = (o) => sub({ H:34, Hr:22, A:88, D:60, roof:'gable', ridge:'par', tex:'siding', roofTex:'metal', trim:'#5a3e26', doorStyle:'panel', stilts:5, logs:true,
    front:(n) => [win(32, 46, 8, 26), win(n - 24, n - 10, 8, 26)],
    side:(n) => [win(14, 26, 8, 26), win(Math.round(n / 2) - 5, Math.round(n / 2) + 5, 40, 50, { rows:1, gable:true })], ...o });
  Object.assign(ISO_STYLES, {
    lkA:aFrame({ wall:'#b07a44', roofC:'#3e5a44', door:'#5a3a22' }),                                        // honey logs, green tin
    lkB:cabin({ wall:'#8a5a34', roofC:'#8a3a2e', door:'#3e2a1a' }),                                          // dark logs, red tin
    lkC:aFrame({ wall:'#9a7a5a', roofC:'#3a3e44', door:'#8a3a2e', trim:'#3e2a1a' }),                          // grey-brown, charcoal
    lkD:cabin({ ridge:'perp', Hr:26, wall:'#c08a52', roofC:'#3e5a44', door:'#3e5a44' }),                      // golden, green
    lkE:aFrame({ wall:'#7a5232', roofC:'#9a5a32', door:'#2e2a24' }),                                         // walnut, copper
    lkF:cabin({ wall:'#a8865e', roofC:'#3a3e44', door:'#8a3a2e', trim:'#3e2a1a' }),                           // weathered, charcoal
    lkLodge:sub({ H:56, Hr:28, A:112, D:74, roof:'gable', ridge:'par', tex:'siding', roofTex:'metal', trim:'#4a321e', doorStyle:'panel', stilts:5, logs:true, big:true,
      wall:'#9a6a3e', roofC:'#3e5a44', door:'#3e2a1a',
      front:(n) => [win(34, 50, 8, 28), win(58, 74, 8, 28), win(n - 24, n - 8, 8, 28), win(14, 28, 36, 50), win(38, 52, 36, 50), win(62, 76, 36, 50), win(n - 24, n - 10, 36, 50)],
      side:(n) => [win(12, 26, 8, 28), win(n - 26, n - 12, 8, 28), win(12, 26, 36, 50), win(n - 26, n - 12, 36, 50), win(Math.round(n / 2) - 6, Math.round(n / 2) + 6, 62, 74, { rows:1, gable:true })] }),
    lkBigA:aFrame({ H:28, Hr:66, A:92, D:86, big:true, wall:'#b07a44', roofC:'#8a3a2e', door:'#3e2a1a',
      front:(n) => [win(30, n - 8, 4, 24, { cols:4, rows:1 }), win(Math.round(n / 2) - 15, Math.round(n / 2) + 15, 32, 64, { cols:4, rows:3, gable:true })] }),
  });
  // log ends crossing out past every corner we can see, a round end each log
  const logEnds = (canvas, geo, sp) => {
    const g = canvas.getContext('2d'), { U, V, ox, oy } = geo, LIFT = sp.stilts || 0;
    const P = (u, v, z) => [Math.round(u - v + ox), Math.floor((u + v) / 2) - z - LIFT + oy];
    const end = (u, v, z) => { const [x, y] = P(u, v, z); g.fillStyle = '#5a3a20'; g.fillRect(x - 1, y - 1, 3, 3); g.fillStyle = '#d4a46a'; g.fillRect(x, y - 1, 1, 2); g.fillRect(x - 1, y, 2, 1); g.fillStyle = '#e8c48a'; g.fillRect(x, y, 1, 1); };
    for (let z = 2; z <= sp.H - 1; z += 4) { end(U + 2, V + 2, z); end(-1, V + 2, z); end(U + 2, -1, z); }
  };
  // the bayou: plain board shacks gone grey, rusted or galvanized tin, up on tall stilts over the water
  const shack = (o) => sub({ H:34, Hr:18, A:76, D:56, tex:'batten', roofTex:'metal', trim:'#c9c2b0', doorStyle:'panel', stilts:14, swamp:true,
    front:(n) => [win(32, 44, 10, 26, { sh:!!o.shutters }), win(n - 22, n - 10, 10, 26, { sh:!!o.shutters })], side:(n) => [win(14, 26, 10, 26)], ...o });
  const bigShack = (o) => sub({ H:58, Hr:22, A:104, D:70, tex:'batten', roofTex:'metal', trim:'#c9c2b0', doorStyle:'panel', stilts:14, swamp:true, big:true,
    front:(n) => [win(34, 48, 10, 30), win(n - 24, n - 10, 10, 30), win(14, 28, 38, 52), win(38, 52, 38, 52), win(n - 24, n - 10, 38, 52)],
    side:(n) => [win(12, 26, 10, 30), win(12, 26, 38, 52), win(n - 26, n - 12, 38, 52)], ...o });
  Object.assign(ISO_STYLES, {
    byA:shack({ wall:'#8a8274', roofC:'#8a5a3a', door:'#4a3e30' }),                                          // grey boards, rusted roof
    byB:shack({ ridge:'perp', wall:'#6e5a44', roofC:'#8a8c8a', door:'#3a2e22', trim:'#a89c84' }),             // brown, galvanized
    byC:shack({ wall:'#6f8a82', roofC:'#9a6238', door:'#c9c2b0', shutters:'#c9c2b0' }),                      // faded teal
    byD:shack({ roof:'hip', Hr:14, wall:'#9a6a52', roofC:'#7d7f80', door:'#3e3a34', shutters:'#e0d6c0' }),     // faded red
    byE:shack({ wall:'#a39a86', roofC:'#7a4e32', door:'#5a6a4a' }),                                          // bleached
    byF:shack({ ridge:'perp', wall:'#7a7a5e', roofC:'#8a8c8a', door:'#4a3a2a', trim:'#b8b09a' }),             // moss green-grey
    byBig:bigShack({ wall:'#857c6c', roofC:'#8a5a3a', door:'#3e3226' }),
    byBigB:bigShack({ roof:'hip', Hr:18, wall:'#6a7a70', roofC:'#7d7f80', door:'#c9c2b0' }),
  });
  Object.assign(ISO_STYLES, {
    wStore:store({ wall:'#9a7550', roofC:'#8a5a3a', door:'#5a3a24', sign:'#e9dcc0', ink:'#3a2a1c', text:'STORE' }),
    wSheriff:store({ wall:'#8f8a80', roofC:'#7a6a5c', door:'#3a2e24', trim:'#4a4038', sign:'#2b2b2b', ink:'#f0d070', text:'SHERIFF' }),
    wBarber:store({ wall:'#a8b39a', roofC:'#8a5a3a', door:'#6a2a24', trim:'#e9e2cf', sign:'#f2ecdc', ink:'#9a2a24', text:'BARBER', A:76 }),
    wBank:store({ tex:'brick', wall:'#9c5a42', roofC:'#5e5048', door:'#2e2a24', trim:'#e6dcc4', sign:'#e6dcc4', ink:'#2a2622', text:'BANK', A:80 }),
    wAssay:store({ wall:'#7a5a3e', roofC:'#9a6a42', door:'#3a2a1c', sign:'#d8c8a0', ink:'#4a2a18', text:'ASSAY', A:88 }),
    wPhoto:store({ wall:'#6e5642', roofC:'#8a5a3a', door:'#4a3424', sign:'#c9b48a', ink:'#3a2818', text:'PHOTOS', A:92, ff:24 }),
    wSaloon:saloon({ wall:'#8a6444', roofC:'#7a4e32', door:'#4a2e1c', text:'SALOON' }),
    wHotel:saloon({ wall:'#a68866', roofC:'#6a5a4e', door:'#3e2c20', sign:'#efe4c8', ink:'#5a2a1e', text:'HOTEL', trim:'#efe4c8' }),
  });
  Object.assign(ISO_STYLES, {
    subA:sub({ wall:'#cbbfa9', roofC:'#4a4540', shutters:'#2b3440', door:'#8a2d2a', base:'#8d8578', front:front(true), side:side(true) }),
    subB:sub({ roof:'hip', Hr:20, wall:'#d4c5a4', roofC:'#3f4046', shutters:'#3a2a24', door:'#27405c', base:'#8a8274', front:front(true), side:side(false) }),
    subC:sub({ ridge:'perp', Hr:30, wall:'#aeb9c0', roofC:'#454850', shutters:'#f4f1ea', door:'#2f4a3c', base:'#878c90',
      front:front(false, (n) => [win(Math.round(n / 2) - 6, Math.round(n / 2) + 6, 68, 80, { cols:3, rows:1, gable:true })]), side:side(false) }),
    subBrick:sub({ H:72, Hr:28, A:128, D:84, roof:'hip', tex:'brick', wall:'#9c6350', roofC:'#3f3d42', shutters:'#1c1f24', door:'#1f2a36', big:true, columns:true,
      front:(n) => [win(36, 50, 10, 32, { sh:true }), win(60, 74, 10, 32, { sh:true }), garage(n - 44, n - 6),
        win(12, 26, 46, 64, { sh:true }), win(36, 50, 46, 64, { sh:true }), win(60, 74, 46, 64, { sh:true }), win(n - 40, n - 28, 46, 64, { sh:true }), win(n - 20, n - 8, 46, 64, { sh:true })],
      side:(n) => [win(12, 26, 10, 32), win(n - 26, n - 12, 10, 32), win(12, 26, 46, 64), win(n - 26, n - 12, 46, 64)] }),
    subGrand:sub({ H:70, Hr:26, A:124, D:80, wall:'#ddd3bf', roofC:'#4b4640', shutters:'#33402f', door:'#5a3520', base:'#8f8779', big:true, columns:true,
      front:(n) => [win(36, 50, 10, 32, { sh:true }), garage(n - 62, n - 6),
        win(12, 26, 44, 62, { sh:true }), win(36, 50, 44, 62, { sh:true }), win(62, 74, 44, 62, { sh:true }), win(84, 96, 44, 62, { sh:true }), win(n - 20, n - 8, 44, 62, { sh:true })],
      side:(n) => [win(12, 26, 10, 32), win(n - 26, n - 12, 10, 32), win(12, 26, 44, 62), win(n - 26, n - 12, 44, 62), win(Math.round(n / 2) - 5, Math.round(n / 2) + 5, 74, 86, { rows:1, gable:true })] }),

    dyA:ranch({ wall:'#ebe7dc', roofC:'#5d5c60', shutters:'#3c5a73', door:'#3a5f7a', base:'#a49f94', shutters2:true }),
    dyB:ranch({ roof:'hip', Hr:16, wall:'#b8c3a6', roofC:'#55524f', door:'#8a2d2a', base:'#8f9584' }),
    dyC:ranch({ ridge:'perp', Hr:24, tex:'batten', wall:'#d9c7a5', roofC:'#6b5747', door:'#2f4a3c', base:'#9d8f7a', shutters:'#5a4636' }),
    dyFarm:sub({ H:64, Hr:28, A:124, D:80, tex:'batten', roofTex:'metal', wall:'#f2f1ec', roofC:'#2a2b2f', trim:'#2a2b2f', door:'#6b4a2f', doorStyle:'glass', big:true, columns:true,
      front:(n) => [win(36, 50, 10, 32, { cols:2, rows:2 }), garage(n - 44, n - 6), win(12, 26, 42, 58), win(36, 50, 42, 58), win(62, 76, 42, 58), win(n - 24, n - 10, 42, 58)],
      side:(n) => [win(12, 26, 10, 32), win(n - 26, n - 12, 10, 32), win(12, 26, 42, 58), win(Math.round(n / 2) - 5, Math.round(n / 2) + 5, 72, 84, { rows:1, gable:true })] }),
    dyFarmB:sub({ H:62, Hr:26, A:120, D:78, roof:'hip', tex:'batten', wall:'#3a3d42', roofC:'#26272b', trim:'#f2f1ec', door:'#b07a45', doorStyle:'glass', big:true, columns:true,
      front:(n) => [win(36, 50, 10, 32), garage(n - 44, n - 6), win(12, 26, 42, 58), win(36, 50, 42, 58), win(62, 76, 42, 58)],
      side:(n) => [win(12, 26, 10, 32), win(n - 26, n - 12, 10, 32), win(12, 26, 42, 58)] }),

    otBrick:sub({ H:64, Hr:22, A:96, D:62, roof:'hip', tex:'brick', wall:'#8f4a3a', roofC:'#3a3434', trim:'#efe8d8', shutters:'#1f2a22', door:'#1f3a2a', front:colonialFront,
      side:(n) => [win(10, 22, 10, 30), win(n - 22, n - 10, 10, 30), win(10, 22, 42, 60), win(n - 22, n - 10, 42, 60)] }),
    otCraft:sub({ H:44, Hr:30, A:90, D:64, ridge:'perp', wall:'#5d6b4f', roofC:'#3b3530', trim:'#e8dcc0', door:'#7a3a22', doorStyle:'glass', base:'#7c7466', columns:true,
      front:(n) => [win(36, 54, 12, 32, { cols:3, rows:1 }), win(n - 22, n - 8, 12, 32, { cols:2, rows:1 }), win(Math.round(n / 2) - 7, Math.round(n / 2) + 7, 50, 62, { cols:3, rows:1, gable:true })],
      side:(n) => [win(8, 22, 12, 32, { rows:1 }), win(n - 22, n - 8, 12, 32, { rows:1 })] }),
    otVic:sub({ H:70, Hr:30, A:84, D:60, wall:'#45596b', roofC:'#2e2e33', trim:'#f2ead8', door:'#8a2d2a',
      front:(n) => [win(36, 46, 8, 34), win(58, 68, 8, 34), win(12, 22, 44, 66), win(36, 46, 44, 66), win(58, 68, 44, 66)],
      side:(n) => [win(10, 20, 8, 34), win(n - 20, n - 10, 8, 34), win(10, 20, 44, 66), win(n - 20, n - 10, 44, 66), win(Math.round(n / 2) - 4, Math.round(n / 2) + 4, 76, 88, { rows:1, gable:true })] }),
    otManor:sub({ H:74, Hr:30, A:130, D:86, roof:'hip', tex:'brick', wall:'#7e3f33', roofC:'#2f2c2e', trim:'#f2ead8', shutters:'#1c2620', door:'#1c2a22', big:true, columns:true,
      front:(n) => [win(36, 50, 10, 32, { sh:true }), win(60, 74, 10, 32, { sh:true }), win(84, 98, 10, 32, { sh:true }), win(n - 20, n - 6, 10, 32, { sh:true }),
        win(12, 26, 46, 66, { sh:true }), win(36, 50, 46, 66, { sh:true }), win(60, 74, 46, 66, { sh:true }), win(84, 98, 46, 66, { sh:true }), win(n - 20, n - 6, 46, 66, { sh:true })],
      side:(n) => [win(12, 26, 10, 32), win(n - 26, n - 12, 10, 32), win(12, 26, 46, 66), win(n - 26, n - 12, 46, 66)] }),
    otGrand:sub({ H:70, Hr:28, A:126, D:82, wall:'#e8dfc8', roofC:'#3a3634', shutters:'#2d3a2a', door:'#5a2a20', base:'#8f8779', big:true, columns:true,
      front:(n) => [win(36, 50, 10, 32, { sh:true }), win(60, 74, 10, 32, { sh:true }), win(n - 20, n - 6, 10, 32, { sh:true }),
        win(12, 26, 44, 62, { sh:true }), win(36, 50, 44, 62, { sh:true }), win(60, 74, 44, 62, { sh:true }), win(n - 20, n - 6, 44, 62, { sh:true })],
      side:(n) => [win(12, 26, 10, 32), win(n - 26, n - 12, 10, 32), win(12, 26, 44, 62), win(Math.round(n / 2) - 5, Math.round(n / 2) + 5, 74, 86, { rows:1, gable:true })] }),
  });
  // their own footprint (A along the front, D deep), in place of the street's two fixed sizes
  const baseGeom = isoGeom;
  isoGeom = function(style, front, big){
    const sp = ISO_STYLES[style]; if (!sp || !sp.A) return baseGeom.apply(this, arguments);
    const A = sp.A, D = sp.D, U = front === 'L' ? A : D, V = front === 'L' ? D : A;
    const top = sp.H + (sp.Hr || 0) + 12 + (sp.stilts || 0) + (sp.west ? sp.ff : 0), pad = sp.stilts ? 26 : sp.west ? 18 : 6;
    const W = U + V + 2 * pad + 1, Hh = Math.ceil((U + V) / 2) + top + 2 * pad, ox = V + pad, oy = top + pad;
    const sm = ISO_DOOR.s0 + ISO_DOOR.w / 2;
    const door = front === 'L' ? { x:sm - V + ox, y:Math.floor((sm + V) / 2) + oy } : { x:U - sm + ox, y:Math.floor((U + sm) / 2) + oy };
    return { style, front, big, A, D, U, V, W, H:Hh, ox, oy, door };
  };
  // white paneled garage doors (the house painter's source, patched; if it ever changes shape, they stay dark)
  try {
    const a = "z % 6 === 5 ? '#4a4a50' : z % 6 === 0 ? '#2a2a2f' : '#38383e'";
    let src = paintIsoHouse.toString();
    if (src.split(a).length === 2) {
      src = src.replace(a, () => `(sp.garage ? (z % 6 === 5 ? light(sp.garage, 0.1) : z % 6 === 0 ? shadow(sp.garage, 0.3) : (s - o.s0) % 10 === 0 ? shadow(sp.garage, 0.14) : sp.garage) : (${a}))`);
      paintIsoHouse = new Function('return ' + src)();
    } else console.warn('[solo] house painter changed shape: dark garage doors');
  } catch (e) { console.warn('[solo] house patch', e); }
  // the homes in each neighborhood's light (golden hour, midday, a fall afternoon). A locked home is in shade (cooler,
  // a step darker) instead of the street's usual near-black, so the whole street still reads as the same models
  const LIGHT = {
    suburb:(d, i, l) => { d[i] = Math.min(255, d[i] * (1.02 + 0.03 * l)); d[i + 1] = d[i + 1] * (0.98 + 0.01 * l); d[i + 2] = d[i + 2] * (0.96 - 0.05 * l); },
    starter:(d, i, l) => { d[i] = Math.min(255, d[i] * 1.03); d[i + 1] = Math.min(255, d[i + 1] * 1.03); d[i + 2] = Math.min(255, d[i + 2] * (1.02 + 0.02 * l)); },
    beach:(d, i) => { d[i] = Math.min(255, d[i] * 1.07 + 6); d[i + 1] = d[i + 1] * 0.93; d[i + 2] = d[i + 2] * 0.84; },     // sunset
    oldtown:(d, i, l) => { d[i] = Math.min(255, d[i] * (1.04 + 0.03 * l)); d[i + 1] = d[i + 1] * (0.99 + 0.01 * l); d[i + 2] = d[i + 2] * (0.9 - 0.04 * l); },
    western:(d, i, l) => { d[i] = Math.min(255, d[i] * (1.05 + 0.04 * l) + 3); d[i + 1] = Math.min(255, d[i + 1] * (1.0 + 0.02 * l)); d[i + 2] = d[i + 2] * (0.9 - 0.04 * l); },     // high desert sun
    lake:(d, i, l) => { d[i] = Math.min(255, d[i] * (1.03 + 0.03 * l)); d[i + 1] = d[i + 1] * (1.0 + 0.01 * l); d[i + 2] = d[i + 2] * (0.95 - 0.03 * l); },      // a clear afternoon
    bayou:(d, i, l) => { d[i] = d[i] * (0.96 + 0.03 * l) + 2; d[i + 1] = Math.min(255, d[i + 1] * (1.0 + 0.02 * l) + 5); d[i + 2] = d[i + 2] * (0.9 - 0.02 * l); },             // humid, a little green
  };
  // a 3x5 pixel font for the signs
  const GLYPH = { A:'010101111101101', B:'110101110101110', C:'011100100100011', D:'110101101101110', E:'111100110100111', F:'111100110100100',
    G:'011100101101011', H:'101101111101101', I:'111010010010111', K:'101101110101101', L:'100100100100111', M:'101111111101101', N:'110101101101101',
    O:'010101101101010', P:'110101110100100', R:'110101110101101', S:'011100010001110', T:'111010010010010', U:'101101101101111', Y:'101101010010010', ' ':'000000000000000' };
  // the false front, the sign across it, the porch roof on its posts and the boardwalk under it (and a balcony on the big ones)
  const westFront = (canvas, geo, sp) => {
    const g = canvas.getContext('2d'), { U, V, ox, oy } = geo, H = sp.H;
    const P = (u, v, z) => [Math.round(u - v + ox), Math.floor((u + v) / 2) - z + oy];
    const seen = new Set(), dot = (u, v, z, c) => { const [x, y] = P(u, v, z), k = x + ',' + y; if (seen.has(k)) return; seen.add(k); g.fillStyle = c; g.fillRect(x, y, 1, 1); };
    const L = geo.front === 'L', len = L ? U : V, fp = (sv, d, z, c) => L ? dot(sv, V + d, z, c) : dot(U + d, len - sv, z, c);
    const hx = (h) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), sh = (h, k) => 'rgb(' + hx(h).map(v => Math.round(v * k)).join(',') + ')';
    const top = H + sp.ff, mid = len / 2;
    // the boardwalk along the front
    if (sp.awn) { for (let d = 0; d <= 13; d += 0.5) for (let sv = -2; sv <= len + 2; sv += 0.5) fp(sv, d, 0, d > 12.4 ? '#4a3626' : ((sv * 2) | 0) % 8 === 0 ? '#5e4632' : ((sv / 4) | 0) % 2 ? '#9c7a54' : '#8c6c48'); seen.clear(); }
    // the false front: boards straight up past the roof, a stepped top, a cornice
    const zTop = (sv) => top + (Math.abs(sv - mid) < len * 0.22 ? 5 : Math.abs(sv - mid) < len * 0.3 ? 2 : 0);
    for (let sv = 0; sv <= len; sv += 0.5) { const zt = zTop(sv), seam = ((sv * 2) | 0) % 8 === 0;
      for (let z = H - 1; z <= zt; z++) fp(sv, 0.2, z, z >= zt - 1 ? sp.trim : z >= zt - 3 ? sh(sp.wall, 0.62) : seam ? sh(sp.wall, 0.72) : sp.wall); }
    for (let sv = 0; sv <= len; sv += 0.5) fp(sv, 0.2, H, sh(sp.wall, 0.55));
    seen.clear();
    // the sign
    const txt = sp.text || '', tw = txt.length * 8 - 2, s0 = Math.round(mid - tw / 2), zt = top - 5, zb = zt - 8;
    for (let sv = s0 - 3; sv <= s0 + tw + 2; sv += 0.5) for (let z = zb; z <= zt; z++) fp(sv, 0.4, z, z === zb || z === zt || sv < s0 - 2.5 || sv > s0 + tw + 1.5 ? sh(sp.ink, 0.9) : sp.sign);
    seen.clear();
    [...txt].forEach((ch, k) => { const gl = GLYPH[ch] || GLYPH[' '];
      for (let r = 0; r < 5; r++) for (let c = 0; c < 3; c++) if (gl[r * 3 + c] === '1') for (let q = 0; q < 2; q += 0.5) fp(s0 + k * 8 + c * 2 + q, 0.6, zt - 2 - r, sp.ink); });
    seen.clear();
    // a balcony on the second floor of the big ones
    if (sp.balcony) { const zb2 = 34;
      for (let d = 0; d <= 9; d += 0.5) for (let sv = 2; sv <= len - 2; sv += 0.5) fp(sv, d, zb2, d > 8.4 ? '#4a3626' : ((sv / 4) | 0) % 2 ? '#9c7a54' : '#8c6c48');
      seen.clear();
      for (let sv = 2; sv <= len - 2; sv += 0.5) { fp(sv, 9, zb2 + 7, sp.trim); if (Math.round(sv * 2) % 6 === 0) for (let z = zb2 + 1; z < zb2 + 7; z++) fp(sv, 9, z, sp.trim); }
      seen.clear(); }
    // the porch: posts at the boardwalk's edge, a tin roof sloping out over it
    if (sp.awn) { const zA = sp.balcony ? 33 : 38;
      for (let sv = 3; sv <= len - 2; sv += Math.max(16, (len - 6) / Math.round((len - 6) / 20))) for (let z = 0; z < zA - 3; z++) { fp(sv, 12, z, '#6e5238'); fp(sv + 0.5, 12, z, '#4e3a28'); }
      seen.clear();
      if (!sp.balcony) for (let d = 0; d <= 13; d += 0.5) for (let sv = 0; sv <= len; sv += 0.5) { const z = Math.round(zA - d * 0.3), rib = ((sv * 2) | 0) % 6 === 0;
        fp(sv, d, z, d > 12.4 ? '#5a3a24' : rib ? sh(sp.roofC, 0.8) : (((sv * 7 + d * 3) | 0) % 11 === 0 ? '#a0603a' : sp.roofC)); }
      seen.clear(); }
  };
  
  // a house on stilts: painted a floor higher, then its stilts, deck, railing, stairs and surfboards
  const beachDeck = (canvas, geo, sp) => {
    const g = canvas.getContext('2d'), { U, V, ox, oy } = geo, LIFT = sp.stilts, DK = 9, sm = ISO_DOOR.s0 + ISO_DOOR.w / 2;
    const P = (u, v, z) => [Math.round(u - v + ox), Math.floor((u + v) / 2) - z + oy];
    const seen = new Set(), dot = (u, v, z, c) => { const [x, y] = P(u, v, z), k = x + ',' + y; if (seen.has(k)) return; seen.add(k); g.fillStyle = c; g.fillRect(x, y, 1, 1); };
    const L = geo.front === 'L', len = L ? U : V, fp = (sv, d, z, c) => L ? dot(sv, V + d, z, c) : dot(U + d, sv, z, c);
    // behind the house: stilts at the corners and along the walls we can see, then its shadow on the sand
    g.globalCompositeOperation = 'destination-over';
    const post = (u, v) => { for (let z = 0; z < LIFT; z++) { const [x, y] = P(u, v, z); g.fillStyle = '#8f7a5c'; g.fillRect(x, y, 1, 1); g.fillStyle = '#6e5c44'; g.fillRect(x + 1, y, 1, 1); } };
    for (let u = 0; u <= U; u += 16) post(u, V); post(U, V);
    for (let v = 0; v <= V; v += 16) post(U, v);
    g.fillStyle = 'rgba(80,58,30,0.26)'; seen.clear();
    for (let u = 0; u <= U; u += 0.5) for (let v = 0; v <= V; v += 0.5) { const [x, y] = P(u, v, 0), k = x + ',' + y; if (!seen.has(k)) { seen.add(k); g.fillRect(x, y, 1, 1); } }
    g.globalCompositeOperation = 'source-over'; seen.clear();
    // the deck, its edge and the posts under it
    for (let d = 0; d <= DK; d += 0.5) for (let sv = 0; sv <= len; sv += 0.5) fp(sv, d, LIFT, ((d * 2) | 0) % 4 === 0 ? '#8c7454' : ((d / 2) | 0) % 2 ? '#b49a74' : '#a88e68');
    seen.clear();
    for (let sv = 0; sv <= len; sv += 0.5) for (let z = LIFT - 2; z < LIFT; z++) fp(sv, DK, z, '#7d6648');
    for (let sv = 0; sv <= len; sv += 14) for (let z = 0; z < LIFT - 2; z++) { fp(sv, DK, z, '#8f7a5c'); }
    // surfboards leaning on the wall beside the door
    if (sp.boards && len > sm + 22) [[sm + 11, '#4fb3b5', '#ffffff'], [sm + 17, '#f2c94a', '#e0705a']].forEach(([sb, c, st]) => {
      for (let z = 0; z <= 22; z++) { const hw = z < 2 || z > 20 ? 0.5 : z < 4 || z > 18 ? 1 : 1.5;
        for (let ds = -hw; ds <= hw; ds += 0.5) fp(sb + ds + z * 0.06, 1.5, LIFT + z, Math.abs(z - 11) < 1 ? st : Math.abs(ds) >= hw ? '#2a2a30' : c); } });
    seen.clear();
    // the railing: white, open where the stairs go down
    const rail = sp.trim || '#ffffff';
    for (let sv = 0; sv <= len; sv += 0.5) { if (Math.abs(sv - sm) < 5) continue;
      fp(sv, DK, LIFT + 6, rail); if (Math.round(sv * 2) % 4 === 0) for (let z = LIFT + 1; z < LIFT + 6; z++) fp(sv, DK, z, rail); }
    for (let d = 0; d <= DK; d += 0.5) [0, len].forEach(sv => { fp(sv, d, LIFT + 6, rail); if (Math.round(d * 2) % 4 === 0) for (let z = LIFT + 1; z < LIFT + 6; z++) fp(sv, d, z, rail); });
    // the stairs down to the sand
    const nS = Math.ceil(LIFT / 2);
    for (let k = 0; k < nS; k++) { const zt = LIFT - 2 * (k + 1);
      for (let sv = sm - 4; sv <= sm + 4; sv += 0.5) { for (let d = DK + 2 * k; d <= DK + 2 * k + 2; d += 0.5) fp(sv, d, Math.max(0, zt), Math.abs(sv - sm) > 3.6 ? '#7d6648' : '#b49a74');
        for (let z = Math.max(0, zt) - 2; z < Math.max(0, zt); z++) if (z >= 0) fp(sv, DK + 2 * k + 2, z, '#8c7454'); } }
  };
  const baseHouse = paintIsoHouse;
  paintIsoHouse = function(canvas, geo, st){
    const locked = !!(st && st.dim);
    const spH = ISO_STYLES[geo.style], lift = (spH && spH.stilts) || 0;
    baseHouse.call(this, canvas, lift ? { ...geo, oy:geo.oy - lift } : geo, locked ? { ...st, dim:false } : st);
    if (lift) beachDeck(canvas, geo, spH);
    if (spH && spH.west) westFront(canvas, geo, spH);
    if (spH && spH.logs) logEnds(canvas, geo, spH);
    const g = canvas.getContext('2d'), im = g.getImageData(0, 0, canvas.width, canvas.height), d = im.data, lightFn = LIGHT[SO_TK];
    for (let i = 0; i < d.length; i += 4) { if (!d[i + 3]) continue; const l = (d[i] + d[i + 1] + d[i + 2]) / 765;
      if (locked && SO_TK === 'beach') { lightFn(d, i, l); d[i] *= 0.86; d[i + 1] *= 0.84; d[i + 2] *= 0.86; continue; }      // the huts keep their colors, just out of the sun
      if (locked) { const m = (d[i] + d[i + 1] + d[i + 2]) / 3; d[i] = (d[i] * 0.85 + m * 0.15) * 0.7; d[i + 1] = (d[i + 1] * 0.85 + m * 0.15) * 0.71; d[i + 2] = (d[i + 2] * 0.85 + m * 0.15) * 0.78; continue; }
      lightFn(d, i, l); }
    g.putImageData(im, 0, 0);
  };

  // ---- lawns and walks: each neighborhood's grass and concrete, keeping whatever light fell on them ----
  const hex = (c) => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
  const SRC = ['#2a3530', '#2f3b35', '#3a4740', '#212a25', '#2c2c31', '#28282d', '#1d1d21', '#b28a45', '#e3bd6e', '#0b0b0d', '#34343a', '#232327'].map(hex);
  const TO = {
    suburb:['#3a6b34', '#427838', '#52893f', '#2f5a2d', '#aaa79f', '#a19e96', '#7d7a74', '#c9c6bd', '#dedbd2', '#4a4845', '#b5b2aa', '#8e8b84'],
    starter:['#4b8a3c', '#549541', '#63a24a', '#3e7832', '#c4c1b8', '#bbb8af', '#94918a', '#d8d5cc', '#e9e6dd', '#55534f', '#cbc8bf', '#a09d96'],
    beach:['#ead6a4', '#e8d4a1', '#f3e3b8', '#d9c28c', '#b99a6e', '#ad8f63', '#7a6244', '#8c714f', '#cdb48a', '#5c4a35', '#c0a274', '#7f6648'],
    oldtown:['#4d6b33', '#56763a', '#668444', '#405c2c', '#a8a399', '#9f9a90', '#7a756c', '#c2bcae', '#d6cfbe', '#4a4540', '#b0aa9e', '#8a857a'],
    western:['#c49a64', '#bd935e', '#cfa872', '#b0865a', '#dcc29a', '#d3b88e', '#a88a62', '#e6d0a8', '#efdcb8', '#7a5e40', '#d8bc90', '#b59a70'],
    bayou:['#4e7a2c', '#568234', '#62903c', '#467026', '#8a8270', '#827a68', '#6a6252', '#a89c80', '#bcb094', '#2e2a22', '#948a74', '#766c5a'],
    lake:['#3e5e34', '#46683a', '#527442', '#36522e', '#8e8676', '#867e6e', '#6e665a', '#aaa190', '#bcb4a2', '#2a2622', '#9a9282', '#7a7266'],
  };
  const baseGround = paintGround;
  paintGround = function(){
    baseGround.apply(this, arguments);
    const tgt = TO[SO_TK].map(hex);
    const cv = street.ground, g = cv.getContext('2d'), im = g.getImageData(0, 0, cv.width, cv.height), d = im.data;
    for (let i = 0; i < d.length; i += 4) {
      let best = -1, bd = 1e9;
      for (let k = 0; k < SRC.length; k++) { const s = SRC[k], dd = Math.abs(d[i] - s[0]) + Math.abs(d[i + 1] - s[1]) + Math.abs(d[i + 2] - s[2]); if (dd < bd) { bd = dd; best = k; } }
      if (bd > 70) continue;
      const s = SRC[best], t = tgt[best]; for (let k = 0; k < 3; k++) d[i + k] = Math.max(0, Math.min(255, t[k] + (d[i + k] - s[k])));
    }
    g.putImageData(im, 0, 0);
  };

  // ---- trees: a round shade tree (maple, oak) and a spruce, lit from the low sun on the left. Bright young green in
  // the new subdivision; in the old neighborhood the shade trees have turned (orange, red, gold) ----
  const TREE = { W:44, H:70, fx:22, fy:67 };
  window.SO_TREE = TREE;
  const LEAVES = {
    suburb:[['#9cc65c', '#78ad4c', '#568f40', '#3f7636', '#2d5b2e', '#204527']],
    starter:[['#b5db6c', '#8fc458', '#6aa847', '#4c8c3b', '#376e31', '#28542a']],
    oldtown:[['#ffcf6a', '#f5a13c', '#da772c', '#ad5321', '#7d3b1b', '#562917'], ['#f7866a', '#de523b', '#b8372c', '#8c2921', '#621d18', '#42140f'],
      ['#fde88a', '#f4cd4e', '#d9aa34', '#ab8026', '#7c5c1d', '#533e15'], ['#9cc65c', '#78ad4c', '#568f40', '#3f7636', '#2d5b2e', '#204527']],
  };
  const NEEDLE = ['#6fa07a', '#4f8763', '#3b6f52', '#2c5843', '#1f4334', '#173328'];
  window.SO_LEAVES = LEAVES;
  // on the beach every tree is a coconut palm, leaning one way or the other
  const PALM_LEAF = ['#b4dc68', '#86c150', '#5e9f40', '#3f7c33', '#2b5e29'], PALM_BARK = ['#d2b07a', '#b08e5a', '#86683f', '#5e482c'];
  const PALM = { W:52, H:108, fx:26, fy:105 }; window.SO_PALM = PALM;
  const paintPalm = (canvas, kind) => {
    const { W, H, fx, fy } = PALM, lean = kind ? -1 : 1;
    canvas.dataset.kind = kind ? 1 : 0;
    const g = pixelCanvas(canvas, W, H, (put) => {
      const top = 24, pts = [];
      for (let y = fy; y >= top; y--) { const t = (fy - y) / (fy - top); pts.push([fx + lean * Math.round(8 * t * t), y, t]); }
      pts.forEach(([x, y, t]) => { const w = t < 0.2 ? 2 : 1, ring = (fy - y) % 4 === 0;
        for (let dx = -w; dx <= w - (t < 0.2 ? 1 : 0); dx++) put(x + dx, y, ring ? PALM_BARK[3] : dx < 0 ? PALM_BARK[0] : dx > 0 ? PALM_BARK[2] : PALM_BARK[1]); });
      const [cx, cy] = pts[pts.length - 1];
      const frond = (ang, len, droop, back) => { const ca = Math.cos(ang), sa = Math.sin(ang);
        for (let st = 0; st <= len; st += 0.5) { const f = st / len, lx = Math.round(cx + ca * st), ly = Math.round(cy + sa * st + droop * f * f * len);
          const hang = Math.round((1 - f) * 2.6 + 0.6);
          for (let k = 1; k <= hang; k++) put(lx, ly + k, back ? PALM_LEAF[4] : PALM_LEAF[k === 1 ? 2 : 3]);
          put(lx, ly, back ? PALM_LEAF[3] : PALM_LEAF[1]);
          if (!back && f < 0.8) put(lx, ly - 1, PALM_LEAF[0]); } };
      [[-2.5, 14, 0.3], [-0.65, 14, 0.3], [-1.57, 11, 0.15]].forEach(([a, l, d]) => frond(a, l, d, true));
      [[-1.9 - 0.2 * lean, 14, 0.25], [-1.25 - 0.2 * lean, 14, 0.25]].forEach(([a, l, d]) => frond(a, l, d, false));
      [[0.12, 16, 0.6], [Math.PI - 0.12, 16, 0.6], [0.65, 14, 0.45], [Math.PI - 0.65, 14, 0.45], [Math.PI / 2 - 0.25 * lean, 9, 0.2]].forEach(([a, l, d]) => frond(a, l, d, false));
      [[-1, 2], [1, 2], [0, 3]].forEach(([a, b]) => put(cx + a, cy + b, '#6a4a2a'));
    });
    g.fillStyle = 'rgba(90,64,30,0.22)'; g.fillRect(fx - 8 + lean * 3, fy, 18, 1); g.fillRect(fx - 5 + lean * 3, fy + 1, 12, 1);
  };
  // in the western town every tree is a cactus: a saguaro with its arms up, or a clump of prickly pear
  const CAC = ['#9cbf6a', '#79a552', '#5a8a42', '#416d34', '#2f5228'];
  // the bayou's trees: bald cypress, flared at the foot, flat tiers of feathery green, Spanish moss hanging off every tier
  const CYP = ['#86a65a', '#6a8c44', '#557636', '#42602c', '#304a22'], MOSS = ['#9aa48c', '#86907a', '#6e7a66'];
  const paintCypress = (canvas, kind) => {
    const { W, H, fx, fy } = TREE; canvas.dataset.kind = kind ? 1 : 0;
    const seed = ((canvas.dataset.tint | 0) * 2654435761 + (kind ? 99 : 0)) >>> 0, hh = (a) => ((seed ^ (a * 2246822519)) >>> 0) % 1000 / 1000;
    const g = pixelCanvas(canvas, W, H, (put) => {
      const top = kind ? 16 : 6 + (seed % 5), crownB = top + (kind ? 22 : 28);
      // the trunk, flared into buttresses at the waterline
      for (let y = top + 8; y < fy; y++) { const t = (fy - y), w = t < 9 ? 2 + (9 - t) * 0.55 : 1.6;
        for (let x = -Math.round(w); x <= Math.round(w); x++) put(fx + x, y, x < -w / 3 ? '#8a7a64' : x > w / 3 ? '#4a3e30' : '#6a5a46'); }
      // a few limbs out to the clumps
      const blobs = []; const nb = kind ? 5 : 7;
      for (let k = 0; k < nb; k++) { const t = k / (nb - 1), r = 5 + hh(k) * 3.5, bx = fx + (hh(k + 11) - 0.5) * (kind ? 22 : 26) * (0.5 + t * 0.6), by = top + 4 + t * (crownB - top - 8) + (hh(k + 21) - 0.5) * 4;
        blobs.push([bx, by, r]); }
      blobs.forEach(([bx, by]) => { const n = Math.max(1, Math.abs(bx - fx)); for (let q = 0; q <= n; q++) put(Math.round(fx + (bx - fx) * q / n), Math.round(by + 3 + (q / n) * 2), '#4a3e30'); });
      blobs.forEach(([bx, by, r], k) => { const ry = r * 0.62;
        for (let y = -ry; y <= ry; y++) for (let x = -r; x <= r; x++) { const d = (x / r) ** 2 + (y / ry) ** 2, n = hh(Math.round(bx + x) * 31 + Math.round(by + y) * 7); if (d > 1 || (d > 0.65 && n < 0.45)) continue;
          put(Math.round(bx + x), Math.round(by + y), CYP[Math.max(0, Math.min(4, Math.round(1.4 + (y / ry) * 1.2 + (x / r) * 0.5 + (n - 0.5) * 1.4)))]); } });
      // Spanish moss: grey-green curtains off the undersides, longer on the outer clumps
      blobs.forEach(([bx, by, r], k) => { for (let x = -r + 1; x < r; x += 2) { const q = hh(k * 41 + Math.round(x) + 300); if (q < 0.55) continue;
        const len = 2 + Math.round((q - 0.4) * (kind ? 12 : 9) * (0.5 + Math.abs(bx - fx) / 18)), x0 = Math.round(bx + x), y0 = Math.round(by + r * 0.62 * Math.sqrt(Math.max(0, 1 - (x / r) ** 2)) - 1);
        for (let y = 0; y < len; y++) put(x0 + (y > 3 && (y + k) % 5 === 0 ? (x & 1 ? 1 : -1) : 0), y0 + y, MOSS[Math.min(2, (y / len * 3) | 0)]); } });
      // knees around the foot
      [[-9, 2], [8, 3], [-5, 1], [12, 2]].forEach(([dx, ht], i) => { if (hh(i + 40) < 0.4) return; for (let z = 0; z <= ht; z++) put(fx + dx, fy - z, z === ht ? '#9a8a6a' : '#6a5a40'); put(fx + dx + 1, fy, '#4a3e30'); });
    });
    g.fillStyle = 'rgba(30,40,20,0.3)'; g.fillRect(fx - 11, fy, 24, 1); g.fillRect(fx - 7, fy + 1, 16, 1);
  };
  // the lake's trees: tall ponderosa-ish pines in ragged tiers (kind 0) and fuller blue-green spruce (kind 1)
  const PINE = [['#5e8a5a', '#3e6a44', '#2e5236', '#22402a', '#18301e'], ['#6a8c78', '#4a7060', '#365a4a', '#28463a', '#1c342a']];
  const paintPine = (canvas, kind) => {
    const { W, H, fx, fy } = TREE; canvas.dataset.kind = kind ? 1 : 0;
    const seed = ((canvas.dataset.tint | 0) * 2654435761 + (kind ? 77 : 0)) >>> 0, hh = (a) => ((seed ^ (a * 2246822519)) >>> 0) % 1000 / 1000, PC = PINE[kind ? 1 : 0];
    const g = pixelCanvas(canvas, W, H, (put) => {
      const top = kind ? 12 + (seed % 6) : 2 + (seed % 5), bot = fy - (kind ? 5 : 9), maxW = kind ? 15 : 13, step = kind ? 6 : 7;
      for (let y = fy; y > top + 6; y--) { const w = y > fy - 3 ? 2 : 1; for (let x = -w; x <= w; x++) put(fx + x, y, x < 0 ? '#8a5a3a' : x > 0 ? '#4a2e1e' : '#6a4228'); }
      for (let y = top; y <= bot; y++) { const t = (y - top) / (bot - top), tier = ((y - top) % step) / step, hw = Math.max(0.5, maxW * t * (0.5 + 0.55 * tier));
        for (let x = -Math.ceil(hw); x <= Math.ceil(hw); x++) { const n = hh(y * 61 + x * 7), e = Math.abs(x) / hw; if (e > 1 || (e > 0.75 && n < 0.45)) continue;
          put(fx + x, y, PC[Math.max(0, Math.min(4, Math.round(1.2 + x / hw * 1.4 + (tier < 0.3 ? 0.9 : 0) + (n - 0.5))))]); } }
      put(fx, top - 1, PC[1]); put(fx, top - 2, PC[2]);
    });
    g.fillStyle = 'rgba(20,30,15,0.3)'; g.fillRect(fx - 10, fy, 22, 1); g.fillRect(fx - 6, fy + 1, 14, 1);
  };
  const paintCactus = (canvas, kind) => {
    const { W, H, fx, fy } = TREE; canvas.dataset.kind = kind ? 1 : 0;
    const seed = ((canvas.dataset.tint | 0) * 2654435761) >>> 0;
    const g = pixelCanvas(canvas, W, H, (put) => {
      const col = (x, y, x0, w) => { const t = (x - x0) / Math.max(1, w - 1); const i = t < 0.2 ? 0 : t < 0.45 ? 1 : t < 0.75 ? 2 : 3; put(x, y, (y + x) % 3 === 0 && i > 0 ? CAC[Math.min(4, i + 1)] : CAC[i]); };
      if (!kind) {
        const top = 8 + seed % 8, w = 6, x0 = fx - 3;
        for (let y = top; y < fy; y++) { const ww = y < top + 2 ? w - 2 : w, xs = x0 + (w - ww) / 2; for (let x = xs; x < xs + ww; x++) col(x, y, xs, ww); }
        const arm = (side, y0, up) => { const ax = side < 0 ? x0 - 6 : x0 + w + 1;
          for (let x = Math.min(ax, side < 0 ? x0 : x0 + w); x < Math.max(ax + 5, side < 0 ? x0 : x0 + w); x++) for (let y = y0; y < y0 + 4; y++) col(x, y, ax, 5);
          for (let y = y0 - up; y < y0 + 2; y++) for (let x = ax; x < ax + 5; x++) col(x, y, ax, 5); };
        if (seed % 3 !== 0) arm(-1, 34 + seed % 6, 12 + seed % 6);
        if (seed % 2 === 0) arm(1, 28 + (seed >> 3) % 8, 10 + (seed >> 5) % 7);
        put(fx - 1, top - 1, '#f2e6a8'); put(fx, top - 1, '#f6d46a');
      } else {
        const pads = [[fx, fy - 8, 7, 9], [fx - 7, fy - 12, 6, 8], [fx + 6, fy - 13, 6, 8], [fx - 1, fy - 20, 6, 8], [fx + 3, fy - 26, 5, 6]];
        pads.forEach(([cx, cy, rx, ry], k) => { for (let y = cy - ry; y <= cy + ry; y++) for (let x = cx - rx; x <= cx + rx; x++) { const dd = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2; if (dd > 1) continue;
          const t = (x - cx) / rx * 0.6 + (y - cy) / ry * 0.6; put(x, y, (x * 7 + y * 3) % 13 === 0 ? '#e8e0b0' : CAC[Math.max(0, Math.min(4, Math.round(1.6 + t * 1.6)))]); }
          if (k > 2) { put(cx, cy - ry - 1, '#e8506a'); put(cx + 1, cy - ry - 1, '#f07a8a'); } });
      }
    });
    g.fillStyle = 'rgba(90,60,30,0.28)'; g.fillRect(fx - 9, fy, 20, 1); g.fillRect(fx - 6, fy + 1, 14, 1);
  };
  paintTree = function(canvas, kind){
    if (SO_TK === 'beach') { paintPalm(canvas, kind); return; }
    if (SO_TK === 'western') { paintCactus(canvas, kind); return; }
    if (SO_TK === 'bayou') { paintCypress(canvas, kind); return; }
    if (SO_TK === 'lake') { paintPine(canvas, kind); return; }
    const { W, H, fx, fy } = TREE, k = kind ? 1 : 0;
    canvas.dataset.kind = k;
    const pals = LEAVES[SO_TK] || LEAVES.suburb;
    if (canvas.dataset.tint == null || +canvas.dataset.tint >= pals.length) canvas.dataset.tint = Math.floor(Math.random() * pals.length);
    const LEAF = pals[+canvas.dataset.tint];
    const g = pixelCanvas(canvas, W, H, (put) => {
      const n = (x, y) => ((x * 73 + y * 151) ^ (y * 31) ^ (x * 17)) & 7;
      if (!k) {
        // trunk: a flared foot, a fork into the crown
        for (let y = 36; y < fy; y++) { const fl = y > fy - 5 ? Math.round((y - (fy - 5)) / 2) : 0;
          for (let x = fx - 2 - fl; x <= fx + 1 + fl; x++) put(x, y, x < fx - 1 ? '#7a5a3c' : x > fx ? '#3e2b1d' : (n(x, y) === 0 ? '#4a3524' : '#5f452e')); }
        for (let i = 0; i < 9; i++) { put(fx - 2 - i, 38 - i, '#5f452e'); put(fx - 3 - i, 38 - i, '#7a5a3c'); put(fx + 1 + i, 39 - i, '#3e2b1d'); put(fx + 2 + i, 39 - i, '#4a3524'); }
        // the crown: overlapping clumps, each lit on its upper left
        const clumps = [[22, 26, 14], [11, 31, 9], [33, 31, 9], [21, 13, 10], [13, 20, 8], [31, 19, 8], [22, 36, 8]];
        for (let y = 0; y < 46; y++) for (let x = 0; x < W; x++) {
          let own = null, od = 9; clumps.forEach(c => { const dd = Math.hypot(x - c[0], y - c[1]) / c[2]; if (dd <= 1 && dd < od) { od = dd; own = c; } });
          if (!own) continue;
          const t = ((x - own[0]) * 0.55 + (y - own[1])) / own[2];         // -1 upper left (lit) .. 1 lower right
          const big = ((x - 22) * 0.5 + (y - 24)) / 20;                    // the same across the whole crown
          let i = Math.round(2.3 + t * 1.5 + big * 1.6 + (n(x >> 1, y >> 1) < 2 ? -1 : n(x, y) === 7 ? 1 : 0));
          put(x, y, LEAF[Math.max(0, Math.min(5, i))]);
        }
      } else {
        for (let y = 56; y < fy; y++) { put(fx - 1, y, '#6b4d33'); put(fx, y, '#4a3524'); if (y > fy - 3) { put(fx - 2, y, '#6b4d33'); put(fx + 1, y, '#3e2b1d'); } }
        for (let y = 3; y < 59; y++) {
          const tier = (y - 3) % 10, half = Math.round(1.5 + tier * 0.75 + (y - 3) / 10 * 1.9);
          for (let x = fx - half; x <= fx + half; x++) {
            const t = (x - fx) / (half + 1);
            let i = Math.round(2.4 + t * 2.2 + (tier > 7 ? 1 : tier < 2 ? -1 : 0) + (n(x, y) === 0 ? -1 : 0));
            put(x, y, NEEDLE[Math.max(0, Math.min(5, i))]);
          }
        }
      }
    });
    g.fillStyle = 'rgba(0,0,0,0.3)'; g.fillRect(fx - 11, fy, 24, 1); g.fillRect(fx - 8, fy + 1, 19, 1); g.fillRect(fx - 4, fy + 2, 11, 1);
  };
  // the street places trees as 28x46 with their foot at (14, 44): stand these on the same spots, and thin out
  // any that would grow into each other
  const baseRender = renderStreet;
  if (typeof TOPS !== 'undefined') TOPS.aloha = { body:'#2fa39a', sleeve:'short' };
  const GUY0 = typeof BENCH_GUY !== 'undefined' ? { ...BENCH_GUY } : null, BEACH_GUY = { top:'aloha', pants:'shorts', shoes:'slippers', hat:'bucket' },
    WEST_GUY = { top:'vest', pants:'jeans', shoes:'boots', hat:'cowboy', face:'stubble' };
  renderStreet = function(){
    if (GUY0) { const lk = { ...GUY0, ...(SO_TK === 'beach' ? BEACH_GUY : SO_TK === 'western' ? WEST_GUY : {}) };
      Object.assign(BENCH_GUY, lk); if (typeof NPC_BASE !== 'undefined') NPC_BASE.bench = lk; }    // the holidays dress him from NPC_BASE
    baseRender.apply(this, arguments);
    const S = street.S, wrap = $('path-wrap'); if (!wrap) return;
    if (SO_TK === 'beach' || SO_TK === 'western') wrap.querySelectorAll('.st-garden, .st-pond, .st-frog, .st-fisher').forEach(e => e.remove());
    if (SO_TK === 'lake') wrap.querySelectorAll('.st-garden, .st-light, .st-glow').forEach(e => e.remove());
    if (SO_TK === 'bayou') wrap.querySelectorAll('.st-garden, .st-light, .st-glow, .st-pond, .st-frog, .st-fisher, .st-prop, .st-dog').forEach(e => e.remove());
    if (SO_TK === 'bayou' && street.yellers) { street.yellers.forEach(y => { y.el && y.el.remove(); y.bub && y.bub.remove(); }); street.yellers.length = 0; }     // no bench heckler on the bayou
    if (SO_TK === 'western') wrap.querySelectorAll('.st-light, .st-glow, .st-prop, .st-dog').forEach(e => e.remove());
    const T = SO_TK === 'beach' ? PALM : TREE;
    const place = (c, fx, fy) => Object.assign(c.style, { left:Math.round((fx - T.fx) * S) + 'px', top:Math.round((fy - T.fy) * S) + 'px', width:Math.round(T.W * S) + 'px', height:Math.round(T.H * S) + 'px' });
    const kept = [];
    wrap.querySelectorAll('canvas.st-tree').forEach(c => {
      const x = parseFloat(c.style.left) / S + 14, y = parseFloat(c.style.top) / S + 44;
      if (kept.some(p => Math.abs(p.x - x) < 22 && Math.abs(p.y - y) < 20)) { c.remove(); return; }
      kept.push({ x, y }); place(c, x, y);
      c.dataset.tint = ((Math.round(x) * 73856093 ^ Math.round(y) * 19349663) >>> 0) % (LEAVES[SO_TK] || LEAVES.suburb).length;   // the same color in the same spot every time
      paintTree(c, +c.dataset.kind);
    });
  };
});

// ---- the sky over the street, each neighborhood's own ----
// A pixel sky sits between the progress card and the street (rising behind the card), with a line of treetops along
// its bottom edge: the far edge of the woods painted on the ground below. Sales basics: golden hour, the sun gone
// behind a downtown skyline. Selling DIY: midday, hills, a water tower and a barn. Switchovers: a fall afternoon, an
// old downtown with a steeple and a clock tower, the woods turning.
if (SUBURB && typeof renderStreet === 'function') appSafe('suburb sky', () => {
  const SKY_H = 56;
  const hsh = (a, b) => (((a | 0) * 73856093) ^ ((b | 0) * 19349663) ^ 0x9e3779b9) >>> 0;
  const SKY = {
    suburb:{ bands:[[0, '#141b2e'], [7, '#1a2740'], [14, '#223655'], [21, '#2f4a6c'], [28, '#46627f'], [34, '#6b7d8c'], [39, '#9a8f84'], [43, '#c99a72'], [47, '#e8ac68'], [51, '#f6c27a']],
      stars:9, clouds:[[.08, 15, 34, '#5d7190', '#7c8698', '#c98f7a', '#e3a174'], [.70, 11, 42, '#5d7190', '#7c8698', '#b98a84', '#e3a174'], [.36, 22, 26, '#5d7190', '#7c8698', '#c98f7a', '#e3a174'], [.88, 25, 22, '#5d7190', '#7c8698', '#b98a84', '#e3a174']],
      glow:[0.575, 8, 'rgba(255,226,160,.55)', 'rgba(255,204,128,.3)'], trees:[['#1b3a2b', '#27503a', '#3d6a3f']] },
    starter:{ bands:[[0, '#3d79c9'], [9, '#4886d1'], [18, '#5793d8'], [26, '#69a1de'], [33, '#7daee3'], [39, '#93bde8'], [44, '#a9cbec'], [48, '#c1d9ee'], [52, '#d5e5ef']],
      stars:0, clouds:[[.06, 12, 30, '#ffffff', '#f4f7fb', '#dbe5f0', '#c6d5e6'], [.58, 8, 40, '#ffffff', '#f4f7fb', '#dbe5f0', '#c6d5e6'], [.32, 24, 22, '#ffffff', '#f4f7fb', '#dbe5f0', '#c6d5e6']],
      sun:[0.86, 9], trees:[['#2a5e30', '#3b7a3a', '#5a9a48']] },
    oldtown:{ bands:[[0, '#3c4f7a'], [8, '#4d6590'], [16, '#647da3'], [23, '#8394b0'], [30, '#a6a8b6'], [36, '#c9b2a6'], [41, '#e1b48e'], [46, '#efbf86'], [51, '#f6cf96']],
      stars:0, clouds:[[.14, 13, 34, '#7d8db0', '#9aa4bc', '#e0b49a', '#f2c69a'], [.66, 18, 30, '#7d8db0', '#9aa4bc', '#e0b49a', '#f2c69a']],
      glow:[0.8, 6, 'rgba(255,226,170,.6)', 'rgba(255,210,150,.3)'],
      trees:[['#6e3a1c', '#a8501f', '#d6802f'], ['#5e1f18', '#8c2b22', '#c0472f'], ['#6a531c', '#a8842a', '#d9b544'], ['#1f4026', '#2d5b2e', '#4a7a3c']] },
    beach:{ bands:[[0, '#2a2350'], [8, '#3b2b62'], [16, '#5a3570'], [24, '#843f74'], [31, '#b24e6c'], [37, '#d9685c'], [42, '#ef8a55'], [46, '#f8aa62']],
      stars:7, clouds:[[.06, 14, 40, '#6a4a7a', '#a5607a', '#e8806a', '#ffb98a'], [.52, 9, 46, '#5e4474', '#975a7a', '#dc7a6c', '#ffb07e'], [.28, 27, 30, '#8a5274', '#c46a6e', '#f49a6c', '#ffc890'], [.78, 31, 26, '#8a5274', '#c46a6e', '#f49a6c', '#ffc890']],
      dusk:0.66, glow:[0.66, 9, 'rgba(255,196,120,.5)', 'rgba(255,160,110,.25)'], sea:true },
    lake:{ bands:[[0, '#2f74bf'], [10, '#3d80c6'], [20, '#5191cd'], [28, '#68a2d4'], [35, '#82b2da'], [41, '#9cc2de'], [46, '#b4d0e2'], [50, '#c8dce4']],
      stars:0, clouds:[[.1, 8, 36, '#ffffff', '#f4f7fb', '#dbe5f0', '#c6d5e6'], [.55, 14, 44, '#ffffff', '#f4f7fb', '#dbe5f0', '#c6d5e6'], [.84, 5, 28, '#ffffff', '#f4f7fb', '#dbe5f0', '#c6d5e6']],
      sun:[0.22, 9], pines:true, trees:[['#1c3424', '#264430', '#33553c'], ['#18301f', '#22402b', '#2e5036']] },
    bayou:{ bands:[[0, '#6f97ad'], [9, '#7fa3b6'], [18, '#91afbd'], [26, '#a5bcc0'], [33, '#b9c7c0'], [39, '#cbcfbd'], [44, '#d9d5b9'], [48, '#e3d9b2'], [52, '#e8dcae']],
      stars:0, clouds:[[.12, 9, 40, '#eef0ea', '#dfe3da', '#c9d0c6', '#b6beb4'], [.6, 13, 48, '#eef0ea', '#dfe3da', '#c9d0c6', '#b6beb4'], [.86, 6, 26, '#eef0ea', '#dfe3da', '#c9d0c6', '#b6beb4']],
      sun:[0.72, 12], swamp:true, trees:[['#2c3e24', '#3a5030', '#4c6438'], ['#26361f', '#334a2b', '#44583a'], ['#3a4436', '#56604c', '#78806a']] },
    western:{ bands:[[0, '#1f6fc4'], [9, '#2a7ccc'], [18, '#3a8ad3'], [26, '#4f9ad9'], [33, '#66a9de'], [39, '#80b8e2'], [44, '#9cc6e4'], [48, '#b9d4e2'], [52, '#d4dcd8']],
      stars:0, clouds:[[.08, 10, 26, '#ffffff', '#f4f7fb', '#dbe5f0', '#c6d5e6'], [.72, 7, 32, '#ffffff', '#f4f7fb', '#dbe5f0', '#c6d5e6']], sun:[0.9, 8], desert:true,
      trees:[['#5e5e3c', '#74744a', '#8a8a5a'], ['#4c4c30', '#5e5e3c', '#74744a']] },
  };
  //            x (of the width), width, height, top: 0 flat, 1 stepped, 2 antenna, 3 spire
  const TOWERS = [[.26, 6, 7, 0], [.31, 5, 10, 0], [.355, 6, 13, 1], [.40, 5, 18, 2], [.44, 7, 15, 0], [.485, 5, 23, 1], [.525, 6, 29, 2], [.565, 6, 36, 3],
    [.61, 7, 26, 1], [.655, 5, 31, 2], [.695, 6, 20, 0], [.735, 7, 16, 1], [.78, 5, 12, 0], [.82, 6, 9, 0], [.87, 5, 6, 0]];
  const paintSky = (c, W, key, bare) => {
    const K = key || SO_TK, P = SKY[K] || SKY.suburb;
    c.width = W; c.height = SKY_H; const g = c.getContext('2d');
    const R = (x, y, w, h, col) => { g.fillStyle = col; g.fillRect(x, y, w, h); };
    const B = P.bands;
    for (let y = 0; y < SKY_H; y++) { let b = 0; while (b + 1 < B.length && B[b + 1][0] <= y) b++;
      R(0, y, W, 1, B[b][1]);
      if (b + 1 < B.length && B[b + 1][0] - y === 1) for (let x = y % 2; x < W; x += 2) R(x, y, 1, 1, B[b + 1][1]); }   // dithered seam
    for (let i = 0; i < P.stars; i++) { const h = hsh(i, 7), x = h % W, y = (h >>> 12) % 11; R(x, y, 1, 1, i % 3 ? 'rgba(232,236,244,.45)' : '#e8ecf4'); }
    if (P.sun && !bare) { const sx = Math.round(W * P.sun[0]), sy = P.sun[1];
      for (let y = sy - 12; y <= sy + 12; y++) for (let x = sx - 12; x <= sx + 12; x++) { const r = Math.hypot(x - sx, y - sy);
        if (r < 4.5) R(x, y, 1, 1, '#fffbe8'); else if (r < 6) R(x, y, 1, 1, '#fff2c0'); else if (r < 11 && (x + y) % 2 === 0) R(x, y, 1, 1, 'rgba(255,250,220,.35)'); } }
    if (P.dusk && !bare) { const sx = Math.round(W * P.dusk), sy = SKY_H - 7;      // the sun going down into the sea
      for (let y = sy - 20; y <= sy + 2; y++) for (let x = sx - 26; x <= sx + 26; x++) { const r = Math.hypot(x - sx, (y - sy) * 1.15);
        if (r < 11) R(x, y, 1, 1, r < 8.5 ? '#ffe7a6' : '#ffc86e'); else if (r < 24 && (x + y) % 2 === 0) R(x, y, 1, 1, 'rgba(255,186,110,.3)'); } }
    // clouds: thin streaks at dusk, puffs at midday
    P.clouds.forEach(([fx, y, w, c0, c1, c2, c3], i) => { const x = Math.round(fx * W);
      if (K === 'starter' || (P.sea && !P.dusk)) { for (let k = 0; k < 5; k++) { const cx = x + 4 + k * (w / 5), r = 3 + ((i + k) % 3);
          for (let yy = -r; yy <= r; yy++) for (let xx = -r - 1; xx <= r + 1; xx++) if (xx * xx * 0.7 + yy * yy <= r * r && yy <= 2) R(Math.round(cx + xx), y + yy, 1, 1, yy > 0 ? c2 : yy > -2 ? c1 : c0); }
        R(x + 2, y + 3, w, 1, c3); return; }
      R(x + 4, y - 1, w - 12, 1, c0); R(x, y, w, 1, c1); R(x + 3, y + 1, w - 5, 1, c2); R(x + 9, y + 2, w - 20, 1, c3); });
    if (P.glow && !bare) { const [fx, off, a, b] = P.glow, sx = Math.round(W * fx), sy = SKY_H - off;
      for (let y = sy - 26; y < SKY_H; y++) for (let x = sx - 44; x <= sx + 44; x++) { const r = Math.hypot((x - sx) * 0.62, y - sy);
        if (r < 11) R(x, y, 1, 1, a); else if (r < 24 && (x + y) % 2 === 0) R(x, y, 1, 1, b); } }
    const base = SKY_H - 5;
    if (P.sea) {
      // a far-off island with two palms on it
      if (!bare) { const ix = Math.round(W * 0.2), sy = SKY_H - 7;
        const IS = P.dusk ? '#4a2f58' : '#6f9a92', IP = P.dusk ? '#3a2448' : '#557f76';
        for (let x = -16; x <= 16; x++) { const h = Math.round(4 * Math.sqrt(Math.max(0, 1 - (x / 16) * (x / 16)))); R(ix + x, sy - h, 1, h, IS); }
        [[-4, 9, -1], [3, 8, 1]].forEach(([dx, ht, sd]) => { for (let i = 0; i < ht; i++) R(ix + dx + sd * Math.floor(i / 4), sy - 3 - i, 1, 1, IP);
          const tx = ix + dx + sd * Math.floor((ht - 1) / 4), ty = sy - 3 - ht; R(tx - 3, ty, 7, 1, IP); R(tx - 4, ty + 1, 2, 1, IP); R(tx + 3, ty + 1, 2, 1, IP); }); }
    }
    else if (P.pines) {
      // a far blue ridge, a nearer green one, then the pines along the far shore
      for (let x = 0; x < W; x++) { const h1 = Math.round(14 + 6 * Math.sin(x / 31 + 1) + 3 * Math.sin(x / 11)), h2 = Math.round(8 + 4 * Math.sin(x / 19 + 4) + 2 * Math.sin(x / 7));
        R(x, SKY_H - h1, 1, h1, '#7a98a8'); R(x, SKY_H - h2, 1, h2, '#4e7062'); }
      for (let x = -3; x < W + 3; x += 3) { const h = hsh(x, 17), ht = 7 + h % 9, b2 = SKY_H; const c = (h >>> 5) % 3 ? '#1e3a28' : '#284832';
        for (let k = 0; k < ht; k++) { const hw = Math.round(k * 0.36); R(x - hw, b2 - ht + k, hw * 2 + 1, 1, c); } }
      return;
    }
    else if (P.swamp) {
      // far off through the haze: flat-topped cypress, moss hanging, pale with distance
      for (let x = -4; x < W + 4; x += 7) { const h = hsh(x, 31), ht = 10 + h % 9, cx = x + (h >>> 4) % 4, base2 = SKY_H - 3;
        R(cx, base2 - ht, 1, ht, '#8fa29a');
        for (let k = 0; k < 2; k++) { const ty = base2 - ht + k * 4, rw = 4 + k * 2 + (h >>> (6 + k)) % 2; R(cx - rw, ty, rw * 2 + 1, 2, '#93a69c'); R(cx - rw + 1, ty - 1, rw * 2 - 1, 1, '#a2b2a8');
          for (let m = -rw + 1; m < rw; m += 2) if ((h >>> (m + 9 & 15)) & 1) R(cx + m, ty + 2, 1, 2 + (m & 1), '#b0bcb2'); } }
    }
    else if (bare && !P.desert) { /* open country: no town on the horizon */ }
    else if (P.desert) {
      // the Superstitions: a long jagged wall of rock, cliffs in vertical ribs, lit from the right, rising out of the desert
      const rock = (x) => { const c = (x / W - 0.42) / 0.3, body = Math.max(0, 1 - c * c);
        return Math.round(4 + body * 24 + Math.sin(x / 2.7) * 2.2 * body + Math.sin(x / 5.3 + 1) * 3 * body + (hsh(x >> 1, 9) % 3) * body); };
      for (let x = 0; x < W; x++) { const h = rock(x), lit = rock(x + 1) <= h; for (let y = base - h; y < base; y++) { const t = (y - (base - h)) / Math.max(1, h), rib = (x + (y >> 2)) % 4 === 0;
          R(x, y, 1, 1, t < 0.12 ? (lit ? '#c9a8a0' : '#a08088') : rib ? '#7d6670' : lit ? (t < 0.5 ? '#b0908e' : '#9a7c7e') : (t < 0.5 ? '#94767c' : '#836a72')); } }
      // the near foothills, dusty green-grey, and the desert floor
      for (let x = 0; x < W; x++) { const h = Math.round(3 + 2 * Math.sin(x / 13) + Math.sin(x / 5 + 2)); R(x, base - h, 1, h, (x >> 1) % 5 ? '#a8a67e' : '#97966e'); }
      R(0, base, W, SKY_H - base, '#c9a46e'); for (let x = 0; x < W; x += 3) { const h = hsh(x, 13); if (h % 3 === 0) R(x, base + (h >>> 4) % 4, 2, 1, '#8f8a5a'); }
      // a few far saguaros against the hills
      [0.12, 0.31, 0.77, 0.9].forEach((fx, i) => { const x = Math.round(W * fx), ht = 7 + i % 3; R(x, base - ht, 1, ht, '#5e7a48'); R(x - 2, base - ht + 3, 2, 1, '#5e7a48'); R(x - 2, base - ht + 1, 1, 2, '#5e7a48'); if (i % 2) { R(x + 1, base - ht + 4, 2, 1, '#5e7a48'); R(x + 2, base - ht + 2, 1, 2, '#5e7a48'); } });
      return;
    }
    else if (K === 'suburb') {
      // the far blocks, hazy in the distance, then downtown
      for (let x = Math.round(W * 0.16); x < W * 0.96; x++) { const cell = (x / 5) | 0, h = hsh(cell, 3), c0 = Math.abs(x / W - 0.56);
        const ht = 3 + h % 5 + Math.round(9 * Math.exp(-(c0 * c0) / 0.03)); if (h % 7 === 0) continue; R(x, base - ht, 1, ht, h % 2 ? '#8a8790' : '#7c7c8a'); }
      TOWERS.forEach(([fx, w, ht, cap], i) => {
        const x = Math.round(fx * W), top = base - ht, col = i % 2 ? '#1f2c45' : '#27375a';
        R(x, top, w, ht, col); R(x + w - 1, top, 1, ht, '#18233a');
        if (cap === 1) R(x + 1, top - 3, w - 2, 3, col);
        if (cap === 2) { R(x + 1, top - 2, w - 2, 2, col); R(x + (w >> 1), top - 8, 1, 6, '#27375a'); }
        if (cap === 3) { for (let k = 0; k < 5; k++) R(x + Math.min(k, w >> 1), top - 2 - k * 2, Math.max(1, w - 2 * Math.min(k, w >> 1)), 2, col); R(x + (w >> 1), top - 17, 1, 6, '#27375a'); R(x + (w >> 1), top - 18, 1, 1, '#ff5a4a'); }
        for (let yy = top + 2; yy < base - 1; yy += 2) for (let xx = x + 1; xx < x + w - 1; xx++) { const h = hsh(xx + i * 31, yy); if (h % 4 === 0) R(xx, yy, 1, 1, h % 3 ? 'rgba(255,217,138,.8)' : 'rgba(255,240,205,.9)'); }
      });
    } else if (K === 'starter') {
      // rolling hills, a water tower, a red barn and its silo
      for (let x = 0; x < W; x++) { const h1 = Math.round(7 + 3 * Math.sin(x / 23) + 2 * Math.sin(x / 9 + 1)), h2 = Math.round(4 + 2 * Math.sin(x / 17 + 2) + Math.sin(x / 6));
        R(x, base - h1, 1, h1, '#a9c4b6'); R(x, base - h2, 1, h2, '#86ab8f'); }
      const tx = Math.round(W * 0.66);
      [[-4, 0], [4, 0], [-1, 1], [1, 1]].forEach(([dx, k]) => { for (let y = base - 15; y < base - 1; y++) R(tx + dx + (k ? 0 : Math.round((y - (base - 15)) / 8) * Math.sign(dx)), y, 1, 1, '#9fb0bb'); });
      for (let y = base - 22; y < base - 14; y++) { const hw = y < base - 20 ? 4 : y > base - 16 ? 4 : 5; R(tx - hw, y, hw * 2 + 1, 1, '#e8eef2'); R(tx + 2, y, hw - 1, 1, '#c3cdd5'); }
      R(tx - 2, base - 24, 5, 2, '#d5dde3'); R(tx, base - 25, 1, 1, '#9fb0bb');
      const bx = Math.round(W * 0.2);
      R(bx, base - 6, 10, 6, '#a8402f'); R(bx + 7, base - 6, 3, 6, '#8a3326'); for (let k = 0; k < 3; k++) R(bx - 1 + k, base - 7 - k, 12 - 2 * k, 1, '#5a4a44');
      R(bx + 3, base - 3, 3, 3, '#f0ece2'); R(bx + 13, base - 11, 3, 11, '#cfd4d8'); R(bx + 15, base - 11, 1, 11, '#aab2b8'); R(bx + 13, base - 12, 3, 1, '#9aa3aa');
    } else {
      // the old downtown: low brick blocks, a white steeple, a clock tower
      for (let x = Math.round(W * 0.22); x < W * 0.8; x++) { const cell = (x / 6) | 0, h = hsh(cell, 5); if (h % 5 === 0) continue;
        const ht = 4 + h % 6; R(x, base - ht, 1, ht, h % 2 ? '#7a5348' : '#6a473e'); if (x % 3 === 1 && (h >>> 3) % 2) R(x, base - ht + 2, 1, 1, '#e8c890'); }
      const sx = Math.round(W * 0.42);
      R(sx - 2, base - 14, 5, 14, '#ece6d8'); R(sx + 2, base - 14, 1, 14, '#c9c1b0');
      for (let k = 0; k < 7; k++) R(sx - 2 + Math.round(k * 0.34), base - 15 - k * 2, Math.max(1, 5 - Math.round(k * 0.7)), 2, k % 2 ? '#d9d2c2' : '#ece6d8');
      R(sx, base - 31, 1, 4, '#ece6d8'); R(sx - 1, base - 30, 3, 1, '#ece6d8'); R(sx, base - 10, 1, 2, '#3a3036');
      const cx = Math.round(W * 0.62);
      R(cx - 3, base - 18, 6, 18, '#8a5a4a'); R(cx + 2, base - 18, 1, 18, '#6a4238'); R(cx - 4, base - 20, 8, 2, '#5a3a32'); R(cx - 2, base - 23, 4, 3, '#5a3a32');
      R(cx - 2, base - 15, 4, 4, '#f4e9c8'); R(cx, base - 14, 1, 2, '#3a3036');
    }
    // on the beach: open water out to the horizon, a sailboat, the sun glinting on it
    if (P.sea) {
      const sy = SKY_H - 7;
      const D = !!P.dusk;
      R(0, sy, W, 1, D ? '#ffcf8e' : '#d7ecf4');
      for (let y = sy + 1; y < SKY_H; y++) R(0, y, W, 1, D ? (y < sy + 3 ? '#6a5a96' : '#4f5288') : y < sy + 3 ? '#4f97bf' : '#438bb7');
      for (let i = 0; i < W / 3; i++) { const h = hsh(i, 21), x = h % W, y = sy + 1 + (h >>> 9) % 6; R(x, y, 2 + (h >>> 5) % 3, 1, D ? ((h >>> 3) % 3 ? 'rgba(255,190,140,.4)' : '#ffc890') : (h >>> 3) % 3 ? 'rgba(220,240,250,.45)' : '#e9f6fb'); }
      const gx = Math.round(W * (D ? P.dusk : 0.82)); for (let y = sy + 1; y < SKY_H; y++) for (let k = -4; k <= 4; k++) if ((hsh(k, y) & 3) !== 3) R(gx + k * 2, y, 2, 1, D ? '#ffd08a' : '#fff6d8');
      if (!bare) { const bx = Math.round(W * 0.42), SC = D ? '#3a2448' : '#e8e4da', SL = D ? '#4a2f58' : '#ffffff'; R(bx, sy - 8, 1, 8, SC); for (let k = 0; k < 6; k++) R(bx - 6 + k, sy - 2 - k, 6 - k, 1, SL); R(bx + 1, sy - 7, 2, 4, SL); R(bx - 4, sy - 1, 9, 1, D ? '#3a2448' : '#c8413a'); }
      return;
    }
    // the tree line in front of it all
    const TL = P.trees;
    R(0, SKY_H - 4, W, 4, TL[TL.length - 1][0]);
    for (let cx = -3; cx < W + 4; cx += 4) { const h = hsh(cx, 11), r = 4 + h % 4, cy = SKY_H - 2 - (h >>> 5) % 3, [DK, MD, HI] = TL[(h >>> 7) % TL.length];
      if (h % 6 === 0) { const ht = 10 + (h >>> 9) % 5, [FD, FM] = TL[TL.length - 1]; for (let k = 0; k < ht; k++) { const half = Math.round(k * 0.34); R(cx - half, SKY_H - 2 - ht + k, half * 2 + 1, 1, half && k % 3 === 0 ? FM : FD); } continue; }   // a spruce standing above the rest
      for (let y = -r; y <= 2; y++) for (let x = -r; x <= r; x++) { if (x * x + y * y > r * r) continue; R(cx + x, cy + y, 1, 1, x + y * 1.4 < -r * 0.9 ? HI : x + y < -1 ? MD : DK); } }
  };
  window.SO_SKY = { paint:paintSky, H:SKY_H };
  document.head.insertAdjacentHTML('beforeend', `<style>
    html.suburb #page-courses .stats{ position:relative; z-index:1; }
    .so-mini{ position:absolute; left:10px; right:10px; top:0; z-index:30; height:48px; display:flex; align-items:center; gap:10px; padding:0 12px 0 10px;
      background:rgba(14,15,19,.86); -webkit-backdrop-filter:blur(6px); backdrop-filter:blur(6px); border:1px solid rgba(255,255,255,.08); border-top:0;
      border-radius:0 0 14px 14px; box-shadow:0 6px 14px -8px rgba(0,0,0,.8); color:#fff; pointer-events:none;
      transform:translateY(-110%); opacity:0; transition:transform .22s ease, opacity .22s ease; }
    .so-mini.on{ transform:none; opacity:1; }
    .so-mini .sm-prog{ flex:1; min-width:0; display:flex; flex-direction:column; gap:6px; }
    .so-mini .sm-top{ display:flex; align-items:baseline; justify-content:space-between; gap:8px; }
    .so-mini .sm-top b{ font:800 15px/1 'Barlow', sans-serif; }
    .so-mini .sm-top small{ font:600 11.5px/1 'Barlow', sans-serif; color:var(--text-dim, #9aa0aa); white-space:nowrap; }
    .so-mini .unit-bar{ height:7px; margin:0; gap:3px; }
    .so-mini .unit-bar .unit-seg{ height:7px; background:rgba(255,255,255,.14); }
    .so-mini .sm-streak{ display:flex; align-items:center; gap:5px; padding-left:10px; border-left:1px solid rgba(255,255,255,.1); }
    .so-mini .sm-streak canvas{ width:22px; height:30px; image-rendering:pixelated; filter:drop-shadow(0 0 4px rgba(var(--f-glow, 244,113,30),0.55)); }
    .so-mini .sm-streak b{ font:800 17px/1 'Barlow', sans-serif; }
    .so-mini .sm-streak small{ display:block; font:600 9.5px/1.1 'Barlow', sans-serif; color:var(--text-dim, #9aa0aa); }
    html.suburb #page-courses .page-head{ display:none; }
    .so-sky{ display:block; width:calc(100% + 40px); margin:-30px -20px 0; image-rendering:pixelated; pointer-events:none; }
    html.suburb #page-courses .path-wrap{ background:#1b3a2b; }
    html.suburb #page-courses .path-wrap::before{ background:linear-gradient(rgba(246,194,122,.2), rgba(246,194,122,0)); height:56px; }
    html.solo[data-so-course="diy"] #page-courses .path-wrap::before{ background:linear-gradient(rgba(213,229,239,.25), rgba(213,229,239,0)); }
    html.solo[data-so-course="switch"] #page-courses .path-wrap::before{ background:linear-gradient(rgba(246,207,150,.22), rgba(246,207,150,0)); }
    html.solo[data-so-course="beach"] #page-courses .path-wrap::before{ background:linear-gradient(rgba(246,168,94,.36), rgba(234,127,67,.1) 45%, rgba(234,127,67,0)); height:70px; }
  </style>`);
  const baseRender = renderStreet;
  renderStreet = function(){
    baseRender.apply(this, arguments);
    const wrap = $('path-wrap'); if (!wrap || !street.WW) return;
    wrap.style.background = SO_T.bg;
    let c = wrap.parentElement.querySelector('canvas.so-sky');
    if (!c) { c = document.createElement('canvas'); c.className = 'so-sky'; c.setAttribute('aria-hidden', 'true'); wrap.parentElement.insertBefore(c, wrap); }
    paintSky(c, street.WW);
    c.style.height = Math.round(SKY_H * street.S) + 'px';
  };
});

// ============ THE WOODS, THE BEND, AND THE CARS ============
// The road's shape is Zak's: straight past the first walkway, a long gentle bend, then straight on off the left side
// of the screen. Across the road from the neighborhood: a sidewalk, a strip of grass, and the woods, running back to
// the skyline. On the near side a concrete sidewalk, then the lawns, mowed in stripes. Round bushes line every walk.
if (SUBURB && typeof renderStreet === 'function' && typeof roadV === 'function') appSafe('suburb road', () => {
  const hexRGB = (c) => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
  const hash = (a, b) => (((a | 0) * 73856093) ^ ((b | 0) * 19349663)) >>> 0;

  // ---- the road's shape. s runs along the road (equal to u on the straight), off across it (+ toward the homes) ----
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
  const SIDEWALK = 8, FARWALK = 6, VERGE = 7;
  window.SO_ROAD = { geo, roadAt, ends, toRoad };
  // the beach, along the shore (in the road's s, off): the waterline sits WL out from where the road would run, then
  // wet sand, then dry sand up to the boardwalk. Slots along it hold the volleyball court, towels and umbrellas
  // (with someone tanning on each) and people working out; none where the plane noses in
  const BEACH_WL = -30, T0 = BEACH_WL + 18;
  window.SO_BEACH = { WL:BEACH_WL, T0, layout:() => {
    const G = geo(), E = ends(G), SP = -(CAR.LEN * CAR.K / 2 + 4) + 6, sR = E.b - 20, sL = E.a + 20;
    const out = { court:null, towels:[], gym:[], jog:{ a:sL, b:sR, off:BEACH_WL + 5 } };
    let r0 = SP + 40;
    if (sR - r0 >= 56) { out.court = { s:r0 + 28, off:T0 + 8 }; r0 += 64; }
    const slots = [];
    for (let s0 = r0; s0 < sR - 40; s0 += 64) slots.push(s0);
    for (let s0 = SP - 80; s0 > sL; s0 -= 64) slots.push(s0);
    slots.forEach((s0, k) => { if (k % 2 === 1) out.gym.push({ s:s0, k }); else out.towels.push({ s:s0, k }); });
    return out; } };

  // ---- a small voxel renderer for the cars, turned to any heading ----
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
    g.fillStyle = 'rgba(0,0,0,0.38)';     // its shadow on the road first
    if (!M.noShadow) for (let x = -1; x <= M.len + 1; x += 0.5) for (let y = -1; y <= M.wid + 1; y += 0.5) { if (M.shade && !M.shade(x, y)) continue; const lx = x - M.len / 2, ly = y - M.wid / 2, u = lx * co - ly * si, v = lx * si + ly * co; g.fillRect(Math.round(u - v + OX + 1), Math.floor((u + v) / 2 + OY + 1), 1, 1); }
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
    const wheel = (cx, y, r, hub) => { for (let a = 0; a < 6.3; a += 0.25) for (let rr = 0; rr <= r; rr += 0.5) add(cx + Math.cos(a) * rr, y, r + Math.sin(a) * rr, 0, y > wid / 2 ? 1 : -1, 0, rr < r * 0.45 ? (hub || '#9a9aa2') : '#141416'); };
    return { len, wid, pts, add, solid, wheel };
  };
  // ordinary cars, and the manager's electric fastback. belt: the height of the hood, trunk and door sills; cab: where
  // the cabin sits, back to front; rake: how fast the rear glass and the windshield lean in
  const BODY = {
    sedan:  { LEN:30, WID:13,   belt:6.5, roof:10.5, cab:[7, 21],   rake:[0.6, 0.7],  nose:4.8, tail:5.8 },
    suv:    { LEN:30, WID:13.5, belt:7.5, roof:12.5, cab:[1.5, 22], rake:[0.15, 0.8], nose:6,   tail:7.5 },
    van:    { LEN:31, WID:13.5, belt:7.5, roof:13,   cab:[1, 25],   rake:[0.1, 1.1],  nose:5.6, tail:7.5 },
    pickup: { LEN:33, WID:13.5, belt:7.5, roof:12.5, cab:[13, 23],  rake:[0.1, 0.8],  nose:6,   tail:7.5, bed:true },
    hatch:  { LEN:26, WID:12.5, belt:6.5, roof:10.5, cab:[2, 18],   rake:[0.5, 0.75], nose:4.8, tail:6.5 },
    ev:     { LEN:32, WID:13.5, belt:6,   roof:10,   cab:[5, 23],   rake:[0.42, 0.5], nose:3.8, tail:5.6, ev:true },
    wedge:  { LEN:36, WID:15,   belt:5.2, roof:8.4,  cab:[12, 24],  rake:[0.55, 0.6], nose:2.4, tail:5.4, wedge:true },
  };
  const CARS = [
    { kind:'sedan', color:'#b9bcc2' }, { kind:'suv', color:'#f1efe9' }, { kind:'sedan', color:'#27405c' }, { kind:'van', color:'#7d8a94' },
    { kind:'pickup', color:'#f1efe9' }, { kind:'hatch', color:'#3f6a8a' }, { kind:'suv', color:'#464a52' }, { kind:'sedan', color:'#c9b99a' },
    { kind:'pickup', color:'#7a2a28' }, { kind:'hatch', color:'#b8322a' }, { kind:'suv', color:'#5d6f63' }, { kind:'van', color:'#e9e6df' },
  ];
  const buildCar = (kind, color) => () => {
    const B = BODY[kind] || BODY.sedan, { LEN, WID, belt, roof } = B, [c0, c1] = B.cab, m = model(LEN, WID);
    const dark = '#26262b', glass = B.ev ? '#16202c' : '#1e2a38', seam = shade(color, 0.7);
    const top = (x, y) => {
      if (B.bed && x > 1 && x < c0 - 1 && y > 1.5 && y < WID - 1.5) return 4.5;                    // the pickup's bed
      const z = x > c1 ? B.nose + (LEN - x) / (LEN - c1) * (belt - B.nose) : x < c0 ? B.tail + (x / Math.max(1, c0)) * (belt - B.tail) : belt;
      return z - (y < 1 || y > WID - 1 ? 0.8 : 0);
    };
    m.solid(0, LEN, 0, WID, 1.5, top, (x, y, z, f) => {
      if (B.wedge) {                                                                                     // fog lamps low in the nose, a slot of grille, amber corner lamps, a black side intake
        if (f === 'front' && z < 2.4 && z > 1.6 && ((y > 2 && y < 4.5) || (y > WID - 4.5 && y < WID - 2))) return '!#f6c419';
        if (f === 'front' && z <= 2.6 && y > 5 && y < WID - 5) return '#2c2c32';
        if (f === 'top' && x > LEN - 3.5 && (y < 4 || y > WID - 4)) return '!#f0a64a';
        if (f === 'back' && z > B.tail - 2 && z < B.tail - 0.8) return y < 4 || y > WID - 4 ? '!#e0352b' : '#1b1b20';
        if (f === 'side' && x > c0 - 4 && x < c0 - 0.5 && z > 2.6 && z < belt - 0.4) return '#101014';
        if (f === 'top' && x < c0 - 1 && x > 1.5 && Math.round(x * 2) % 3 === 0 && y > 2.5 && y < WID - 2.5) return '#1c1c22';   // louvres on the deck
        if (f !== 'top' && z < 2) return shade(color, 0.86);
        if (f === 'side' && Math.abs(x - (c0 + c1) / 2) < 0.3) return seam;
        return color;
      }
      if (B.ev) {                                                                                        // no grille: a thin light across the nose, a light bar across the tail
        if (f === 'front' && z > B.nose - 1.6 && z < B.nose - 0.6 && (y < 4 || y > WID - 4)) return '!#eef6ff';
        if (f === 'back' && z > B.tail - 1.8 && z < B.tail - 0.9) return y < 3 || y > WID - 3 ? '!#ff3b3b' : '!#c81f28';
        if (f !== 'top' && z < 2.6) return dark;
        if (f === 'side' && Math.abs(x - (c0 + c1) / 2) < 0.3) return seam;
        return color;
      }
      if (f === 'front' && z > belt - 3.2 && z < belt - 1.4) return y < 3.5 || y > WID - 3.5 ? '!#fff6c8' : dark;   // headlights and grille
      if (f === 'back' && z > belt - 3 && z < belt - 1.2 && (y < 3.5 || y > WID - 3.5)) return '!#e02a2a';
      if (f !== 'top' && z < 3.2) return dark;                                                         // bumpers and sills
      if (f === 'side' && (Math.abs(x - (c0 + c1) / 2) < 0.3 || Math.abs(x - c1) < 0.3)) return seam;    // door seams
      if (f === 'top' && B.bed && x > 1 && x < c0 - 1 && y > 1.5 && y < WID - 1.5) return '#3a3a40';
      return color; });
    const zt = (x) => roof - Math.max(0, (x - (c1 - 4)) * B.rake[1]) - Math.max(0, (c0 + 3 - x) * B.rake[0]);
    const mid = (c0 + c1) / 2;
    m.solid(c0, c1, 1.5, WID - 1.5, belt, zt, (x, y, z, f) => {
      if (B.ev) return f === 'top' ? (y < 2.2 || y > WID - 2.2 ? color : glass) : z < belt + 0.8 ? color : f === 'side' && (x < c0 + 0.6 || Math.abs(x - mid) < 0.5) ? color : glass;   // all-glass roof
      if (f === 'top' || z < belt + 0.8 || z > zt(x) - 0.9) return color;
      if (f === 'side') return Math.abs(x - mid) < 0.6 || x < c0 + 1 || x > c1 - 1 || (kind === 'van' && Math.abs(x - (c0 + mid) / 2) < 0.4) ? color : glass;
      return y < 2.5 || y > WID - 2.5 ? color : glass; });
    if (kind === 'suv' || kind === 'van') [3, WID - 3].forEach(y => m.solid(c0 + 3, c1 - 6, y - 0.25, y + 0.25, roof, roof + 0.8, () => dark));   // roof rails
    if (B.wedge) {                                                                                       // the wing, up on two struts
      [3.5, WID - 3.5].forEach(y => m.solid(1.5, 2.5, y - 0.4, y + 0.4, B.tail - 0.2, roof + 1, () => color));
      m.solid(0, 3.5, 0.5, WID - 0.5, roof + 1, roof + 1.8, (x, y, z, f) => f === 'top' ? color : shade(color, 0.9));
    }
    const rim = B.ev ? '#4a4d54' : B.wedge ? '#ecebe6' : null, wr = B.wedge ? 3.4 : 3;
    [B.wedge ? 6.5 : 6, LEN - 6.5].forEach(cx => { m.wheel(cx, -0.2, wr, rim); m.wheel(cx, WID + 0.2, wr, rim); });
    return m;
  };

  // ---- the ground: the woods, the far sidewalk and its grass, the bending road, the near sidewalk, lawn stripes, bushes ----
  const C = (h) => hexRGB(h);
  const COL = { asph:C('#2c2c32'), asph2:C('#34343a'), dash:C('#d6aa46'), edgeL:C('#8a8a92'), curb:C('#b9b6ae'), curbD:C('#6e6b66'),
    conc:C('#b3b0a8'), conc2:C('#aaa79f'), concJ:C('#85827b'), trunk:C('#4a3524'), trunkL:C('#6b4d33') };
  const mix3 = (a, b, t) => [0, 1, 2].map(i => Math.round(a[i] + (b[i] - a[i]) * t));
  const P4 = (a) => a.map(C);
  // each neighborhood's woods (treetops far and near, light to dark; any palette may be picked per tree), the spruces
  // among them, the floor showing between, the strip of grass along the road, and its bushes
  const LAND = {
    suburb:{ woods:[[P4(['#3d6a3f', '#27503a', '#1f4430', '#1b3a2b']), P4(['#7fae4e', '#55893f', '#396d34', '#27522b'])]],
      fir:[P4(['#2f5a44', '#204636', '#19382c', '#142e25']), P4(['#4f8763', '#356a4e', '#25523d', '#1a3d2e'])],
      under:[C('#15301f'), C('#1b3a2b')], verge:[C('#3a6b34'), C('#427838')],
      bush:P4(['#8cbb58', '#5f9a44', '#427838', '#2c5a2d']), bloom:P4(['#f4f1ea', '#f0b7c6', '#f2d868', '#e8866a']), bloomEvery:4 },
    starter:{ woods:[[P4(['#4f8a4a', '#3a7440', '#2e6236', '#24512d']), P4(['#93c65c', '#6aa447', '#4b8b3c', '#366d31'])]],
      fir:[P4(['#3b6e52', '#2c5c44', '#224a37', '#1a3c2d']), P4(['#5c9670', '#437d58', '#30654a', '#244e3a'])],
      under:[C('#1d4226'), C('#245030')], verge:[C('#4b8a3c'), C('#549541')],
      bush:P4(['#a0cf64', '#75b04c', '#54923d', '#3b7231']), bloom:P4(['#f4f1ea', '#f2d868', '#c9a0e0', '#f0b7c6']), bloomEvery:3 },
    oldtown:{ woods:[
        [P4(['#8a5a34', '#6e4226', '#56331e', '#432817']), P4(['#ffc35a', '#f29a38', '#d6702a', '#a8501f'])],
        [P4(['#7e4038', '#66302a', '#4f2520', '#3c1c18']), P4(['#f2775a', '#d94a36', '#b0322a', '#86261f'])],
        [P4(['#8a7c3e', '#6e6230', '#554a24', '#42391c']), P4(['#fde27a', '#f2c94a', '#d6a632', '#a87d24'])],
        [P4(['#3d6a3f', '#27503a', '#1f4430', '#1b3a2b']), P4(['#7fae4e', '#55893f', '#396d34', '#27522b'])]],
      fir:[P4(['#2f5a44', '#204636', '#19382c', '#142e25']), P4(['#4f8763', '#356a4e', '#25523d', '#1a3d2e'])],
      under:[C('#3a2e1c'), C('#45351f')], verge:[C('#4d6b33'), C('#56763a')],
      bush:P4(['#a2ad52', '#7b8a3e', '#5b6c30', '#425026']), bloom:P4(['#d94a36', '#f29a38', '#f2c94a', '#b0322a']), bloomEvery:2, leaves:P4(['#e0802e', '#c9472f', '#e8b83a', '#a8501f']) },
  };
  LAND.lake = { woods:[[P4(['#2e5236', '#22402a', '#18301e', '#12261a']), P4(['#4a7a52', '#3a6a44', '#2c5436', '#203e2a'])]],
    fir:[P4(['#2e5236', '#22402a', '#18301e', '#12261a']), P4(['#4a7060', '#365a4a', '#28463a', '#1c342a'])],
    under:[C('#1e3422'), C('#263e28')], verge:[C('#3e5e34'), C('#46683a')],
    bush:P4(['#5e8a4a', '#466e3a', '#36582e', '#284424']), bloom:P4(['#f4f1ea', '#c9a0e0', '#f2d868', '#e8866a']), bloomEvery:7 };
  LAND.bayou = { woods:[[P4(['#3a5030', '#2c4024', '#22341c', '#1a2a16']), P4(['#6a8c44', '#557636', '#42602c', '#304a22'])]],
    fir:[P4(['#55703a', '#42602c', '#344e24', '#28401c']), P4(['#9aa494', '#7e8a7a', '#5e6a5a', '#4a5446'])],
    under:[C('#2e3e22'), C('#36482a')], verge:[C('#4e6a2c'), C('#567434')],
    bush:P4(['#7a9a48', '#5e8038', '#48662c', '#344e22']), bloom:P4(['#e8e070', '#c9a0e0', '#f4f1ea', '#e8866a']), bloomEvery:6 };
  LAND.western = { woods:[[P4(['#8a8a5a', '#74744a', '#5e5e3c', '#4c4c30']), P4(['#b0ac6e', '#94924e', '#7a783e', '#5e5e30'])]],
    fir:[P4(['#5e7a48', '#4c6a3a', '#3e5a30', '#324a28']), P4(['#7a9a5a', '#5e8248', '#4c6c3a', '#3c5a30'])],
    under:[C('#c49a64'), C('#b8905c')], verge:[C('#cfa872'), C('#c49a64')],
    bush:P4(['#a8a46a', '#8a8650', '#6e6a3e', '#54502e']), bloom:P4(['#e8506a', '#f2c94a', '#f4f1ea', '#e8866a']), bloomEvery:5 };
  // ---- the beach: no road and no woods. Where the road would run is the waterline: open water out to the horizon,
  // surf, wet sand, then dry sand all the way back through the huts. The road's sidewalk is a boardwalk along the
  // shore, the walks are boards, sea oats along them, towels and umbrellas on the sand ----
  const BEACH = { deep:C('#46508a'), mid:C('#4c5c94'), sea:C('#55709e'), lag:C('#6a87a8'), shal:C('#88a5b0'), crest:C('#e8b9a0'), glint:C('#ffd9a0'), sun:C('#ffc27a'), sun2:C('#f59a62'),
    foam:C('#fdf0e2'), foam2:C('#ecd2c0'), wet:C('#b8916c'), wet2:C('#c6a078'), plank:C('#b99a6e'), plank2:C('#a8895e'), gap:C('#6e583e'), rail:C('#8c714f'),
    shell:C('#fff4dc'), grain:C('#cdb27e'), grass:C('#9aac5e'), grassD:C('#6f8a48'), seed:C('#d9c98a'), pole:C('#f4f1ea') };
  const UMB = [['#e0705a', '#f6f1e6'], ['#3d8fb0', '#f6f1e6'], ['#f2c94a', '#e0705a'], ['#5bb08a', '#f6f1e6']].map(q => q.map(C));
  const paintBeach = () => {
    const cv = street.ground; if (!cv) return;
    const g = cv.getContext('2d'), Wc = cv.width, Hc = cv.height, id = g.getImageData(0, 0, Wc, Hc), d = id.data;
    const { X0, Y0 } = street, G = geo(), E = ends(G), N = street.stops.length;
    const set = (x, y, c, a) => { x = Math.round(x); y = Math.round(y); if (x < 0 || y < 0 || x >= Wc || y >= Hc) return; const i = (y * Wc + x) * 4;
      if (a == null || a >= 1) { d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; d[i + 3] = 255; }
      else { d[i] = d[i] + (c[0] - d[i]) * a; d[i + 1] = d[i + 1] + (c[1] - d[i + 1]) * a; d[i + 2] = d[i + 2] + (c[2] - d[i + 2]) * a; } };
    const scr = (u, v) => [Math.round(u - v + X0), Math.floor((u + v) / 2 + Y0)];
    const top = Math.min(Hc, 360);
    for (let y = 0; y < top; y++) for (let x = 0; x < Wc; x++) {
      const a = x - X0, b = 2 * (y - Y0), u = (b + a) / 2, v = (b - a) / 2, { off, s } = toRoad(u, v, G), n = hash(x, y);
      const wl = off - BEACH_WL + 1.6 * Math.sin(s / 9) + 0.8 * Math.sin(s / 4.3 + 1);      // the waterline wanders
      if (wl < -4) {
        const dd = -wl - 4 + ((n % 3) - 1) * 0.9;
        let c = dd < 5 ? BEACH.shal : dd < 13 ? BEACH.lag : dd < 26 ? BEACH.sea : dd < 44 ? BEACH.mid : BEACH.deep;
        const cr = (((dd + 2.4 * Math.sin(s / 15)) % 12) + 12) % 12;
        if (cr < 0.8 && n % 4 && dd > 40) c = BEACH.crest;      // the swells near shore are drawn live, in the beach life
        if (n % 131 === 0) c = BEACH.glint;
        { const sx = Wc * 0.66 + (y - 30) * 0.3, hw = 2.5 + dd * 0.12; if (Math.abs(x - sx) < hw && n % 5 > 1) c = (n >>> 2) % 3 ? BEACH.sun : BEACH.sun2; }      // the sun's path
        set(x, y, c); continue;
      }
      if (wl < -1) { set(x, y, n % 5 === 0 ? BEACH.foam2 : BEACH.foam); continue; }
      if (wl < 8) { set(x, y, wl < 3 || n % 3 === 0 ? BEACH.wet : BEACH.wet2); continue; }
      if (off >= RH && off <= RH + SIDEWALK) {
        const al = ((s % 2.2) + 2.2) % 2.2, edge = off - RH < 0.8 || RH + SIDEWALK - off < 0.8;
        set(x, y, edge ? BEACH.rail : al < 0.45 ? BEACH.gap : (Math.floor(s / 2.2) % 3 === 0 ? BEACH.plank2 : BEACH.plank)); continue;
      }
      if (d[(y * Wc + x) * 4] < 215) continue;     // only the dry sand: the boards keep their own look
      if (n % 61 === 0) set(x, y, BEACH.shell); else if (n % 23 === 0) set(x, y, BEACH.grain);
    }
    // sea oats along the boardwalk and here and there along the walks
    const tuft = (x, y, h) => { const nb = 3 + h % 3;
      for (let k = 0; k < nb; k++) { const bx = x + k * 2 - nb, ht = 3 + ((h >>> (k * 3)) % 4), lean = k % 2 ? 1 : -1;
        for (let z = 0; z <= ht; z++) set(bx + (z > ht - 2 ? lean : 0), y - z, z >= ht ? BEACH.seed : z > 1 ? BEACH.grass : BEACH.grassD); } };
    const g0 = street.verts[-1].u, w = ST_PATH;
    for (let s0 = E.a, j = 0; s0 < E.b; s0 += 8, j++) { const h = hash(j, 77); if (h % 3 === 0) continue;
      const q = roadAt(s0, RH + SIDEWALK + 3, G); if (s0 >= G.s1 && q.u > g0 - w - 10 && q.u < g0 + 64) continue;
      const [x, y] = scr(q.u, q.v); tuft(x, y, h); }
    for (let k = -1; k < N - 1; k++) { const pv = street.verts[k], even = (k & 1) === 0;
      for (let t = 24, j = 0; t <= street.L - 24; t += 30, j++) { const h = hash(k * 31 + j, 5); if (h % 3) continue;
        const o = (h & 8 ? 1 : -1) * (w + 5), [x, y] = even ? scr(pv.u + t, pv.v + o) : scr(pv.u + o, pv.v + t); tuft(x, y, h >>> 4); } }
    g.putImageData(id, 0, 0);
  };
  // ---- the western town: a dirt street worn into two wheel ruts, a plank boardwalk on the near side, and across the
  // street open desert running back to the mountains: rocks, dry grass, creosote and a few young saguaros ----
  const WEST = { dirt:C('#c49a64'), dirt2:C('#b98f5a'), dirt3:C('#cfa774'), road:C('#d2ae7c'), road2:C('#c8a370'), rut:C('#a88158'), rut2:C('#9a754e'),
    plank:C('#9c7a54'), plank2:C('#8c6c48'), gap:C('#5e4632'), rail:C('#4a3626'), rock:C('#9a8c7c'), rock2:C('#7a6e62'), rockH:C('#bdb0a0'),
    grass:C('#b8a35e'), grassD:C('#8f8048'), creo:C('#6e7a44'), creoD:C('#55602f'), cac:C('#5e8a46'), cacD:C('#416d34') };
  const paintWestern = () => {
    const cv = street.ground; if (!cv) return;
    const g = cv.getContext('2d'), Wc = cv.width, Hc = cv.height, id = g.getImageData(0, 0, Wc, Hc), d = id.data;
    const { X0, Y0 } = street, G = geo(), E = ends(G), N = street.stops.length;
    const set = (x, y, c, a) => { x = Math.round(x); y = Math.round(y); if (x < 0 || y < 0 || x >= Wc || y >= Hc) return; const i = (y * Wc + x) * 4;
      if (a == null || a >= 1) { d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; d[i + 3] = 255; }
      else { d[i] = d[i] + (c[0] - d[i]) * a; d[i + 1] = d[i + 1] + (c[1] - d[i + 1]) * a; d[i + 2] = d[i + 2] + (c[2] - d[i + 2]) * a; } };
    const scr = (u, v) => [Math.round(u - v + X0), Math.floor((u + v) / 2 + Y0)];
    const top = Math.min(Hc, 360);
    for (let y = 0; y < top; y++) for (let x = 0; x < Wc; x++) {
      const a = x - X0, b = 2 * (y - Y0), u = (b + a) / 2, v = (b - a) / 2, { off, s } = toRoad(u, v, G), ao = Math.abs(off), n = hash(x, y);
      if (off < -RH) { set(x, y, n % 7 === 0 ? WEST.dirt2 : n % 11 === 0 ? WEST.dirt3 : WEST.dirt); if (n % 173 === 0) set(x, y, WEST.rock); continue; }
      if (ao <= RH) {
        const r1 = Math.abs(off - RH * 0.42), r2 = Math.abs(off + RH * 0.42);
        if (r1 < 1.6 || r2 < 1.6) set(x, y, n % 4 === 0 ? WEST.rut2 : WEST.rut);
        else if (RH - ao < 1.2) set(x, y, WEST.dirt2);
        else set(x, y, n % 9 === 0 ? WEST.road2 : n % 31 === 0 ? WEST.rut : WEST.road);
        continue;
      }
      if (off > RH && off <= RH + SIDEWALK) {
        const al = ((s % 2.4) + 2.4) % 2.4, edge = off - RH < 0.8 || RH + SIDEWALK - off < 0.8;
        set(x, y, edge ? WEST.rail : al < 0.45 ? WEST.gap : (Math.floor(s / 2.4) % 3 === 0 ? WEST.plank2 : WEST.plank)); continue;
      }
      if (n % 97 === 0) set(x, y, WEST.dirt2); else if (n % 211 === 0) set(x, y, WEST.rock2);
    }
    // the desert across the street: rocks, dry grass, creosote, now and then a young saguaro
    const rockAt = (x, y, h) => { const r = 1 + h % 3; for (let yy = -r; yy <= 0; yy++) for (let xx = -r - 1; xx <= r + 1; xx++) if (xx * xx * 0.5 + yy * yy * 1.4 <= r * r + 1) set(x + xx, y + yy, yy === -r || xx < -r / 2 ? WEST.rockH : xx > r / 2 ? WEST.rock2 : WEST.rock); };
    const tuft = (x, y, h) => { const nb = 3 + h % 3; for (let k = 0; k < nb; k++) { const bx = x + k * 2 - nb, ht = 2 + ((h >>> (k * 3)) % 3), lean = k % 2 ? 1 : -1;
      for (let z = 0; z <= ht; z++) set(bx + (z === ht ? lean : 0), y - z, z > 1 ? WEST.grass : WEST.grassD); } };
    const creo = (x, y, h) => { const r = 3 + h % 3; for (let yy = -r; yy <= 0; yy++) for (let xx = -r - 2; xx <= r + 2; xx++) { const q = hash(x + xx, y + yy);
      if ((xx * xx) / ((r + 2) * (r + 2)) + (yy * yy) / (r * r) <= 1 && q % 3) set(x + xx, y + yy, yy < -r / 2 || xx < 0 ? WEST.creo : WEST.creoD); }
      set(x - 3, y + 1, WEST.dirt2, 0.6); set(x + 3, y + 1, WEST.dirt2, 0.6); };
    const sag = (x, y, h) => { const ht = 9 + h % 6; for (let z = 0; z < ht; z++) { set(x, y - z, WEST.cac); set(x + 1, y - z, WEST.cacD); }
      if (h % 2) { for (let k = 0; k < 3; k++) set(x - 1 - k, y - 4, WEST.cac); for (let z = 4; z < 8; z++) set(x - 3, y - z, WEST.cac); }
      if (h % 3 === 0) { for (let k = 0; k < 2; k++) set(x + 2 + k, y - 6, WEST.cacD); for (let z = 6; z < 9; z++) set(x + 3, y - z, WEST.cacD); } };
    for (let y = 2; y < top; y += 5) for (let x = (y * 7) % 11; x < Wc; x += 11) { const h = hash(x * 13 + 5, y * 7 + 3), xx = x + h % 7, yy = y + (h >>> 3) % 4;
      const a = xx - X0, b = 2 * (yy - Y0), off = toRoad((b + a) / 2, (b - a) / 2, G).off; if (off > -(RH + 4)) continue;
      const k = (h >>> 6) % 23; if (k < 3) creo(xx, yy, h >>> 9); else if (k < 6) tuft(xx, yy, h >>> 9); else if (k === 6) rockAt(xx, yy, h >>> 9); else if (k === 7 && off < -(RH + 20)) sag(xx, yy, h >>> 9); }
    // dry grass along the walks and the boardwalk's edge, a rock here and there in the yards
    const w = ST_PATH;
    for (let k = -1; k < N - 1; k++) { const pv = street.verts[k], even = (k & 1) === 0;
      for (let t = 18, j = 0; t <= street.L - 18; t += 26, j++) { const h = hash(k * 31 + j, 9); if (h % 3) continue;
        const o = (h & 8 ? 1 : -1) * (w + 5), [x, y] = even ? scr(pv.u + t, pv.v + o) : scr(pv.u + o, pv.v + t); (h >>> 5) % 4 ? tuft(x, y, h >>> 4) : rockAt(x, y, h >>> 4); } }
    g.putImageData(id, 0, 0);
  };
  // ---- the lake: a gravel road with a dirt trail on the near side; across it a grassy verge, a pebble shore with
  // boulders and a dock, then the lake: deep blue, lighter far off, the far pines reflected in it, glints of sky ----
  const LK = { grav:C('#9a9282'), grav2:C('#8a8274'), grav3:C('#aaa292'), rut:C('#7e7668'), trail:C('#8a7458'), trail2:C('#7a6448'), verge:C('#46683a'), verge2:C('#3e5e34'),
    peb:C('#a89c88'), peb2:C('#8a7e6c'), peb3:C('#c0b4a0'), sand:C('#c8b48e'), wet:C('#6a7a7a'), w0:C('#2e5f86'), w1:C('#3a6e94'), w2:C('#4a80a4'), w3:C('#5e92b4'),
    glint:C('#bcd8ea'), refl:C('#1e3c34'), refl2:C('#24463c'), rock:C('#8a8a86'), rock2:C('#6a6a68'), rockH:C('#b0b0aa'), moss:C('#5e7a4a'),
    plank:C('#bc9a6e'), plank2:C('#aa8a5e'), gap:C('#6e5236'), post:C('#4e3824') };
  const paintLake = () => {
    const cv = street.ground; if (!cv) return;
    const g = cv.getContext('2d'), Wc = cv.width, Hc = cv.height, id = g.getImageData(0, 0, Wc, Hc), d = id.data;
    const { X0, Y0 } = street, G = geo(), E = ends(G);
    const set = (x, y, c) => { x = Math.round(x); y = Math.round(y); if (x < 0 || y < 0 || x >= Wc || y >= Hc) return; const i = (y * Wc + x) * 4; d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; d[i + 3] = 255; };
    const top = Math.min(Hc, 360), SH = RH + 9, LW = RH + 16;
    const offAt = (x, y) => { const a = x - X0, b = 2 * (y - Y0); return toRoad((b + a) / 2, (b - a) / 2, G); };
    for (let y = 0; y < top; y++) for (let x = 0; x < Wc; x++) {
      const { off, s } = offAt(x, y), ao = Math.abs(off), n = hash(x, y);
      if (off < -LW) { const far = Math.max(0, Math.min(1, 1 - y / 220)), bandY = (y + Math.round(Math.sin(x / 6) * 1.5));
        // the far shore's pines reflected: a ragged dark band along the top, broken up by ripples
        const rh = 18 + (hash(x >> 2, 3) % 14);
        if (y < rh && (bandY % 3 || n % 4)) { set(x, y, n % 5 === 0 ? LK.refl2 : LK.refl); continue; }
        const c = far > 0.66 ? LK.w3 : far > 0.4 ? LK.w2 : far > 0.15 ? LK.w1 : LK.w0;
        set(x, y, (bandY % 7 === 0 && n % 4 === 0) ? LK.glint : (bandY % 5 === 0 && n % 3 === 0) ? (c === LK.w3 ? LK.w2 : LK.w3) : c); continue; }
      if (off < -SH) { const t = (-off - SH) / (LW - SH); set(x, y, t > 0.8 ? LK.wet : n % 6 === 0 ? LK.peb2 : n % 9 === 0 ? LK.peb3 : t > 0.5 ? LK.sand : LK.peb); continue; }
      if (off < -RH) { set(x, y, n % 3 ? LK.verge : LK.verge2); continue; }
      if (ao <= RH) { const r1 = Math.abs(off - RH * 0.42), r2 = Math.abs(off + RH * 0.42);
        set(x, y, r1 < 1.6 || r2 < 1.6 ? LK.rut : RH - ao < 1.2 ? LK.grav2 : n % 5 === 0 ? LK.grav2 : n % 9 === 0 ? LK.grav3 : LK.grav); continue; }
      if (off > RH && off <= RH + SIDEWALK) { set(x, y, n % 4 === 0 ? LK.trail2 : LK.trail); continue; }
    }
    // boulders along the shore, moss on their tops
    const rockAt = (x, y, r) => { for (let yy = -r; yy <= 1; yy++) for (let xx = -r - 2; xx <= r + 2; xx++) { if (xx * xx * 0.55 + yy * yy * 1.3 > r * r + 1) continue;
      set(x + xx, y + yy, yy === 1 ? LK.rock2 : yy <= -r + 1 && xx < 1 ? (hash(x + xx, y) % 3 ? LK.moss : LK.rockH) : xx < -r / 3 ? LK.rockH : xx > r / 2 ? LK.rock2 : LK.rock); } };
    for (let y = 2; y < top; y += 3) for (let x = (y * 7) % 13; x < Wc; x += 13) { const h = hash(x * 5 + 1, y * 3 + 9), xx = x + h % 7, { off } = offAt(xx, y);
      if (off < -SH - 1 && off > -LW + 1 && h % 4 === 0) rockAt(xx, y, 2 + (h >>> 4) % 3); }
    // the dock: planks out from the shore into the lake, posts at its end
    { let sa = E.a; while (sa < E.b && (() => { const p = roadAt(sa, 0, G); const x = p.u - p.v + X0; return x < 20; })()) sa += 4;
      let sb = E.b; while (sb > sa && (() => { const p = roadAt(sb, 0, G); const x = p.u - p.v + X0; return x > street.WW - 20; })()) sb -= 4;
      const sd = sa + (sb - sa) * 0.62;
      for (let o = -SH; o >= -LW - 34; o -= 0.5) for (let w = -6; w <= 6; w += 0.5) { const p = roadAt(sd + w, o, G), x = Math.round(p.u - p.v + X0), y = Math.floor((p.u + p.v) / 2 + Y0);
        set(x, y, Math.abs(w) > 5.6 ? LK.post : ((-o * 2) | 0) % 5 === 0 ? LK.gap : ((-o / 2.5) | 0) % 2 ? LK.plank : LK.plank2); set(x, y + 1, LK.post); }
      window.SO_LAKE = { dock:sd, dockEnd:-LW - 34, SH, LW }; }
    // the yards: boulders here and there on the forest floor (only on open lawn), and fallen needles
    const lawn = (x, y) => { if (x < 0 || y < 0 || x >= Wc || y >= Hc) return false; const i = (y * Wc + x) * 4; return d[i + 1] > d[i] + 8 && d[i + 1] > d[i + 2] + 8; };
    for (let y = top; y < Hc; y += 4) for (let x = (y * 3) % 7; x < Wc; x += 7) { const h = hash(x * 17 + 3, y * 11 + 5), xx = x + h % 5, yy = y + (h >>> 3) % 3;
      if (!lawn(xx, yy)) continue;
      if (h % 41 === 0 && lawn(xx - 8, yy) && lawn(xx + 8, yy) && lawn(xx, yy - 5) && lawn(xx, yy + 3)) rockAt(xx, yy, 2 + (h >>> 6) % 3);
      else if (h % 5 === 0) { set(xx, yy, C('#6a5a38')); set(xx + 1, yy, C('#7a6640')); } }
    g.putImageData(id, 0, 0);
  };
  // ---- the bayou: a crushed-shell road, a grey plank boardwalk on the near side, and across the road the swamp itself:
  // duckweed over black water, a muddy bank with reeds, lily pads, cypress knees, and far cypress hung with moss ----
  const BAY = { shell:C('#cfc8b4'), shell2:C('#bdb6a2'), shell3:C('#ddd6c2'), rut:C('#a8a08a'), bank:C('#4a3e2a'), bank2:C('#5a4a32'), reed:C('#7a8a40'), reed2:C('#a0a050'),
    plank:C('#8a8070'), plank2:C('#7a7060'), gap:C('#4a4438'), rail:C('#3e382e'), weed:C('#6c9a32'), weed2:C('#5a8a2a'), weed3:C('#8ab444'), deep:C('#34524c'), deep2:C('#2c4440'),
    glint:C('#86aaa2'), pad:C('#4a7a2a'), pad2:C('#6aa040'), knee:C('#6a5a40'), kneeH:C('#9a8a6a'), lily:C('#f4f1ea'), cyp:C('#42602c'), cyp2:C('#557636'), moss:C('#9aa494'), trunk:C('#5a4a38') };
  const paintBayou = () => {
    const cv = street.ground; if (!cv) return;
    const g = cv.getContext('2d'), Wc = cv.width, Hc = cv.height, id = g.getImageData(0, 0, Wc, Hc), d = id.data;
    const { X0, Y0 } = street, G = geo();
    const set = (x, y, c) => { x = Math.round(x); y = Math.round(y); if (x < 0 || y < 0 || x >= Wc || y >= Hc) return; const i = (y * Wc + x) * 4; d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; d[i + 3] = 255; };
    const top = Math.min(Hc, 360);
    const offAt = (x, y) => { const a = x - X0, b = 2 * (y - Y0); return toRoad((b + a) / 2, (b - a) / 2, G).off; };
    for (let y = 0; y < top; y++) for (let x = 0; x < Wc; x++) {
      const a = x - X0, b = 2 * (y - Y0), u = (b + a) / 2, v = (b - a) / 2, { off, s } = toRoad(u, v, G), ao = Math.abs(off), n = hash(x, y);
      if (off < -RH - 5) { const weed = Math.sin(x / 9 + y / 14) + Math.sin(x / 17 - y / 6) + Math.sin((x + y) / 23) > 1.1 || off > -RH - 9 - (n % 3);
        set(x, y, weed ? (n % 7 === 0 ? BAY.weed3 : n % 4 === 0 ? BAY.weed2 : BAY.weed) : ((y + (x >> 3)) % 6 === 0 && n % 3 === 0 ? BAY.glint : n % 5 === 0 ? BAY.deep2 : BAY.deep)); continue; }
      if (off < -RH) { set(x, y, n % 3 ? BAY.bank : BAY.bank2); continue; }
      if (ao <= RH) { const r1 = Math.abs(off - RH * 0.42), r2 = Math.abs(off + RH * 0.42);
        set(x, y, r1 < 1.6 || r2 < 1.6 ? BAY.rut : RH - ao < 1.2 ? BAY.shell2 : n % 5 === 0 ? BAY.shell2 : n % 9 === 0 ? BAY.shell3 : BAY.shell); continue; }
      if (off > RH && off <= RH + SIDEWALK) { const al = ((s % 2.4) + 2.4) % 2.4, edge = off - RH < 0.8 || RH + SIDEWALK - off < 0.8;
        set(x, y, edge ? BAY.rail : al < 0.45 ? BAY.gap : (Math.floor(s / 2.4) % 3 === 0 ? BAY.plank2 : BAY.plank)); continue; }
    }
    // reeds along the bank
    for (let x = 0; x < Wc; x += 2) for (let y = 0; y < top; y += 1) { const o = offAt(x, y); if (o > -RH - 4 || o < -RH - 7) continue; const h = hash(x * 3, y * 5); if (h % 3) continue;
      const ht = 3 + h % 5; for (let z = 0; z < ht; z++) set(x + (z > ht - 2 ? (h & 1 ? 1 : -1) : 0), y - z, z > ht - 3 ? BAY.reed2 : BAY.reed); if (h % 11 === 0) { set(x, y - ht, C('#5a3a24')); set(x, y - ht - 1, C('#5a3a24')); } }
    // lily pads and knees out on the water, and far cypress with their moss
    for (let y = 2; y < top; y += 4) for (let x = (y * 5) % 9; x < Wc; x += 9) { const h = hash(x * 13 + 5, y * 7 + 3), xx = x + h % 6, yy = y + (h >>> 3) % 3, o = offAt(xx, yy); if (o > -RH - 9) continue;
      const k = (h >>> 6) % 19;
      if (k < 3) { set(xx - 2, yy, BAY.pad); set(xx - 1, yy, BAY.pad2); set(xx, yy, BAY.pad2); set(xx + 1, yy, BAY.pad); set(xx - 1, yy - 1, BAY.pad); set(xx, yy - 1, BAY.pad); set(xx - 1, yy + 1, BAY.pad); set(xx, yy + 1, BAY.pad); if (k === 0) set(xx, yy - 1, BAY.lily); }
      else if (k < 5) { const ht = 2 + h % 3; for (let z = 0; z < ht; z++) { set(xx, yy - z, z === ht - 1 ? BAY.kneeH : BAY.knee); if (z < ht - 1) set(xx + 1, yy - z, BAY.knee); } }
      else if (k === 5 && o < -RH - 30) { const ht = 16 + h % 8; for (let z = 0; z < ht; z++) { set(xx, yy - z, BAY.trunk); set(xx + 1, yy - z, C('#3e3228')); } set(xx - 1, yy, BAY.trunk); set(xx + 2, yy, BAY.trunk); set(xx - 2, yy, BAY.trunk);
        const cy = yy - ht, rw = 6 + h % 4;
        for (let q = -rw; q <= rw; q++) for (let r = -3; r <= 2; r++) { if ((q / rw) ** 2 + (r / 3) ** 2 > 1) continue; set(xx + q, cy + r, r < -1 || q < -rw / 2 ? BAY.cyp2 : BAY.cyp); }
        for (let q = -rw + 1; q < rw; q++) if ((h >>> ((q + 16) & 15)) & 1) { const ln = 2 + ((h >>> ((q + 3) & 15)) & 3); for (let r = 0; r < ln; r++) set(xx + q, cy + 3 + r, BAY.moss); } } }
    // ---- the neighborhood itself: every yard is swamp, every walk a plank boardwalk up on posts ----
    // walk = the walks and the near boardwalk; road = the shell road; yard = the lawn the base street painted
    const N = Wc * Hc, cls = new Uint8Array(N);       // 0 keep, 1 yard -> water, 2 walk, 3 road
    for (let y = 0; y < Hc; y++) for (let x = 0; x < Wc; x++) { const j = y * Wc + x, i = j * 4;
      if (y < top) { const o = offAt(x, y); if (o < -RH) continue; if (o <= RH) { cls[j] = 3; continue; } if (o <= RH + SIDEWALK) { cls[j] = 2; continue; } }
      if (!d[i + 3]) continue;
      cls[j] = d[i + 1] > d[i] + 6 && d[i + 1] > d[i + 2] + 14 ? 1 : 2; }
    const solid = (x, y) => x >= 0 && y >= 0 && x < Wc && y < Hc && cls[y * Wc + x] >= 2;
    const water = (x, y, n) => { const weed = Math.sin(x / 9 + y / 14) + Math.sin(x / 17 - y / 6) + Math.sin((x + y) / 23) > 1.1;
      return weed ? (n % 7 === 0 ? BAY.weed3 : n % 4 === 0 ? BAY.weed2 : BAY.weed) : ((y + (x >> 3)) % 6 === 0 && n % 3 === 0 ? BAY.glint : n % 5 === 0 ? BAY.deep2 : BAY.deep); };
    const PL = C('#9a8c72'), PL2 = C('#8a7c64'), PL3 = C('#a89a80'), SEAM = C('#5a4e3c'), FACE = C('#5e5040'), FACE2 = C('#463c30'), POST = C('#4a3e30'), POSTL = C('#6a5a46'), SHAD = C('#24383a');
    const runLen = (x, y, dx, dy) => { let k = 1; while (k < 12 && solid(x + dx * k, y + dy * k)) k++; let m = 1; while (m < 12 && solid(x - dx * m, y - dy * m)) m++; return k + m; };
    for (let y = 0; y < Hc; y++) for (let x = 0; x < Wc; x++) { const j = y * Wc + x, c = cls[j], n = hash(x, y);
      if (c === 1) { set(x, y, water(x, y, n)); continue; }
      if (c !== 2 || (y < top && offAt(x, y) <= RH + SIDEWALK)) continue;
      // planks across the walk: find which way it runs here, stripe along that
      const alongU = runLen(x, y, 2, 1) >= runLen(x, y, -2, 1), a = x - X0, b = 2 * (y - Y0), q = alongU ? (b + a) / 2 : (b - a) / 2, al = ((q % 2.6) + 2.6) % 2.6;
      const edge = !solid(x, y - 1) || !solid(x, y + 1) || !solid(x - 1, y) || !solid(x + 1, y);
      set(x, y, edge ? SEAM : al < 0.5 ? SEAM : (Math.floor(q / 2.6) % 3 === 0 ? PL2 : Math.floor(q / 2.6) % 5 === 0 ? PL3 : PL)); }
    // the boardwalk's side, posts down into the water, and its shadow on the water, under every edge that faces us
    const LIFT = 7;
    for (let y = 1; y < Hc; y++) for (let x = 0; x < Wc; x++) { if (cls[y * Wc + x] !== 1 && !(y < top && offAt(x, y) < -RH - 5)) continue;
      let k = 1; while (k <= LIFT + 4 && !solid(x, y - k)) k++;
      if (k > LIFT + 4) continue;
      const post = ((x + 1000) % 9) < 2;
      if (k <= 3) set(x, y, k === 1 ? C('#7a6a54') : k === 2 ? FACE : FACE2);
      else if (post && k <= LIFT + 1) set(x, y, (x % 9) === 0 ? POSTL : POST);
      else if (k <= LIFT + 4) { const f = k <= LIFT ? 0.5 : 0.3, i = (y * Wc + x) * 4; d[i] = d[i] * (1 - f) + SHAD[0] * f; d[i + 1] = d[i + 1] * (1 - f) + SHAD[1] * f; d[i + 2] = d[i + 2] * (1 - f) + SHAD[2] * f; }
      if (post && k === LIFT + 2) set(x, y, C('#a8c8bc')); }
    // posts sticking up at the front edges, rail height
    for (let y = 3; y < Hc; y++) for (let x = 0; x < Wc; x++) { if (!solid(x, y - 1) || solid(x, y) || ((x + 1000) % 9) !== 0) continue; if (cls[(y - 1) * Wc + x] !== 2 || (y < top && offAt(x, y - 1) <= RH)) continue;
      set(x, y - 1, POSTL); set(x, y - 2, POSTL); set(x + 1, y - 1, POST); set(x + 1, y - 2, POST); set(x, y - 3, C('#7a6a52')); }
    // knees and lily pads out in the yards
    for (let y = 2; y < Hc; y += 5) for (let x = (y * 5) % 9; x < Wc; x += 10) { const h = hash(x * 11 + 3, y * 13 + 1), xx = x + h % 6, yy = y + (h >>> 3) % 4;
      if (xx < 2 || yy < 2 || xx >= Wc - 2 || yy >= Hc - 2 || cls[yy * Wc + xx] !== 1 || solid(xx, yy - 6) || solid(xx - 3, yy) || solid(xx + 3, yy) || solid(xx, yy + 2)) continue;
      const k = (h >>> 6) % 23;
      if (k < 3) { set(xx - 2, yy, BAY.pad); set(xx - 1, yy, BAY.pad2); set(xx, yy, BAY.pad2); set(xx + 1, yy, BAY.pad); set(xx - 1, yy - 1, BAY.pad); set(xx, yy - 1, BAY.pad); set(xx - 1, yy + 1, BAY.pad); set(xx, yy + 1, BAY.pad); if (k === 0) set(xx, yy - 1, BAY.lily); }
      else if (k < 5) { const ht = 2 + h % 3; for (let z = 0; z < ht; z++) { set(xx, yy - z, z === ht - 1 ? BAY.kneeH : BAY.knee); if (z < ht - 1) set(xx + 1, yy - z, BAY.knee); } } }
    g.putImageData(id, 0, 0);
  };
  paintRoad = function(){
    const cv = street.ground; if (!cv) return;
    if (SO_TK === 'beach') { paintBeach(); return; }
    if (SO_TK === 'western') { paintWestern(); return; }
    if (SO_TK === 'bayou') { paintBayou(); return; }
    if (SO_TK === 'lake') { paintLake(); return; }
    const T = LAND[SO_TK] || LAND.suburb;
    const g = cv.getContext('2d'), Wc = cv.width, Hc = cv.height, id = g.getImageData(0, 0, Wc, Hc), d = id.data;
    const { X0, Y0, L } = street, G = geo(), N = street.stops.length;
    const set = (x, y, c, a) => { if (x < 0 || y < 0 || x >= Wc || y >= Hc) return; const i = (y * Wc + x) * 4;
      if (a == null || a >= 1) { d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; d[i + 3] = 255; }
      else { d[i] = d[i] + (c[0] - d[i]) * a; d[i + 1] = d[i + 1] + (c[1] - d[i + 1]) * a; d[i + 2] = d[i + 2] + (c[2] - d[i + 2]) * a; } };
    const scr = (u, v) => [Math.round(u - v + X0), Math.floor((u + v) / 2 + Y0)];
    const offAt = (x, y) => { const a = x - X0, b = 2 * (y - Y0); return toRoad((b + a) / 2, (b - a) / 2, G).off; };
    // lawn stripes, like a fresh mow (every grass pixel, before anything is laid over it); fallen leaves in the fall
    for (let y = 0; y < Hc; y++) for (let x = 0; x < Wc; x++) { const i = (y * Wc + x) * 4, r = d[i], gg = d[i + 1], b = d[i + 2];
      if (!(gg > r + 8 && gg > b + 4)) continue;
      const a = x - X0, bb = 2 * (y - Y0), u = (bb + a) / 2; if (Math.floor(u / 12) % 2) { d[i] = r * 1.09; d[i + 1] = Math.min(255, gg * 1.09); d[i + 2] = b * 1.05; }
      if (T.leaves) { const h = hash(x * 7, y * 13); if (h % 41 === 0) { const c = T.leaves[(h >>> 8) % T.leaves.length]; d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; } } }
    // the woods' floor, the grass, the sidewalks and the road, by distance from the road's center
    const top = Math.min(Hc, 360), WOODS = RH + FARWALK + VERGE;
    for (let y = 0; y < top; y++) for (let x = 0; x < Wc; x++) {
      const a = x - X0, b = 2 * (y - Y0), u = (b + a) / 2, v = (b - a) / 2, { off, s } = toRoad(u, v, G), ao = Math.abs(off), n = hash(x, y);
      if (off < -WOODS) { set(x, y, n % 5 === 0 ? T.under[1] : T.under[0]); continue; }
      if (off < -(RH + FARWALK)) { set(x, y, n % 4 === 0 ? T.verge[1] : T.verge[0]); if (off < -(WOODS - 2) && n % 3) set(x, y, T.under[0], 0.45); continue; }   // grass, in the woods' shade at its edge
      if (ao <= RH) {                                    // the road
        if (RH - ao < 1) set(x, y, off > 0 ? COL.curb : COL.curbD);
        else if (ao < 0.6 && ((Math.floor(s) % 12) + 12) % 12 < 6) set(x, y, COL.dash);
        else if (RH - ao < 2) set(x, y, COL.edgeL);
        else set(x, y, n % 9 === 0 ? COL.asph2 : COL.asph);
        continue;
      }
      if (ao <= RH + (off > 0 ? SIDEWALK : FARWALK)) {   // poured concrete, a joint every few feet
        const along = ((s % 9) + 9) % 9;
        set(x, y, along < 0.7 ? COL.concJ : n % 13 === 0 ? COL.conc2 : COL.conc);
      }
    }
    // the woods: treetops in rows, back to front, each a size up and a shade richer than the row behind it.
    // The front row stands on trunks at the edge of the grass
    const crowns = [];
    for (let row = -1, cy = -8; cy < top; row++, cy += 6) for (let cx = -12 + (row & 1) * 7; cx < Wc + 12; cx += 13) {
      const h = hash(cx * 3 + 1, cy * 5 + 2), t = Math.max(0, Math.min(1, cy / 150));
      const r = Math.round(6 + t * 3) + (h >>> 8) % 3, x = cx + (h % 5) - 2, y = cy + ((h >>> 4) % 3) - 1, foot = y + r + 5;
      if (offAt(x, foot) > -(WOODS + 2)) continue;
      crowns.push({ x, y, r, h, t, foot, fir:h % 6 === 0, front:offAt(x, foot + 9) > -(WOODS + 2) || offAt(x - 9, foot + 5) > -(WOODS + 2) });
    }
    crowns.forEach(c => { if (!c.front) return; for (let yy = c.y + 2; yy <= c.foot; yy++) { set(c.x - 1, yy, COL.trunkL); set(c.x, yy, COL.trunk); }
      for (let k = -5; k <= 6; k++) set(c.x + k, c.foot + 1, T.under[0], 0.5); });
    crowns.forEach(c => {
      const [FAR, NEAR] = c.fir ? T.fir : T.woods[(c.h >>> 11) % T.woods.length];
      const pal = FAR.map((far, i) => mix3(far, NEAR[i], c.t));
      if (c.fir) { const ht = c.r * 2 + 6; for (let k = 0; k < ht; k++) { const half = Math.round(1 + (k % 7) * 0.5 + k * 0.28);
        for (let dx = -half; dx <= half; dx++) set(c.x + dx, c.y - c.r - 5 + k, pal[dx < -half * 0.3 ? (k % 7 < 2 ? 0 : 1) : dx > half * 0.4 ? 3 : 2]); } return; }
      for (let dy = -c.r; dy <= c.r; dy++) for (let dx = -c.r; dx <= c.r; dx++) { const q = dx * dx + dy * dy; if (q > c.r * c.r) continue;
        const lt = (dx * 0.6 + dy) / c.r, n = hash(c.x + dx, c.y + dy) % 7;
        set(c.x + dx, c.y + dy, pal[Math.max(0, Math.min(3, Math.round(1.5 + lt * 1.7 + (n === 0 ? -1 : n === 6 ? 1 : 0))))]); }
    });
    // bushes: round, clipped, a few in bloom (or turning, in the fall). A pair every so often down both sides of every
    // walk, and a row of them behind the road's sidewalk, open at the gate where the first walk comes in
    const bushes = [];
    const w = ST_PATH;
    for (let k = -1; k < N - 1; k++) {
      const p = street.verts[k], even = (k & 1) === 0;
      for (let t = 30, j = 0; t <= L - 30; t += 35, j++) [1, -1].forEach(sd => {
        const h = hash(k * 31 + j, sd * 7 + 3); if (h % 4 === 0) return;
        const o = sd * (w + 7), r = 4 + h % 3;
        bushes.push(even ? { u:p.u + t, v:p.v + o, r, h } : { u:p.u + o, v:p.v + t, r, h });
        if (h % 3 !== 1) bushes.push(even ? { u:p.u + t + r + 5, v:p.v + o + sd, r:r - 1, h:h >>> 3 } : { u:p.u + o + sd, v:p.v + t + r + 5, r:r - 1, h:h >>> 3 });
      });
    }
    const g0 = street.verts[-1].u, E = ends(G);
    for (let s = E.a, j = 0; s < E.b; s += 18, j++) {
      const q = roadAt(s, RH + SIDEWALK + 5, G); if (s >= G.s1 && q.u > g0 - w - 10 && q.u < g0 + 64) continue;
      bushes.push({ u:q.u, v:q.v, r:5, h:hash(j, 99) });
    }
    bushes.sort((p, q) => (p.u + p.v) - (q.u + q.v));
    bushes.forEach(({ u, v, r, h }) => {
      const [x, y] = scr(u, v), bloom = h % T.bloomEvery === 1 ? T.bloom[(h >>> 4) % T.bloom.length] : null, ht = Math.round(r * 1.35);
      for (let k = -r; k <= r + 2; k++) set(x + k + 1, y + 1, T.under[0], 0.45);                      // its shadow
      for (let dx = -r; dx <= r; dx++) { const col = Math.round(ht * Math.sqrt(1 - (dx * dx) / ((r + 0.5) * (r + 0.5))));
        for (let z = 0; z <= col; z++) { const lt = dx / r * 1.1 - (z / Math.max(1, ht)) * 1.3 + 0.9, n = hash(x + dx, y - z) % 6;
          set(x + dx, y - z, bloom && n === 0 && z > 1 ? bloom : T.bush[Math.max(0, Math.min(3, Math.round(lt * 1.5 + (n === 1 ? -1 : 0))))]); }
        set(x + dx, y - col - 1, [18, 26, 18], 0.75); }
      set(x - r - 1, y, [18, 26, 18], 0.6); set(x + r + 1, y, [18, 26, 18], 0.6);
    });
    g.putImageData(id, 0, 0);
  };

  // ---- the open road between two neighborhoods ----
  // Same ground, same pixels, same angle as the street: a strip Bp wide that picks the road up where it leaves the
  // street's right edge and winds on to where the next street's road comes in at its left edge. The road is steered,
  // not drawn as a curve: its heading eases from the street's (east) to the next street's (50° off), with a gentle
  // S-bend, solved so it lands exactly on the next road. Every pixel's place across the road is measured to the
  // nearest point of that line, so the edges stay true through the turns. At both ends the strip carries on the
  // street's own woods, sidewalks, hedge row, lawn stripes and dashed line, so the joins don't show; between them
  // a split-rail fence and a meadow of shade trees. PAD extra pixels each side hold only what overlaps the streets.
  // Strip coordinates: x = u - v, y = (u + v) / 2, the same rows as the street's.
  window.SO_ROAD.trip = (Bp, Hp, yMax, fromK, toK, Y0n, opt) => {
    const G = geo(), { WW, X0, Y0 } = street;
    if (Y0n == null) Y0n = Y0;     // the next street sits higher or lower, by its houses
    const PAD = 20, CW = Bp + 2 * PAD, E = ends(G);
    const sE = WW + G.vR - X0, Ye = (sE + G.vR) / 2 + Y0;
    const dN = (G.Eu - G.Ev + X0) / (CA + SA), sN = G.s0 - dN, pN = roadAt(sN, 0, G), Yn = (pN.u + pN.v) / 2 + Y0n;
    const U0 = Ye, V0 = Ye, DU = (Bp + 2 * Yn) / 2 - U0, DV = (2 * Yn - Bp) / 2 - V0, TH1 = -BEND_A, NI = 500;
    const headAt = (a, b, f) => TH1 * f * f * (3 - 2 * f) + a * Math.sin(Math.PI * f) + b * Math.sin(2 * Math.PI * f);
    const reach = (L, a, b) => { let u = 0, v = 0; for (let i = 0; i < NI; i++) { const th = headAt(a, b, (i + 0.5) / NI); u += Math.cos(th) * L / NI; v += Math.sin(th) * L / NI; } return [u, v]; };
    const solve = (b) => { let L = Math.hypot(DU, DV) * 1.1, a = -0.8;
      for (let it = 0; it < 30; it++) { const [u, v] = reach(L, a, b), e0 = u - DU, e1 = v - DV; if (Math.abs(e0) + Math.abs(e1) < 1e-3) break;
        const [uL, vL] = reach(L + 1, a, b), [ua, va] = reach(L, a + 1e-3, b), j00 = uL - u, j10 = vL - v, j01 = (ua - u) / 1e-3, j11 = (va - v) / 1e-3, det = j00 * j11 - j01 * j10;
        L -= (j11 * e0 - j01 * e1) / det; a -= (-j10 * e0 + j00 * e1) / det; }
      return { L, a }; };
    // the windiest road that keeps its turns wide, stays in view, and never heads back the way it came
    let b = 0.32, L, a;
    for (let k = 0; k < 10; k++, b *= 0.75) { ({ L, a } = solve(b)); let ok = L > 0, u = U0, v = V0;
      for (let i = 0; i < NI && ok; i++) { const f = (i + 0.5) / NI, th = headAt(a, b, f), dth = (headAt(a, b, f + 1e-3) - headAt(a, b, f - 1e-3)) / 2e-3 / L;
        u += Math.cos(th) * L / NI; v += Math.sin(th) * L / NI; const y = (u + v) / 2;
        if (Math.abs(dth) > 1 / 80 || th < -2.2 || th > 0.7 || y < 30 || y > yMax) ok = false; }
      if (ok) break; if (k === 9) { b = 0; ({ L, a } = solve(0)); } }
    // the centerline, a quarter step apart, with straight run-ons past both ends
    const DS = 0.25, C = [], RUN = 50;
    for (let k = RUN; k > 0; k -= DS) C.push({ u:U0 - k, v:V0, th:0, s:-k });
    { let u = U0, v = V0; const n = Math.ceil(L / DS);
      for (let i = 0; i <= n; i++) { const f = Math.min(1, i * DS / L), th = headAt(a, b, f); C.push({ u, v, th, s:i * DS }); u += Math.cos(th) * DS; v += Math.sin(th) * DS; } }
    { const last = C[C.length - 1]; for (let k = DS; k <= RUN; k += DS) C.push({ u:last.u + Math.cos(TH1) * k, v:last.v + Math.sin(TH1) * k, th:TH1, s:last.s + k }); }
    const total = C[C.length - 1 - RUN / DS].s;
    // the dashes and the sidewalk joints line up with each street's at both ends
    const gap = ((((sN - sE - total) % 36) + 54) % 36) - 18, kS = (total + gap) / total, sMap = (sv) => sE + sv * kS;
    const at = (sv, o) => { const i = Math.max(0, Math.min(C.length - 1, Math.round((sv + RUN) / DS))), c = C[i], sn = Math.sin(c.th), cs = Math.cos(c.th), uu = c.u - sn * o, vv = c.v + cs * o; return { x:uu - vv, y:(uu + vv) / 2, th:c.th }; };

    // opt.lake: a long lake on the near side of the road a third of the way along, a dock running out into it from
    // the road's shoulder. In the lake's own frame: a along its length, b across it (+ away from the road)
    let lake = null;
    if (opt && opt.lake) {
      const LO = opt.lake === true ? {} : opt.lake, svD = total * (LO.at || 0.3), D0 = at(svD, 0), th = D0.th, tx = Math.cos(th), ty = Math.sin(th), nx = -Math.sin(th), ny = Math.cos(th);
      const Du = D0.y + D0.x / 2, Dv = D0.y - D0.x / 2, Ra = 150, Rb = 46, b0 = -(RH + 30 + Rb), aD = Ra * (LO.dock != null ? LO.dock : -0.72);
      const Lu = Du - tx * aD - nx * b0, Lv = Dv - ty * aD - ny * b0;
      const frame = (xl, y) => { const du = y + xl / 2 - Lu, dv = y - xl / 2 - Lv; return [du * tx + dv * ty, du * nx + dv * ny]; };
      const E2 = (a, b) => (a / Ra) * (a / Ra) + (b / Rb) * (b / Rb) + 0.05 * Math.sin(a * 0.09 + 1) + 0.05 * Math.sin(b * 0.21 + a * 0.04);
      const LW = [C3('#3f7f92'), C3('#4d8f9c'), C3('#5f9fa0'), C3('#8cc3c8')], BANK = [C3('#b5a77a'), C3('#a3956a')], DOCK = [C3('#b99a6e'), C3('#a8895e'), C3('#6e583e'), C3('#4a3a28')];
      lake = { svD, th, Ra, Rb, aD, b0, bEnd:-Rb + 16,
        toXY:(a, b) => { const u = Lu + a * tx + b * nx, v = Lv + a * ty + b * ny; return { x:u - v, y:(u + v) / 2 }; },
        eAt:(xl, y) => { const [a, b] = frame(xl, y); return E2(a, b); },
        paint:(xl, y, n) => {
          const [a, b] = frame(xl, y);
          if (Math.abs(a - aD) <= 3 && b >= b0 + RH + 2 && b <= -Rb + 16) { const ad = Math.abs(a - aD), j = ((b % 2) + 2) % 2;
            set(xl, y, ad > 2.3 ? DOCK[2] : j < 0.45 ? DOCK[2] : (Math.floor(b / 2) & 1 ? DOCK[0] : DOCK[1])); return true; }
          const e = E2(a, b);
          if (e < 1) { const c = e > 0.82 ? LW[2] : e > 0.45 ? LW[1] : LW[0];
            set(xl, y, n % 29 === 0 || ((((a + 3 * Math.sin(b * 0.4)) % 17) + 17) % 17 < 0.6 && n % 3) ? LW[3] : c); return true; }
          if (e < 1.16) { set(xl, y, BANK[n & 1]); return true; }
          return false;
        } };
    }
    // across-the-road and along-the-road for every pixel, from the nearest point of the line
    const OFF = new Float32Array(CW * Hp).fill(NaN), SV = new Float32Array(CW * Hp), BD = new Float32Array(CW * Hp).fill(1e9), RAD = 52;
    for (let i = 0; i < C.length; i += 4) {
      const c = C[i], cx = c.u - c.v + PAD, cy = (c.u + c.v) / 2, sn = Math.sin(c.th), cs = Math.cos(c.th);
      const x0 = Math.max(0, Math.floor(cx - RAD * 1.42)), x1 = Math.min(CW - 1, Math.ceil(cx + RAD * 1.42)), y0 = Math.max(0, Math.floor(cy - RAD * 0.72)), y1 = Math.min(Hp - 1, Math.ceil(cy + RAD * 0.72));
      for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
        const xl = x - PAD, du = (xl + 2 * y) / 2 - c.u, dv = (2 * y - xl) / 2 - c.v, d2 = du * du + dv * dv, j = y * CW + x;
        if (d2 >= BD[j] || d2 > RAD * RAD) continue;
        BD[j] = d2; OFF[j] = -du * sn + dv * cs; SV[j] = c.s + du * cs + dv * sn;
      }
    }
    const roadY = new Float32Array(CW).fill(NaN);
    for (const c of C) { const x = Math.round(c.u - c.v + PAD); if (x >= 0 && x < CW) roadY[x] = (c.u + c.v) / 2; }
    const local = (xl, y) => { const x = Math.max(0, Math.min(CW - 1, Math.round(xl) + PAD)), yy = Math.round(y); if (yy < 0) return { off:-999, s:0 }; if (yy >= Hp) return { off:999, s:0 };
      const j = yy * CW + x; if (!isNaN(OFF[j])) return { off:OFF[j], s:SV[j] }; return { off:yy < (isNaN(roadY[x]) ? Ye : roadY[x]) ? -999 : 999, s:0 }; };

    const cv = document.createElement('canvas'); cv.width = CW; cv.height = Hp;
    const g = cv.getContext('2d'), id = g.createImageData(CW, Hp), d = id.data;
    const set = (xl, y, c, a) => { const x = Math.round(xl) + PAD; y = Math.round(y); if (x < 0 || y < 0 || x >= CW || y >= Hp) return; const i = (y * CW + x) * 4;
      if (a == null || a >= 1 || !d[i + 3]) { d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; d[i + 3] = 255; }
      else { d[i] = d[i] + (c[0] - d[i]) * a; d[i + 1] = d[i + 1] + (c[1] - d[i + 1]) * a; d[i + 2] = d[i + 2] + (c[2] - d[i + 2]) * a; } };
    const Lf = LAND[fromK] || LAND.suburb, Lt = LAND[toK] || LAND.suburb;
    const sm = (t) => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };
    const mixAt = (xl) => sm((xl / Bp - 0.3) / 0.4);
    const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
    const dith = (x, y) => (BAYER[(y & 3) * 4 + (x & 3)] + 0.5) / 16;
    const landAt = (xl, y) => (hash((Math.round(xl) >> 3) + 501, (Math.round(y) >> 3) + 77) % 1000) / 1000 < mixAt(xl) ? Lt : Lf;
    const WOODS = RH + FARWALK + VERGE, GRAV = [C3('#8f897c'), C3('#9d978a')], LINE = C3('#d9d6cc');
    function C3(h){ return hexRGB(h); }
    for (let y = 0; y < Hp; y++) for (let xl = 0; xl < Bp; xl++) {
      const { off, s:sv } = local(xl, y), ao = Math.abs(off), n = hash(xl + 9001, y + 17), k = mixAt(xl), T = k < 0.5 ? Lf : Lt;
      const under = (n % 5 === 0 ? [Lf.under[1], Lt.under[1]] : [Lf.under[0], Lt.under[0]]), verge = (n % 4 === 0 ? [Lf.verge[1], Lt.verge[1]] : [Lf.verge[0], Lt.verge[0]]);
      const blend = (pair) => mix3(pair[0], pair[1], k);
      const ss = sMap(sv), walk = sv < 26 || sv > total - 26;
      if (off < -WOODS) { set(xl, y, blend(under)); continue; }
      if (ao <= RH) {
        if (RH - ao < 1) set(xl, y, walk ? (off > 0 ? COL.curb : COL.curbD) : GRAV[n & 1]);
        else if (ao < 0.6 && ((Math.floor(ss) % 12) + 12) % 12 < 6) set(xl, y, COL.dash);
        else if (RH - ao < 2) set(xl, y, walk ? COL.edgeL : LINE);
        else set(xl, y, n % 9 === 0 ? COL.asph2 : COL.asph);
        continue;
      }
      if (lake && off > RH + 3 && lake.paint(xl, y, n)) continue;
      if (walk && ao <= RH + (off > 0 ? SIDEWALK : FARWALK)) { const al = ((ss % 9) + 9) % 9; set(xl, y, al < 0.7 ? COL.concJ : n % 13 === 0 ? COL.conc2 : COL.conc); continue; }
      if (!walk && ao <= RH + 2) { set(xl, y, GRAV[n & 1]); continue; }
      if (off < 0) { set(xl, y, blend(verge)); if (off < -(WOODS - 2) && n % 3) set(xl, y, blend([Lf.under[0], Lt.under[0]]), 0.45); continue; }
      // the near side: each street's lawn, mowed in its stripes, giving way to an unmowed meadow in the middle
      set(xl, y, blend(verge));
      const lawn = Math.max(1 - sm(xl / 70), sm((xl - Bp + 70) / 70));
      if (dith(xl, y) < lawn) { const X = xl < Bp / 2 ? xl + WW : xl - Bp, u = (2 * (y - (xl < Bp / 2 ? Y0 : Y0n)) + (X - X0)) / 2;
        if (Math.floor(u / 12) % 2) { const i = (y * CW + xl + PAD) * 4; d[i] = d[i] * 1.09; d[i + 1] = Math.min(255, d[i + 1] * 1.09); d[i + 2] = d[i + 2] * 1.05; } }
      else if (n % 67 === 0 && off > RH + 12) set(xl, y, T.bloom[(n >>> 7) % T.bloom.length]);                  // wildflowers
      if (T.leaves && n % 43 === 0) set(xl, y, T.leaves[(n >>> 8) % T.leaves.length]);
    }
    // the woods: each street's own rows of trees carried on from its edge (the same trees, where they overlap), the
    // first street's out to the middle and the next street's from there
    const offAt = (xl, y) => local(xl, y).off, crowns = [];
    const dom = [{ base:WW, from:-PAD - 14, to:Bp / 2 }, { base:-Bp, from:Bp / 2, to:Bp + PAD + 14 }];
    for (let row = -1, cy = -8; cy < Hp; row++, cy += 6) dom.forEach(D => {
      for (let cx = -12 + (row & 1) * 7 - 13 * Math.ceil((Bp + 80) / 13); cx - D.base < D.to; cx += 13) {
        const xl0 = cx - D.base; if (xl0 < D.from) continue;
        const h = hash(cx * 3 + 1, cy * 5 + 2), t = Math.max(0, Math.min(1, cy / 150));
        const r = Math.round(6 + t * 3) + (h >>> 8) % 3, x = xl0 + (h % 5) - 2, y = cy + ((h >>> 4) % 3) - 1, foot = y + r + 5;
        if (offAt(x, foot) > -(WOODS + 2)) continue;
        crowns.push({ x, y, r, h, t, foot, T:landAt(x, y), fir:h % 6 === 0, front:offAt(x, foot + 9) > -(WOODS + 2) || offAt(x - 9, foot + 5) > -(WOODS + 2) });
      }
    });
    const paintCrown = (c) => {
      const [FAR, NEAR] = c.fir ? c.T.fir : c.T.woods[(c.h >>> 11) % c.T.woods.length], pal = FAR.map((far, i) => mix3(far, NEAR[i], c.t));
      if (c.fir) { const ht = c.r * 2 + 6; for (let k = 0; k < ht; k++) { const half = Math.round(1 + (k % 7) * 0.5 + k * 0.28);
        for (let dx = -half; dx <= half; dx++) set(c.x + dx, c.y - c.r - 5 + k, pal[dx < -half * 0.3 ? (k % 7 < 2 ? 0 : 1) : dx > half * 0.4 ? 3 : 2]); } return; }
      for (let dy = -c.r; dy <= c.r; dy++) for (let dx = -c.r; dx <= c.r; dx++) { if (dx * dx + dy * dy > c.r * c.r) continue;
        const lt = (dx * 0.6 + dy) / c.r, n = hash(c.x + dx, c.y + dy) % 7;
        set(c.x + dx, c.y + dy, pal[Math.max(0, Math.min(3, Math.round(1.5 + lt * 1.7 + (n === 0 ? -1 : n === 6 ? 1 : 0))))]); }
    };
    const trunk = (c) => { for (let yy = c.y + 2; yy <= c.foot; yy++) { set(c.x - 1, yy, COL.trunkL); set(c.x, yy, COL.trunk); } for (let k = -5; k <= 6; k++) set(c.x + k, c.foot + 1, c.T.under[0], 0.5); };
    crowns.forEach(c => { if (c.front) trunk(c); });
    crowns.forEach(paintCrown);
    // the hedge row behind each street's sidewalk, carried over its edge, then on along the strip's own sidewalk
    const bush = (x, y, r, h, T) => {
      const bloom = h % T.bloomEvery === 1 ? T.bloom[(h >>> 4) % T.bloom.length] : null, ht = Math.round(r * 1.35);
      for (let k = -r; k <= r + 2; k++) set(x + k + 1, y + 1, T.under[0], 0.45);
      for (let dx = -r; dx <= r; dx++) { const col = Math.round(ht * Math.sqrt(1 - (dx * dx) / ((r + 0.5) * (r + 0.5))));
        for (let z = 0; z <= col; z++) { const lt = dx / r * 1.1 - (z / Math.max(1, ht)) * 1.3 + 0.9, nn = hash(x + dx, y - z) % 6;
          set(x + dx, y - z, bloom && nn === 0 && z > 1 ? bloom : T.bush[Math.max(0, Math.min(3, Math.round(lt * 1.5 + (nn === 1 ? -1 : 0))))]); }
        set(x + dx, y - col - 1, [18, 26, 18], 0.75); }
      set(x - r - 1, y, [18, 26, 18], 0.6); set(x + r + 1, y, [18, 26, 18], 0.6);
    };
    const hedge = [];
    const g0 = street.verts[-1].u, w = ST_PATH;
    for (let sv = E.a, j = 0; sv < E.b; sv += 18, j++) {
      const q = roadAt(sv, RH + SIDEWALK + 5, G), h = hash(j, 99), Xs = q.u - q.v + X0;
      if (sv >= sE - 14 && sv <= sE + 6 && !(sv >= G.s1 && q.u > g0 - w - 10 && q.u < g0 + 64)) hedge.push({ x:Math.round(Xs) - WW, y:Math.floor((q.u + q.v) / 2 + Y0), h, T:Lf });
      if (sv >= sN - 6 && sv <= sN + 14) hedge.push({ x:Math.round(Xs) + Bp, y:Math.floor((q.u + q.v) / 2 + Y0n), h, T:Lt });
    }
    for (let sv = 14; sv < 26; sv += 18) { const q = at(sv, RH + SIDEWALK + 5); hedge.push({ x:Math.round(q.x), y:Math.floor(q.y), h:hash(sv, 7), T:Lf }); }
    for (let sv = total - 14; sv > total - 26; sv -= 18) { const q = at(sv, RH + SIDEWALK + 5); hedge.push({ x:Math.round(q.x), y:Math.floor(q.y), h:hash(sv, 8), T:Lt }); }
    hedge.sort((p, q) => p.y - q.y).forEach(b => bush(b.x, b.y, 5, b.h, b.T));
    // a split-rail fence along the open stretch, and shade trees out in the meadow
    const RAIL = C3('#9a7a55'), RAILD = C3('#7a5c3e'), POST = C3('#5f452e');
    for (let sv = 34; sv < total - 34; sv += 0.4) { const q = at(sv, RH + 8);
      if (lake && lake.eAt(q.x, q.y) < 1.5) continue;
      set(q.x, q.y - 4, RAIL); set(q.x, q.y - 2, RAILD);
      if (Math.floor(sv) % 10 === 0 && sv - Math.floor(sv) < 0.4) for (let k = 0; k <= 5; k++) set(q.x, q.y - k, POST); }
    const yard = [];
    for (let sv = 40, j = 0; sv < total - 40; sv += 12, j++) { const h = hash(j * 7 + 3, 919); if (h % 4 === 0) continue;
      const q = at(sv + (h >>> 9) % 6, j % 2 ? RH + 46 + h % 40 : RH + 100 + h % 90);
      if (lake && lake.eAt(q.x, q.y) < 1.7) continue;
      yard.push({ x:Math.round(q.x), y:Math.round(q.y) - 13, r:7 + (h >>> 5) % 3, h, t:1, foot:Math.round(q.y), T:landAt(q.x, q.y), fir:h % 5 === 0, front:true }); }
    yard.sort((p, q) => p.foot - q.foot).forEach(c => { trunk(c); paintCrown(c); });
    g.putImageData(id, 0, 0);

    // the manager's line through it, in the lane away from the woods
    const path = []; for (let sv = 0; sv <= total; sv += 0.5) path.push(at(sv, RH / 2));
    return { cv, pad:PAD, path, sE, sN, lake };
  };

  // ---- the manager drives an electric fastback, pearl white with an all-glass roof; it follows the bend ----
  const MGR = buildCar('ev', '#eef0f2');
  const CAR_W = 72, CAR_H = 58, CAR_OX = 36, CAR_OY = 38, CK = 1.3;
  window.SO_VOX = { vox, buildCar, model };
  window.SO_ROAD.mgr = { sprite:(th) => vox('mgr', MGR, th, CAR_W, CAR_H, CAR_OX, CAR_OY), W:CAR_W, H:CAR_H, OX:CAR_OX, OY:CAR_OY, K:CK };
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

  // ---- the neighbors driving by: one car at a time, now and then, either way, at a neighborhood's pace ----
  document.head.insertAdjacentHTML('beforeend', '<style>.so-w{ position:absolute; left:0; top:0; image-rendering:pixelated; pointer-events:none; }</style>');
  let timers = [];
  const every = (fn, ms) => { const id = setInterval(() => { if (document.hidden || !street.ground || !document.contains(street.ground)) return; fn(); }, ms); timers.push(id); };
  const baseRender = renderStreet;
  renderStreet = function(){
    baseRender.apply(this, arguments);
    timers.forEach(clearInterval); timers = [];
    const wrap = $('path-wrap'); if (!wrap || !street.ground) return;
    wrap.querySelectorAll('.so-w').forEach(e => e.remove());
    const G = geo(), E = ends(G);
    const car = document.createElement('canvas'); car.className = 'so-w so-car'; car.setAttribute('aria-hidden', 'true'); car.style.display = 'none'; wrap.appendChild(car);
    let drive = null, nextAt = performance.now() + 2500;
    every(() => {
      if (reduceMotion || SO_TK === 'beach' || SO_TK === 'western' || SO_TK === 'bayou') return;
      const now = performance.now();
      if (!drive) {
        if (now < nextAt || (typeof dropoffRunning !== 'undefined' && dropoffRunning)) return;
        const pick = CARS[Math.floor(Math.random() * CARS.length)], dir = Math.random() < 0.5 ? 1 : -1;
        drive = { key:pick.kind + pick.color, build:buildCar(pick.kind, pick.color), dir, s:dir > 0 ? E.a : E.b, v:2.6 + Math.random() * 0.8 };
        car.style.display = '';
      }
      drive.s += drive.dir * drive.v;
      if (drive.s > E.b || drive.s < E.a) { drive = null; car.style.display = 'none'; nextAt = now + 3500 + Math.random() * 7000; return; }
      placeCar(car, drive.key, drive.build, drive.s, drive.dir, G);
    }, 33);
  };
});

// ---- the streets stay out of holiday dress: while a street draws, no holiday is on ----
if (SOLO_HOOD && typeof renderStreet === 'function' && typeof activeSeasons === 'function') appSafe('solo no holidays', () => {
  const baseRender = renderStreet;
  renderStreet = function(){
    const real = activeSeasons;
    activeSeasons = function(){ return []; };
    try { return baseRender.apply(this, arguments); } finally { activeSeasons = real; }
  };
});

// ---- Ace's suburb at Christmas (Alston 2026-12-14: Ace keeps the holidays). The base game snows the lawns and the
// trees while the street draws, but the suburb paints its woods, bushes and tree canopies after that, so they come out
// green. Last thing on every draw: snow on the woods and bushes in the ground, on the tree line in the sky, and on the
// trees (a lighter dusting up close), with the base game's snow caps and bulbs back on them. On top of the base look:
// white snow on the lawns instead of grey, the lights glowing, and every third house with a chimney, smoke rising ----
if (ACE_SUBURB && typeof renderStreet === 'function' && typeof activeSeasons === 'function') appSafe('ace suburb christmas', () => {
  const xmasOn = () => activeSeasons().some(x => x.key === 'xmas');
  // the lawns: bright snow, keeping the mow stripes and the shade (the base game's is a cold grey)
  if (typeof SEASON_GROUND !== 'undefined') SEASON_GROUND.xmas = (r, g, b) => { const l = (r + g + b) / 3, v = Math.min(255, 172 + l * 0.72); return [v * 0.93, v * 0.96, v]; };
  // a green pixel: lit leaves take the snow, shaded ones go cold. hi/mid: how bright a leaf has to be to hold snow
  const snowy = (d, i, x, y, hi, mid, every) => {
    const r = d[i], g = d[i + 1], b = d[i + 2]; if (!(g > r && g >= b)) return;
    const l = (r + g + b) / 3, h = ((x * 73856093) ^ (y * 19349663)) >>> 0;
    if (l >= hi || (l >= mid && h % every === 0)) { const w = h % 4 ? [234, 240, 250] : [210, 220, 236]; d[i] = w[0]; d[i + 1] = w[1]; d[i + 2] = w[2]; return; }
    d[i] = r * 0.7 + 30; d[i + 1] = g * 0.72 + 26; d[i + 2] = b * 0.7 + 44;
  };
  const snowCanvas = (c, y0, hi = 88, mid = 66, every = 3) => { if (!c || !c.width || !c.height) return;
    const g = c.getContext('2d'), Y = y0 || 0, id = g.getImageData(0, Y, c.width, c.height - Y), d = id.data, W = c.width;
    for (let i = 0; i < d.length; i += 4) if (d[i + 3]) snowy(d, i, (i / 4) % W, ((i / 4 / W) | 0) + Y, hi, mid, every);
    g.putImageData(id, 0, Y); };
  // the lights: every bulb gets a wide soft glow and a hot center, so the strands read from across the street
  const BULB = (SEASON_LIGHTS.xmas || []).map(h => [1, 3, 5].map(k => parseInt(h.slice(k, k + 2), 16)));
  const glow = (c, R = 4) => { if (!c || !c.width) return;
    const g = c.getContext('2d'), W = c.width, H = c.height, d = g.getImageData(0, 0, W, H).data;
    const at = (x, y) => { if (x < 0 || y < 0 || x >= W || y >= H) return -1; const i = (y * W + x) * 4; if (d[i + 3] < 255) return -1;
      return BULB.findIndex(q => q[0] === d[i] && q[1] === d[i + 1] && q[2] === d[i + 2]); };
    const found = [];
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const k = at(x, y); if (k < 0 || at(x - 1, y) === k || at(x, y - 1) === k) continue;
      found.push([x, y, k, at(x + 1, y) === k ? 2 : 1]); }
    found.forEach(([x, y, k, n]) => { const [r, gg, b] = BULB[k], cx = x + n / 2, cy = y + n / 2;
      for (let yy = Math.floor(cy - R); yy <= cy + R; yy++) for (let xx = Math.floor(cx - R); xx <= cx + R; xx++) {
        const dd = Math.hypot(xx + 0.5 - cx, yy + 0.5 - cy); if (dd > R) continue;
        g.fillStyle = `rgba(${r},${gg},${b},${dd < R * 0.55 ? 0.42 : 0.2})`; g.fillRect(xx, yy, 1, 1); } });
    found.forEach(([x, y, k, n]) => { const [r, gg, b] = BULB[k];
      g.fillStyle = `rgb(${Math.round(r + (255 - r) * 0.35)},${Math.round(gg + (255 - gg) * 0.35)},${Math.round(b + (255 - b) * 0.35)})`; g.fillRect(x, y, n, n);
      g.fillStyle = '#fffbea'; g.fillRect(x, y, 1, 1); });
  };
  const basePaint = paintStop;
  paintStop = function(s){ basePaint(s); if (xmasOn()) glow(s.canvas); };

  // lumps of snow on the lawns: soft mounds, lit from the upper left, a cold shadow under the right side. Only where the
  // whole lump lands on lawn snow, so none sit on the walks, the road or the woods. Same spots every time
  const lumps = (cv) => {
    const g = cv.getContext('2d'), W = cv.width, H = cv.height, id = g.getImageData(0, 0, W, H), d = id.data;
    const snowAt = (x, y) => { if (x < 0 || y < 0 || x >= W || y >= H) return false; const i = (y * W + x) * 4, r = d[i], gg = d[i + 1], b = d[i + 2];
      return b >= gg && gg >= r && r > 150 && b - r < 40; };
    const set = (x, y, c, a) => { const i = (y * W + x) * 4; d[i] += (c[0] - d[i]) * a; d[i + 1] += (c[1] - d[i + 1]) * a; d[i + 2] += (c[2] - d[i + 2]) * a; };
    const HI = [252, 253, 255], MID = [236, 241, 250], SH = [176, 190, 214], CAST = [150, 166, 196];
    const hsh = (a, b) => (((a * 73856093) ^ (b * 19349663) ^ 0x5bd1e995) >>> 0);
    const placed = [];
    for (let gy = 4; gy < H - 4; gy += 9) for (let gx = 4; gx < W - 4; gx += 11) {
      const h = hsh(gx, gy); if (h % 7) continue;                       // about one cell in seven
      const x = gx + (h >>> 3) % 9, y = gy + (h >>> 7) % 7, rx = 3 + (h >>> 11) % 5, ry = Math.max(2, Math.round(rx * 0.55)), ht = 1 + (h >>> 14) % 2;
      if (placed.some(([px, py]) => Math.abs(px - x) < 14 && Math.abs(py - y) < 9)) continue;
      let ok = true; for (let yy = -ry - ht - 1; yy <= ry + 2 && ok; yy++) for (let xx = -rx - 1; xx <= rx + 3 && ok; xx++) ok = snowAt(x + xx, y + yy);
      if (!ok) continue;
      placed.push([x, y]);
      for (let yy = 0; yy <= ry + 1; yy++) for (let xx = -rx + 1; xx <= rx + 2; xx++) if ((xx - 1) ** 2 / (rx * rx) + (yy - 0.5) ** 2 / (ry * ry) <= 1 && yy >= 1) set(x + xx, y + yy, CAST, 0.28);   // its shadow on the snow
      for (let yy = -ry - ht; yy <= ry; yy++) for (let xx = -rx; xx <= rx; xx++) {
        const e = xx * xx / (rx * rx) + (yy + ht * (1 - Math.abs(xx) / rx)) ** 2 / (ry * ry); if (e > 1) continue;
        const lit = -xx / rx - (yy + ht) / ry;                          // toward the upper left
        set(x + xx, y + yy, lit > 0.7 ? HI : lit > -0.45 ? MID : SH, lit > -0.45 ? 1 : 0.85);
      }
      if ((h >>> 17) % 3 === 0) { set(x - Math.round(rx / 2), y - ry - ht, HI, 1); }   // a glint on top
    }
    g.putImageData(id, 0, 0);
  };

  // ---- the chimneys: a brick stack on the roof by the ridge, snow on top, and a lazy trail of smoke ----
  document.head.insertAdjacentHTML('beforeend', `<style>
    .ace-chim, .ace-puff{ position:absolute; image-rendering:pixelated; pointer-events:none; }
    .ace-puff{ opacity:0; animation:acePuff 4.2s linear infinite; transform-origin:50% 100%; }
    @keyframes acePuff{ 0%{ opacity:0; transform:translate(0,0) scale(.55); } 12%{ opacity:.62; }
      70%{ opacity:.26; } 100%{ opacity:0; transform:translate(calc(var(--S) * 9px), calc(var(--S) * -30px)) scale(1.9); } }
    @media (prefers-reduced-motion: reduce){ .ace-puff{ animation:none; opacity:0; } }
  </style>`);
  const puffArt = () => { const c = document.createElement('canvas'); c.width = 10; c.height = 7; const g = c.getContext('2d');
    for (let y = 0; y < 7; y++) for (let x = 0; x < 10; x++) { const e = ((x - 4.5) / 5) ** 2 + ((y - 3.2) / 3.5) ** 2; if (e > 1) continue;
      g.fillStyle = y > 4 ? '#b9c0cc' : e < 0.35 ? '#f2f4f8' : '#dde2ea'; g.fillRect(x, y, 1, 1); }
    return c.toDataURL(); };
  let PUFF = null;
  const addChimney = (wrap, s) => {
    const sp = ISO_STYLES[s.geo.style]; if (!sp || sp.roof === 'flat') return false;
    const { U, V, ox, oy } = s.geo, Hw = sp.H, ridgeU = sp.roof === 'gable' && ((sp.ridge === 'par') === (s.geo.front === 'L'));
    const zAt = (u, v) => { if (sp.roof === 'gable') { const half = (ridgeU ? V : U) / 2, dd = ridgeU ? Math.abs(v - V / 2) : Math.abs(u - U / 2); return Hw + sp.Hr * (1 - dd / half); }
      const k = sp.Hr / (Math.min(U, V) / 2); return Hw + Math.min(sp.Hr, k * Math.min(u, U - u, v, V - v)); };
    // by the ridge or a little down the front slope: on screen (most homes run off one side), clear of the lesson
    // labels, as well inside the visible part of the roof as it can be
    const F = 6, at = (t, d) => ridgeU ? [Math.round(U * t), Math.round(V / 2) + d] : [Math.round(U / 2) + d, Math.round(V * t)];
    // the pills, in layout units (the page may still be animating in, so no screen rects); a label box runs wider than its
    // pill, and the pill is lifted by a transform. The street sign over a unit's first door is one of its children
    const Sc0 = street.S, vw = wrap.clientWidth / Sc0;
    const labels = [...wrap.querySelectorAll('.st-label')].flatMap(e => { const m = getComputedStyle(e).transform, ty = m && m !== 'none' ? +m.split(',')[5].replace(')', '') || 0 : 0;
      return [...e.children].filter(k => k.offsetWidth).map(k => { const l = e.offsetLeft + k.offsetLeft, t = e.offsetTop + k.offsetTop + ty;
        return [l / Sc0, t / Sc0, (l + k.offsetWidth) / Sc0, (t + k.offsetHeight) / Sc0]; }); });
    const score = ([u, v, d]) => { const x = s.left + u - v + ox, y = s.top + Math.floor((u + v) / 2) - zAt(u, v) - 12 + oy;
      const edge = Math.min(x - 7, vw - x - 8), hit = labels.some(([l, t, r, b]) => x + 8 > l - 2 && x - 7 < r + 2 && y + 16 > t && y - 3 < b);      // the stack itself (its smoke may drift behind a label)
      return (edge < 4 ? 1e4 : 0) + (hit ? 1e3 : 0) - Math.min(edge, 36) + d * 0.8; };
    const cands = []; [0.15, 0.25, 0.35, 0.45, 0.55, 0.65, 0.75, 0.85].forEach(t => [2, 7, 12].forEach(d => cands.push([...at(t, d), d])));
    const best = cands.sort((p, q) => score(p) - score(q))[0];
    if (score(best) >= 900) return false;      // no clear spot on this roof: the next house takes the chimney
    const [u0, v0] = best;
    const zb = Math.min(zAt(u0, v0), zAt(u0 + F, v0), zAt(u0, v0 + F), zAt(u0 + F, v0 + F)) - 1, zt = Math.max(zAt(u0, v0), zAt(u0 + F, v0 + F)) + 12;
    const pts = [];
    const P = (u, v, z, col) => pts.push([Math.round(u - v + ox), Math.floor((u + v) / 2) - z + oy, col]);
    const dim = typeof stopStatus === 'function' && stopStatus(s) === 'locked', T = (c) => dim && typeof mix === 'function' ? mix(c, '#14161b', 0.45) : c;
    for (let z = Math.floor(zb); z <= zt; z++) { const cap = z >= zt - 1;
      for (let a = 0; a <= F; a++) {
        P(u0 + a, v0 + F, z, T(cap ? '#55524f' : z % 3 === 0 || (a + (Math.floor(z / 3) % 2) * 2) % 4 === 0 ? '#6b3a2e' : '#9a5140'));      // the side facing down-left
        P(u0 + F, v0 + a, z, T(cap ? '#45423f' : z % 3 === 0 || (a + (Math.floor(z / 3) % 2) * 2) % 4 === 0 ? '#4f2a22' : '#7a4033')); } }    // the side facing down-right
    for (let a = 0; a <= F; a++) for (let b = 0; b <= F; b++) P(u0 + a, v0 + b, zt + 1, (a + b) % 5 === 0 ? '#dfe7f5' : '#f2f6ff');            // snow on the cap
    P(u0 + 2, v0 + 2, zt + 1, '#2a2522'); P(u0 + 3, v0 + 2, zt + 1, '#2a2522'); P(u0 + 2, v0 + 3, zt + 1, '#2a2522');                  // the flue
    const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), x0 = Math.min(...xs), y0 = Math.min(...ys);
    const c = document.createElement('canvas'); c.className = 'ace-chim'; c.setAttribute('aria-hidden', 'true');
    c.width = Math.max(...xs) - x0 + 1; c.height = Math.max(...ys) - y0 + 1; const g = c.getContext('2d');
    pts.forEach(([x, y, col]) => { g.fillStyle = col; g.fillRect(x - x0, y - y0, 1, 1); });
    const Sc = street.S, L = s.left + x0, Tp = s.top + y0;
    Object.assign(c.style, { left:Math.round(L * Sc) + 'px', top:Math.round(Tp * Sc) + 'px', width:Math.round(c.width * Sc) + 'px', height:Math.round(c.height * Sc) + 'px', zIndex:s.z + 2 });
    wrap.appendChild(c);
    PUFF = PUFF || puffArt();
    const fx = s.left + Math.round(u0 + 2.5 - (v0 + 2.5) + ox) - 5, fy = s.top + Math.floor((u0 + v0 + 5) / 2) - zt + oy - 7;
    [0, 1.4, 2.8].forEach(delay => { const p = document.createElement('img'); p.className = 'ace-puff'; p.src = PUFF; p.alt = ''; p.setAttribute('aria-hidden', 'true');
      Object.assign(p.style, { left:Math.round(fx * Sc) + 'px', top:Math.round(fy * Sc) + 'px', width:Math.round(10 * Sc) + 'px', height:Math.round(7 * Sc) + 'px', zIndex:s.z + 3, animationDelay:delay + 's' });
      wrap.appendChild(p); });
    return true;
  };

  let chimT = 0;
  const baseRender = renderStreet;
  renderStreet = function(){
    baseRender.apply(this, arguments);
    const wrap = $('path-wrap'); if (!wrap || !street.ground) return;
    wrap.querySelectorAll('.ace-chim, .ace-puff').forEach(e => e.remove());
    if (!xmasOn()) return;
    snowCanvas(street.ground);
    lumps(street.ground);
    const sky = wrap.parentElement && wrap.parentElement.querySelector('canvas.so-sky');
    if (sky && window.SO_SKY) snowCanvas(sky, SO_SKY.H - 16);     // just the tree line along its bottom, not the skyline
    wrap.querySelectorAll('canvas.st-tree').forEach((c, n) => { snowCanvas(c, 0, 104, 86, 4); const g = c.getContext('2d'), W = c.width, H = c.height, d = g.getImageData(0, 0, W, H).data;
      for (let x = 0; x < W; x++) { let seen = 0; for (let y = 0; y < H; y++) { const j = (y * W + x) * 4; if (!d[j + 3]) { seen = 0; continue; }
        if (seen < 1) sPx(g, x, y, '#eef3ff'); if (seen > 2 && (x * 7 + y * 3 + n) % 23 === 0) sPx(g, x, y, SEASON_LIGHTS.xmas[(x + y) % 4]); seen++; } }
      glow(c, 2); });
    // one house in three; when a roof has no clear spot, the next one over gets it. Placed once the labels have settled
    clearTimeout(chimT);
    chimT = setTimeout(() => { if (!document.contains(wrap) || !wrap.clientWidth) return;
      wrap.querySelectorAll('.ace-chim, .ace-puff').forEach(e => e.remove());
      let owed = false;
      street.stops.forEach((s, i) => { if (i % 3 === 1) owed = true; if (owed && s.geo && addChimney(wrap, s)) owed = false; }); }, 120);
  };
});

// ============ PICKING A COURSE: THE RIDE ============
// Under the progress card, on the right: Sales basics, Selling DIY, Switchovers. Tapping another course sends the rep
// back up the walk to the curb while the manager pulls up; he yells GET IN ROOKIE!, the rep gets in, and they're
// off. No cut away: the view follows the car in the Lab's own pixels and angle, off the right side of this street, along
// a winding country road, and into the next neighborhood from the left, which slides in while this one is off screen.
// He pulls up, the rep hops out, he drives off, and the rep walks to their door.
if (SOLO_HOOD && typeof renderStreet === 'function' && typeof walkPoints === 'function') appSafe('solo course ride', () => {
  document.head.insertAdjacentHTML('beforeend', `<style>
    .so-courses{ position:relative; z-index:5; display:flex; justify-content:center; margin:-6px 0 14px; }
    .so-dd{ position:relative; }
    .so-dd-btn{ display:inline-flex; align-items:center; gap:8px; border:1px solid var(--hairline); background:var(--surface); color:var(--text); font:700 13px/1 'Barlow', sans-serif; padding:0 12px; min-height:36px; border-radius:12px; cursor:pointer; white-space:nowrap; }
    .so-dd-btn .k{ color:var(--text-dim); font-weight:600; font-size:11px; letter-spacing:.06em; text-transform:uppercase; }
    .so-dd-btn .cur{ color:var(--amber); }
    .so-dd-btn .car{ transition:transform .18s; font-size:10px; color:var(--text-dim); }
    .so-dd.open .so-dd-btn .car{ transform:rotate(180deg); }
    .so-seg{ position:absolute; left:50%; transform:translateX(-50%); top:calc(100% + 6px); display:none; flex-direction:column; gap:2px; min-width:220px; max-width:calc(100vw - 28px); padding:5px; background:var(--surface); border:1px solid var(--hairline); border-radius:14px; box-shadow:0 14px 34px rgba(0,0,0,.55); }
    .so-dd.open .so-seg{ display:flex; }
    .so-seg button{ display:flex; align-items:center; justify-content:space-between; gap:10px; border:0; background:none; color:var(--text); font:600 14px/1.1 'Barlow', sans-serif; padding:0 12px; min-height:42px; border-radius:10px; cursor:pointer; text-align:left; transition:background .18s, color .18s; }
    .so-seg button .tag{ font:700 9px/1 'Barlow', sans-serif; letter-spacing:.08em; padding:3px 6px; border-radius:6px; background:rgba(255,255,255,.08); color:var(--text-dim); }
    .so-seg button.on{ background:var(--amber); color:#0b0b0d; }
    .so-seg button.on .tag{ background:rgba(0,0,0,.18); color:#0b0b0d; }
    .so-seg button.going{ background:rgba(218,174,93,.22); color:var(--text); }
    .so-seg button:disabled{ cursor:default; }
    .so-getin{ font:900 15px/1.05 'Barlow', sans-serif; letter-spacing:.02em; max-width:none; padding:6px 11px; }
    .so-getin.on{ animation:soShout .12s steps(2) infinite; }
    @keyframes soShout{ 50%{ margin-left:2px; margin-top:-1px; } }
    .so-trip{ position:absolute; z-index:1; overflow:hidden; cursor:pointer; }
  </style>`);

  // ---- the picker ----
  const stats = document.querySelector('#page-courses .stats');
  if (!stats) return;
  // A dropdown, not a row of tabs: with the Pro neighborhoods there are too many to fit across a phone.
  const soTag = (c) => c.soon ? 'SOON' : (c.paid && !(typeof planIsPro === 'function' && planIsPro()) ? 'PRO' : '');
  stats.insertAdjacentHTML('afterend', `<div class="so-courses" id="so-courses"><div class="so-dd">
    <button type="button" class="so-dd-btn" aria-haspopup="true" aria-expanded="false"><span class="k">Neighborhood</span><span class="cur"></span><span class="car">\u25BC</span></button>
    <div class="so-seg" role="menu" aria-label="Course">${
    SOLO_COURSES.map(c => `<button type="button" role="menuitem" data-course="${c.id}"><span>${c.title}</span>${soTag(c) ? `<span class="tag">${soTag(c)}</span>` : ''}</button>`).join('')}</div></div></div>`);
  const pick = $('so-courses');
  const dd = pick.querySelector('.so-dd'), ddBtn = pick.querySelector('.so-dd-btn');
  const ddOpen = (open) => { dd.classList.toggle('open', open); ddBtn.setAttribute('aria-expanded', open ? 'true' : 'false'); };
  ddBtn.addEventListener('click', (e) => { e.stopPropagation(); haptic('tap'); ddOpen(!dd.classList.contains('open')); });
  document.addEventListener('click', (e) => { if (!pick.contains(e.target)) ddOpen(false); });
  const showPicked = (going) => {
    const cur = SOLO_COURSES.find(c => c.id === (going || soloCourse.id));
    pick.querySelector('.cur').textContent = cur ? cur.title : '';
    pick.querySelectorAll('button[data-course]').forEach(b => {
      const on = b.dataset.course === soloCourse.id;
      b.classList.toggle('on', on && !going); b.classList.toggle('going', b.dataset.course === going);
      b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.disabled = !!going;
    });
    if (going) ddOpen(false);
  };
  showPicked(null);
  // (the thin progress strip that pins to the top lives in its own block below: Ace has it too)
  const refresh = () => { const bar = $('unit-bar'); if (bar) bar.innerHTML = ''; if (typeof updateProgressUI === 'function') updateProgressUI(); };
  const swapTo = (id) => { soloSetCourse(id); street.at = -1; renderStreet(); refresh(); };

  let riding = false;
  pick.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-course]'); if (!b) return;
    ddOpen(false); if (riding || b.dataset.course === soloCourse.id) return;
    if (street.busy || (typeof dropoffRunning !== 'undefined' && dropoffRunning)) { haptic('wrong'); return; }
    haptic('tap'); ride(b.dataset.course);
  });

  const easeOut = (f) => 1 - Math.pow(1 - f, 3), easeIn = (f) => f * f;
  const STOP = -(CAR.LEN * CAR.K / 2 + 4);      // where the drop-off car stops, just short of the first walk
  const curb = () => isoPt(0, roadV() + ROAD_HALF + 5);
  const say = (text, cls, ms) => {
    const wrap = $('path-wrap'), G = SO_ROAD.geo(), p = SO_ROAD.roadAt(STOP, ROAD_HALF / 2, G), pc = isoPt(p.u, p.v), S = street.S;
    const el = document.createElement('div');
    el.className = 'st-yell st-carsay ' + (cls || ''); el.setAttribute('role', 'status'); el.textContent = text;
    el.style.left = Math.round(Math.max(80, Math.min(street.WW - 80, pc.x)) * S) + 'px'; el.style.top = Math.round((pc.y - 36) * S) + 'px';
    wrap.appendChild(el); requestAnimationFrame(() => el.classList.add('on'));
    return skWait(ms).then(() => { el.classList.remove('on'); setTimeout(() => el.remove(), 300); });
  };
  const newCar = () => { const c = document.createElement('canvas'); c.className = 'st-car'; c.setAttribute('aria-hidden', 'true'); $('path-wrap').appendChild(c); return c; };

  async function ride(id){
    const next = SOLO_COURSES.find(c => c.id === id); if (!next) return;
    if (reduceMotion || !street.el) { swapTo(id); showPicked(null); return; }
    if (next.theme === 'beach' || SO_TK === 'beach') return seaRide(next);
    riding = true; dropoffRunning = true; street.busy = true; setBubble(''); showPicked(id); sea.skip = false;
    const traffic = document.querySelector('.so-car'); if (traffic) traffic.style.display = 'none';
    let car = null; const skipBtn = skipButton();
    try {
      // up the walk to the curb as he pulls up
      $('screen').scrollTo({ top:0, behavior:'smooth' });
      if (street.rideEl) street.rideEl.classList.remove('on');
      const out = curb(), from = street.stops[street.at];
      const back = [from ? from.stand : out]; for (let k = Math.max(0, street.at); k >= 0; k--) back.push(isoPt(street.verts[k].u, street.verts[k].v)); back.push(out);
      car = newCar();
      await Promise.all([walk(back, true), skWait(450).then(() => drive(car, -300, STOP, 2300, easeOut))]);
      placeMe(out, 'side-0', true);
      if (!sea.skip) { haptic('wrong'); await say('GET IN ROOKIE!', 'so-getin', 1700); }
      // in he goes
      const G = SO_ROAD.geo(), door = SO_ROAD.roadAt(STOP + 4, ROAD_HALF / 2 + 5, G);
      await walk([out, isoPt(door.u, door.v)], true);
      street.el.style.opacity = '0'; haptic('tap');
      await skWait(350);
      car = await trip(car, next);
      // out they hop, he says his piece and he's gone
      const out2 = curb();
      await skWait(250);
      street.el.style.opacity = ''; placeMe(out2, 'down-0', false); haptic('tap');
      if (!sea.skip) await say('Go get ’em.', '', 1500);
      await drive(car, STOP, 360, 1800, easeIn);
      car.remove(); car = null;
      const target = street.at, pts = [out2];
      for (let k = 0; k <= target; k++) pts.push(isoPt(street.verts[k].u, street.verts[k].v));
      if (street.stops[target]) pts.push(street.stops[target].stand);
      await walk(pts, true);
    } catch (e) { appReportError('course ride', e); }
    finally {
      skipBtn.remove(); sea.skip = false;
      if (car) car.remove();
      if (tripDone) tripDone();
      if (soloCourse.id !== id) swapTo(id);
      riding = false; dropoffRunning = false; street.busy = false; showPicked(null);
      if (street.el && document.contains(street.el) && street.stops[street.at]) {
        street.el.style.opacity = '';
        placeMe(street.stops[street.at].stand, 'down-0', false); parkRide(street.stops[street.at]);
        setBubble(street.at === street.activeIdx ? 'Tap to knock' : '');
      }
      // a new neighborhood's first lesson: back up to the top so the whole progress card shows (Duncan 2026-12-17)
      // (after the street settles: the trip leaves the camera's transform and the walk's follow-scroll behind it)
      if (window.labOnFirstLesson && window.labOnFirstLesson()) setTimeout(() => { if (!riding && window.labOnFirstLesson()) $('screen').scrollTo({ top:0, behavior:'smooth' }); }, 350);
    }
  }

  // ---- the trip: one camera move from this street to the next ----
  // The world, left to right in the street's own pixels: this street (WW wide), the open road (Bp), the next street.
  // The camera pans along it, the car in view the whole way; this street is swapped for the next while both are off
  // screen. Tap to skip to the end. Resolves with the manager's car parked at the new street's stop.
  let tripDone = null;
  // where another course's street would sit: the same fit renderStreet makes (first roof and its label clear the top)
  const nextY0 = (id) => {
    const keep = soloCourse.id; soloSetCourse(id);
    try {
      const K = ST_KNOCK, sm = ISO_DOOR.s0 + ISO_DOOR.w / 2, tops = []; let n = 0, i = 0;
      categories.forEach((cat, ci) => {
        const list = cat.subs.map(() => ({ style:HOUSE_SEQ[n++ % HOUSE_SEQ.length], big:false }));
        if (BOSSES[cat.title]) list.push({ style:BOSS_SEQ[ci % BOSS_SEQ.length], big:true });
        list.forEach(st => { const even = i % 2 === 0, geo = isoGeom(st.style, even ? 'R' : 'L', st.big), vk = vertexUV(i);
          const ub = even ? vk.u - K - geo.U : vk.u - sm, vb = even ? vk.v - sm : vk.v - K - geo.V;
          tops.push((ub + vb) / 2 - geo.oy); i++; });
      });
      return Math.ceil(44 - Math.min(...tops)) + ROAD_ROOM;
    } catch (e) { return street.Y0; }
    finally { soloSetCourse(keep); }
  };
  const GLOW = { basics:'rgba(246,194,122,.2)', diy:'rgba(213,229,239,.25)', switch:'rgba(246,207,150,.22)' };
  function trip(oldCar, next){
    return new Promise(resolve => {
      const scr = $('screen'), S = street.S, WW = street.WW, M = SO_ROAD.mgr, G = SO_ROAD.geo(), from = soloCourse;
      let wrap = $('path-wrap');
      const vis = Math.ceil((scr.clientHeight - (wrap.offsetTop - scr.scrollTop)) / S);
      const Hp = Math.max(160, Math.min(street.ground ? street.ground.height : 600, vis + 12)), Bp = Math.round(WW * 1.6);
      const Y0n = nextY0(next.id), dY = Y0n - street.Y0;
      const R = SO_ROAD.trip(Bp, Hp, Math.max(120, vis - 30), SO_TK, next.theme, Y0n), PAD = R.pad;
      const pts = [];
      for (let s = STOP; s < R.sE; s += 0.5) { const p = SO_ROAD.roadAt(s, ROAD_HALF / 2, G), q = isoPt(p.u, p.v); pts.push({ X:q.x, Y:q.y, th:p.th }); }
      R.path.forEach(p => pts.push({ X:WW + p.x, Y:p.y, th:p.th }));
      for (let s = R.sN; s <= STOP; s += 0.5) { const p = SO_ROAD.roadAt(s, ROAD_HALF / 2, G), q = isoPt(p.u, p.v); pts.push({ X:WW + Bp + q.x, Y:q.y + dY, th:p.th }); }
      const cum = [0];
      for (let i = 1; i < pts.length; i++) { const dx = pts[i].X - pts[i - 1].X, dy = pts[i].Y - pts[i - 1].Y; cum.push(cum[i - 1] + Math.hypot((dx + 2 * dy) / 2, (2 * dy - dx) / 2)); }
      const L = cum[cum.length - 1];
      const at = (dd) => { let lo = 0, hi = cum.length - 1; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (cum[m] <= dd) lo = m; else hi = m; }
        const a = pts[lo], b = pts[hi], f = cum[hi] > cum[lo] ? Math.max(0, Math.min(1, (dd - cum[lo]) / (cum[hi] - cum[lo]))) : 0;
        return { X:a.X + (b.X - a.X) * f, Y:a.Y + (b.Y - a.Y) * f, th:f < 0.5 ? a.th : b.th }; };
      // speed: pull away, cruise, ease up to the stop
      const V = 150, TA = 1.0, TD = 1.5, TC = Math.max(0, (L - V * (TA + TD) / 2) / V), TT = TA + TC + TD;
      const dist = (t) => t <= 0 ? 0 : t < TA ? V * t * t / (2 * TA) : t < TA + TC ? V * TA / 2 + V * (t - TA) : t < TT ? L - V * Math.pow(TT - t, 2) / (2 * TD) : L;
      // where the car sits on screen: from its spot here, out toward the left third (road ahead), back to its spot there
      const c0 = pts[0].X, c1 = pts[pts.length - 1].X - (WW + Bp), mid = WW * 0.36;
      const camAt = (dd, X) => { let k = dd / L; k = k * k * (3 - 2 * k); const base = c0 + (c1 - c0) * k; return Math.max(0, Math.min(WW + Bp, X - (base + (mid - base) * Math.sin(Math.PI * k)))); };

      // the strip goes into the street itself, above its ground and under everything standing on it
      const layer = document.createElement('div'); layer.className = 'so-trip-layer';
      layer.style.cssText = 'position:absolute; left:0; top:0; width:0; height:0; z-index:1; pointer-events:none;';
      R.cv.style.cssText = 'position:absolute; top:0; image-rendering:pixelated; width:' + ((Bp + 2 * PAD) * S) + 'px; height:' + (Hp * S) + 'px;';
      const glow = document.createElement('div');        // the street's sky glow along the top, one neighborhood's into the next's
      const glowH = parseFloat(getComputedStyle(wrap, '::before').height) || 56;
      glow.style.cssText = 'position:absolute; top:0; height:' + glowH + 'px; width:' + (Bp * S) + 'px; z-index:2000000; pointer-events:none;' +
        'background:linear-gradient(' + (GLOW[from.id] || GLOW.basics) + ', transparent);' +
        '-webkit-mask-image:linear-gradient(to right, #000 30%, transparent 70%); mask-image:linear-gradient(to right, #000 30%, transparent 70%);';
      const glow2 = glow.cloneNode(); glow2.style.background = 'linear-gradient(' + (GLOW[next.id] || GLOW.basics) + ', transparent)';
      glow2.style.webkitMaskImage = glow2.style.maskImage = 'linear-gradient(to left, #000 30%, transparent 70%)';
      const cc = document.createElement('canvas'); cc.width = M.W; cc.height = M.H;
      cc.style.cssText = 'position:absolute; left:0; top:0; image-rendering:pixelated; z-index:1900000; pointer-events:none; width:' + Math.round(M.W * M.K * S) + 'px; height:' + Math.round(M.H * M.K * S) + 'px;';
      const mount = (w, left) => { w.style.overflow = 'visible'; R.cv.style.left = (left - PAD) * S + 'px'; glow.style.left = glow2.style.left = left * S + 'px'; w.append(R.cv, glow, glow2, cc); };
      mount(wrap, WW);
      // the sky pans too, slower than the ground: this one's, a stretch where it turns into the next one's, the next one's
      const sky = document.querySelector('.so-sky'), SK = window.SO_SKY;
      let pan = null;
      if (sky && SK && sky.offsetWidth) {
        const Bs = Math.max(60, Math.round(0.6 * (WW + Bp)) - WW), A = document.createElement('canvas'), B = document.createElement('canvas');
        SK.paint(A, WW, SO_TK); SK.paint(B, WW, next.theme);
        const A0 = document.createElement('canvas'), B0 = document.createElement('canvas'); SK.paint(A0, WW, SO_TK, true); SK.paint(B0, WW, next.theme, true);
        pan = document.createElement('canvas'); pan.width = 2 * WW + Bs; pan.height = SK.H;
        const pg = pan.getContext('2d'); pg.drawImage(A, 0, 0); pg.drawImage(B, WW + Bs, 0);
        const ad = A0.getContext('2d').getImageData(0, 0, WW, SK.H).data, bd = B0.getContext('2d').getImageData(0, 0, WW, SK.H).data, md = pg.getImageData(WW, 0, Bs, SK.H);
        for (let y = 0; y < SK.H; y++) for (let i = 0; i < Bs; i++) {
          let t = (i + 0.5) / Bs; t = t * t * (3 - 2 * t);
          const sa = (y * WW + WW - 1 - i) * 4, sb = (y * WW + Bs - 1 - i) * 4, di = (y * Bs + i) * 4;
          for (let k = 0; k < 4; k++) md.data[di + k] = Math.round(ad[sa + k] + (bd[sb + k] - ad[sa + k]) * t);
        }
        pg.putImageData(md, WW, 0);
        const ks = sky.offsetWidth / WW;
        pan.style.cssText = 'position:absolute; left:' + sky.offsetLeft + 'px; top:' + sky.offsetTop + 'px; height:' + sky.offsetHeight + 'px; width:' + (pan.width * ks) + 'px; image-rendering:pixelated; z-index:1; pointer-events:none; will-change:transform;';
        sky.parentNode.appendChild(pan);
        pan.dataset.k = (ks * (WW + Bs) / (WW + Bp)).toString();
      }
      const tap = document.createElement('div'); tap.className = 'so-trip';
      tap.style.cssText = 'left:' + wrap.offsetLeft + 'px; top:' + wrap.offsetTop + 'px; width:' + wrap.clientWidth + 'px; height:' + Math.round(Hp * S) + 'px;';
      wrap.parentNode.appendChild(tap);
      const keepOverflow = scr.style.overflow; scr.style.overflow = 'hidden';

      let swapped = false, paused = 0, t0 = 0, raf = 0, skip = false, lastTh = null, done = false;
      const swap = () => {
        swapped = true; const ts = performance.now();
        swapTo(next.id); showPicked(next.id); setBubble('');
        wrap = $('path-wrap'); mount(wrap, -Bp);
        if (street.el) street.el.style.opacity = '0';
        if (street.rideEl) street.rideEl.classList.remove('on');
        document.querySelectorAll('.so-car').forEach(c => { c.style.display = 'none'; });
        paused += performance.now() - ts;
      };
      const draw = (dd) => {
        const p = at(dd), camP = camAt(dd, p.X), cam = Math.round(camP * S);
        if (!swapped && camP > WW + PAD + 4) swap();
        const origin = swapped ? WW + Bp : 0;
        wrap.style.transform = 'translateX(' + (Math.round(origin * S) - cam) + 'px)';
        if (pan) pan.style.transform = 'translateX(' + (-Math.round(camP * +pan.dataset.k)) + 'px)';
        const th = Math.round(p.th * 32 / (2 * Math.PI));
        if (th !== lastTh) { lastTh = th; const g = cc.getContext('2d'); g.clearRect(0, 0, M.W, M.H); g.drawImage(M.sprite(p.th), 0, 0); }
        cc.style.transform = 'translate(' + Math.round((p.X - origin - M.OX * M.K) * S) + 'px, ' + Math.round((p.Y - M.OY * M.K) * S) + 'px)';
      };
      const clean = () => { [R.cv, glow, glow2, cc, tap, pan].forEach(e => e && e.remove()); const w = $('path-wrap'); if (w) { w.style.transform = ''; w.style.overflow = ''; } scr.style.overflow = keepOverflow; };
      const finish = () => {
        if (done) return; done = true; tripDone = null; cancelAnimationFrame(raf);
        if (!swapped) swap();
        clean();
        const car = newCar();
        driveCar(car, STOP, STOP, 1, (f) => f).then(() => resolve(car));
      };
      tripDone = () => { if (done) return; done = true; cancelAnimationFrame(raf); if (!swapped) swapTo(next.id); clean(); };
      tap.addEventListener('click', () => { skip = true; });
      draw(0); if (oldCar) oldCar.remove();
      const frame = (now) => {
        if (done) return;
        if (!t0) t0 = now;
        const t = (now - t0 - paused) / 1000, dd = skip || sea.skip ? L : dist(t);
        draw(dd);
        if (dd >= L) { finish(); return; }
        raf = requestAnimationFrame(frame);
      };
      raf = requestAnimationFrame(frame);
    });
  }

  // ======== TO THE BEACH: A FLOATPLANE ========
  // Alston 2026-12-11: Body language is a beach neighborhood, and getting there is different. The manager drives the
  // rep out on the usual road but pulls up at a lake beside it, where a floatplane is tied up at a dock. The rep walks
  // out to it, it taxis down the lake, lifts off and climbs into the clouds; it comes down out of them over the beach,
  // lands on the water, floats up to the sand and the rep hops out. Leaving the beach, the plane noses in to pick the rep
  // up and flies them off; the clouds part over the next neighborhood and the manager's car drops them off as usual.
  // Tap anywhere to skip, like the ride.
  const PL = { W:120, H:96, OX:60, OY:62, K:1.15 }, TAU = 2 * Math.PI;
  // a high-wing floatplane: white with a red stripe, two floats, a prop that spins (two frames)
  const buildPlane = (prop, shadeOnly) => () => {
    const m = SO_VOX.model(30, 36);
    if (shadeOnly) { m.shade = (x, y) => (x >= 2 && x <= 28 && ((y >= 10 && y <= 13) || (y >= 23 && y <= 26))) || (x >= 4 && x <= 29 && y >= 15.5 && y <= 20.5) || (x >= 15 && x <= 21) || (x >= 3 && x <= 6.5 && y >= 12.5 && y <= 23.5); return m; }
    m.noShadow = true;
    const WHITE = '#f4f2ec', TRIM = '#d9473a', GLASS = '#22303e';
    [10, 23].forEach(y0 => m.solid(2, 28, y0, y0 + 3, 0, (x) => x > 24 ? 2.6 - (x - 24) * 0.4 : 2.6, (x, y, z, f) => z < 0.7 && f !== 'top' ? '#8f989e' : '#e6e4dc'));
    [[11, 11], [19, 11], [11, 24.5], [19, 24.5]].forEach(([x, y]) => m.solid(x, x + 0.5, y, y + 0.5, 2.6, 6.5, () => '#7d848a'));
    m.solid(4, 27, 15.5, 20.5, 5.5, (x) => x < 12 ? 7.5 + (x - 4) * 0.375 : 10.5, (x, y, z, f) => {
      if (f === 'top' && x > 21 && x < 25) return GLASS;
      if (f === 'side' && x > 15 && x < 21 && z > 8 && z < 10.2) return GLASS;
      if (f !== 'top' && z > 6.6 && z < 7.4) return TRIM;
      return WHITE; });
    m.solid(27, 29, 16, 20, 6, 9.5, () => '#c9ccce');
    m.solid(29, 29.5, 17.5, 18.5, 7.2, 8.4, () => '#26262b');
    if (prop) m.solid(29.5, 30, 13.5, 22.5, 7.5, 8.1, () => '#1d1d21'); else m.solid(29.5, 30, 17.7, 18.3, 3.4, 12.2, () => '#1d1d21');
    m.solid(15, 21, 0, 36, 10.5, 11.5, (x, y) => y < 2.5 || y > 33.5 ? TRIM : WHITE);
    m.solid(3, 7, 17.5, 18.5, 10, (x) => 11 + (7 - x) * 1.3, (x, y, z) => z > 14 ? TRIM : WHITE);
    m.solid(3, 6.5, 12.5, 23.5, 9.4, 10, () => WHITE);
    return m;
  };
  const PL_BODY = [buildPlane(0), buildPlane(1)], PL_SHADE = buildPlane(0, true);
  const sea = { skip:false, junk:[] };
  // Alston 2026-12-12: a Skip button pops up on every trip between neighborhoods; it lands the rep at their spot
  // on the new street. (Tapping anywhere on the seaplane ride still skips too.)
  document.head.insertAdjacentHTML('beforeend', `<style>
    .so-skipbtn{ position:absolute; right:14px; z-index:2147483600; display:inline-flex; align-items:center; gap:6px; height:44px; padding:0 14px 0 18px;
      border-radius:22px; cursor:pointer; background:linear-gradient(#24211c, #141311); border:1px solid rgba(218,174,93,.55); color:#fff;
      font:800 14px/1 'Barlow', sans-serif; letter-spacing:.04em; box-shadow:0 8px 24px rgba(0,0,0,.5);
      opacity:0; transform:translateY(10px) scale(.92); transition:opacity .25s ease, transform .3s cubic-bezier(.2,1.4,.4,1); pointer-events:none; }
    .so-skipbtn.on{ opacity:1; transform:none; pointer-events:auto; }
    .so-skipbtn svg{ width:18px; height:18px; color:var(--amber, #daae5d); }
    .so-skipbtn:active{ transform:scale(.96); }
    #phone.so-riding .hb-btn{ display:none !important; }
  </style>`);
  const skipButton = () => {
    const phone = $('phone') || document.body, b = document.createElement('button');
    b.type = 'button'; b.className = 'so-skipbtn';
    b.innerHTML = 'Skip<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l8 7-8 7zM13 5l8 7-8 7z" fill="currentColor"/></svg>';
    b.setAttribute('aria-label', 'Skip the trip');
    const nav = phone.querySelector('.navbar');
    const gap = nav ? Math.max(nav.offsetHeight, Math.round(phone.getBoundingClientRect().bottom - nav.getBoundingClientRect().top)) : 76;
    b.style.bottom = (gap + 14) + 'px';
    b.addEventListener('click', (e) => { e.stopPropagation(); if (sea.skip) return; sea.skip = true; haptic('tap'); b.classList.remove('on'); });
    phone.appendChild(b); phone.classList.add('so-riding');
    const t = setTimeout(() => b.classList.add('on'), 500);
    return { remove: () => { clearTimeout(t); b.remove(); phone.classList.remove('so-riding'); } };
  };
  const tween = (ms, fn) => new Promise(res => {
    if (sea.skip) { fn(1); res(); return; }
    const t0 = performance.now();
    const tick = (now) => { const f = sea.skip ? 1 : Math.max(0, Math.min(1, (now - t0) / ms)); fn(f); if (f < 1) requestAnimationFrame(tick); else res(); };
    requestAnimationFrame(tick);
  });
  // a walk during the ride: the ride's own camera is in charge, so the screen doesn't scroll to follow the rep (it did,
  // on the dock, and the whole view lurched); only the last walk up to the door follows, as it does after any ride
  const skWait = (ms) => new Promise(r => { const t0 = performance.now(); const tk = () => { if (sea.skip || performance.now() - t0 >= ms) r(); else setTimeout(tk, 40); }; tk(); });
  const walkSk = (pts, follow) => new Promise(resolve => {
    const segs = []; let total = 0;
    for (let i = 1; i < pts.length; i++) { const dd = Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y); if (dd > 0) { segs.push({ a:pts[i - 1], b:pts[i], d:dd, t0:total }); total += dd; } }
    if (!segs.length || reduceMotion) { resolve(); return; }
    const speed = Math.max(90, total / 3.2), el = street.el;
    let t0 = 0, last = 0;
    const tick = (now) => {
      if (sea.skip || !document.contains(el)) { resolve(); return; }
      if (!t0) t0 = now;
      const dist = Math.min(total, (now - t0) / 1000 * speed);
      const seg = segs.find(q => dist <= q.t0 + q.d) || segs[segs.length - 1];
      const f = Math.min(1, (dist - seg.t0) / seg.d), dx = seg.b.x - seg.a.x, dy = seg.b.y - seg.a.y;
      const dir = Math.abs(dx) < 0.5 ? (dy > 0 ? 'down' : 'up') : 'side', step = Math.floor(dist / 5) % 4;
      placeMe({ x:seg.a.x + dx * f, y:seg.a.y + dy * f }, `${dir}-${step}`, dir === 'side' && dx < 0);
      if (step !== last && step % 2 === 1) haptic('tap');
      last = step; if (follow && typeof followMe === 'function') followMe(seg.a.y + dy * f);
      if (dist < total) requestAnimationFrame(tick); else resolve();
    };
    requestAnimationFrame(tick);
  });
  const walk = (pts, follow) => { if (sea.skip || !street.el) { if (street.el) placeMe(pts[pts.length - 1], 'down-0', false); return Promise.resolve(); }
    return walkSk(pts, follow); };
  // a drive already under way when Skip is tapped stops being waited on (the car is about to be taken away anyway)
  const drive = (car, a, b, ms, e) => sea.skip ? driveCar(car, b, b, 1, e) : new Promise(r => {
    let over = false; const end = () => { if (!over) { over = true; r(); } };
    driveCar(car, a, b, ms, e).then(end);
    const tk = () => { if (over) return; if (sea.skip) end(); else setTimeout(tk, 40); }; tk(); });
  const sayAt = (X, Y, text, cls, ms) => {
    if (sea.skip) return Promise.resolve();
    const S = street.S, el = document.createElement('div');
    el.className = 'st-yell st-carsay ' + (cls || ''); el.setAttribute('role', 'status'); el.textContent = text;
    el.style.left = Math.round(X * S) + 'px'; el.style.top = Math.round((Y - 40) * S) + 'px'; el.style.zIndex = 2100000;
    $('path-wrap').appendChild(el); requestAnimationFrame(() => el.classList.add('on'));
    return skWait(ms).then(() => { el.classList.remove('on'); setTimeout(() => el.remove(), 300); });
  };

  // the plane, its shadow, and the foam it leaves on the water (a canvas over [wx0, wx0 + ww] of the street's pixels)
  function makePlane(parent, wx0, ww, wh){
    const S = street.S, K = PL.K;
    const mk = () => { const c = document.createElement('canvas'); c.width = PL.W; c.height = PL.H; c.className = 'st-car'; c.setAttribute('aria-hidden', 'true');
      c.style.width = Math.round(PL.W * K * S) + 'px'; c.style.height = Math.round(PL.H * K * S) + 'px'; parent.appendChild(c); return c; };
    const wake = document.createElement('canvas'); wake.width = Math.max(1, Math.round(ww)); wake.height = Math.max(1, Math.round(wh));
    wake.className = 'st-car'; wake.setAttribute('aria-hidden', 'true');
    wake.style.width = Math.round(ww * S) + 'px'; wake.style.height = Math.round(wh * S) + 'px'; wake.style.transform = 'translate(' + Math.round(wx0 * S) + 'px, 0)'; wake.style.zIndex = 6;
    parent.appendChild(wake);
    const shade = mk(), body = mk(), wg = wake.getContext('2d');
    const P = { X:0, Y:0, th:0, h:0, spin:false, water:true, foam:[], frame:0, key:'', sk:-1, pitch:0 };
    body.style.transformOrigin = Math.round(PL.OX * K * S) + 'px ' + Math.round((PL.OY - 8) * K * S) + 'px';
    const foamAt = (X, Y, n, spread) => { for (let i = 0; i < n; i++) P.foam.push({ x:X - wx0, y:Y, t:performance.now(), dx:(Math.random() - 0.5) * spread, dy:(Math.random() - 0.5) * spread * 0.5, life:700 + Math.random() * 600 }); };
    const drawFoam = () => { const now = performance.now(); wg.clearRect(0, 0, wake.width, wake.height);
      P.foam = P.foam.filter(f => now - f.t < f.life);
      P.foam.forEach(f => { const age = (now - f.t) / f.life, r = 1 + Math.round(age * 2);
        wg.fillStyle = 'rgba(246,252,250,' + (0.9 * (1 - age)).toFixed(2) + ')'; wg.fillRect(Math.round(f.x + f.dx * age * 30 - r / 2), Math.round(f.y + f.dy * age * 30), r, 1); }); };
    P.set = (X, Y, th, h) => {
      const step = Math.round((((th % TAU) + TAU) % TAU) / TAU * 32) % 32, sp = P.spin ? (P.frame++ >> 1) & 1 : 0, key = step + '|' + sp;
      if (key !== P.key) { P.key = key; const g = body.getContext('2d'); g.clearRect(0, 0, PL.W, PL.H); g.drawImage(SO_VOX.vox('sea' + sp, PL_BODY[sp], th, PL.W, PL.H, PL.OX, PL.OY), 0, 0); }
      if (step !== P.sk) { P.sk = step; const g = shade.getContext('2d'); g.clearRect(0, 0, PL.W, PL.H); g.drawImage(SO_VOX.vox('seaS', PL_SHADE, th, PL.W, PL.H, PL.OX, PL.OY), 0, 0); }
      const mv = Math.hypot((X - P.X + 2 * (Y - P.Y)) / 2, (2 * (Y - P.Y) - (X - P.X)) / 2);
      if (h < 0.5 && P.h < 0.5) P.pitch *= 0.85;
      else if (mv > 0.05 && mv < 40) { const dh = h - P.h; let tg = Math.atan2(dh, mv) * 180 / Math.PI * 0.75; if (dh < 0 && h < 14) tg = 3 * (1 - h / 14) + tg * h / 14;
        P.pitch += (Math.max(-15, Math.min(17, tg)) - P.pitch) * 0.12; }
      const sx = (Math.cos(th) - Math.sin(th)) / Math.SQRT2;
      body.style.transform = 'translate(' + Math.round((X - PL.OX * K) * S) + 'px, ' + Math.round((Y - h - PL.OY * K) * S) + 'px) rotate(' + (-P.pitch * sx).toFixed(1) + 'deg)';
      shade.style.transform = 'translate(' + Math.round((X - PL.OX * K) * S) + 'px, ' + Math.round((Y - PL.OY * K) * S) + 'px)';
      shade.style.opacity = Math.max(0, 1 - h / 60).toFixed(2);
      const a = X - street.X0, b = 2 * (Y - street.Y0), z = h > 12 || P.air ? 2060000 : objZ((b + a) / 2, (b - a) / 2);
      shade.style.zIndex = z + 1; body.style.zIndex = z + 2;
      if (P.water && h < 1 && Math.hypot(X - P.X, Y - P.Y) > 0.12) {
        const c = Math.cos(th), sn = Math.sin(th);
        [-6.5, 6.5].forEach(ly => { const lx = -13, u = (lx * c - ly * sn) * K, v = (lx * sn + ly * c) * K; foamAt(X + u - v, Y + (u + v) / 2, 1, 0.6); });
      }
      P.X = X; P.Y = Y; P.th = th; P.h = h; drawFoam();
    };
    P.splash = () => foamAt(P.X, P.Y, 36, 2.4);
    P.remove = () => { body.remove(); shade.remove(); wake.remove(); };
    P.rect = () => body.getBoundingClientRect();
    P.hide = () => { body.style.visibility = 'hidden'; shade.style.visibility = 'hidden'; };
    P.show = () => { body.style.visibility = ''; shade.style.visibility = ''; };
    return P;
  }

  // ---- the flight (Alston 2026-12-11): the camera follows the plane the whole way, the way it follows the car. It takes
  // off and climbs, the camera rising with it, until the neighborhood has dropped away below and there's nothing but sky
  // and now and then a cloud; coming down, the camera sinks with it and the new neighborhood rises into view. One plane,
  // one size, start to finish. The streets are swapped while only sky is on screen.
  document.head.insertAdjacentHTML('beforeend', `<style>
    .so-skip{ position:fixed; inset:0; z-index:2147483500; cursor:pointer; }
  </style>`);
  const lerp = (a, b, e) => a + (b - a) * e;
  const smooth = (f) => { f = Math.max(0, Math.min(1, f)); return f * f * (3 - 2 * f); };
  const angTo = (a, b) => { let d = (b - a) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return d; };
  const RIGHT = -Math.PI / 4;           // heading straight across the screen, left to right
  const hs = (x, y) => { let h = (Math.imul(x, 374761393) + Math.imul(y, 668265263)) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return (h ^ (h >>> 16)) >>> 0; };
  // a cloud: lumpy, lit from above, in the light of wherever it is (sunset pinks over the beach)
  const PUFF = { beach:['#ffeadf', '#f7c7b4', '#dc9fa2'], day:['#fbfdff', '#e1edf6', '#c3d9ea'] };
  const puff = (w, h, seed, pal) => {
    const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'), n = 3 + Math.round(w / 16);
    for (let i = 0; i < n; i++) { const q = hs(seed, i * 977), cx = 6 + (w - 12) * (i + 0.5) / n + (q % 5) - 2, r = Math.min(h * 0.5 - 1, 5 + q % Math.max(3, Math.round(h * 0.35))), cy = h - r - 1;
      for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) { if (x * x + y * y > r * r) continue; const lt = (cy + y - (h - 2 * r)) / (2 * r);
        g.fillStyle = lt > 0.78 ? pal[2] : lt > 0.5 ? pal[1] : pal[0]; g.fillRect(Math.round(cx + x), Math.round(cy + y), 1, 1); } }
    return c;
  };
  // the open sky over the streets: a backdrop above the ground that grows as the camera rises (this neighborhood's sky,
  // fading to the next's once up high), and the clouds, in the street's own coordinates. Nothing of it ever covers
  // the page above the street
  function skyScene(kA, kB){
    const S = street.S, WW = street.WW, skyEl = document.querySelector('.so-sky');
    const band = skyEl ? Math.max(0, $('path-wrap').offsetTop - skyEl.offsetTop) : 60;
    const rowsOf = (k) => { try { const c = document.createElement('canvas'); SO_SKY.paint(c, WW, k); const g = c.getContext('2d');
        return [1, Math.floor(c.height * 0.25)].map(y => { const d = g.getImageData(40, y, 1, 1).data; return [d[0], d[1], d[2]]; }); }
      catch (e) { return k === 'beach' ? [[42, 35, 80], [165, 96, 122]] : [[60, 80, 130], [93, 113, 144]]; } };
    const backdrop = (k) => { const [t, mid] = rowsOf(k), el = document.createElement('div');
      el.style.cssText = 'position:absolute; pointer-events:none; z-index:0; background:linear-gradient(to top, rgb(' + t + ') 0px, rgb(' + mid + ') ' + Math.round(110 * S) + 'px, rgb(' + mid.map(v => Math.round(v * 0.9)) + ') ' + Math.round(130 * S) + 'px);';
      return el; };
    const A = backdrop(kA), B = backdrop(kB); B.style.opacity = '0';
    const sc = { off:0, w:null, clouds:[] };
    const place = (o) => { o.c.style.transform = 'translate(' + Math.round((o.x - sc.off) * S) + 'px, ' + Math.round(o.y * S) + 'px)'; };
    // a scattering of clouds between x0 and x1 (the current frame's coordinates), heights y0 to y1 above the ground
    sc.add = (x0, x1, y0, y1, seed, k) => {
      for (let i = 0, x = x0; x < x1; i++) { const h = hs(seed + i * 31, 911), w = 40 + h % 50, ch = 14 + (h >>> 6) % 12, kk = 1.4 + ((h >>> 11) % 9) / 10, front = i % 4 === 2;
        const c = puff(w, ch, seed * 7 + i * 17, PUFF[k] || PUFF.day);
        c.style.cssText = 'position:absolute; left:0; top:0; image-rendering:pixelated; pointer-events:none; width:' + Math.round(w * kk * S) + 'px; height:' + Math.round(ch * kk * S) + 'px; z-index:' + (front ? 2070000 : 2040000) + '; opacity:' + (front ? 0.88 : 1) + ';';
        const o = { c, x:x + sc.off, y:y0 + (((h >>> 15) % 1000) / 1000) * (y1 - y0) }; sc.clouds.push(o); sea.junk.push(c);
        if (sc.w) { place(o); sc.w.appendChild(c); }
        x += 110 + (h >>> 20) % 140; }
    };
    sc.mount = (w, off) => { sc.w = w; sc.off = off;
      [A, B].forEach(b => { b.style.left = Math.round(-6000 * S) + 'px'; b.style.width = Math.round(12000 * S) + 'px'; w.appendChild(b); });
      sc.clouds.forEach(o => { place(o); w.appendChild(o.c); }); };
    sc.update = (cy) => { const hgt = Math.round(cy * S + band + 2);
      [A, B].forEach(b => { b.style.top = (-hgt) + 'px'; b.style.height = hgt + 'px'; });
      sc.clouds.forEach(o => { const cut = Math.max(0, -band - (o.y + cy) * S); o.c.style.clipPath = cut > 0 ? 'inset(' + Math.ceil(cut) + 'px 0 0 0)' : ''; }); };
    sc.shiftY = (dy) => { sc.clouds.forEach(o => { o.y += dy; }); };
    sc.fade = (o) => { B.style.opacity = o.toFixed(3); };
    sc.remove = () => { A.remove(); B.remove(); };
    sea.junk.push(sc);
    return sc;
  }
  // the camera: (c, cy) pans the street sideways and lifts it down as the plane climbs. The horizon over the street is
  // far away, so it doesn't pan: a copy of it rides down with the ground, inside the street (so it's always behind the
  // plane), this neighborhood's until the swap and the next one's after, swapped only while it's far below the screen.
  // The open sky above fades from this neighborhood's colors into the next's, but only while the ground is out of sight
  function camRig(kA, kB, D){
    const S = street.S, WW = street.WW, rig = { cam:0, cy:0, off:0, strip:null, sky:null, yc:0, after:false, pk:D.H * 0.9 };
    const sky = document.querySelector('.so-sky'), SK = window.SO_SKY, w0 = $('path-wrap');
    let sl = 0;
    if (sky && SK && sky.offsetWidth && w0) {
      const c = document.createElement('canvas'); SK.paint(c, WW, kA);
      sl = sky.offsetLeft - w0.offsetLeft;
      c.style.cssText = 'position:absolute; left:' + sl + 'px; top:' + (sky.offsetTop - w0.offsetTop) + 'px; width:' + sky.offsetWidth + 'px; height:' + sky.offsetHeight + 'px; image-rendering:pixelated; z-index:1; pointer-events:none;';
      w0.appendChild(c); sea.junk.push(c); rig.strip = c;
    }
    rig.toNext = (w) => { rig.o0 = 0.5 * smooth((rig.cy - D.vis) / Math.max(1, rig.pk - D.vis)); rig.after = true; rig.pk = Math.max(D.vis + 1, rig.cy); if (rig.strip) { SK.paint(rig.strip, WW, kB); w.appendChild(rig.strip); } };
    rig.glide = (c, X, h, ramp, cy) => rig.set(keepIn(rig.cam + Math.max(-4, Math.min(4, (c - rig.cam) * 0.08)), X, h, ramp), cy);
    rig.set = (c, cy) => { cy = Math.max(0, cy || 0); rig.cam = c; rig.cy = cy; const w = $('path-wrap');
      if (w) w.style.transform = 'translate(' + (-Math.round(c * S)) + 'px, ' + Math.round(cy * S) + 'px)';
      if (rig.strip) rig.strip.style.left = (sl + Math.round(c * S)) + 'px';
      if (rig.sky) { rig.sky.update(cy); const f = smooth((cy - D.vis) / Math.max(1, rig.pk - D.vis)); rig.sky.fade(rig.after ? 1 - (1 - rig.o0) * f : 0.5 * f); } };
    return rig;
  }
  // a route of {X, Y, h, th} points: its length on the ground, where along it something is and which way it's headed
  const seg = (out, a, b, n) => { for (let i = 1; i <= n; i++) { const f = i / n; out.push({ X:lerp(a.X, b.X, f), Y:lerp(a.Y, b.Y, f), h:lerp(a.h, b.h, f), th:a.th + angTo(a.th, b.th) * f }); } };
  const route = (pts) => {
    const cum = [0];
    for (let i = 1; i < pts.length; i++) { const dx = pts[i].X - pts[i - 1].X, dy = pts[i].Y - pts[i - 1].Y; cum.push(cum[i - 1] + Math.hypot((dx + 2 * dy) / 2, (2 * dy - dx) / 2)); }
    const L = cum[cum.length - 1];
    const idx = (dd) => { let lo = 0, hi = cum.length - 1; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (cum[m] <= dd) lo = m; else hi = m; }
      return [lo, hi, cum[hi] > cum[lo] ? Math.max(0, Math.min(1, (dd - cum[lo]) / (cum[hi] - cum[lo]))) : 0]; };
    const at = (dd) => { dd = Math.max(0, Math.min(L, dd)); const [lo, hi, f] = idx(dd), a = pts[lo], b = pts[hi];
      let cx = 0, cy = 0; for (let k = -2; k <= 2; k++) { const [l2, h2, f2] = idx(Math.max(0, Math.min(L, dd + k * 8))), t = f2 < 0.5 ? pts[l2].th : pts[h2].th; cx += Math.cos(t); cy += Math.sin(t); }
      return { X:lerp(a.X, b.X, f), Y:lerp(a.Y, b.Y, f), h:lerp(a.h, b.h, f), th:Math.atan2(cy, cx) }; };
    return { L, at, cum, pts };
  };
  // along a route: o.a seconds speeding up from a stop, o.d seconds slowing to one, cruising at o.v between
  const runRoute = (rt, o, onFrame) => {
    const L = rt.L, TA = o.a || 0, TD = o.d || 0; let v = o.v || 175;
    if (v * (TA + TD) / 2 > L) v = 2 * L / (TA + TD);
    const La = v * TA / 2, Ld = v * TD / 2, Tc = Math.max(0, (L - La - Ld) / v), T = TA + Tc + TD;
    const dist = (t) => t <= 0 ? 0 : t < TA ? v * t * t / (2 * TA) : t < TA + Tc || !TD ? Math.min(L, La + v * (t - TA)) : L - v * Math.pow(Math.max(0, T - t), 2) / (2 * TD);
    return tween(T * 1000, f => { const dd = Math.min(L, dist(f * T)); onFrame(rt.at(dd), L ? dd / L : 1); });
  };

  // ---- on the beach: the plane lands along the shore and noses in to the sand just short of the first walk ----
  const WLs = window.SO_BEACH ? SO_BEACH.WL + 12 : 0, LANE = -(ROAD_HALF + 16) + WLs, NOSE = -(15 * PL.K + 8) + WLs, SP = STOP - 35;
  const wpt = (sv, off) => { const pp = SO_ROAD.roadAt(sv, off, SO_ROAD.geo()), q = isoPt(pp.u, pp.v); return { X:q.x, Y:q.y, th:pp.th }; };
  const shore = () => { const w = wpt(SP, WLs - 1); return { x:w.X, y:w.Y }; };
  const beachPlane = () => makePlane($('path-wrap'), 0, street.WW, Math.min(street.ground ? street.ground.height : 400, 400));
  const sayPlane = (P, text, cls, ms) => sayAt(Math.max(80, Math.min(street.WW - 80, P.X)), P.Y, text, cls, ms);
  // from the lane, a quarter turn to nose in to the sand
  const noseIn = (P, dir) => tween(1300, f => { const e = smooth(f), w = wpt(SP, LANE + (NOSE - LANE) * e), t0 = w.th + dir, t1 = w.th + Math.PI / 2;
    P.set(w.X, w.Y, t0 + angTo(t0, t1) * e, 0); }).then(() => { P.spin = false; P.set(P.X, P.Y, P.th, 0); });
  // the pickup: in off the water from the right, down the lane, nose in
  async function planeIn(P){
    const E = SO_ROAD.ends(SO_ROAD.geo()), sA = E.b + 110, sT = sA + (SP - sA) * 0.5, dir = Math.PI;
    P.spin = true; let wet = false;
    await tween(3600, f => { const e = 1 - Math.pow(1 - f, 2.2), sv = sA + (SP - sA) * e, w = wpt(sv, LANE), k = (sv - sT) / (sA - sT), h = k > 0 ? 85 * Math.pow(k, 1.4) : 0;
      P.water = h < 1; if (P.water && !wet) { wet = true; P.set(w.X, w.Y, w.th + dir, h); P.splash(); haptic('tap'); }
      P.set(w.X, w.Y, w.th + dir, h); });
    await noseIn(P, dir);
  }
  // after a drop-off: back out and away to the right
  async function planeOut(P, toRight, onHigh){
    const dir = toRight ? 0 : Math.PI; P.spin = true; P.water = true;
    await tween(1300, f => { const e = f * f * (3 - 2 * f), w = wpt(SP, NOSE + (LANE - NOSE) * e), t0 = w.th + Math.PI / 2, t1 = w.th + dir;
      P.set(w.X, w.Y, t0 + (t1 - t0) * e, 0); });
    const E = SO_ROAD.ends(SO_ROAD.geo()), s1 = toRight ? E.b + 140 : E.a - 140, sL = SP + (s1 - SP) * 0.4;
    await tween(3600, f => { const e = f * f, sv = SP + (s1 - SP) * e, w = wpt(sv, LANE), k = (sv - sL) / (s1 - sL), h = k > 0 ? 100 * Math.pow(k, 1.5) : 0;
      P.water = h < 1; P.set(w.X, w.Y, w.th + dir, h);
      if (onHigh && f > 0.6) { const cb = onHigh; onHigh = null; cb(); } });
    if (onHigh) onHigh();
  }
  // how far the camera may pan sideways: past the edge of the ground only once the ground is out of sight below
  // and whatever the ground does, a plane in the air stays wholly on screen
  const keepIn = (c, X, h, ramp) => { const m = ramp ? 78 * smooth(h / 60) : 78; return Math.max(X - street.WW + m, Math.min(X - m, c)); };
  const camClamp = (c, cy, vis, lo, hi) => { const free = cy >= vis ? 1e9 : Math.max(0, cy - 0.85 * vis) * 8; return Math.max(lo - free, Math.min(hi + free, c)); };
  // a climb or a descent: eases into it, holds a steady slope, eases out of it (0..1 of the height over 0..1 of the way)
  const glide = (f, a, b) => { f = Math.max(0, Math.min(1, f)); const A = 1 - a / 2 - b / 2;
    const I = f < a ? f * f / (2 * a) : f < 1 - b ? a / 2 + (f - a) : a / 2 + (1 - b - a) + (b * b - (1 - f) * (1 - f)) / (2 * b); return I / A; };
  const glideAt = (y, a, b) => { let lo = 0, hi = 1; for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; if (glide(m, a, b) < y) lo = m; else hi = m; } return (lo + hi) / 2; };
  // coming down, where the plane sits on screen: from where it was, low on the screen while the ground comes up into
  // view, then wherever it lands
  const descentCam = (D, h0, ycA, ycE, yT) => { const ycM = 0.6 * D.vis, hR = 0.4 * D.vis + yT;
    return { hR, at:(h) => h > hR ? lerp(ycM, ycA, smooth((h - hR) / Math.max(1, h0 - hR))) : lerp(ycE, ycM, smooth(h / hR)) }; };
  // leaving the beach: a quarter turn out toward open water (away from the fisherman), a run, and a long climb up and
  // away to the left, the camera rising with it until there's only sky. The fisherman is far below by the time it
  // passes over him
  const LEFT = 3 * Math.PI / 4;
  async function beachTakeoff(P, rig, D){
    const WW = street.WW; P.spin = true; P.water = true;
    const s0 = wpt(SP, LANE), E1 = { X:s0.X - 110, Y:s0.Y - 150, h:0, th:0 };
    E1.th = Math.atan2(((2 * (E1.Y - s0.Y)) - (E1.X - s0.X)) / 2, ((E1.X - s0.X) + 2 * (E1.Y - s0.Y)) / 2);
    const E2 = { X:E1.X - 1.6 * WW, Y:E1.Y - 70, h:0, th:LEFT };
    await tween(1300, f => { const e = smooth(f), w = wpt(SP, NOSE + (LANE - NOSE) * e), t0 = w.th + Math.PI / 2;
      P.set(w.X, w.Y, t0 + angTo(t0, E1.th) * e, 0); });
    const pts = [{ X:P.X, Y:P.Y, h:0, th:E1.th }]; seg(pts, pts[0], E1, 160); seg(pts, E1, E2, 220);
    const rt = route(pts), dL = 95, yc = Math.min(D.ycr, P.Y);
    pts.forEach((p, i) => { p.h = D.H * glide((rt.cum[i] - dL) / (rt.L - dL), 0.3, 0.25); });
    rig.yc = yc;
    await runRoute(rt, { a:2.2, v:150 }, (q) => { P.water = q.h < 1; P.set(q.X, q.Y, q.th, q.h);
      const cy = Math.max(0, yc - (q.Y - q.h)); rig.glide(camClamp(Math.min(rig.cam, q.X - WW * 0.6), cy, D.vis, 0, 0), q.X, q.h, true, cy); });
  }
  // arriving at the beach: a long, steady glide in from the left, the camera sinking with it as the beach rises into
  // view; it's still high when it passes over the shark fisherman, so never near his rod or line. Down onto the
  // water just off the sand, a short run and nose in. beachStart() is where it has to begin for that
  const beachPath = () => { const lane = []; for (let sv = SP - 160; sv <= SP; sv += 1) { const w = wpt(sv, LANE); lane.push({ X:w.X, Y:w.Y, h:0, th:w.th }); }
    const end = lane[lane.length - 1]; let iT = lane.findIndex(p => p.X >= end.X - 55); if (iT < 0) iT = lane.length - 1; return { lane, end, iT, T:lane[iT] }; };
  const beachStart = (D, h0) => { const { iT, end } = beachPath(), svT = SP - 160 + iT, dc = descentCam(D, h0, 0, 0, end.Y), f = glideAt(1 - dc.hR / h0, 0.18, 0.14);
    let svg = svT; while (svg > svT - 2000 && wpt(svg, LANE).X > 84) svg -= 1;
    const sv0 = (svg - f * svT) / (1 - f), w = wpt(sv0, LANE); return { sv0, svT, X:w.X, Y:w.Y }; };
  async function beachLanding(P, rig, D, B){
    const { end } = beachPath(), pts = [{ X:P.X, Y:P.Y, h:P.h, th:P.th }], q0 = P.th;
    let iD = 0;
    for (let sv = Math.ceil(B.sv0), i = 1; sv <= SP; sv += 1, i++) { const w = wpt(sv, LANE); pts.push({ X:w.X, Y:w.Y, h:0, th:q0 + angTo(q0, w.th) * smooth(Math.min(1, i / 60)) }); if (sv <= B.svT) iD = pts.length - 1; }
    const rt = route(pts), dT = rt.cum[iD], h0 = P.h;
    pts.forEach((p, i) => { p.h = h0 * (1 - glide(rt.cum[i] / dT, 0.18, 0.14)); });
    const cam = descentCam(D, h0, rig.yc, Math.min(D.ycr, end.Y), end.Y), a0 = P.X - rig.cam, sx = 0.12 * street.WW;
    let wet = false;
    await runRoute(rt, { v:150, d:2.6 }, (q, k) => { P.water = q.h < 1; P.set(q.X, q.Y, q.th, q.h);
      if (P.water && !wet) { wet = true; P.splash(); haptic('tap'); }
      const cy = Math.max(0, cam.at(q.h) - (q.Y - q.h)); rig.glide(camClamp(q.X - lerp(a0, sx, smooth(Math.min(1, k * 3))), cy, D.vis, 0, 0), q.X, q.h, true, cy); });
    rig.set(0, 0);
    await noseIn(P, 0);
  }
  // arriving by lake (from the beach, still headed left): a long glide down along the lake from the right, touchdown,
  // a run up to the dock. The lake strip is to the right of the next street
  const lakeLine = (LK, xy, D) => { const WW = street.WW, bP = LK.bEnd + 8, aTD = LK.Ra * 0.5, aS = aTD + 2.1 * WW, aE = LK.aD + 2;
    return { bP, aTD, aS, aE, x0:xy(aS, bP).x, y0:xy(aS, bP).y }; };
  async function lakeLanding(P, rig, LK, xy, D, hiC){
    const WW = street.WW, Ln = lakeLine(LK, xy, D), TH = LK.th + Math.PI, pts = [], q0 = { X:P.X, Y:P.Y, th:P.th };
    const y0 = xy(Ln.aS, Ln.bP).y, span = Ln.aS - Ln.aTD;
    for (let a = Ln.aS, i = 0; a >= Ln.aE; a -= 1, i++) { const q = xy(a, Ln.bP);
      pts.push({ X:q.x, Y:q.y, h:0, th:q0.th + angTo(q0.th, TH) * smooth(Math.min(1, i / 60)) }); }
    const rt = route(pts), iT = Math.round(span), dT = rt.cum[Math.min(pts.length - 1, iT)], h0 = P.h;
    pts.forEach((p, i) => { p.h = h0 * (1 - glide(rt.cum[i] / dT, 0.18, 0.14)); });
    const tY = pts[Math.min(pts.length - 1, iT)].Y, cam = descentCam(D, h0, rig.yc, D.ycr, tY), a0 = P.X - rig.cam, sx = 0.6 * WW;
    let wet = false;
    await runRoute(rt, { v:150, d:2.8 }, (q, k) => { P.water = q.h < 1; P.set(q.X, q.Y, q.th, q.h);
      if (P.water && !wet) { wet = true; P.splash(); haptic('tap'); }
      const cy = Math.max(0, cam.at(q.h) - (q.Y - q.h)); rig.glide(camClamp(q.X - lerp(a0, sx, smooth(Math.min(1, k * 3))), cy, D.vis, 0, hiC), q.X, q.h, false, cy); });
    P.spin = false; P.set(P.X, P.Y, P.th, 0);
  }

  // ---- out of town: the road to the lake, the dock, the takeoff and the climb out over the clouds ----
  async function lakeLeg(oldCar, rig, D){
    const S = street.S, WW = street.WW, M = SO_ROAD.mgr, G = SO_ROAD.geo(), wrap = $('path-wrap'), Bp = D.Bp, Hp = D.Hp;
    const R = SO_ROAD.trip(Bp, Hp, D.yMax, SO_TK, SO_TK, street.Y0, { lake:{ at:0.3, dock:-0.72 } }), PAD = R.pad, LK = R.lake;
    const cp = [];
    for (let sv = STOP; sv < R.sE; sv += 0.5) { const pp = SO_ROAD.roadAt(sv, ROAD_HALF / 2, G), q = isoPt(pp.u, pp.v); cp.push({ X:q.x, Y:q.y, h:0, th:pp.th }); }
    const iD = Math.min(R.path.length - 1, Math.round(LK.svD * 2));
    for (let i = 0; i <= iD; i++) { const pp = R.path[i]; cp.push({ X:WW + pp.x, Y:pp.y, h:0, th:pp.th }); }
    const crt = route(cp);
    R.cv.style.cssText = 'position:absolute; top:0; left:' + ((WW - PAD) * S) + 'px; image-rendering:pixelated; z-index:1; pointer-events:none; width:' + ((Bp + 2 * PAD) * S) + 'px; height:' + (Hp * S) + 'px;';
    const cc = document.createElement('canvas'); cc.width = M.W; cc.height = M.H; cc.className = 'st-car'; cc.setAttribute('aria-hidden', 'true');
    cc.style.width = Math.round(M.W * M.K * S) + 'px'; cc.style.height = Math.round(M.H * M.K * S) + 'px';
    wrap.append(R.cv, cc); sea.junk.push(R.cv, cc);
    if (oldCar) oldCar.remove();
    const xy = (a, b) => { const q = LK.toXY(a, b); return { x:WW + q.x, y:q.y }; };
    const P = makePlane(wrap, WW - PAD, Bp + 2 * PAD, Hp); sea.junk.push({ remove:P.remove });
    const bP = LK.bEnd + 8, a0 = LK.aD + 2, m0 = xy(a0, bP);
    P.set(m0.x, m0.y, LK.th, 0);
    $('screen').style.overflow = 'hidden';
    let lastTh = null;
    const drawCar = (q) => { const th = Math.round(q.th * 32 / TAU); if (th !== lastTh) { lastTh = th; const g = cc.getContext('2d'); g.clearRect(0, 0, M.W, M.H); g.drawImage(M.sprite(q.th), 0, 0); }
      cc.style.transform = 'translate(' + Math.round((q.X - M.OX * M.K) * S) + 'px, ' + Math.round((q.Y - M.OY * M.K) * S) + 'px)';
      const a = q.X - street.X0, b = 2 * (q.Y - street.Y0); cc.style.zIndex = objZ((b + a) / 2, (b - a) / 2) + 2; };
    drawCar(crt.at(0));
    await runRoute(crt, { a:1.0, d:1.5, v:150 }, (q) => { rig.set(rig.cam + Math.min(4, (Math.max(rig.cam, q.X - WW * 0.4) - rig.cam) * 0.08)); drawCar(q); });
    const pD = crt.at(crt.L);
    haptic('tap');
    await sayAt(pD.X, pD.Y, 'Change of plans. We’re flying.', '', 1800);
    // out of the car, down the dock and into the plane
    const start = xy(LK.aD, LK.b0 + ROAD_HALF / 2 + 9), base = xy(LK.aD, LK.b0 + ROAD_HALF + 3), end = xy(LK.aD, LK.bEnd - 1), hop = xy(a0, LK.bEnd + 3);
    street.el.style.opacity = ''; placeMe(start, 'down-0', false); haptic('tap');
    await walk([start, base, end, hop]);
    street.el.style.opacity = '0'; haptic('tap');
    await skWait(300);
    // down the lake, up, and on up into the sky, the camera keeping up
    P.spin = true;
    const fp = [];
    for (let a = a0; a <= LK.Ra * 1.05; a += 1) { const q = xy(a, bP); fp.push({ X:q.x, Y:q.y, h:0, th:LK.th }); }
    const last = fp[fp.length - 1];
    seg(fp, last, { X:last.X + 1.8 * WW, Y:last.Y - 80, h:0, th:RIGHT }, 240);
    const rt = route(fp), iL = Math.max(0, Math.min(fp.length - 1, Math.round(LK.Ra * 0.15 - a0))), dL = rt.cum[iL];
    fp.forEach((p, i) => { p.h = D.H * glide((rt.cum[i] - dL) / (rt.L - dL), 0.3, 0.25); });
    const yc = Math.min(D.ycr, fp[0].Y), hiX = WW + Bp - WW; rig.yc = yc;
    await runRoute(rt, { a:3, v:150 }, (q) => { P.water = q.h < 1; P.set(q.X, q.Y, q.th, q.h);
      const cy = Math.max(0, yc - (q.Y - q.h)); rig.glide(camClamp(Math.max(rig.cam, q.X - WW * 0.4), cy, D.vis, 0, hiX), q.X, q.h, false, cy); });
    cc.remove();
    return P;
  }

  async function seaRide(next){
    const id = next.id, fromBeach = SO_TK === 'beach', scr = $('screen'), keepOverflow = scr.style.overflow;
    riding = true; dropoffRunning = true; street.busy = true; setBubble(''); showPicked(id); sea.skip = false;
    document.querySelectorAll('.so-car').forEach(c => { c.style.display = 'none'; });
    const skipper = document.createElement('div'); skipper.className = 'so-skip'; skipper.setAttribute('role', 'button'); skipper.setAttribute('aria-label', 'Skip the ride');
    skipper.addEventListener('click', () => { sea.skip = true; }); document.body.appendChild(skipper); const skipBtn = skipButton();
    let car = null, P = null;
    try {
      // the ride gets the whole screen: scroll the progress card and the course tabs away, the sky at the top
      const skyEl = document.querySelector('.so-sky'), T0 = Math.max(0, Math.min(scr.scrollHeight - scr.clientHeight, skyEl ? skyEl.offsetTop : $('path-wrap').offsetTop));
      scr.scrollTo({ top:T0, behavior:'smooth' });
      if (street.rideEl) street.rideEl.classList.remove('on');
      const out = curb(), from = street.stops[street.at];
      const back = [from ? from.stand : out]; for (let k = Math.max(0, street.at); k >= 0; k--) back.push(isoPt(street.verts[k].u, street.verts[k].v)); back.push(out);
      const S = street.S, WW = street.WW, wrap0 = $('path-wrap');
      wrap0.style.overflow = 'visible';
      // the world: this street (and the lake strip), the sky above, the next street (and its lake strip)
      const vis = Math.ceil((scr.clientHeight - wrap0.offsetTop + T0) / S);
      const Hp = Math.max(240, Math.min(street.ground ? street.ground.height : 600, vis + 12)), Bp = Math.round(WW * 4.6), Gc = Math.round(WW * 1.3);
      const D = { Bp, Hp, vis, H:vis + 300, yMax:Math.max(120, vis - 30), ycr:Math.round(Math.max(70, vis * 0.3)) };
      let rig, sky;
      const dir = fromBeach ? -1 : 1;     // leaving the beach the whole trip runs right to left
      const goUp = () => { rig = camRig(SO_TK, next.theme, D); sky = skyScene(SO_TK, next.theme); rig.sky = sky; sky.mount($('path-wrap'), 0); };
      if (!fromBeach) {
        // the manager picks them up as usual, then heads for the lake
        car = newCar();
        await Promise.all([walk(back), skWait(450).then(() => drive(car, -300, STOP, 2300, easeOut))]);
        placeMe(out, 'side-0', true); haptic('wrong');
        if (!sea.skip) await say('GET IN ROOKIE!', 'so-getin', 1700);
        const G = SO_ROAD.geo(), door = SO_ROAD.roadAt(STOP + 4, ROAD_HALF / 2 + 5, G);
        await walk([out, isoPt(door.u, door.v)]);
        street.el.style.opacity = '0'; haptic('tap');
        await skWait(350);
        goUp(); sky.add(WW * 0.5, WW * 6, -D.H - 260, -90, 11, SO_TK);
        P = await lakeLeg(car, rig, D); car = null;
      } else {
        // the plane comes in off the water for them, then takes off to the right
        P = beachPlane(); sea.junk.push({ remove:P.remove });
        await Promise.all([walk(back), planeIn(P)]);
        placeMe(out, 'side-0', true); haptic('wrong');
        await sayPlane(P, 'GET IN ROOKIE!', 'so-getin', 1700);
        await walk([out, shore()]);
        street.el.style.opacity = '0'; haptic('tap');
        scr.style.overflow = 'hidden';
        goUp(); sky.add(-WW * 5, WW * 0.6, -D.H - 260, -90, 23, SO_TK);
        await beachTakeoff(P, rig, D);
      }
      // up in the sky, with nothing but sky on screen: the next neighborhood takes this one's place below
      const q = { X:P.X, Y:P.Y, th:P.th, h:P.h }; P.remove(); P = null;
      swapTo(id); showPicked(id); setBubble('');
      const w2 = $('path-wrap'); w2.style.overflow = 'visible';
      if (street.el) street.el.style.opacity = '0';
      if (street.rideEl) street.rideEl.classList.remove('on');
      document.querySelectorAll('.so-car').forEach(c => { c.style.display = 'none'; });
      const target = street.at;
      const toDoor = (p0) => { const pts = [p0]; for (let k = 0; k <= target; k++) pts.push(isoPt(street.verts[k].u, street.verts[k].v)); if (street.stops[target]) pts.push(street.stops[target].stand); return pts; };
      // the lake strip into the next neighborhood, if that's how they're landing
      let LR = null, LK = null, xy = null;
      if (next.theme !== 'beach') {
        LR = SO_ROAD.trip(Bp, Hp, D.yMax, next.theme, next.theme, street.Y0, { lake:{ at:0.3, dock:-0.72 } }); LK = LR.lake;
        xy = (a, b) => { const p = LK.toXY(a, b); return { x:WW + p.x, y:p.y }; };
      }
      const Ln = LK ? lakeLine(LK, xy, D) : null, B = LK ? null : beachStart(D, q.h);
      const xStart = LK ? Ln.x0 : B.X, yStart = LK ? Ln.y0 : B.Y, shift = q.X - xStart, dy = yStart - q.Y;
      const sY = dy > 0 ? Math.min(dy, Math.max(0, rig.cy - D.vis - 140)) : dy, hStart = q.h + dy - sY;
      rig.off += shift; rig.toNext(w2); sky.shiftY(sY); sky.mount(w2, rig.off); rig.pk = Math.max(D.vis + 1, rig.cy - sY);
      if (LK) sky.add(WW * 0.4, xStart + WW * 0.8, -D.H - 260, -90, 37, next.theme); else sky.add(xStart - WW * 0.8, WW * 0.6, -D.H - 260, -90, 37, next.theme);
      rig.set(rig.cam - shift, rig.cy - sY);
      if (next.theme === 'beach') {
        P = beachPlane(); P.spin = true; P.set(xStart, yStart, q.th, hStart);
        await beachLanding(P, rig, D, B);
        const sh = shore(), out2 = curb();
        street.el.style.opacity = ''; placeMe(sh, 'down-0', false); haptic('tap');
        await walk([sh, out2]);
        await sayPlane(P, 'Go get ’em.', '', 1500);
        await Promise.all([planeOut(P, true), walk(toDoor(out2), true)]);
        P.remove(); P = null;
      } else {
        // down onto a lake past the far end of the street, where the manager's car is waiting at the dock, pointed in
        const M = SO_ROAD.mgr, G = SO_ROAD.geo(), R = LR, PAD = R.pad;
        R.cv.style.cssText = 'position:absolute; top:0; left:' + ((WW - PAD) * S) + 'px; image-rendering:pixelated; z-index:1; pointer-events:none; width:' + ((Bp + 2 * PAD) * S) + 'px; height:' + (Hp * S) + 'px;';
        w2.appendChild(R.cv); sea.junk.push(R.cv);
        const cc = document.createElement('canvas'); cc.width = M.W; cc.height = M.H; cc.className = 'st-car'; cc.setAttribute('aria-hidden', 'true');
        cc.style.width = Math.round(M.W * M.K * S) + 'px'; cc.style.height = Math.round(M.H * M.K * S) + 'px'; w2.appendChild(cc); sea.junk.push(cc);
        let lastTh = null;
        const drawCar = (p) => { const th = Math.round(p.th * 32 / TAU); if (th !== lastTh) { lastTh = th; const g = cc.getContext('2d'); g.clearRect(0, 0, M.W, M.H); g.drawImage(M.sprite(p.th), 0, 0); }
          cc.style.transform = 'translate(' + Math.round((p.X - M.OX * M.K) * S) + 'px, ' + Math.round((p.Y - M.OY * M.K) * S) + 'px)';
          const a = p.X - street.X0, b = 2 * (p.Y - street.Y0); cc.style.zIndex = objZ((b + a) / 2, (b - a) / 2) + 2; };
        // the car's way in, right to left: back up the lake road from the dock, onto the street, to the curb
        const iD = Math.min(R.path.length - 1, Math.round(LK.svD * 2)), cpts = [];
        for (let i = iD; i >= 0; i--) { const pp = R.path[i]; cpts.push({ X:WW + pp.x, Y:pp.y, h:0, th:pp.th + Math.PI }); }
        for (let sv = R.sE; sv >= STOP; sv -= 0.5) { const pp = SO_ROAD.roadAt(sv, ROAD_HALF / 2, G), qq = isoPt(pp.u, pp.v); cpts.push({ X:qq.x, Y:qq.y, h:0, th:pp.th + Math.PI }); }
        drawCar(cpts[0]);
        P = makePlane(w2, WW - PAD, Bp + 2 * PAD, Hp); sea.junk.push({ remove:P.remove }); P.spin = true; P.set(xStart, yStart, q.th, hStart);
        await lakeLanding(P, rig, LK, xy, D, Bp);
        // out onto the dock, up it to the car
        const a0d = LK.aD + 2, hop = xy(a0d, LK.bEnd + 3), end = xy(LK.aD, LK.bEnd - 1), base = xy(LK.aD, LK.b0 + ROAD_HALF + 3), door = xy(LK.aD, LK.b0 + ROAD_HALF / 2 + 9);
        street.el.style.opacity = ''; placeMe(hop, 'down-0', false); haptic('tap');
        await walk([hop, end, base, door]);
        street.el.style.opacity = '0'; haptic('tap');
        await skWait(300);
        // and the manager drives them the rest of the way in, the camera riding along
        const crt = route(cpts), c0 = cpts[0].X - rig.cam, cE = cpts[cpts.length - 1].X;
        await runRoute(crt, { a:1.0, d:1.5, v:150 }, (p, k) => { drawCar(p); rig.set(Math.max(0, p.X - lerp(c0, cE, smooth(k)))); });
        rig.set(0, 0);
        const out2 = curb();
        street.el.style.opacity = ''; placeMe(out2, 'down-0', false); haptic('tap');
        if (!sea.skip) await say('Go get ’em.', '', 1500);
        // and on out the way it was going
        const E = SO_ROAD.ends(G), opts = [];
        for (let sv = STOP; sv >= E.a - 60; sv -= 0.5) { const pp = SO_ROAD.roadAt(sv, ROAD_HALF / 2, G), qq = isoPt(pp.u, pp.v); opts.push({ X:qq.x, Y:qq.y, h:0, th:pp.th + Math.PI }); }
        await Promise.all([runRoute(route(opts), { a:1.4, v:170 }, (p) => drawCar(p)), walk(toDoor(out2), true)]);
        cc.remove();
      }
    } catch (e) { appReportError('seaplane ride', e); }
    finally {
      skipper.remove(); skipBtn.remove(); if (P) P.remove(); if (car) car.remove();
      sea.junk.forEach(e => e.remove()); sea.junk = [];
      if (soloCourse.id !== id) swapTo(id);
      const w = $('path-wrap'); if (w) { w.style.transform = ''; w.style.overflow = ''; }
      scr.style.overflow = keepOverflow; sea.skip = false;
      // and back up to the progress card, unless that would lose the rep off the bottom of the screen
      try { const r = street.el && document.contains(street.el) ? street.el.getBoundingClientRect() : null, sr = scr.getBoundingClientRect();
        const repAt = r ? r.top - sr.top + scr.scrollTop : 0;
        const first = window.labOnFirstLesson && window.labOnFirstLesson();   // first lesson: all the way up (Duncan 2026-12-17)
        scr.scrollTo({ top:first ? 0 : Math.max(0, Math.min(scr.scrollTop, repAt - scr.clientHeight * 0.55)), behavior:'smooth' }); } catch (e) {}
      riding = false; dropoffRunning = false; street.busy = false; showPicked(null);
      if (street.el && document.contains(street.el) && street.stops[street.at]) {
        street.el.style.opacity = '';
        placeMe(street.stops[street.at].stand, 'down-0', false); parkRide(street.stops[street.at]);
        setBubble(street.at === street.activeIdx ? 'Tap to knock' : '');
      }
    }
  }
});

// ============ THE THIN PROGRESS STRIP ============
// Once the progress card scrolls away, a 48px strip pins to the top: percent, lessons count, the unit bar, and the
// streak with its bubbling beaker. Hidden during trips. Solo and Ace (Alston 2026-12-14).
if (SUBURB) appSafe('progress strip', () => {
  const stats = document.querySelector('#page-courses .stats');
  if (!stats) return;
  { const scr = $('screen'), host = $('screen-wrap') || (scr && scr.parentNode), mini = document.createElement('div');
    if (scr && host) {
      mini.className = 'so-mini'; mini.setAttribute('aria-hidden', 'true');
      mini.innerHTML = '<div class="sm-prog"><div class="sm-top"><b></b><small></small></div><div class="unit-bar"></div></div>'
        + '<div class="sm-streak"><canvas></canvas><div><b></b><small>day streak</small></div></div>';
      // the beaker is copied from the card's own (it bubbles), a few times a second while the strip is out
      const bk = mini.querySelector('canvas'); let bkT = 0;
      const copyBeaker = () => { const src = $('pixel-beaker'); if (!src || !src.width) return;
        if (bk.width !== src.width || bk.height !== src.height) { bk.width = src.width; bk.height = src.height; }
        const g = bk.getContext('2d'); g.clearRect(0, 0, bk.width, bk.height); g.drawImage(src, 0, 0); };
      const beakerLoop = (on) => { clearInterval(bkT); bkT = 0; if (on) { copyBeaker(); bkT = setInterval(copyBeaker, 120); } };
      host.appendChild(mini);
      const fill = () => { const pc = $('overall-pct'), ct = $('overall-count'), ub = $('unit-bar');
        mini.querySelector('.sm-top b').textContent = pc ? pc.textContent : '';
        mini.querySelector('.sm-top small').textContent = ct ? ct.textContent : '';
        const sn = $('streak-num'); mini.querySelector('.sm-streak b').textContent = sn ? sn.textContent : '';
        mini.querySelector('.unit-bar').innerHTML = ub ? ub.innerHTML : ''; };
      const check = () => { const pg = $('page-courses'), riding = $('phone') && $('phone').classList.contains('so-riding');
        const on = !!(pg && pg.classList.contains('visible')) && !riding && stats.getBoundingClientRect().bottom < scr.getBoundingClientRect().top + 2;
        if (on !== mini.classList.contains('on')) { if (on) fill(); beakerLoop(on); }
        mini.classList.toggle('on', on); };
      scr.addEventListener('scroll', check, { passive:true });
      ['overall-pct', 'unit-bar', 'streak-num'].forEach(id => { const el = $(id); if (el) new MutationObserver(() => { if (mini.classList.contains('on')) fill(); }).observe(el, { subtree:true, childList:true, characterData:true, attributes:true }); });
      const pg = $('page-courses'); if (pg) new MutationObserver(check).observe(pg, { attributes:true, attributeFilter:['class'] });
      const ph = $('phone'); if (ph) new MutationObserver(check).observe(ph, { attributes:true, attributeFilter:['class'] });
      check();
    } }
});

// ============ HOME BASE: THE REP'S WAREHOUSE ============
// A button at the bottom right of the Lab opens it: a dark industrial warehouse, a sales bro's man cave. Black
// corrugated ceiling with a honeycomb of LED tube lights, a steel mezzanine, the SLAB logo in neon on the back
// wall, polished concrete that catches every light. A white wedge supercar is parked under the sign (drawn smooth
// and high-res, more real than the pixel room around it). A big TV plays the game (SLAB 89, Video Library 0, 3rd
// quarter) over a leather couch, and there's a pool table under a lamp.
// The rep stands front and center, facing you, beside a rack of black iron pipe hung with clothes. Tap the rack
// and the locker (every option the profile had) opens over it; the rep changes as you tap. For now this is the
// only place to change your look: the profile points here.
// Ace reps have it too (Alston 2026-12-14), the same room and the same locker.
// ---- the HOME and TEAM tiles, painted in the company's colors ----
// Each tile is stored as pixel art with its color taken out: every pixel says whether it is the tile's face or its
// icon and lettering, and how much lighter or darker than the plain face (or icon) it is. The phone paints it on a
// canvas from those numbers (no image to read back, which the iOS web view refused), in whatever colors the brand has.
const HB_TILE_ART = { home:'ABEBARQBEKEMAQAiAQEUARCiACIBAQwiECUMAxANDB4QCgwGEAoMBhAKDAMIAQAfBAMQASQBIKIIAQQBCAEAHAwBFAEQASABMAEsoTABGAEQARQBBAEAGwgBEAEMARwBLAEonywDFAEQARQBAQEAGxQBGAEUASABMAEsAiidJAEoAhgBFAIIAQAYFAIQATABNAMwAywBKJosASQBGAIcAyABFAEMAggBABUQAywBNAMwAywBKJosASgBGAIcBBQBDAIIAQAVDAIQASwBNAMwAyiaLAIoARgCHAQUAQwCCAEAEQEBDAEEARABLAMwATQGMAMolSwBIAEcASABHAEYARwBGAEcARgBHAEYARQBGAEUAQQBAQEEAQAOCAEYAQwBGAE0DDABLAEoLywEKGEsARwBGAMcARgHHAEYAQwBCAEMAQAOBAEQAQwBFAE0DDABLAEolCwBHAEYAhwCGAQcBQwBCAEMAQALAQMUASACJAE0DDACNAEwKywBMAEsBygCLF4gARgBHAMYAxwGFAEQARQBCAEBAgAIEAEUAQwBLAE4ATQDMAE0BzAEOAE8KjgCNAUwAywEMA8sDDAILBAwJiwDMAEgARgBHAIYAxwJIAEQAQgBDAEEAQAHDAEQAQwBKAE0ATACNAEwAjQGMAQ4ATwrOAE0BTAELAIwDywKMAosBjAGLAswBSwYMAMsBCABGAYcCBgBHAEQAQgCAQEABwwBFAEQASgBNAwwAzQuMAYsYyABGAYcBRgDHAIQAQgCBAEAAwEBEAEMAiABJAEgASwBNAwwATgBPAE4ASwBIAEkBCAFJCIgAyQBIGUoASwCKAEYBBwHGAEcARABDAEQAQgBAQMEARADJAIgASwBMAE0DDgBPAIsASABJAEgjyQDIAEoASwCKAEYARwBGAIcBxgBHAEQAQwBEAEMAQEBBAEBAQQBEAEMARABIAEkASABKAEwAzQJMAE8AjgBLAEgFyQIIA4kASBnKAEsAiQBGAQcCRABDAEQAQgBBAQQAQwBEAEgASQBIAEkASgCLAEwATQCMAM0ATgCNAEoASwCJAEglSQBKAIkAygBHAEYARwFFAMQAwwBBAIBAQQBEAEMARABIAMkASACKAEwBjgBPAI0ASAEJAEglSQBIAEkASwDHAEYARwFEAQMARABDAEEBBADIAMkASACKAEwATQBMAM0ATgBPAI0ASAEJAEglCQBIAIkASwDHAEYARwFEAQMARABDAEEBBQBEAIgAyQCIAEkASwCMAE0AzgCNAEwASADJAEglSQCIAEkASgCLAEYAhwBGAQQBAwBEAEMAQQBAQIEARQBEAIgAiQBIAEkASAFNAE4ATwBMAEkAiBNJAMgUCQBHAEYARwBFAEQCQwBBAEBAQQCEAMgAiQBIAEkASAFNAE8AjABJAIgTCQEIE8kAhwBGAEcARQBEAkMAQQBAQIEARADIAIkASABJAEgBTQBPAIwASQCIJ8kAhwBGAEcARQBEAkMAQQCAQEEARADIAIkASABJAEgBTQBPAIwASQCIJ8kAhwBGAEcARQBEAkMAQQCAQEEARADIAIkASAHNAE8AjABIAEkASBWJAEgSCQCHAEYARwBFAEQCQwBBAIBAQQBEAMgAiQBIAc0ATwCMAEgASQBIEokDCBJJAIcARgBHAEUARAJDAEEAgEBBAEQAyACJAEgBzQBPAIwASABJAEgRyQBIAEcASBVJAIcARgBHAEUARAJDAEEAgEBBAEQAyACJAEgBzQBPAIwASABJAEgRyQBHAEYDSBJJAIcARgBHAEUARAJDAEEAgEBBAEQAyACJAEgBiQBNAE8AjABIAEkASBHJAEcARgNIEkkAhwBGAEcARQBEAkMAQQEEAMgAiQBIAYkATQBPAIwASABJAEgRCQEIAEcDSQCIEckAhwBGAEcARQBEAkMAQQCAQEEARADIAIkASAGJAE0ATwCMAEgASQBIEQkARwBGAIwAV8MWwEgARgCHAEkASBEJAIcARgBHAEUARAJDAEEAgEBBAEQAyACJAEgBiQBNAE8AjABIAEkASBDJAIcAhgBSwFjAWcLYwEkARgCIAMkAiAHJAYgNCQCHAEYARwBFAEQCQwBBAIBAQQBEAMgAiQBIAYkATQBPAIwASABJAEgQiQCKAEYAhQBSwFnDGMBIAEUAhwBJAQgBSQRICskAhwBGAEcARQBEAYMARACDAEEBBQBEAIgAiQBIAYkATQBPAIwASABJAEgQhwDMAE4AU8BWwFjAWcBYwtPATQBOAEoARwDIAUkAhwRICokAhwBGAEcARQBEAYMARACDAEEBBQBEAIgAiQBIAYkATQBPAIwASABJAEgQCQBIAEYA1sBYwFnAmMBXwJjC18CNAEUARgCIAUkASABGBAcASABJAEgKCQCHAEYARwBFAEQCQwBBAQQAyACJAEgBiQBNAE8AjABIAEkASA/JAIgARgDWwFjAWcBYwFfAWMBXwljAV8ERwEUARgCJAIgAyQBIAEYARwBGA4cASAqJAIcARgBHAEUARAJDAEEBBADIAIkASAGJAE0ATwCMAEgASQBIEAkASAEWwFjAl8CYwpfBUsBHAMkAyACJAEgARgBHAIgAhwCIAYcARgCHAEkAiAoJAIcARgBHAEUARAJDAEEBBADIAIkASAGJAE0ATwCMAEgASQBID4cARgCKAFfA2MDXwRjAl8CYwNfB1sCUwEcARgBHAEgASQBIAIYA1MBXwksARgBHAIkAiAoJAIcARgBHAEUARAJDAEEBBADIAIkASAGJAE0ATwCMAEgASQBIDwkAiABGAIsAWMBZwJjAV8EYwNfA2MEXwRjA18BVwEcARgCIAEkAiABGANXAWMBZwZjAiwBGAIcASQBICkkAhwBGAEcARQBEAkMAQQEEAMgAiQBIAYkATQBPAIwASABJAEgOiQEHAEYAigBZwJjAl8RYwFfAWMBXwJbARwBGAEUASABJAIgARgDVwFjAWcHYwEsARgCHAEkAiAoJAIcARgBHAEUARAJDAEEBBQBEAIgCSQBNAE8AjABIAEkASA5JAEgARwCGAEwAVcCWwFjBF8CWwFTAk8BJAEoBCQBKAFTAlcBXwFjA18DUwI4ASABGAEcAhgDUwFjCSwBGAIcASQBICkkAhwBGAEcARQBEAkMAQQEFAEQAiAJJAE0ATwCMAEgASQBIDsYAhQBUwFnA2MCXwRXAU8BOAE0ARQCGAMUARwBOAJTAVsBXwVjAl8CJAEUARgFUwFfCSgBGAEcAiQBICkkAhwBGAEcARQBEAkMAQQCAQEEARQBEAIgCSQBNAE8AjABIAEkASA5JAEgARQBGAEUAU8BYwJnAWMDXwNXATgCNAEUARgEFAEcATgCUwFfCiQBFAEYBVMBXwksARgCHAEkASApJAIcARgBHAEUARAJDAEEAgEBBAEUARACIAkkATQBPAIwASABJAEgNyQBHAEgASQCKAEkAVMBYwRfA1sCOAEsATABLAEgAiQDIAEkATADVwFbAl8DYwJfAjABJAEoASQBGAM8AVsJKAEUARgBHAEkASApJAIcARgBHAEUARAJDAEEAgEBBAEUARACIAkkATQBPAIsASABJAEgNiQBHAEYAiQBXwFjA18GVwFPAVMBKAEUAhgBOAYwARQBGAIwAVMBTwFXAV8CYwJfBVcBGAEcARgBNAE4BE8DOAE8ASQBGAIcASQBICokARwBGAEcARQBEAkMAQQCAQEEARQBEAIgCSQBNAE8AiwBIAEkASA2JAEgARgBHAEkAWMBZwJjAV8FWwFXAU8BOAEoARQCHAE4BjABGAEcAjQBPAJXAV8FYwJfAlMBGAEcARgBMAE4ATQBOAckARgCHAEkASAqJAEcARgBHAEUARAJDAEEAgEBBAEUARACIAkkATQBPAIsASABJAEgNCQDHAEYAkABYwFnAWMBXwVbAlMBOAIsARQBGAEcAVMETwFTATABGAIcATQBOAJTAVsBXwZjAlMBGAMwATQCOAckARgCHAEkASAqJAEcARgBHAEUARAJDAEEAgEBBAEUARACIAkkATQBPAIsASABJAEgMyQBHAEYAjABWwJfAWMDXwNbAVcBUwIgARwCKAE0AjgBWwVXAjQBOAE0ASQBHAIsAVMCVwFbAWMBXwJjAV8CVwJTASQBGAIoATgGJAEYAhwBJAEgKiQBHAEYARwBFAEQCQwBBAIBAQQBEAMgCjQBPAIsASABJAEgNBwBGAEUATgBYwFnAWMDXwRXAU8BOAIYARQBGAEoATgCUwFfBlsBUwI4ASABGAIkATgBTwFTAVsBXwRjAl8CWwEkARgBFAEkATgGJAEYAhwBJAEgKiQBHAEYARwBFAEQCQwBBAIBAQQBEAMgCjQBPAIsASABJAEgMCQEFAEYARABSwFjAWcBYwJfBVsBOAMYARQCKAFTA18BYwFfBFsBUwI4ARwBFAIkATgCUwFbAV8EYwJfAyQBFAIoATgGJAEYARwCJAEgKiQBHAEYARwBFAEQCQwBBAIBAQQBEAIUASAKNAE8AiwBIAEkASAvJAEgARwBIAEcATABSwFHAVcBYwNfA1sBVwFbAU8BKAIkASgBLAEoATABVwJbAV8BYwFfA2MBXwFXAywBKAIkAigCVwNfB0sBRwEwASgCLAI4AyQBGAIcASQBICokARwBGAEcARQBEAkMAQQCAQEEARACFAEgCjQBPAIsASABJAEgLyQBIAEYA1sBYwNfBGMBXwFXAU8BVwEwARQDNAE4AlcBWwFfC1sBUwE4ATwBKAEUAhgBOAFPAlcBXwk0ARQBGAEcATgDJAEYAhwBJAEgKiQBHAEYARwBFAEQCQwBBAIBAQQBEAIUASAKNAE8AjABIAEkASAvJAEgARgCHAFbAWcBYwNfA2MBXwFXAVMCMAEUARgCNAE4AlcBXwxbAU8BNAE4ASgBGAIcATgBUwJbAV8JNAEUARwCOAMkARgCHAEkASApJAIcARgBHAEUARAJDAEEAgEBBAEQAhQBIAo0ATwCMAEgASQBICskAiACJAEgARwCIAFfAWcBYwJfBlMBOAIwARgDNAFTAlcBXw1TAU8BUwEsARgBHAEgATQBOAJXAVsCXwVbAV8BTwEcASACNAE4AiQBGAIcASQBICkkAhwBGAEcARQBEAkMAQQCAQEEARACFAEgCjQBPAIwASABJAEgLCQBHAEYAiwBXwJjAV8GWwFTAyQBGAIkATgCUwFXAVsBXxBbAV8BVwE4AjQBHAEYAjABUwFPAVMBXwdbAlcBIAEYARwBGAMcASQBICkkAhwBGAEcARQBEAkMAQQCAQEEARADIAo0ATwCMAEgASQBICskAhwBGAIsAWMBZwJfBlsBTwE4AiQBFAEYASQBPAFTAlsBXwFjAl8NYwFfAlsBUwE4ATQBGAIUASwBOAE0AVMBXwZjA1sBIAEYARwBGAEcARgBHAEkASApJAIcARgBHAEUARAJDAEEAgEBBAEQAyAKNAE8AjABIAEkASAqJAMYARQCQwFjAWcCYwFfAWMBXwNbATwBOAIkARQCIAFTAU8BUwFbAV8CYwFfDmMBXwFbAU8BUwE0ARQDMAE8ATgBUwFfBmMDWwEcARQBGAIcARgBHAEkASApJAIcARgBHAEUARAJDAEEAgEBBAEQAyAKNAE8AjABIAEkASAqHAMsATgBTwFXAWMEXwNXAjgBJAMoASwBKAEwAVcBWwJfAmMEXwxjAV8CVwJTASwBKAEsASQDLAFXA18DYwJfAlMBNAE4ASQBGAIcASQBICkkAhwBGAEcARQBEAYMARACDAEEAgEBBAEQAyAKNAE8AjABIAEkASAqGAIUAVMBYwVfAWMBXwJbAU8BUwE0ARQDLAE4AlcBXwZjBF8MYwJfAlsBUwE4AiABFAIcATwBUwJbAWMDXwYsARgCHAEkASApJAIcARgBHAEUARAGDAEQAgwBBAIBAQQBEAMgCjQBOAIwASABJAEgJyQCIAEYAhQBVwFnAmMBXwJjAV8DWwFTATgBNAEYAhQBLAE8AU8BUwFfBWMFXwxjBFsBUwFPATgBHAEUAhwBOAJTAVsBXwFjAV8HKAEUAhwBJAMgASQBICUkAhwBGAEcARQBEAYMARACDAEEAgEBBAEQAyAKMAE0AiwBIAEkAiAnJAVXAWMDXwNbA1MBMAE0ATABIAEkARwBMAFXAVMBVwFfAWMBXxhbAVcBUwFXASgBHAEgASQBNANXAVsCXwdHASQEIAMkASABJAEgIyQCHAEYARwBFAEQBQwCEAIMAQQEEAMgCiwDJAEgASQCICUcARgCIAFfAWMFXwRTAygBGAIcATgDVwFbAl8CYwFfG1sBUwE4ATwBMAEYARwBGAE0AVMCVwFfB1sCPAEYAyABJAMgIyQCHAEYARwBFAEQBQwCEAIMAQQEEAMgCigBLAIkASABJAEgJSQBIAEYAiABYwFnAmMBXwZTATgCKAEYAhwBOAJTAVcBXwRjAV8cVwE4AVMBMAEYAzQBUwFPAVcBXwlTARgDIAEkASAlJAIcARgBHAEUARAGDAEQAgwBBAQQAyAIJAEgASgBLAIoASABJAEgIiQEIAEcARgBIAFjAWcCYwFfBVsBUwE4AigBFAEYARwBOAFTAlsBYwFfHGMBXwNXAVMBVwE0ARgDNAE4ATwBVwFbAl8DYwFfA1cBGAMgASQDICMkAhwBGAEcARQBEAYMARACDAEEBBADIAooASwCJAEgJCQBHAIYATQBWwNjA18DWwFXAjgBJAEgAigBNAEwATQBVwFbAV8kWwFfAVsBNAIwASQBIAEcASgBUwJXAV8HVwFTAVcBJAEYARwCJAEgIiQCHAEYARwBFAEQCQwBBAIBAQQBEAMgBCQCIAQoASwCJAEgIyQBIAEYAhQBTwFnA2MCXwRbAU8BOAIcARgCLAFTAU8BVwFfJWMBXwJbAVMBOAIcARQCJAE4ATQBTwFbAWMCXwckARgCHAEkASAiJAIcARgBHAEUARAJDAEEAgEBBAEQAyAEJAMgAygBLAIkASAeJAEgAyQDGAEUARABSwFnA18BYwNfAlcBUwI4ARgCFAEoATgBTwFXAV8CYwJfHmMBXwVbAU8BOAIcARQCJAE4AjwBXwRjAV8BYwFfAyABEAEUARgBJAEgIiQCHAEYARwBFAEQCQwBBAIBAQQBEAMgBCQDIAMoASwCJAEgHiQCIAUsATABLAFXAWMDXwJjAV8BWwFXAVMBLAMkAzQBVwNfJ2MBXwFXAlMBKAEkAigBLANXAVsCXwFjBV8BSwEsAiQBHAEgIyQBHAEYARwBFAEQCQwBBAIBAQQBEAMgBiQBIAMoASwCJAEgICQBIAEYA1sBYwFnAWMBXwNjAV8CVwFPATgBLAEUARgBFAE0ATgCVwFbAV8tWwFXATgCLAEUARgCOAFTAU8BWwFfAmMBXwY0ARQBGAIkAyAdJAIcARgBHAEUARAJDAEEBBADIAYkAiACKAEsAiQBIB4kAyABHAEYARwBWwFnAmMCXwVXATgCMAEYARQBGAE0ATgBNAFTAV8vUwFPATgBKAEYAhwBOAJTAVcBXwlLARQBGAIkBCAcJAIcARgBHAEUARAJDAEEBBADIAYkAiACKAEsAiQBIB4kAiADHAEgAV8BZwFjAl8BYwFfAVsBVwFbAVMBOAE0ASwBGAM4AVMCVwFfL1cBTwFTASwBGAEcAjQBOAJXAVsCXwdPARwDJAMgHSQCHAEYARwBFAEQCQwBBAQQAyAGJAIgAigBLAIkASAdJAEcARgCKAFbAV8CYwRfAlsBUwFPAVMBIAEYARwBJAE4ATQBOAFbAV8BWwFfMVsCVwE4AjQBHAEYAjABUwFPAVcBXwdbAVcBUwEcARgCHAEkASAbJAIcARgBHAEUARAJDAEEBBADIAYkAiACKAEsAiQBIB0kARwBGAEUASwBYwFnAmMBXwVbAU8BOAIgARQBGAEoAVMBOAFTAV82VwFTAjgBHAEYAiwBOAE0AVMBXwlXARwBGAIcASQBIBskAhwBGAEcARQBEAkMAQQEEAMgBiQCIAIoASwCJAEgHSQBHAIUASgBYwRfBVsBPAE4AiABFAIkAVMBTwFTAV8BYwFfNFsBUwFPATgBGAIUASwBOAJXAVsBXwdbAVcBHAEYAhwBJAEgGyQCHAEYARwBFAEQCQwBBAQQAyAGJAIgAigBLAIkASAdJAEcARgCKAFXAlsBVwZTASgBJAMoAjABVwJbAV8eYwFfF1sBVwJTASgDJAMwAVcJOAEYAxwBJAEgGyQCHAEYARwBFAEQCQwBBAQQAyAHJAEgAigBLAIkASAdJAEcARgCJAE4ATQCTwQ4ATQCFAMwATgBUwFXAV8hYwFfGlsBUwE4AVMBIAEUAiABPAJPBDgBNAE4ATQBGAMcASQBIBskAhwBGAEcARQBEAkMAQQEEAMkASAJKAEsAiQBIB0kARwBGAIkATgJNAEYAhQBMAE4AU8BVwFfJmMFXwxjAl8DWwFTATgCJAEUAiABPAE4AjwCOAUcARgCHAEkASAcJAEcARgBHAEUARAJDAEEBBADJAEgCSgBLAIkASAEJAIgFyQBHAEYAiQBMAQ0BTABIAEcAjQBUwFPAVsBXyZjBV8MYwJfA1sBUwMoARwCJAE0ATABNAMwAzQBMAEcARgCHAEkASAcJAEcARgBHAEUARAJDAEEBBADJAEgCSgBLAIkASAEJAIgFyQBHAEYARwBGAocATgDVwFbAV8FYwFfAWMCXwJjCl8gYwFfClsCVwE4AjABFAEYBRQBGAYcASQBIBwkARwBGAEcARQBEAkMAQQEEAMkASAJKAEsAiQBIAQkAiAXJAEcARgCHAEYBhwCGAEgATgBUwJbAV8IYwJfOVcBTwE4ATABFAEYBxwBGAQgASQBIBwkARwBGAEcARQBEAkMAQQEEAMkASAJKAEsAiQBIAQkAiAXJAEcARgKHAEYASABUwNbAV8IYwFfFlsBXwJjAV8BYwFfFFsBXwlXAU8BOAEwARQBGAwgASQBIBwkARwBGAEcARQBEAkMAQQEEAMkASAJKAEsAiQBIAQkAiAiHAEYARwBIAFXAVsCXwljAU8BJAEoASQBKAEkECgCIAFTAWMBXwFjAV8DLAEgASQRIAFLAV8DYwFfAlcBTwE4ATABFAEYAiAKJAIgHCQBHAEYARwBFAEQCQwBBAQQAyQBIAkoASwCJAEgBCQCIBokCCABGAIgAVsBXwJjAl8HYwFHARgBHAEYDBQFGAMUAU8BXwJjAV8DHAEUARgRFAEsAV8DYwJfAVcBTwE4ATQBFAEYAiABJAUgAiQDIB0kARwBGAEcARQBEAkMAQQEEAMkASAJKAEsAiQBICckARwBGAIgAV8BYwFfAmMBXwFjAV8GMAEYARwCGBEcAhgBOAFfBVsBIAEYERwBGAEsAV8DYwJfAVcBTwE4ATQBFAEYAhwBICckARwBGAEcARQBEAkMAQQEEAMgByQBIAIoASwCJAEgJyQBHAEYAiABXwFjA18BYwNfBTABFAEYAiQFIAgkASABJAEgARgDOAFfBVsBIAEUARgBHAEgASQFKAQgASQCHAEYAiwBXwZXAU8BOAE0ARQBGAIgASQBICUkAhwBGAEcARQBEAkMAQQEEAMgBiQCIAIoASwCJAEgJyQBHAEYAiABYwFnAmMBXwJjAl8FMAEUARgBHAE4EDQBGAM4AV8GJAEYARQBKAE4BTwBWwFfAlsBUwE4AiABGAEUASwBXwZXAU8BOAEwARQBGAIgASQBICUkAhwBGAEcARQBEAkMAQQEEAMgBiQCIAIoASwCJAEgJyQBHAEYAiABYwFnAmMBXwJjAl8FMAEUARgBHAE4EDQBGAM4AV8GJAEYAiQBOAVPAVsBXwJbATgDIAEYARQBLAFfBlcBTwE4ATQBFAEYAiABJAEgJSQCHAEYARwBFAEQCQwBBAQQAyAGJAIgAigBLAIkASAnJAEcARgCIAFjAWcCYwFfAmMCXwUwARgCHAE0ATgCTwRTAU8FUwM4ARgBHAEYATgBXwYkARgBFAEoATgDTwNbAV8CWwE4AxwBGAEUASwBXwZXAU8BOAE0ARQBGAIgASQBICUkAhwBGAEcARQBEAkMAQQEEAMgBiQCIAIoASwCJAEgJyQBHAEYAiABYwFnAmMBXwJjAl8FMAEYAhwBOANXAV8BWwhfA1cBHAIYATgBXwRjAV8BJAEYAigBOAFPAlcBWwJXAVMDOAMgARgCLAFfBlcBTwE4ATQBGAMgASQBICUkAhwBGAEcARQBEAkMAQQEEAMgBiQCIAIoASwCJAEgJyQBHAEYAiABYwFnAmMBXwJjAl8FMAEYAhwBOANbAV8MWwEcAhgBOAFfBiABGAEUASgBOAFPAVMBWwFfAlcBUwE4BSABGAIsAV8GVwFPATgBNAEYAyABJAEgJSQCHAEYARwBFAEQCQwBBAQQAyAGJAIgAigBLAIkASAnJAEcARgCIAFjAWcCYwFfAmMCXwUwARgCHAE4A1sBYwJfAWMCXwZjAVsBHAIYATgBXwVbASABGAIoAVMBTwFTAVsBXwFbAVMBOAYgARgCLAFfBlcBTwE4ATQBGAMgASQBICUkAhwBGAEcARQBEAkMAQQEEAMgByQBIAIoASwCJAEgJyQBHAEYAiABYwFnAmMBXwkwARgCHAE4Ak8BWwFjAV8CYwJfBGMBXwFjAVsBHAIYATgBXwVbASABGAIoAVcGUwE4BiABGAIsAV8GVwFPATgBNAEUARgCIAEkASAlJAIcARgBHAEUARAJDAEEBBADIAooASwCJAEgJyQBHAEYAiABYwFnAmMBXwkwARgCHAE4Ak8BWwFfA2MDXwZXARgBHAEYATgBXwYgARgBFAEwAV8CWwFTAU8BOAggARgCLAFfBlcBTwE4ATQBGAMgASQBICYkARwBGAEcARQBEAkMAQQEEAMgCigBLAIkASAnJAEcARgCIAFjAWcCYwFfCTABGAIcATgCTwFbAV8DYwJfB1cBGAEcARgBOAFfBiQBGAIwAV8CWwFTATgJIAEYAiwBXwZXAU8BOAE0ARgDIAEkASAmJAEcARgBHAEUARAJDAEEBBADIAooASwCJAEgJyQBHAEYAiABYwFnAmMBXwkwARgCHAE4Ak8BWwFfA2MBXwdjAVsBHAIYATgBXwYkARgCLAFXAlMBOAI0CBwBGAIsAV8GVwFPATgBNAEYAyABJAEgJiQBHAEYARwBFAEQCQwBBAQQAyAKKAEsAiQBICckARwBGAIgAWMBZwJjAV8JMAEYAhwBOAJPAVsBXwNjAV8EYwJfAWMBWwEcAhgBOAFfBiABGAMcARgCHAEYBxQBGAEUARgCLAFfBlcBTwE4ATQBGAMgASQBICYkARwBGAEcARQBEAkMAQQEEAMgCigBLAIkASAnJAEcARgCIAFjAWcCYwFfCTABGAIcATgCUwFbAV8DYwFfA2MBXwFjA1sBHAIYATgBXwNjAV8CJAEYERwBGAEsAV8GVwFPATgBNAEYAyABJAEgJiQBHAEYARwBFAEQCQwBBAQQAyAKKAEsAiQBICckARwBGAIgAWMBZwJjAV8JMAEYAhwBOAJTAVsBXwNjAV8EYwRbARwCGAE4AV8GJAEUARgRFAEsAV8GVwFPATgBNAEYAyABJAEgJiQBHAEYARwBFAEQCQwBBAQQAyAKKAEsAiQBICckARwBGAIgAWMBZwJjAV8JMAEYAhwBOAJTAVsBXwNjAV8BWwEsASgCUwFjAlsBHAIYATgBXwZXAVMRVwFTAVsBYwFfBVcBTwE4ATQBGAMgASQBICYkARwBGAEcARQBEAkMAQQEEAMgCigBLAIkASAnJAEcARgCIAFjAWcCYwFfCTABGAIcATgCUwFbAV8DYwFfAVsBHAEUAkcBYwJbARwCGAE4AV8GZxRjAl8FVwFPATgBNAEYAyABJAEgJiQBHAEYARwBFAEQCQwBBAQQAyAHJAEgAigBLAIkASAnJAEcARgCIAFjAWcCYwFfCTABGAIcATgCUwFbAV8DYwFfAVsBIAEYAkcBXwJbARwCGAE4AV8FYwJnE2MBXwZXAU8BOAE0ARgDIAEkASAlJAIcARgBHAEUARAJDAEEBBADIAYkAiACKAEsAiQBICckARwBGAIgAWMBZwJjAV8JMAEYAhwBOAJTAVsBXwNjAV8BWwEgARgCMAFfAlsBHAIYATgBXwVjB2cDYwFnCGMDXwZXAU8BOAE0ARgBHAEYASABJAIgJCQCHAEYARwBFAEQCQwBBAQQAyAGJAIgAigBLAIkASAnJAEcARgCIAFjAWcCYwFfCTABGAIcATgCUwFbAV8DYwFfAVsBIAEYAjABXwJbARwCGAE4AV8GYwJfC2MDXwFjAl8IVwFPATgBNAEYARwBGAEgASQCICQkAhwBGAEcARQBEAkMAQQEEAMgBiQCIAIoASwCJAEgJyQBHAEYAiABYwFnAmMBXwkwARgCHAE4AlMBWwFfA2MBXwFbASABGAIwAV8CWwEcAhgBOAFfIVcBTwE4ATQBGAEcARgBIAEkAiAkJAIcARgBHAEUARAJDAEEBBADIAYkAiACKAEsAiQBICckARwBGAIgAWMBZwJjAV8JMAEYAhwBOAJPAVsBXwNjAV8BWwEgARgCRwFfAlsBGAM4AV8GYwNfGFcBTwE4ATQBGAEcARgBIAEkASAlJAIcARgBHAEUARAJDAEEBBADIAYkAiACKAEsAiQBICckARwBGAIgAWMBZwJjAV8JMAEYAhwBOAJPAVsBXwNjAV8CVwNbAV8CWwEYAzgBXwZjBF8PYwJfBlcBTwE4ATQBGAEcARgBIAEkASAlJAIcARgBHAEUARAJDAEEBBADIAYkAiACKAEsAiQBICckARwBGAIgAWMBZwJjAV8JMAEYAhwBOAJPAVsBXwNjAV8EYwJfAlcBGAEcARgBOAFfB2MBXxlXAU8BOAE0ARgBHAEYASABJAEgJSQCHAEYARwBFAEQCQwBBAQQAyAHJAEgAigBLAIkASAnJAEcARgCIAFjAWcCYwFfCTABGAIcATgCTwFXAV8IYwJfAlcBGAIUATgBXyFXAU8BOAE0ARgBHAEYASABJAEgJSQCHAEYARwBFAEQCQwBBAQUARACJAEgCSgBLAIkASAnJAEgARgCIAFjAWcCYwFfCGMBMAEYAhwBOAJPAVsBXwNjAl8GYwFXARgCFAE4AV8hVwFPATgBNAEYAyABJAEgJiQBHAEYARwBFAEQCQwBBAQUARACJAEgCSgBLAIkASAnJAEgARgCIAFjAWcCYwFfCGMBMAEYAhwBOAJPAVsBXwNjAl8GYwFbARgBHAEUATgBXyFXAU8BOAE0ARgDIAEkASAmJAEcARgBHAEUARAJDAEEBBQBEAIkASAJKAEsAiQBICckASABGAIgAWMBZwJjAV8JMAEYAhwBOAJPAVsBXwNjAl8GYwFbARgBHAEYATgBXyFXAU8BOAE0ARgDIAEkASAmJAEcARgBHAEYARAJDAEEBBQBEAIkASAJKAEsAiQBICckARwBGAIgAWMBZwJjAV8JMAEYAhwBOAJPAVcBXwNjAl8GYwFbARgBHAEYATgBXwFbA18cWwFXAU8BOAE0ARgDIAEkASAmJAEcARgBHAEYARAJDAEEBBQBEAIkASAJKAEsAiQBICckARwBGAIgAV8BYwFfAVcBTwFTAU8EUwMsARgBHAI4Ak8BVwFfC2MBWwEcAhgBMAFTAU8BUx9PATgCNAEYAyABJAEgJiQBHAEYARwBGAEQBwwBEAEMAQQEFAEQARQBJAEgCSgBLAIkASAnJAEcARgCIAFfAWMBXwFXAU8BOAgoARgCHAE4Ak8BVwFfC2MBWwEcAhgBMAE8ATgjNAEYAyABJAEgJiQBHAEYARwBFAEQBwwBEAEMAQQEFAEQARQBJAEgCSgBLAIkASAnJAEcARgCIAFfA1cBTwE4CCgBFAEYARwBOAJPAVcBXwtjAVsBHAIYATABOCQ0ARgDIAEkASAmJAEcARgBHAEUARAHDAEQAQwBBAQUARABFAEkASAJKAEsAiQBICckARwBGAIgAVsBXwJXAU8BOAgoARQBGAEcATgCTwFXAV8LYwFbARwBGAEUATABOCQ0ARgDIAEkASAmJAEcARgBHAEUARAHDAEQAQwBBAQQAhQBJAEgCSgBLAIkASAnJAEcARgCIAFbAV8CVwFTATgFNAI4ASgBFAEYAjgCUwFbAV8CYwFfCGMBWwEYAhQBMAE4JDQBGAMgASQBICYkARwBGAEcARQBEAcMARABDAEEBBACFAEkASAJKAEsAiQBICckARwBGAIgAVsBXwJXAVMBPAE4ByQBGAM4AlMBWwFfAWMCXwlXARQBGAEUATABOCQ0ARQBGAIgASQBICYkARwBGAEcARQBEAYMAhABDAEEBBACFAEkASAJKAEsAiQBICckARwBGAIcATgBUwE8ATQDMAckARQBGAEcATABNAI4AVMMNAEYAygBNAEwAzQXMAksARgDIAEkASAmJAEcARgBHAEUARAGDAIQAQwBBAQQAhQBJAEgCSgBLAIkASAnJAEcARgDFAMYBxQEGAQUAhgNFAEYBRQCGBgUChgDIAEkASAmJAEcARgBHAEUARAGDAIQAQwBBAQQAhQBJAEgByQBIAEoASwCJAEgJyQBHAEYUSABJAEgJiQBHAEYARwBFAEQBgwCEAEMAQQEEAIUASQBIAckASABKAEsAiQBICckARwBGFEgASQBICYkARwBGAEcARQBEAYMAhABDAEEBBACFAEkASAHJAEgASgBLAIkASAtHAEgCRwBIEUkASAkJAEcARgBHAEUARAGDAIQAQwBBAQQAhQBJAEgByQBIAEoASwCJAEgKCQFIAEkCSACJDcgCSQBIAMkASAkJAEcARgBHAEUARAGDAIQAQwBBAQUARABFAEkASAHJAEgASgBLAIkASAqJAIgICQCIAEkASACJAEgTyQBHAEYARwBFAEQBwwBEAEMAQQEFAEQARQBJAEgCSgBLAIkASAEJAIgnCQBHAEYARwBFAEQCQwBBAQUARABFAEkASAJKAEsAiQBIAQkAiCcJAEcARgBHAEUARAJDAEEBBQBEAEUASQBIAkoASwCJAEgBCQCIJwkARwBGAEcARQBEAkMAQQEFAEQARQBJAEgCSgBLAIkASAEJAIgnCQBHAEYARwBFAEQCQwBBAQUARACJAEgCSgBLAIkASAEJAIgTCQCIE4kARwBGAEcARQBEAkMAQQEFAEQAiQBIAkoASwCJAEgBCQCIEwkAiAcJAwgJiQBHAEYARwBFAEQCQwBBAQUARACJAEgCSgBLAIkASBLJAEgASQBIAgkASBLJAEcARgBHAEUARAJDAEEBBADIAooASwCJAEgHyQBIAEoATQGKAEgAyQCIAEsATQGJAEgAyQBIAEkATADNAgwATQBKAEgAiQBIAEkASABLAE0BiQBIAksATQGKAEkASABKAE0EzABJAEgHyQCHAEYARwBFAEQCQwBBAQQAyAKKAEsAiQBICEsAVsBXwNbAjABIAMkAiABNAFbAV8BWwNXASQBIAMkASABKAFXAVsCXwlbATQBIAEkASAEOAFbAV8EWwEoASABJAEgBzgBWwJfAlsCLAEkASABNAFbAl8HWwhfAVsBVwEkASAfJAIcARgBHAEUARAJDAEEBBADIAooASwCJAEgITABWwFfBFsBLAEgBjgBXwVbASgBIAIkASACJAFXAVsBXws0ASABJAEgAiQBIAE4AVsBXwRbASgBHAEgCFMBXwRbAigBIAIwAVsBXxJXASgBIB8kAhwBGAEcARQBEAkMAQQEEAMgCigBLAIkASAhMAFbAV8EWwEwASAGOAFfBVsBKAEgAiQBKAEkASwBWwFfAlsBVwZfAzgBKAEsASgBIAM4AV8GLAEoAiQCIAEkASgDVwFfBVsBLAEgAjABXwJjA18BWwFXDDgBJAEgHyQCHAEYARwBFAEQCQwBBAQQAyAKKAEsAiQBICEsAVsBXwRbATABIAY4AV8FWwEoASACNAFXAVsCXwJjASQBDAEQAwwBEAFXAV8DWwJTASQBIAI4AV8EYwFfAVsCVwE0ASABJAEoAVMBVwFbAV8GWwEsASACMAFfAmMCXwFjASQBDAEQCQwCEAEgICQCHAEYARwBFAEQCQwBBAQQAyAKKAEsAiQBICEsAVsBXwUwASAGOAFfAmMBXwJbASgBIAI0AVsBXwUkAQwBEAMMAlcBXwJjAV8CVwEkAzgBXwRjAV8ENAEgASQBKAFXAV8IWwEsASQCNAFfAmMCXwIoAQwBEAwgICQCHAEYARwBFAEQCQwBBAQQAyAIJAEgASgBLAIkASAhLAFbAV8EWwEwASAGOAFfAmMBXwJbASgBIAI0AV8DYwJfASQBDAEQBAwBVwFfAmMBXwJXASQCIAE4AV8FYwFfA08BIAIoAVsBXwFjBV8CWwEsASQCNAFfA2MBXwIkAQwBEAsUASQCIB4kAhwBGAEcARQBEAkMAQQEEAMgCCQBIAEoASwBKAEkASAfJAEgASwBWwFfBTABIAY4AV8CYwFfAlsBKAEgAjQBXwNjAl8BLAEcASADHAJXAV8FVwEkAiABOAFfBWMCXwJbATwBOAFTAVsBXwFjAV8DYwFfAlsBLAEkAjQBXwYsARwBIAkcAiABJAIgHyQBHAEYARwBFAEQCQwBBAQUARACIAgkASABKAEsASgBJAEgHyQBIAEsAVsBXwNjAV8BNAEgASQBIAIkAjgBXwFjAV8CYwFbASgBIAI0AV8DYwFfAjABIAEkBVcBXwVXASQBIAI4AV8GYwJfDlsBLAEkASABMAFbAV8EWwEwASQOICAkARwBGAEcARQBEAkMAQQEFAEQAiAIJAEgASgBLAEoASQBIB8kASABLAFfBGMBXwEwASAGUwFfAWMBXwJjAVsBKAEgAjQBXwNjAV8CMAEgBSQBUwFfBVcBJAEgAjgBXwVjBV8BYwFfAmMDXwJjAV8CWwEsASQBIAEwAVsBXwRbATABHAEgLSQBHAEYARwBFAEQCQwBBAQUARACIAgkASABKAEsASgBJAEgHyQBIAEsAV8GSwEsBlcBYwJfA1sBKAEgAjQBXwNjAV8CMAEgBSQBUwFfBVcBJAEgAjgBXwVjAVMCTwFbAV8DTwNbAV8DYwFfAVsBLAEkAjQBXwZPASwJKAEgJCQBHAEYARwBFAEQCQwBBAQUARACIAgkASABKAMkASAfJAEgASwBXwZbBl8CYwJfA1sBKAEgAjQBXwNjAV8CMAEgBSQBUwFfBVcBJAEgAjgBXwYcAQwCKAFfAlsBEAEMAQgBSwFjAV8BYwFfAlsBLAEkASABMAFbAV8GWwk0ASAkJAEcARgBHAEUARAJDAEEBBQBEAIgCCQBIAEoAyQBIB8kASABLAFfBGMBXwhjBF8CWwEoASACNAFfA2MBXwIwASAGUwFfBVcBJAEgAjgBXwRjAV8BHAEMAiwBYwFfAVsBEAEMAk8BYwFfBFsBLAEkASABMAFbAV8POAEgJCQBHAEYARwBFAEQCQwBBAQUARACIAgkASABKAMkASAfJAEgASwBXwVjAV8CWwRfAmMDXwJbASgBIAI0AV8DYwFfAjABIAZTAV8FVwEkASACOAFfBhwBEAEMASgBXwFbAVcBEAIMAU8BYwFfBFsBLAEkASABMAFbAV8EYwFfAVsCXwVbAjgBICQkARwBGAEcARQBEAkMAQQEFAEQAiAIJAEgASgDJAEgHyQBIAEsAV8EYwJDARQGUwFjA18CWwEoASACNAFfA2MBXwIwASAGUwFfBVcBJAEgAjgBXwRjAV8BKAEgAhwBFAIYASQCIAFPAV8FWwEsASQBIAEwAV8DYwFfAkABEAEYARQFGAEUARwBJAEgIyQBHAEYARwBFAEQCQwBBAQUARACIAgkASABKAMkASAfJAEgASwBXwVjASgBDAEQBAwBTwFjAV8EWwEoASACNAFfA2MBXwIwASAGUwFfBVcBJAEgAjgBXwVbASgBIAEkARgBEAIUASQCIAFTAV8FWwEsASQBIAE0AV8CYwJfAiQBDAEQBQwBEAEMARgBJAEgIyQBHAEYARwBFAEQCQwBBAIBAQQBEAMgCCQBIAEoASwCJAEgHyQBIAEsAVsBXwRjASgBDAEQAwwCTwFfBGMBWwEoASACNAFfAWMDXwIwASAGUwFfAWMCXwJXASQBIAI4AV8FWwEoASABJAEYARACFAEkAiABUwFfBVsBLAEgAjQBXwNjAV8BYwEkAQwBEAcMARgBJAEgIyQBHAEYARwBFAEQBgwBEAIMAQQCAQEEARADIAgkASABKAEsAiQBIB8kASABLAFbAV8DYwFfASgBFAEYBBQBUwFfBGMBWwEoASACNAFfAWMBXwFjAV8BWwEsASAGUwFfAWMBXwNXASQBIAI4AV8FWwEoASABJAEgARgCHAEkAiABUwFfBVsBLAEgAjQBXwYsARgJHAEkASAjJAEcARgBHAEUARAGDAEQAgwBBAIBAQQBEAMkASAHJAEgASgBLAIkASAfJAEgASwBWwFfA2MBXwEwASABJAQgATgBXwFjAV8DWwEkASACNAFfBjABIAZTAV8EYwFXASQBIAI4AV8FWwEoASACJAYgAVMBXwJjAl8BWwEsASQCNAFfBjQBJAEoASQJICMkARwBGAEcARQBEAYMARACDAEEAgEBBAEQAyQBIAckASABKAEsAiQBIB8kASABLAFbAV8EWwEwASAGOAFfBVsBKAEgAjQBWwFfBTABIAEkASADJAFTAV8FVwEkASACOAFfBVsBKAEgBSQDIAFTAV8CYwJfAVsBLAEgAjQBXwVbATABIAokASAjJAEcARgBHAEUARAGDAEQAgwBBAIBAQQBEAMkASAHJAEgASgBLAIkASAfJAEgASwBWwFfBFsBMAEgBjgBWwFfBFsBJAEgAjABVwFbAl8DNAEkASgEJAFXAV8DWwJTASQCIAE4AV8FWwEoASAJUwFfAmMBXwJbASwBJAEgATABXwZLASQBKAUkBCgBJAIgISQBHAEYARwBFAEQCQwBBAIBAQQBEAMkASAHJAEgASgBLAIkASAfJAEgASwBXwFjAV8DWwEwASAFHAE4AVsBXwRbASgBIAEkARgBEAIYAV8DWwFXBVsCXwFjAUcBEAEUAiQCIAE4AV8CYwJfAVsBKAEgCVMBXwVbASwBJAI0AV8HVwtTATgBJAEgICQBHAEYARwBFAEQCQwBBAIBAQQBEAMkASAHJAEgASgBLAIkASAfJAEgASwBWwFfBFsBMAEgBjgBXwVbASgBIAEkARgBEAIYAV8MYwFHAQwBEAEUASQCIAE4AV8FWwEkASAJUwFfBVsBKAEkAjQBXwhbAV8DWwFfBVsBVwEkAyAeJAEcARgBHAEUARAJDAEEAgEBBAEQAyQBIAkoASwCJAEgHyQBIAEwAVsBXwNjAV8BMAEgBSQBOAFfBVsBKAEgASQBGAEQAhgBWwFfA2MDXwYwAQwBEAEUASQCIAE4AV8FWwEoASAJUwFfAVsBXwNbASwBJAI0AV8FYwFfDVcBKAEkAiAeJAEcARgBHAEUARAJDAEEAgEBBAEQAyQBIAkoASwCJAEgICQBIAIkASABJAMgBiQBIAEkByACHAMgASQNIAEcAyACJAIgASQBIAQkASAGJAEgASQCIAEkAigBJBkgASQCIB4kAhwBGAEcARQBEAkMAQQCAQEEARADJAEgCSgBLAIkASAgJAEcAQwGGAEkAyACJAEUAQwFEAEgASQBIAIkAxABDAwYASgBJAIgAiQBFAEQAQwFIAEkASAFJAEgASQBFAEMAhACDAEQARwBJAIYAQwTEAEkAiAeJAIcARgBHAEUARAJDAEEAgEBBAEQAyQBIAkoASwCJAEgICQBGAEQBhwBJAIgAyQBFAEQBiABJAEgAyQCEAkMAhACGAEkASADJAIYARADDAEQAhwBIAgkARQBEAYcASQBIAEYARAUJAIgASQBIBwkAhwBGAEcARQBEAkMAQQCAQEEARADJAEgByQBIAEoASwCJAEgICQBHAEUBhwBJAEgBCQBGAEUBiABJAEgAyQCFA0cASQDIAIkARgBFAYcASAIJAEYARQGIAEkAhwBFBQgASQBIB8kARwBGAEcARQBEAkMAQQCAQEEARADJAEgBSQBIAEkASABKAEsASgCICEkCCAGJAcgBiQQIAQkCyAHJAggAiQWICAkARgDFAEQCQwBBAIBAQQBEAMgByQDKAEsASgBJAEgIiQBIAQkASAVJAEgFCQCIAIkBiAMJAEgOSQBGAMUARAJDAEEAgEBBAEQAyAFJAUoASwCJAEgICQDICgkBCAIJAMgRyQCGAIcARQBEAkMAQQCAQEEARADIAQkAiABHAQYAhwBICAkAyAEJAMgDCQCIBIkBCAIJAQgRCQBIAEcAxABDAYQBgwBBAQQAyAFJAEcARgGHAEkASAOJAMgFSQDIA0kASASJAQgCSQDIAQkASAbJAMgCiQCIBUkASABHAMMAQgCDAQQBgwBBAQQAyQCIAEkAyABGAYcASQCIA0kAyAIJAMgCiQDIAIkASAKJAYgCiQGIAokEyAQJAMgCiQCIBQkAxwBIAIQAQgCDAQQBgwBBAQQAyQDIAQcARgFHAEgARwCIJgkASABHAEgARwBFAEYAgwKEAMMAQQEEAMkASABJAEcARgCHAEYCiACJAEglSQBHAEYAhQBDA4QAgwBBAQUARACJAMcARgBHAIYCRwBJA8gCCQEIAgkCCAIJAYgCiQIICgkCCAbJAMcARgBHAEUAQwLCAIMARACDAEEAwEBEAEMARABJAMcARgBHAEYCyQCIBckAyABJAEgeCQDHAEYARwBFAEMAggBDAcIAwwBEAIMAQEDAAQQAxgOHAEYARwBGGwcAhgaHAgYAhwCGAIQAQwDCAEMAQgCDAcIAwQCAQEABwwCEAEUARwBGKUMAQgDDAIIAgwGCAIMAQQBAQEEAQEBAAcMARABDAEYARwDGA0cAhgBHJMMAQgHDAUIAQwDBAIBAgAHAQMMARQDHAEYDBSWDAIIBQwGCAQBAwALBAEQAQwBEAEYCxwCFAEQlQwBCAcMBQgBBAEBAgAOBAEQAQwBEAEcARgJHAMUAQwBEJQMAQgHDAQIAgQDAA4BAQwBCAEMARgCFAEYChABDAEQFQwBEH0MBQgEDAIIBAEDABIMAhABGAcQBAwBEBUMARCCDAIIAQwDBAMBAQAVEAEMARABGAUcARgBEAMMExADDHoQCgwBCAMMAggBBAEBAgAVEAMcBxACDA4QCgwBEAMMHhAIDAQQFgwiEA4MBRAJDAMIAgwCBAEBAwAYDAEQBRQBEKAIAQQBCAEBAQAbDAYQMwwJEAoMAhBZCAEEAgEBABsIARAHDAMQnAgBBAIBAQAbAQEEAwgBDAMIBgwKCA4MFAgsDCIIDgwRBAEBAgAgBKMAIwSiAQEAIgEBBGsBAQQLAQEEKwAR', team:'ABEBARQBEKEMAQAiAQEUARCiACIBAQwiECUMAxANDB4QCgwGEAoMBhAKDAMIAQAfBAMQASQBIKIIAQQBCAEAHAwBFAEQASABMAEsoTABGAEQARQBBAEAGwgBEAEMARwBLAEonywDFAEQARQBAQEAGxQBGAEUASABMAEsAiidJAEoAhgBFAIIAQAYFAIQATABNAMwAywBKJosASQBGAIcAyABFAEMAggBABUQAywBNAMwAywBKJosASgBGAIcBBQBDAIIAQAVDAIQASwBNAMwAyiaLAIoARgCHAQUAQwCCAEAEQEBDAEEARABLAMwATQGMAMolSwBIAEcASABHAEYARwBGAEcARgBHAEYARQBGAEUAQQBAQEEAQAOBAEYAQwBGAE0DDABLAEoLywEKGEsARwBGAMcARgHHAEYAQwBCAEMAQAOBAEQAQwBFAE0DDABLAEolCwBHAEYAhwCGAQcBQwBCAEMAQALAQMUASACJAE0DDACNAEwKywBMAEsBygCLF4gARgBHAMYAxwGFAEQARQBBAEBAgAIEAEUAQwBLAE4ATQDMAE0BzAEOAE8KjgCNAUwAywEMA8sDDAILBAwJiwDMAEgARgBHAIYAxwJIAEQAQgBDAEBAQAHDAEQAQwBKAE0ATACNAEwAjQGMAQ4ATwrOAE0BTAELAIwDywKMAosBjAGLAswBSwYMAMsBCABGAYcCBgBHAEQAQgCAQEABwwBFAEQASgBNAwwAzQuMAYsYyABGAYcBRgDHAIQAQgCBAEAAwEBEAEMAiABJAEgASwBNAwwATgBPAE4ASwBIAEkBCAFJCIgAyQBIGUoASwCKAEYBBwHGAEcARABDAEQAQgBAQMEARADJAIgASwBMAE0DDgBPAIsASABJAEgjyQDIAEoASwCKAEYARwBGAIcBxgBHAEQAQwBEAEMAQEBBAEBAQQBEAEMARABIAEkASABKAEwAzQJMAE8AjgBLAEgFyQIIA4kASBnKAEsAiQBGAQcCRABDAEQAQgBBAQQAQwBEAEgASQBIAEkASgCLAEwATQCMAM0ATgCNAEoASwCJAEglSQBKAIkAygBHAEYARwFFAMQAwwBBAIBAQQBEAEMARABIAMkASACKAEwBjgBPAI0ASAEJAEglSQBIAEkASwDHAEYARwFEAQMARABDAEEBBADIAMkASACKAEwATQBMAM0ATgBPAI0ASAEJAEglCQBIAIkASwDHAEYARwFEAQMARABDAEEBBQBEAIgAyQCIAEkASwCMAE0AzgCNAEwASADJAEglSQCIAEkASgCLAEYAhwBGAQQBAwBEAEMAQQBAQIEARQBEAIgAiQBIAEkASAFNAE4ATwBMAEkAiBNJAMgUCQBHAEYARwBFAEQCQwBBAEBAQQCEAMgAiQBIAEkASAFNAE8AjABJAIgTCQEIE8kAhwBGAEcARQBEAkMAQQBAQIEARADIAIkASABJAEgBTQBPAIwASQCIJ8kAhwBGAEcARQBEAkMAQQCAQEEARADIAIkASABJAEgBTQBPAIwASQCIJ8kAhwBGAEcARQBEAkMAQQCAQEEARADIAIkASAHNAE8AjABIAEkASCfJAIcARgBHAEUARAJDAEEAgEBBAEQAyACJAEgBzQBPAIwASABJAEgnyQCHAEYARwBFAEQCQwBBAIBAQQBEAMgAiQBIAc0ATwCMAEgASQBIJ8kAhwBGAEcARQBEAkMAQQCAQEEARADIAIkASAHNAE8AjABIAEkASCfJAIcARgBHAEUARAJDAEEAgEBBAEQAyACJAEgBiQBNAE8AjABIAEkASCfJAIcARgBHAEUARAJDAEEBBADIAIkASAGJAE0ATwCMAEgASQBIJ8kAhwBGAEcARQBEAkMAQQCAQEEARADIAIkASAGJAE0ATwCMAEgASQBIJ8kAhwBGAEcARQBEAkMAQQCAQEEARADIAIkASAGJAE0ATwCMAEgASQBIJ8kAhwBGAEcARQBEAkMAQQCAQEEARADIAIkASAGJAE0ATwCMAEgASQBIJ8kAhwBGAEcARQBEAYMARACDAEEBBQBEAIgAiQBIAYkATQBPAIwASABJAEgRAwMIE8kAhwBGAEcARQBEAYMARACDAEEBBQBEAIgAiQBIAYkATQBPAIwASABJAEgRAwMIE8kAhwBGAEcARQBEAkMAQQEEAMgAiQBIAYkATQBPAIwASABJAEgRAwMIE8kAhwBGAEcARQBEAkMAQQEEAMgAiQBIAYkATQBPAIwASABJAEgPgwGXwZTBgwGIEkkAhwBGAEcARQBEAkMAQQEEAMgAiQBIAYkATQBPAIwASABJAEgPgwGXwZTBgwGIEkkAhwBGAEcARQBEAkMAQQEEAMgAiQBIAYkATQBPAIwASABJAEgPgwGXwZTBgwGIEkkAhwBGAEcARQBEAkMAQQEEAMgAiQBIAYkATQBPAIwASABJAEgOwwDXxJTBgwDIEYkAhwBGAEcARQBEAkMAQQEFAEQAiAJJAE0ATwCMAEgASQBIDsMA18SUwYMAyBGJAIcARgBHAEUARAJDAEEBBQBEAIgCSQBNAE8AjABIAEkASA7DANfElMGDAMgRiQCHAEYARwBFAEQCQwBBAIBAQQBFAEQAiAJJAE0ATwCMAEgASQBIDsMA18SUwYMAyBGJAIcARgBHAEUARAJDAEEAgEBBAEUARACIAkkATQBPAIwASABJAEgOwwDXxJTBgwDIEYkAhwBGAEcARQBEAkMAQQCAQEEARQBEAIgCSQBNAE8AiwBIAEkASA7DANfElMGDAMgRyQBHAEYARwBFAEQCQwBBAIBAQQBFAEQAiAJJAE0ATwCLAEgASQBICkMCSAGDANfGFMGDAMgBgwJIDUkARwBGAEcARQBEAkMAQQCAQEEARQBEAIgCSQBNAE8AiwBIAEkASApDAkgBgwDXxhTBgwDIAYMCSA1JAEcARgBHAEUARAJDAEEAgEBBAEUARACIAkkATQBPAIsASABJAEgKQwJIAYMA18YUwYMAyAGDAkgNSQBHAEYARwBFAEQCQwBBAIBAQQBEAMgCjQBPAIsASABJAEgJgwDXwNTBgwJXxhTBgwJXwNTBgwDIDIkARwBGAEcARQBEAkMAQQCAQEEARADIAo0ATwCLAEgASQBICYMA18DUwYMCV8YUwYMCV8DUwYMAyAyJAEcARgBHAEUARAJDAEEAgEBBAEQAhQBIAo0ATwCLAEgASQBICYMA18DUwYMCV8YUwYMCV8DUwYMAyAyJAEcARgBHAEUARAJDAEEAgEBBAEQAhQBIAo0ATwCLAEgASQBICMMA18MUwYMA18YUwYMA18MUwYMAyAvJAEcARgBHAEUARAJDAEEAgEBBAEQAhQBIAo0ATwCMAEgASQBICMMA18MUwYMA18YUwYMA18MUwYMAyAuJAIcARgBHAEUARAJDAEEAgEBBAEQAhQBIAo0ATwCMAEgASQBICMMA18MUwYMA18YUwYMA18MUwYMAyAuJAIcARgBHAEUARAJDAEEAgEBBAEQAhQBIAo0ATwCMAEgASQBICAMA18PUwYMA18YUwYMA18PUwYMAyArJAIcARgBHAEUARAJDAEEAgEBBAEQAyAKNAE8AjABIAEkASAgDANfD1MGDANfGFMGDANfD1MGDAMgKyQCHAEYARwBFAEQCQwBBAIBAQQBEAMgCjQBPAIwASABJAEgIAwDXw9TBgwDXxhTBgwDXw9TBgwDICskAhwBGAEcARQBEAkMAQQCAQEEARADIAo0ATwCMAEgASQBICAMA18PUwYMA18YUwYMA18PUwYMAyArJAIcARgBHAEUARAGDAEQAgwBBAIBAQQBEAMgCjQBPAIwASABJAEgIAwDXw9TBgwDXxhTBgwDXw9TBgwDICskAhwBGAEcARQBEAYMARACDAEEAgEBBAEQAyAKNAE4AjABIAEkASAgDANfD1MGDANfGFMGDANfD1MGDAMgKyQCHAEYARwBFAEQBgwBEAIMAQQCAQEEARADIAowATQCLAEgASQCIBwMA18SUwYMA18YUwYMA18PUwYMAyArJAIcARgBHAEUARAFDAIQAgwBBAQQAyAKLAMkASABJAIgHAwDXxJTBgwDXxhTBgwDXw9TBgwDICskAhwBGAEcARQBEAUMAhACDAEEBBADIAooASwCJAEgASQBIB0MA18SUwYMA18YUwYMA18PUwYMAyArJAIcARgBHAEUARAGDAEQAgwBBAQQAyAIJAEgASgBLAIoASABJAEgIAwDXw9TBgwGXxJTBgwGXw9TBgwDICskAhwBGAEcARQBEAYMARACDAEEBBADIAooASwCJAEgIgwDXw9TBgwGXxJTBgwGXw9TBgwDICskAhwBGAEcARQBEAkMAQQCAQEEARADIAQkAiAEKAEsAiQBICIMA18PUwYMBl8SUwYMBl8PUwYMAyArJAIcARgBHAEUARAJDAEEAgEBBAEQAyAEJAMgAygBLAIkASAiDANfElMGDAlfBlMGDAlfElMGDAMgKyQCHAEYARwBFAEQCQwBBAIBAQQBEAMgBCQDIAMoASwCJAEgIgwDXxJTBgwJXwZTBgwJXxJTBgwDICwkARwBGAEcARQBEAkMAQQCAQEEARADIAYkASADKAEsAiQBICIMA18SUwYMCV8GUwYMCV8SUwYMAyArJAIcARgBHAEUARAJDAEEBBADIAYkAiACKAEsAiQBICUMA18MUwYMAyAJDAwgCQwDXwxTBgwDIC4kAhwBGAEcARQBEAkMAQQEEAMgBiQCIAIoASwCJAEgJQwDXwxTBgwDIAkMDCAJDANfDFMGDAMgLiQCHAEYARwBFAEQCQwBBAQQAyAGJAIgAigBLAIkASAlDANfDFMGDAMgCQwMIAkMA18MUwYMAyAuJAIcARgBHAEUARAJDAEEBBADIAYkAiACKAEsAiQBICgMA18DUwYMBiADDB4gAwwGXwNTBgwDIDEkAhwBGAEcARQBEAkMAQQEEAMgBiQCIAIoASwCJAEgKAwDXwNTBgwGIAMMHiADDAZfA1MGDAMgMSQCHAEYARwBFAEQCQwBBAQQAyAGJAIgAigBLAIkASAoDANfA1MGDAYgAwweIAMMBl8DUwYMAyAxJAIcARgBHAEUARAJDAEEBBADIAckASACKAEsAiQBICsMCSADDAZfGFMGDAYgAwwJIDQkAhwBGAEcARQBEAkMAQQEEAMkASAJKAEsAiQBICsMCSADDAZfGFMGDAYgAwwJIDUkARwBGAEcARQBEAkMAQQEEAMkASAJKAEsAiQBIAQkAiAlDAkgAwwGXxhTBgwGIAMMCSA1JAEcARgBHAEUARAJDAEEBBADJAEgCSgBLAIkASAEJAIgHwwJIAMMBl8kUwYMBiADDAkgLyQBHAEYARwBFAEQCQwBBAQQAyQBIAkoASwCJAEgBCQCIB8MCSADDAZfJFMGDAYgAwwJIC8kARwBGAEcARQBEAkMAQQEEAMkASAJKAEsAiQBIAQkAiAfDAkgAwwGXyRTBgwGIAMMCSAvJAEcARgBHAEUARAJDAEEBBADJAEgCSgBLAIkASAEJAIgGQwGXwNTBgwDXzBTBgwDXwNTBgwGICkkARwBGAEcARQBEAkMAQQEEAMkASAJKAEsAiQBIAQkAiAZDAZfA1MGDANfMFMGDANfA1MGDAYgKSQBHAEYARwBFAEQCQwBBAQQAyQBIAkoASwCJAEgHwwGXwNTBgwDXzBTBgwDXwNTBgwGICkkARwBGAEcARQBEAkMAQQEEAMgByQBIAIoASwCJAEgHAwDXwlTBgwDXzBTBgwDXwlTBgwDICUkAhwBGAEcARQBEAkMAQQEEAMgBiQCIAIoASwCJAEgHAwDXwlTBgwDXzBTBgwDXwlTBgwDICUkAhwBGAEcARQBEAkMAQQEEAMgBiQCIAIoASwCJAEgHAwDXwlTBgwDXzBTBgwDXwlTBgwDICUkAhwBGAEcARQBEAkMAQQEEAMgBiQCIAIoASwCJAEgGQwDXwxTBgwDXzBTBgwDXwxTBgwDICIkAhwBGAEcARQBEAkMAQQEEAMgBiQCIAIoASwCJAEgGQwDXwxTBgwDXzBTBgwDXwxTBgwDICIkAhwBGAEcARQBEAkMAQQEEAMgBiQCIAIoASwCJAEgGQwDXwxTBgwDXzBTBgwDXwxTBgwDICIkAhwBGAEcARQBEAkMAQQEEAMgBiQCIAIoASwCJAEgGQwDXwxTBgwDXzBTBgwDXwxTBgwDICIkAhwBGAEcARQBEAkMAQQEEAMgByQBIAIoASwCJAEgGQwDXwxTBgwDXzBTBgwDXwxTBgwDICIkAhwBGAEcARQBEAkMAQQEEAMgCigBLAIkASAZDANfDFMGDANfMFMGDANfDFMGDAMgIyQBHAEYARwBFAEQCQwBBAQQAyAKKAEsAiQBIBkMA18MUwYMA18wUwYMA18MUwYMAyAjJAEcARgBHAEUARAJDAEEBBADIAooASwCJAEgGQwDXwxTBgwDXzBTBgwDXwxTBgwDICMkARwBGAEcARQBEAkMAQQEEAMgCigBLAIkASAZDANfDFMGDANfMFMGDANfDFMGDAMgIyQBHAEYARwBFAEQCQwBBAQQAyAKKAEsAiQBIBkMA18MUwYMA18wUwYMA18MUwYMAyAjJAEcARgBHAEUARAJDAEEBBADIAooASwCJAEgGQwDXwxTBgwDXzBTBgwDXwxTBgwDICMkARwBGAEcARQBEAkMAQQEEAMgCigBLAIkASAZDANfDFMGDANfMFMGDANfDFMGDAMgIyQBHAEYARwBFAEQCQwBBAQQAyAKKAEsAiQBIBkMA18MUwYMA18wUwYMA18MUwYMAyAjJAEcARgBHAEUARAJDAEEBBADIAckASACKAEsAiQBIBkMA18MUwYMA18wUwYMA18MUwYMAyAiJAIcARgBHAEUARAJDAEEBBADIAYkAiACKAEsAiQBIBkMA18MUwYMA18wUwYMA18MUwYMAyAiJAIcARgBHAEUARAJDAEEBBADIAYkAiACKAEsAiQBIBkMA18MUwYMA18wUwYMA18MUwYMAyAiJAIcARgBHAEUARAJDAEEBBADIAYkAiACKAEsAiQBIBkMA18MUwYMA18wUwYMA18MUwYMAyAiJAIcARgBHAEUARAJDAEEBBADIAYkAiACKAEsAiQBIBkMA18MUwYMA18wUwYMA18MUwYMAyAiJAIcARgBHAEUARAJDAEEBBADIAYkAiACKAEsAiQBIBkMA18MUwYMA18wUwYMA18MUwYMAyAiJAIcARgBHAEUARAJDAEEBBADIAYkAiACKAEsAiQBIBkMA18MUwYMA18wUwYMA18MUwYMAyAiJAIcARgBHAEUARAJDAEEBBADIAckASACKAEsAiQBIBkMA18MUwYMA18wUwYMA18MUwYMAyAiJAIcARgBHAEUARAJDAEEBBQBEAIkASAJKAEsAiQBIBkMA18MUwYMA18wUwYMA18MUwYMAyAjJAEcARgBHAEUARAJDAEEBBQBEAIkASAJKAEsAiQBIBkMA18MUwYMA18wUwYMA18MUwYMAyAjJAEcARgBHAEUARAJDAEEBBQBEAIkASAJKAEsAiQBIBkMA18MUwYMA18wUwYMA18MUwYMAyAjJAEcARgBHAEYARAJDAEEBBQBEAIkASAJKAEsAiQBIBkMA18MUwYMA18wUwYMA18MUwYMAyAjJAEcARgBHAEYARAJDAEEBBQBEAIkASAJKAEsAiQBIBkMA18MUwYMA18wUwYMA18MUwYMAyAjJAEcARgBHAEYARAHDAEQAQwBBAQUARABFAEkASAJKAEsAiQBIBkMA18MUwYMA18wUwYMA18MUwYMAyAjJAEcARgBHAEUARAHDAEQAQwBBAQUARABFAEkASAJKAEsAiQBIBkMA18MUwYMA18wUwYMA18MUwYMAyAjJAEcARgBHAEUARAHDAEQAQwBBAQUARABFAEkASAJKAEsAiQBIBkMA18MUwYMA18wUwYMA18MUwYMAyAjJAEcARgBHAEUARAHDAEQAQwBBAQQAhQBJAEgCSgBLAIkASAZDANfDFMGDANfMFMGDANfDFMGDAMgIyQBHAEYARwBFAEQBwwBEAEMAQQEEAIUASQBIAkoASwCJAEgHAwSIAMMNiADDBIgJiQBHAEYARwBFAEQBgwCEAEMAQQEEAIUASQBIAkoASwCJAEgHAwSIAMMNiADDBIgJiQBHAEYARwBFAEQBgwCEAEMAQQEEAIUASQBIAkoASwCJAEgHAwSIAMMNiADDBIgJiQBHAEYARwBFAEQBgwCEAEMAQQEEAIUASQBIAckASABKAEsAiQBIKIkARwBGAEcARQBEAYMAhABDAEEBBACFAEkASAHJAEgASgBLAIkASCiJAEcARgBHAEUARAGDAIQAQwBBAQQAhQBJAEgByQBIAEoASwCJAEgoiQBHAEYARwBFAEQBgwCEAEMAQQEEAIUASQBIAckASABKAEsAiQBIKIkARwBGAEcARQBEAYMAhABDAEEBBQBEAEUASQBIAckASABKAEsAiQBIKIkARwBGAEcARQBEAcMARABDAEEBBQBEAEUASQBIAkoASwCJAEgBCQCIJwkARwBGAEcARQBEAkMAQQEFAEQARQBJAEgCSgBLAIkASAEJAIgnCQBHAEYARwBFAEQCQwBBAQUARABFAEkASAJKAEsAiQBIAQkAiCcJAEcARgBHAEUARAJDAEEBBQBEAEUASQBIAkoASwCJAEgBCQCIJwkARwBGAEcARQBEAkMAQQEFAEQAiQBIAkoASwCJAEgBCQCIJwkARwBGAEcARQBEAkMAQQEFAEQAiQBIAkoASwCJAEgBCQCIJwkARwBGAEcARQBEAkMAQQEFAEQAiQBIAkoASwCJAEgoiQBHAEYARwBFAEQCQwBBAQQAyAKKAEsAiQBIB9fEiAGXxIgCV8PIAlfBiAMXwYgHyQCHAEYARwBFAEQCQwBBAQQAyAKKAEsAiQBIB9fEiAGXxIgCV8PIAlfBiAMXwYgHyQCHAEYARwBFAEQCQwBBAQQAyAKKAEsAiQBIB9fEiAGXxIgCV8PIAlfBiAMXwYgHyQCHAEYARwBFAEQCQwBBAQQAyAKKAEsAiQBIB9fEiAGXxIgBl8VIAZfCSAGXwkgHyQCHAEYARwBFAEQCQwBBAQQAyAKKAEsAiQBIB9fEiAGXxIgBl8VIAZfCSAGXwkgHyQCHAEYARwBFAEQCQwBBAQQAyAKKAEsAiQBIB9fEiAGXxIgBl8VIAZfCSAGXwkgHyQCHAEYARwBFAEQCQwBBAQQAyAIJAEgASgBLAIkASAfGAZfBhgGIAZfBhgMIAZfBhgJXwYgBl8YIB8kAhwBGAEcARQBEAkMAQQEEAMgCCQBIAEoASwBKAEkASAfGAZfBhgGIAZfBhgMIAZfBhgJXwYgBl8YICAkARwBGAEcARQBEAkMAQQEFAEQAiAIJAEgASgBLAEoASQBIB8YBl8GGAYgBl8GGAwgBl8GGAlfBiAGXxggICQBHAEYARwBFAEQCQwBBAQUARACIAgkASABKAEsASgBJAEgJV8GIAxfDyAJXwYgCV8GIAZfBhgDXwYYA18GICAkARwBGAEcARQBEAkMAQQEFAEQAiAIJAEgASgBLAEoASQBICVfBiAMXw8gCV8GIAlfBiAGXwYYA18GGANfBiAgJAEcARgBHAEUARAJDAEEBBQBEAIgCCQBIAEoAyQBICVfBiAMXw8gCV8GIAlfBiAGXwYYA18GGANfBiAgJAEcARgBHAEUARAJDAEEBBQBEAIgCCQBIAEoAyQBICVfBiAMXw8gCV8VIAZfBiADGAYgA18GICAkARwBGAEcARQBEAkMAQQEFAEQAiAIJAEgASgDJAEgJV8GIAxfDyAJXxUgBl8GIAMYBiADXwYgICQBHAEYARwBFAEQCQwBBAQUARACIAgkASABKAMkASAlXwYgDF8PIAlfFSAGXwYgAxgGIANfBiAgJAEcARgBHAEUARAJDAEEBBQBEAIgCCQBIAEoAyQBICVfBiAMXwYYCSAJXxUgBl8GIAxfBiAgJAEcARgBHAEUARAJDAEEAgEBBAEQAyAIJAEgASgBLAIkASAlXwYgDF8GGAkgCV8VIAZfBiAMXwYgICQBHAEYARwBFAEQBgwBEAIMAQQCAQEEARADIAgkASABKAEsAiQBICVfBiAMXwYYCSAJXxUgBl8GIAxfBiAgJAEcARgBHAEUARAGDAEQAgwBBAIBAQQBEAMkASAHJAEgASgBLAIkASAlXwYgDF8SIAZfBhgJXwYgBl8GIAxfBiAgJAEcARgBHAEUARAGDAEQAgwBBAIBAQQBEAMkASAHJAEgASgBLAIkASAlXwYgDF8SIAZfBhgJXwYgBl8GIAxfBiAgJAEcARgBHAEUARAGDAEQAgwBBAIBAQQBEAMkASAHJAEgASgBLAIkASAlXwYgDF8SIAZfBhgJXwYgBl8GIAxfBiAgJAEcARgBHAEUARAJDAEEAgEBBAEQAyQBIAckASABKAEsAiQBICVfBiAMXxIgBl8GIAlfBiAGXwYgDF8GICAkARwBGAEcARQBEAkMAQQCAQEEARADJAEgByQBIAEoASwCJAEgJV8GIAxfEiAGXwYgCV8GIAZfBiAMXwYgICQBHAEYARwBFAEQCQwBBAIBAQQBEAMkASAJKAEsAiQBICVfBiAMXxIgBl8GIAlfBiAGXwYgDF8GICAkARwBGAEcARQBEAkMAQQCAQEEARADJAEgCSgBLAIkASAlGAYgDBgSIAYYBiAJGAYgBhgGIAwYBiAfJAIcARgBHAEUARAJDAEEAgEBBAEQAyQBIAkoASwCJAEgJRgGIAwYEiAGGAYgCRgGIAYYBiAMGAYgHyQCHAEYARwBFAEQCQwBBAIBAQQBEAMkASAJKAEsAiQBICUYBiAMGBIgBhgGIAkYBiAGGAYgDBgGIB8kAhwBGAEcARQBEAkMAQQCAQEEARADJAEgByQBIAEoASwCJAEgoiQBHAEYARwBFAEQCQwBBAIBAQQBEAMkASAFJAEgASQBIAEoASwBKAIgoiQBGAMUARAJDAEEAgEBBAEQAyAHJAMoASwBKAEkASCiJAEYAxQBEAkMAQQCAQEEARADIAUkBSgBLAIkASChJAIYAhwBFAEQCQwBBAIBAQQBEAMgBCQCIAEcBBgCHAEgniQBIAEcAxABDAYQBgwBBAQQAyAFJAEcARgGHAEkASCdJAEgARwDDAEIAgwEEAYMAQQEEAMkAiABJAMgARgGHAEkAiCcJAIcASACEAEIAgwEEAYMAQQEEAMkAyAEHAEYBRwBIAEcAiCYJAEgARwBIAEcARQBGAIMChADDAEEBBADJAEgASQBHAEYAhwBGAogAiQBIJUkARwBGAIUAQwOEAIMAQQEFAEQAiQDHAEYARwCGAkcASQPIAgkBCAIJAggCCQGIAokCCAoJAggGyQDHAEYARwBFAEMCwgCDAEQAgwBBAMBARABDAEQASQDHAEYARwBGAskAiAXJAMgASQBIHgkAxwBGAEcARQBDAIIAQwHCAMMARACCAEBAwAEEAMYDhwBGAEcARhsHAIYGhwIGAIcAhgCEAEMAwgBDAEIAgwHCAMEAgEBAAcMAhABFAEcARilDAEIAwwCCAIMBggCDAEEAQEBBAEBAQAHDAEQAQwBGAEcAxgNHAIYARyTDAEIBwwFCAEMAwQCAQIABwEDDAEUAxwBGAwUlgwCCAUMBggEAQMACwQBEAEMARABGAscAhQBEJUMAQgHDAUIAQQBAQIADgQBEAEMARABHAEYCRwDFAEMARCUDAEIBwwECAIEAwAOAQEMAQgBDAEYAhQBGAoQAQwBEBUMARB9DAUIBAwCCAQBAwASDAIQARgHEAQMARAVDAEQggwCCAEMAwQDAQEAFRABDAEQARgFHAEYARADDBMQAwx6EAoMAQgDDAIIAQEDABUQAxwHEAIMDhAKDAEQAwweEAgMBBAWDCIQDgwFEAkMAwgCDAIEAQEDABgMARAFFAEQoAgBBAEIAQEBABsMBhAzDAkQCgwCEFkIAQQCAQEAGwgBEAcMAxCcCAEEAgEBABsBAQQDCAEMAwgGDAoIDgwUCCwMIggODBEBAwAgBKMAIwQBAQEEnwECACIBAQRrAQEECwEBBCsAEQ==', w:198, h:191 };
const hbHex = (h) => { h = String(h || '').replace('#', ''); if (h.length === 3) h = h.replace(/./g, '$&$&'); const n = parseInt(h, 16); return isNaN(n) || h.length !== 6 ? null : [n >> 16 & 255, n >> 8 & 255, n & 255]; };
const hbMix = (a, b, t) => [0, 1, 2].map(i => Math.round(a[i] + (b[i] - a[i]) * t));
const hbLum = (c) => (0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]) / 255;
// face: the tile; rim: what its bevel lightens toward; icon: the house, the people and the letters
function hbTileColors(){
  const B = (APP && APP.brand) || {};
  if (SOLO_HOOD) return { face:[248, 120, 0], rim:[255, 214, 150], dark:[60, 14, 0], icon:[248, 232, 200], iconDark:[150, 110, 60] };
  if (B.isAce) return { face:[22, 22, 24], rim:[218, 174, 93], dark:[0, 0, 0], icon:[218, 174, 93], iconDark:[120, 88, 34] };
  const face = hbHex(B.accent) || [244, 113, 30], light = hbLum(face) > 0.62;
  // a pale brand color keeps dark lettering so the word still reads
  return { face, rim:hbMix(face, [255, 255, 255], 0.55), dark:hbMix(face, [0, 0, 0], 0.8),
    icon: light ? [24, 24, 28] : [250, 247, 240], iconDark: light ? [70, 70, 76] : hbMix(face, [250, 247, 240], 0.55) };
}
function hbPaintTile(cv, which){
  const A = HB_TILE_ART, raw = atob(A[which]), c = hbTileColors();
  cv.width = A.w; cv.height = A.h;
  const x = cv.getContext('2d'), img = x.createImageData(A.w, A.h), d = img.data;
  // a level is 0.04 of lightness away from the plain face; these spans set how far the bevel and shadows reach
  const paint = (base, up, down, lv) => { const t = (lv - 31) / 100; return t >= 0 ? hbMix(base, up, Math.min(1, t / 0.3)) : hbMix(base, down, Math.min(1, -t / 0.3)); };
  let p = 0;
  for (let i = 0; i < raw.length; i += 2) {
    const v = raw.charCodeAt(i), n = raw.charCodeAt(i + 1);
    let col = null;
    if (v >= 64) col = paint(c.icon, [255, 255, 255], c.iconDark, v - 64);
    else if (v >= 1) col = paint(c.face, c.rim, c.dark, v - 1);
    for (let j = 0; j < n; j++, p += 4) if (col) { d[p] = col[0]; d[p + 1] = col[1]; d[p + 2] = col[2]; d[p + 3] = 255; }
  }
  x.putImageData(img, 0, 0);
}

// Every company has it (Duncan 2026-12-15), not just the Solo and Ace suburbs; the tiles take each brand's colors.
if (typeof mountCreator === 'function' && typeof drawSprite === 'function') appSafe('home base', () => {
  document.head.insertAdjacentHTML('beforeend', `<style>
    .hb-btn{ position:absolute; right:14px; z-index:40; display:none; width:54px; height:52px; padding:0; border:0; border-radius:8px; cursor:pointer;
      background:none; align-items:center; justify-content:center;
      filter:drop-shadow(0 6px 10px rgba(0,0,0,.5)); }
    .hb-btn:active{ transform:scale(.96); }
    .hb-tile{ width:100%; height:100%; display:block; pointer-events:none; }
    .hb-badge{ position:absolute; top:-7px; right:-7px; min-width:21px; height:21px; padding:0 5px; border-radius:11px; background:#ff3b3b; color:#fff; border:2px solid #0b0b0d;
      font:800 11.5px/17px 'Barlow', sans-serif; text-align:center; pointer-events:none; box-shadow:0 2px 6px rgba(0,0,0,.45); animation:hbBadge 2.4s ease-in-out infinite; }
    .hb-badge[hidden]{ display:none; }
    @keyframes hbBadge{ 0%, 70%, 100%{ transform:none; } 78%{ transform:translateY(-3px) scale(1.08); } 86%{ transform:none; } }
    /* SLAB Slots lives inside Home base now: no button of its own on the Lab, and its sheet opens over the warehouse */
    #phone .sl-fab{ display:none !important; }
    #phone .sl{ z-index:88; }
    .hb-slot{ position:absolute; z-index:3; border:0; padding:0; background:none; cursor:pointer; border-radius:10px; }
    .hb-slot.hot::after{ content:''; position:absolute; inset:-4px; border-radius:12px; animation:hbPulse 1.9s ease-in-out infinite; pointer-events:none; }
    .hb-slot .hb-badge{ top:-9px; right:-9px; }
    .hb-rack-hit .hb-badge{ top:-10px; left:-8px; right:auto; }
    .hb.dressing .hb-slot{ pointer-events:none; }
    @media (prefers-reduced-motion: reduce){ .hb-badge, .hb-slot.hot::after{ animation:none; } }
    #phone.hb-lab .hb-btn{ display:inline-flex; }
    .hb{ position:absolute; inset:0; z-index:86; background:#060608; overflow:hidden; animation:hbIn .45s var(--ease-out, ease-out); }
    .hb.leaving{ opacity:0; transition:opacity .3s ease; }
    @keyframes hbIn{ from{ opacity:0; } }
    .hb-scene{ position:absolute; left:0; top:0; right:0; bottom:0; transition:transform .6s var(--ease-out, ease-out); will-change:transform; }
    .hb.dressing .hb-scene{ transform:translateY(var(--hb-lift, 0px)); }
    .hb-scene canvas{ position:absolute; image-rendering:pixelated; pointer-events:none; }
    .hb-scene canvas.hb-hd{ image-rendering:auto; }
    .hb-glow{ filter:blur(5px); mix-blend-mode:screen; opacity:.9; }
    .hb-sign{ filter:drop-shadow(0 0 1.5px #fff6e8) drop-shadow(0 0 7px #ff8a1f) drop-shadow(0 0 20px rgba(255,138,31,.55)); animation:hbFlicker 7s infinite; }
    .hb-sign-refl{ filter:blur(5px); opacity:.3; transform:scaleY(-1); }
    .hb-tv{ border-radius:1px; box-shadow:0 0 14px rgba(90,200,140,.25); transition:box-shadow .4s ease; }
    .hb-tv.tv-off{ box-shadow:none; }
    /* TV off: a black glass panel with a faint sheen; turning off folds the picture into a bright line, on flashes it back */
    .hb-tv-off{ position:absolute; pointer-events:none; opacity:0; background:linear-gradient(135deg, #15171c 0%, #07080a 45%, #101216 60%, #050506 100%); }
    .hb-tv-off.on{ opacity:1; }
    .hb-tv-wire{ position:absolute; pointer-events:none; display:none; background:#474a54; }
    .hb-tv-wire.on{ display:block; }
    .hb-tv-off::after{ content:''; position:absolute; left:0; right:0; top:50%; height:2px; margin-top:-1px; background:#e9fff4; box-shadow:0 0 8px #bfffe0; opacity:0; }
    .hb-tv-off.to-off::after{ animation:hbTvOff .45s ease-in forwards; }
    .hb-tv-off.to-on{ animation:hbTvOn .35s ease-out forwards; }
    @keyframes hbTvOff{ 0%{ opacity:1; transform:scaleY(40); } 60%{ opacity:1; transform:scaleY(1) scaleX(1); } 100%{ opacity:0; transform:scaleY(1) scaleX(0); } }
    @keyframes hbTvOn{ 0%{ opacity:1; background:#e9fff4; } 100%{ opacity:0; } }
    .hb-tv-hit, .hb-car-hit{ position:absolute; z-index:2; padding:0; border:0; background:none; cursor:pointer; -webkit-tap-highlight-color:transparent; }
    /* the car: a honk shakes it, the lamps flash twice and the headlights throw a beam on the floor */
    .hb-car.honk{ animation:hbHonk .5s steps(2) 2; }
    @keyframes hbHonk{ 0%,100%{ transform:translate(0,0); } 25%{ transform:translate(-1px,1px); } 50%{ transform:translate(1px,0); } 75%{ transform:translate(0,-1px); } }
    .hb-lamp{ position:absolute; pointer-events:none; border-radius:50%; opacity:0; background:radial-gradient(circle, var(--c) 0%, transparent 70%); mix-blend-mode:screen; }
    .hb-lamp.hb-beam{ border-radius:0; background:linear-gradient(90deg, rgba(255,244,200,.55), rgba(255,244,200,0)); clip-path:polygon(0 42%, 100% 0, 100% 100%, 0 58%); filter:blur(2px); }
    .hb-lamp.flash{ animation:hbLamp 1.1s steps(1) forwards; }
    @keyframes hbLamp{ 0%{ opacity:1; } 18%{ opacity:0; } 32%{ opacity:1; } 50%{ opacity:0; } 64%{ opacity:1; } 82%{ opacity:.2; } 100%{ opacity:0; } }
    .hb-honk{ position:absolute; z-index:3; pointer-events:none; transform:translate(-50%, -100%); font:400 9px/1 'Press Start 2P', ui-monospace, monospace; color:#fff; text-shadow:2px 2px 0 #000; white-space:nowrap; animation:hbHonkTxt 1.3s ease-out forwards; }
    @keyframes hbHonkTxt{ 0%{ opacity:0; transform:translate(-50%, -80%) scale(.8); } 15%{ opacity:1; transform:translate(-50%, -100%) scale(1.1); } 70%{ opacity:1; } 100%{ opacity:0; transform:translate(-50%, -160%); } }
    @media (prefers-reduced-motion: reduce){ .hb-car.honk, .hb-honk{ animation:none; } }
    @keyframes hbFlicker{ 0%, 90%, 100%{ opacity:1; } 91%{ opacity:.5; } 92%{ opacity:1; } 94.5%{ opacity:.72; } 95.5%{ opacity:1; } }
    .hb-me-refl{ opacity:.2; transform:scaleY(-1); -webkit-mask-image:linear-gradient(to top, #000 0%, transparent 45%); mask-image:linear-gradient(to top, #000 0%, transparent 45%); }
    .hb-shade{ position:absolute; inset:0; pointer-events:none;
      background:radial-gradient(90% 38% at 50% 10%, rgba(120,96,255,.16), transparent 70%), radial-gradient(140% 90% at 50% 45%, transparent 55%, rgba(0,0,0,.55) 100%); }
    .hb-top{ position:absolute; left:14px; right:14px; top:calc(env(safe-area-inset-top, 0px) + 14px); z-index:8; display:flex; align-items:center; gap:11px; }
    .hb-back{ width:42px; height:42px; flex:none; border-radius:13px; display:grid; place-items:center; cursor:pointer; color:#fff; font-size:20px;
      background:rgba(18,18,22,.72); border:1px solid rgba(255,255,255,.12); -webkit-backdrop-filter:blur(8px); backdrop-filter:blur(8px); }
    .hb-title{ color:#fff; font:800 15px/1 'Barlow', sans-serif; letter-spacing:.16em; text-transform:uppercase; text-shadow:0 2px 10px rgba(0,0,0,.6); }
    .hb-title small{ display:block; margin-top:4px; font:600 12px/1 'Barlow', sans-serif; letter-spacing:.02em; text-transform:none; color:rgba(255,255,255,.6); }
    .hb-rack-hit{ position:absolute; z-index:3; border:0; padding:0; background:none; cursor:pointer; border-radius:12px; }
    .hb-rack-hit::after{ content:''; position:absolute; inset:-3px; border-radius:14px; animation:hbPulse 1.9s ease-in-out infinite; }
    .hb.dressing .hb-rack-hit{ pointer-events:none; }
    .hb.dressing .hb-rack-hit::after{ animation:none; }
    @keyframes hbPulse{ 0%, 100%{ box-shadow:0 0 0 1.5px rgba(255,190,90,0); } 50%{ box-shadow:0 0 0 1.5px rgba(255,190,90,.5), 0 0 26px rgba(255,150,50,.3); } }
    .hb-tip{ position:absolute; z-index:4; transform:translate(-50%, 0); background:#fff; color:#111; font:800 13.5px/1.15 'Barlow', sans-serif; padding:9px 12px;
      border-radius:13px; white-space:nowrap; box-shadow:0 8px 22px rgba(0,0,0,.45); animation:hbBob 1.7s ease-in-out infinite; transition:opacity .2s; pointer-events:none; }
    .hb-tip::after{ content:''; position:absolute; left:var(--hb-tail, 50%); top:-6px; margin-left:-6px; border:6px solid transparent; border-top:0; border-bottom-color:#fff; }
    .hb.dressing .hb-tip{ opacity:0; }
    @keyframes hbBob{ 50%{ margin-top:-5px; } }
    .hb-panel{ position:absolute; left:0; right:0; bottom:0; height:min(55%, 470px); z-index:6; display:flex; flex-direction:column;
      padding:14px 14px calc(env(safe-area-inset-bottom, 0px) + 12px); border-radius:22px 22px 0 0;
      background:rgba(13,13,16,.95); border-top:1px solid rgba(218,174,93,.35); box-shadow:0 -14px 40px rgba(0,0,0,.55);
      -webkit-backdrop-filter:blur(12px); backdrop-filter:blur(12px);
      transform-origin:var(--hb-ox, 70%) var(--hb-oy, -40%); transform:scale(.12); opacity:0; pointer-events:none;
      transition:transform .4s var(--ease-out, ease-out), opacity .22s ease; }
    .hb.dressing .hb-panel{ transform:none; opacity:1; pointer-events:auto; }
    .hb-panel-head{ display:flex; align-items:center; justify-content:space-between; gap:10px; margin:0 2px 10px; }
    .hb-panel-head b{ display:block; color:#fff; font:800 17px/1.1 'Barlow', sans-serif; }
    .hb-panel-head span{ display:block; margin-top:3px; color:rgba(255,255,255,.55); font:500 12.5px/1.2 'Barlow', sans-serif; }
    .hb-done{ flex:none; height:36px; padding:0 16px; border-radius:18px; border:0; cursor:pointer; background:var(--amber, #daae5d); color:#0b0b0d; font:800 13.5px/1 'Barlow', sans-serif; }
    .hb-creator{ flex:1; min-height:0; overflow-y:auto; overscroll-behavior:contain; scrollbar-width:none; }
    .hb-creator::-webkit-scrollbar{ display:none; }
  </style>`);

  // ---- the button: bottom right, over the Lab ----
  const phone = $('phone'); if (!phone) return;
  const btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'hb-btn'; btn.id = 'hb-btn';
  btn.setAttribute('aria-label', 'Home base'); btn.title = 'Home base';
  btn.innerHTML = '<canvas class="hb-tile" aria-hidden="true"></canvas><span class="hb-badge" hidden></span>';
  hbPaintTile(btn.querySelector('canvas'), 'home');
  phone.appendChild(btn);
  // Owners, managers and admins have the My team button in this corner (on Ace, the first place with both): Home base
  // stacks just above it then, instead of hiding under it
  const place = () => { const nav = phone.querySelector('.navbar'); const gap = nav ? Math.max(nav.offsetHeight, Math.round(phone.getBoundingClientRect().bottom - nav.getBoundingClientRect().top)) : 76;
    const team = $('mt-fab'), up = team && !team.hidden && team.offsetHeight && getComputedStyle(team).display !== 'none' ? phone.clientHeight - team.offsetTop + 10 : 0;
    btn.style.bottom = Math.max(gap + 14, up) + 'px'; };
  const onLab = () => { const pg = $('page-courses'); phone.classList.toggle('hb-lab', !!(pg && pg.classList.contains('visible'))); place(); };
  const pgc = $('page-courses'); if (pgc) new MutationObserver(onLab).observe(pgc, { attributes:true, attributeFilter:['class'] });
  onLab(); window.addEventListener('resize', place); setTimeout(place, 600); setTimeout(place, 2000);
  // the team button shows once the role is in, and gets swapped for a fresh copy
  const mo = new MutationObserver(place); mo.observe(phone, { childList:true });
  const watchTeam = () => { const t = $('mt-fab'); if (t) mo.observe(t, { attributes:true, attributeFilter:['hidden'] }); }; watchTeam();
  new MutationObserver(watchTeam).observe(phone, { childList:true });
  btn.addEventListener('click', () => { haptic('tap'); openHomeBase(); });

  // ---- the My team button (owners, managers, admins) wears a matching tile: TEAM, in the HOME tile's frame and pixels ----
  // (drawn once from the HOME art and stored here, like HOME: building it on the phone failed in the iOS web view)
  document.head.insertAdjacentHTML('beforeend', `<style>
    #phone .mt-fab{ width:54px; height:52px; padding:0; border:0; border-radius:8px; gap:0; font-size:0; color:transparent;
      background:none; box-shadow:none; filter:drop-shadow(0 6px 10px rgba(0,0,0,.5)); }
    #phone .mt-fab > *:not(.hb-tile){ display:none; }
    #phone .mt-fab:active{ transform:scale(.96); box-shadow:none; }
  </style>`);
  // the bridge swaps the button for a fresh copy (and a copied canvas comes over blank), so paint whichever one is there
  const teamTile = () => { const t = $('mt-fab'); if (!t) return; if (!t.getAttribute('aria-label')) t.setAttribute('aria-label', 'My team');
    let cv = t.querySelector('canvas.hb-tile'); if (cv && cv.dataset.painted === String(t._hbTile)) return;
    if (!cv) { cv = document.createElement('canvas'); cv.className = 'hb-tile'; cv.setAttribute('aria-hidden', 'true'); t.prepend(cv); }
    hbPaintTile(cv, 'team'); t._hbTile = Math.random(); cv.dataset.painted = String(t._hbTile); };
  teamTile(); new MutationObserver(teamTile).observe(phone, { childList:true });

  // ---- what's waiting at Home base: spins at SLAB Slots, and gear unlocked since the rep last opened the rack ----
  const SEEN_KEY = 'slab.hb.seen.' + ((APP && APP.me && APP.me.id) || 'me');
  const unlockedGear = () => { const out = []; try { const xp = gearXP(); Object.keys(GEAR).forEach(slot => (GEAR[slot] || []).forEach(g => {
    if ((typeof gearVisible !== 'function' || gearVisible(g)) && !limitedLocked(g.id) && !(g.xp > xp)) out.push(slot + ':' + g.id); })); } catch (e) {} return out; };
  const seenGear = () => { try { const v = JSON.parse(localStorage.getItem(SEEN_KEY) || 'null'); return Array.isArray(v) ? v : null; } catch (e) { return null; } };
  const markGearSeen = () => { try { localStorage.setItem(SEEN_KEY, JSON.stringify(unlockedGear())); } catch (e) {} };
  // the first time, everything already unlocked counts as seen: only what unlocks from here on is new
  if (!seenGear()) markGearSeen();
  const newGear = () => { const seen = new Set(seenGear() || []); return unlockedGear().filter(k => !seen.has(k)).length; };
  const spinsWaiting = () => { const st = typeof SLOT !== 'undefined' && SLOT.state; return st && st.enabled ? Math.max(0, st.spins || 0) : 0; };
  const setBadge = (b, n) => { if (!b) return; b.hidden = !(n > 0); b.textContent = n > 9 ? '9+' : String(n); };
  let open = null;   // the open Home base, if any
  const hbNotify = () => {
    const spins = spinsWaiting(), fresh = newGear(), n = spins + fresh;
    setBadge(btn.querySelector('.hb-badge'), n);
    btn.setAttribute('aria-label', 'Home base' + (n ? ` (${[spins ? spins + ' spin' + (spins === 1 ? '' : 's') : '', fresh ? fresh + ' new piece' + (fresh === 1 ? '' : 's') : ''].filter(Boolean).join(', ')})` : ''));
    if (open && open.slot) open.slot(spins, fresh);
  };
  if (typeof slotRender === 'function') { const baseSlotRender = slotRender; slotRender = function(){ const r = baseSlotRender.apply(this, arguments); try { hbNotify(); } catch (e) {} return r; }; }
  hbNotify(); setInterval(() => { if (phone.classList.contains('hb-lab') || open) hbNotify(); }, 4000);
  setTimeout(place, 0);

  // ---- the room: one pixel picture, 192 wide, in true perspective, seen from a little above head height ----
  const hash = (a, b) => (((a | 0) * 73856093) ^ ((b | 0) * 19349663) ^ 0x5bd1e995) >>> 0;
  const rgb = (h) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const mixc = (a, b, t) => [0, 1, 2].map(i => Math.round(a[i] + (b[i] - a[i]) * t));
  const noise = (x, y) => { const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi, h = (a, b) => (hash(a, b) % 1000) / 1000,
    sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy), a = h(xi, yi) + (h(xi + 1, yi) - h(xi, yi)) * sx, b = h(xi, yi + 1) + (h(xi + 1, yi + 1) - h(xi, yi + 1)) * sx; return a + (b - a) * sy; };
  const W = 192, F = 150, CEIL = 1.7, FLOOR = -3.2, BACK = 9, CAR_LEN = 4.15;
  // the world, in meters: x right, y up from eye height (3.2 m off the floor), z away from you
  const layout = (H) => { const VY = Math.round(H * 0.27); return { H, VY,
    P:(X, Y, Z) => ({ x:W / 2 + F * X / Z, y:VY - F * Y / Z }),
    me:{ X:0.02, Z:2.9 }, rack:{ X0:0.768, X1:1.643, Z:2.634, top:FLOOR + 1.98 },   // Duncan 2026-12-17: ~1 cm lower on the phone (closer in, same left/right)
    car:{ X:-0.02, Z:7.3 }, sign:{ X:0.6, Y:FLOOR + 3.75, w:3.3 },
    tv:{ X0:-5.6, X1:-1.75, Y:FLOOR + 3.55 }, couch:{ X0:-4.9, X1:-2.35, Z:8.4 },
    pool:{ X0:-2.85, X1:-1.5, Z0:4.0, Z1:5.9, top:FLOOR + 0.8 }, lamp:{ X:-2.17, Z:4.95, Y:FLOOR + 1.7 },
    mezz:{ X0:2.05, Z0:7.0, deck:FLOOR + 2.9 } }; };
  const HEX = (() => { const R = 0.8, c = { X:0.3, Z:5.0 }, out = [c];
    for (let k = 0; k < 6; k++) { const a = Math.PI / 6 + k * Math.PI / 3; out.push({ X:c.X + Math.cos(a) * Math.sqrt(3) * R, Z:c.Z + Math.sin(a) * Math.sqrt(3) * R }); }
    return { R, centers:out }; })();
  const pen = (g) => ({
    R:(x, y, w, h, c) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), Math.max(1, Math.round(w)), Math.max(1, Math.round(h))); },
    quad:(pts, c) => { g.fillStyle = c; g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(Math.round(p.x), Math.round(p.y)) : g.moveTo(Math.round(p.x), Math.round(p.y))); g.closePath(); g.fill(); } });

  // ---- SLAB Slots: an upright casino slot machine on the floor at the front left, turned toward the room ----
  // Drawn like the pool table, in the room's own perspective and pixels, on a layer of its own so its lights can
  // run: t steps the marquee bulbs and the reels, hot (spins waiting) lights it all up. Returns the box it covers.
  const SM = { X:-1.44, Z:2.72, s:0.8, yaw:0.55, w:0.66, d:0.52, body:1.5, top:1.82 };
  function paintSlotMachine(cv, L, t, hot){
    const { P } = L, g = cv.getContext('2d'), { R, quad } = pen(g);
    g.clearRect(0, 0, cv.width, cv.height);
    const cs = Math.cos(SM.yaw), sn = Math.sin(SM.yaw);
    // u runs across the front (left to right), y up from the floor, w back into the machine (the front is at -d/2)
    const pt = (u, y, w) => P(SM.X + (u * cs - w * sn) * SM.s, FLOOR + y * SM.s, SM.Z + (u * sn + w * cs) * SM.s);   // s: its size
    const hw = SM.w / 2, hd = SM.d / 2, fw = -hd - 0.002;
    const face = (u0, u1, y0, y1, w, c) => quad([pt(u0, y1, w), pt(u1, y1, w), pt(u1, y0, w), pt(u0, y0, w)], c);
    const side = (u, y0, y1, w0, w1, c) => quad([pt(u, y1, w0), pt(u, y1, w1), pt(u, y0, w1), pt(u, y0, w0)], c);
    const lid = (u0, u1, y, w0, w1, c) => quad([pt(u0, y, w0), pt(u1, y, w0), pt(u1, y, w1), pt(u0, y, w1)], c);
    const line = (a, b, c) => { const n = Math.max(1, Math.ceil(Math.hypot(b.x - a.x, b.y - a.y))); for (let i = 0; i <= n; i++) R(a.x + (b.x - a.x) * i / n, a.y + (b.y - a.y) * i / n, 1, 1, c); };
    // the warm light it throws on the polished floor when it's lit, and its shadow
    if (hot) { const c = pt(0, 0, -hd - 0.35), rg = g.createRadialGradient(c.x, c.y, 0, c.x, c.y, F / SM.Z * 0.9);
      rg.addColorStop(0, 'rgba(255,170,70,.32)'); rg.addColorStop(1, 'rgba(255,170,70,0)'); g.fillStyle = rg; g.fillRect(c.x - 60, c.y - 40, 120, 80); }
    quad([pt(-hw - 0.06, 0, -hd - 0.08), pt(hw + 0.1, 0, -hd - 0.08), pt(hw + 0.1, 0, hd + 0.06), pt(-hw - 0.06, 0, hd + 0.06)], 'rgba(0,0,0,.5)');
    // the plinth, and the cabinet: red lacquer, the side in shadow, chrome on the front edges
    side(-hw, 0, 0.12, -hd, hd, '#0c0c0f'); face(-hw, hw, 0, 0.12, -hd, '#17171b'); R(pt(-hw, 0.12, -hd).x, pt(-hw, 0.12, -hd).y, pt(hw, 0.12, -hd).x - pt(-hw, 0.12, -hd).x, 1, '#3a3a42');
    side(-hw, 0.12, SM.body, -hd, hd, '#4a1418'); side(-hw + 0.004, 0.14, SM.body - 0.02, -hd + 0.06, -hd + 0.1, '#5e1c21');
    face(-hw, hw, 0.12, SM.body, -hd, '#8e2329');
    face(-hw, -hw + 0.06, 0.12, SM.body, fw, '#b9b6ae'); face(-hw, -hw + 0.02, 0.12, SM.body, fw - 0.001, '#ecebe6');
    face(hw - 0.06, hw, 0.12, SM.body, fw, '#7d7b75');
    // the coin tray: a dark mouth with a chrome lip
    face(-0.2, 0.2, 0.2, 0.32, fw, '#0b0b0d'); face(-0.2, 0.2, 0.2, 0.225, fw - 0.002, '#c9c5bb');
    // the belly glass: a sunburst behind a big gold 7
    face(-0.24, 0.24, 0.42, 0.84, fw, '#d9a63e'); face(-0.22, 0.22, 0.44, 0.82, fw, hot ? '#3a1250' : '#2a0f38');
    for (let i = 0; i < 5; i++) { const u = -0.2 + i * 0.1; quad([pt(0, 0.63, fw), pt(u - 0.015, 0.82, fw), pt(u + 0.015, 0.82, fw)], hot ? 'rgba(255,214,120,.55)' : 'rgba(255,214,120,.25)'); }
    face(-0.07, 0.08, 0.72, 0.77, fw - 0.002, '#ffd25a'); quad([pt(0.03, 0.72, fw - 0.002), pt(0.08, 0.72, fw - 0.002), pt(-0.01, 0.48, fw - 0.002), pt(-0.06, 0.48, fw - 0.002)], '#ffd25a');
    face(-0.07, 0.08, 0.765, 0.77, fw - 0.003, '#fff3c0');
    // the play deck: a ledge that sticks out, with the bet buttons and the big SPIN button lit on top
    lid(-hw + 0.02, hw - 0.02, 0.96, -hd - 0.13, -hd, '#2c2c33'); face(-hw + 0.02, hw - 0.02, 0.9, 0.96, -hd - 0.13, '#141418');
    side(-hw + 0.02, 0.9, 0.96, -hd - 0.13, -hd, '#0c0c0f');
    [[-0.22, '#2e8f6f', '#4fd1a5'], [-0.1, '#a07a2a', '#ffd25a'], [0.02, '#a07a2a', '#ffd25a'], [0.15, '#8e1a1a', '#ff4a4a']].forEach(([u, off, on], i) => {
      const a = pt(u, 0.965, -hd - 0.07), lit = hot && (i === 3 || (i + t) % 3 === 0); R(a.x - 1, a.y - 1, i === 3 ? 3 : 2, 2, lit ? on : off); });
    // the reel window: black bezel, three white reels, a gold pay line
    face(-0.26, 0.26, 1.04, 1.4, fw, '#0b0b0d'); face(-0.27, 0.27, 1.4, 1.43, fw, '#d9a63e'); face(-0.27, 0.27, 1.01, 1.04, fw, '#d9a63e');
    const SYM = ['#ff3b3b', '#ffd25a', '#4fd1a5', '#a77bff', '#ff8a1f'];
    for (let r = 0; r < 3; r++) {
      const u0 = -0.235 + r * 0.16, u1 = u0 + 0.15; face(u0, u1, 1.07, 1.37, fw - 0.001, '#f2efe6'); face(u0, u1, 1.07, 1.1, fw - 0.002, '#b9b4a6'); face(u0, u1, 1.34, 1.37, fw - 0.002, '#b9b4a6');
      const s = (r * 2 + (hot ? t : 0)) % 5, c = pt((u0 + u1) / 2, 1.22, fw - 0.003), m = pt((u0 + u1) / 2, 1.33, fw - 0.003);
      R(c.x - 1, c.y - 2, 3, 3, SYM[s]); R(c.x - 1, c.y - 2, 1, 1, 'rgba(255,255,255,.8)'); R(m.x - 1, m.y, 3, 1, SYM[(s + 1) % 5]);
    }
    { const a = pt(-0.25, 1.22, fw - 0.004), b = pt(0.25, 1.22, fw - 0.004); line({ x:a.x, y:a.y + 2 }, { x:b.x, y:b.y + 2 }, hot ? '#ffd25a' : '#9a7a2e'); }
    // the topper: a deeper lit box with the marquee, bulbs chasing round its edge
    const tw = hw + 0.03, td = hd + 0.02, ty0 = SM.body, ty1 = SM.top;
    side(-tw, ty0, ty1, -td, td, '#121216'); lid(-tw, tw, ty1, -td, td, '#2a2a31'); lid(-tw + 0.03, tw - 0.03, ty1 + 0.001, -td + 0.03, td - 0.03, '#202026');
    face(-tw, tw, ty0, ty1, -td, '#1a1a1f');
    face(-tw + 0.05, tw - 0.05, ty0 + 0.05, ty1 - 0.05, -td - 0.002, hot ? '#ff9a2a' : '#6a3a12');
    face(-tw + 0.08, tw - 0.08, ty0 + 0.08, ty1 - 0.08, -td - 0.003, hot ? '#ffd25a' : '#8a5a1e');
    // SLOTS, in blocky dark letters across the marquee
    { const L5 = [[0b111, 0b100, 0b111, 0b001, 0b111], [0b100, 0b100, 0b100, 0b100, 0b111], [0b111, 0b101, 0b101, 0b101, 0b111], [0b111, 0b010, 0b010, 0b010, 0b010], [0b111, 0b100, 0b111, 0b001, 0b111]];
      const cw = 0.072, ch = 0.032, u0 = -(5 * cw * 4 - cw) / 2 / 1, y0 = (ty0 + ty1) / 2 + ch * 2.5;
      L5.forEach((rows, li) => rows.forEach((bits, ri) => { for (let b = 0; b < 3; b++) if (bits & (4 >> b)) {
        const u = u0 + li * cw * 4 + b * cw * 1.0, p = pt(u + cw / 2, y0 - ri * ch, -td - 0.004); R(p.x, p.y, 1, 1, hot ? '#5a1a00' : '#2a1606'); } })); }
    const bulbs = []; for (let i = 0; i <= 8; i++) { const u = -tw + 0.03 + (2 * tw - 0.06) * i / 8; bulbs.push(pt(u, ty1 - 0.025, -td - 0.004), pt(u, ty0 + 0.025, -td - 0.004)); }
    bulbs.forEach((p, i) => { const on = hot ? (i + t) % 3 !== 0 : i % 4 === 0; R(p.x, p.y, 1, 1, on ? '#fff6d0' : '#6a5a3a'); });
    // the lever on the right side: a chrome arm up from a pivot, a red ball on top
    { const pv = pt(hw + 0.05, 1.0, -0.06), tp = pt(hw + 0.07, 1.48, -0.06); R(pv.x - 1, pv.y - 1, 3, 3, '#26262c'); line(pv, tp, '#d8d5cc'); line({ x:pv.x + 1, y:pv.y }, { x:tp.x + 1, y:tp.y }, '#8a877f');
      R(tp.x - 1, tp.y - 3, 4, 4, '#c41e1e'); R(tp.x - 1, tp.y - 3, 2, 1, '#ff8080'); }
    // a little halo round the topper when it's lit
    if (hot) { const c = pt(0, (ty0 + ty1) / 2, -td), rg = g.createRadialGradient(c.x, c.y, 2, c.x, c.y, 26); rg.addColorStop(0, 'rgba(255,200,90,.28)'); rg.addColorStop(1, 'rgba(255,200,90,0)');
      g.globalCompositeOperation = 'destination-over'; g.fillStyle = rg; g.fillRect(c.x - 30, c.y - 30, 60, 60); g.globalCompositeOperation = 'source-over'; }
    const pts = [pt(-tw, ty1, -td), pt(tw, ty1, td), pt(-tw, ty1, td), pt(hw, 0, -hd), pt(-hw, 0, -hd), pt(hw + 0.09, 1.5, -0.06)];
    const xs = pts.map(p => p.x), ys = pts.map(p => p.y);
    return { x:Math.min(...xs) - 2, y:Math.min(...ys) - 4, w:Math.max(...xs) - Math.min(...xs) + 4, h:Math.max(...ys) - Math.min(...ys) + 6 };
  }

  function paintRoom(H){
    const L = layout(H), { VY, P } = L;
    const bg = document.createElement('canvas'); bg.width = W; bg.height = H;
    const g = bg.getContext('2d'), id = g.createImageData(W, H), d = id.data;
    const put = (x, y, c) => { const i = (y * W + x) * 4; d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; d[i + 3] = 255; };
    const yCeilBack = VY - F * CEIL / BACK, yFloorBack = VY - F * FLOOR / BACK;
    const RIB = [rgb('#0c0d10'), rgb('#14161a'), rgb('#1b1d22'), rgb('#25282e')], WALL = [rgb('#16151d'), rgb('#1b1a24'), rgb('#121117')];
    const FL = [rgb('#1e1f24'), rgb('#2a2b31'), rgb('#33343b')], JOINT = rgb('#15161a'), PURPLE = rgb('#3b2f7a');
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      if (y < yCeilBack) {                                   // the ceiling: black corrugated deck, ribs running back
        const Z = F * CEIL / (VY - y), X = (x - W / 2) * Z / F, ph = ((X / 0.22) % 1 + 1) % 1;
        let c = ph < 0.12 ? RIB[3] : ph < 0.5 ? RIB[2] : ph < 0.62 ? RIB[0] : RIB[1];
        if (Math.abs(((Z + 0.2) % 3) - 1.5) > 1.38) c = RIB[0];      // steel joists across
        put(x, y, mixc(c, [6, 6, 9], Math.min(1, Math.max(0, (Z - 3) / 9)))); continue;
      }
      if (y < yFloorBack) {                                  // the back wall: painted block, washed in purple from the lights
        const X = (x - W / 2) * BACK / F, Y = (VY - y) * BACK / F, row = Math.floor(Y / 0.2), off = row & 1 ? 0.2 : 0;
        const mortar = (((Y / 0.2) % 1 + 1) % 1) < 0.14 || ((((X + off) / 0.4) % 1 + 1) % 1) < 0.07;
        let c = mortar ? WALL[2] : hash(Math.floor((X + off) / 0.4), row) % 3 ? WALL[0] : WALL[1];
        c = mixc(c, PURPLE, Math.max(0, Math.min(0.35, (Y + 1.2) / 6)));
        put(x, y, c); continue;
      }
      // the floor: polished concrete, cloudy, with saw-cut joints
      const Z = F * -FLOOR / (y - VY), X = (x - W / 2) * Z / F, n = noise(X * 1.3, Z * 1.3) * 0.7 + noise(X * 5, Z * 5) * 0.3;
      let c = n < 0.38 ? FL[0] : n < 0.66 ? FL[1] : FL[2];
      if (Math.abs(((X + 30) % 3) - 1.5) > 1.47 || Math.abs(((Z + 30) % 2.5) - 1.25) > 1.23) c = JOINT;
      c = mixc(c, [12, 12, 16], Math.min(0.7, Math.max(0, (Z - 4) / 9)));
      put(x, y, c);
    }
    g.putImageData(id, 0, 0);
    const { R, quad } = pen(g);
    R(0, yFloorBack - 2, W, 2, '#0d0d11');                    // the base along the back wall

    // the mezzanine, back right: a steel deck on posts, cable railing, the dark space under it with a roll-up door
    const M = L.mezz, dk = M.deck;
    { const a = P(M.X0, dk, M.Z0), f2 = P(M.X0, dk - 0.32, M.Z0), fl0 = P(M.X0, FLOOR, M.Z0);
      g.fillStyle = '#0b0b0e'; g.fillRect(Math.round(a.x), Math.round(f2.y), W, Math.round(fl0.y - f2.y));
      const dl = P(2.6, FLOOR, BACK), dr = P(4.8, FLOOR, BACK), dt = P(2.6, FLOOR + 2.3, BACK);
      R(dl.x, dt.y, dr.x - dl.x, dl.y - dt.y, '#1c1d22'); for (let y = Math.round(dt.y) + 1; y < dl.y; y += 2) R(dl.x, y, dr.x - dl.x, 1, '#24262c');
      R(a.x, a.y, W, Math.max(2, f2.y - a.y), '#050506'); R(a.x, a.y, W, 1, '#2a2c33');
      [M.X0 + 0.05, 3.6].forEach(X => { const t = P(X, dk - 0.32, M.Z0), f = P(X, FLOOR, M.Z0); R(t.x - 1, t.y, 3, f.y - t.y, '#060607'); R(t.x - 1, t.y, 1, f.y - t.y, '#22242a'); });
      const rt = P(M.X0, dk + 1.05, M.Z0);
      for (let X = M.X0 + 0.02; X < 7; X += 1.15) { const t = P(X, dk + 1.05, M.Z0), bt = P(X, dk, M.Z0); R(t.x, t.y, 1, bt.y - t.y, '#0a0a0c'); }
      R(rt.x, rt.y, W, 1, '#0a0a0c'); for (let k = 1; k <= 5; k++) { const c = P(M.X0, dk + 1.05 * k / 6, M.Z0); R(rt.x, c.y, W, 1, k % 2 ? '#7d828c' : '#5d626b'); }
    }

    // the sign's mount: two thin wires up to the ceiling
    { const S = L.sign, hw = S.w / 2, top = S.Y + S.w * 284 / 500 / 2;
      [-hw * 0.8, hw * 0.8].forEach(dx => { const a = P(S.X + dx, top, BACK - 0.05), b = P(S.X + dx, CEIL, BACK - 0.05); R(a.x, b.y, 1, a.y - b.y, '#3a3b44'); }); }

    { const Lm = L.lamp; [Lm.Z - 0.5, Lm.Z + 0.5].forEach(Z => { const a = P(Lm.X, CEIL, Z), b = P(Lm.X, Lm.Y + 0.14, Z); R(a.x, a.y, 1, b.y - a.y, '#2b2c33'); }); }   // the pool lamp's wires
    // the TV: a big black panel on the back wall, a soundbar under it (the picture is its own canvas)
    const T = L.tv, th = (T.X1 - T.X0) * 9 / 16, tz = BACK - 0.06;
    const ta = P(T.X0, T.Y + th / 2, tz), tb = P(T.X1, T.Y - th / 2, tz);
    R(ta.x - 1, ta.y - 1, tb.x - ta.x + 3, tb.y - ta.y + 3, '#050506');
    R(ta.x, ta.y, tb.x - ta.x, tb.y - ta.y, '#0c0c0f'); R(ta.x, ta.y, tb.x - ta.x, 1, '#2c2d34');
    const tvRect = { x:Math.round(ta.x) + 1, y:Math.round(ta.y) + 1, w:Math.round(tb.x - ta.x) - 2, h:Math.round(tb.y - ta.y) - 2 };
    { const a = P(T.X0 + 0.7, T.Y - th / 2 - 0.2, tz), b = P(T.X1 - 0.7, T.Y - th / 2 - 0.36, tz); R(a.x, a.y, b.x - a.x, b.y - a.y, '#141418'); R(a.x, a.y, b.x - a.x, 1, '#2a2b31'); }

    // the couch, under the TV, its back to you: cognac leather, three cushions, rolled arms
    { const C = L.couch, cz = C.Z, cp = F / cz, x0 = P(C.X0, FLOOR, cz).x, x1 = P(C.X1, FLOOR, cz).x, fl = P(C.X0, FLOOR, cz).y;
      const yAt = (h) => P(0, FLOOR + h, cz).y, bt = yAt(0.9), at = yAt(0.64), aw = Math.max(3, 0.24 * cp);
      R(x0 + 1, bt, x1 - x0 - 2, 1, '#9a7a68'); R(x0, bt + 1, x1 - x0, fl - bt - 1, '#5a3322'); R(x0, bt + 1, x1 - x0, 1, '#7b4b31');
      R(x0, bt + 2, x1 - x0, 1, '#6a3e28');
      for (let i = 1; i < 3; i++) { const x = x0 + aw + (x1 - x0 - 2 * aw) * i / 3; R(x, bt + 2, 1, fl - bt - 5, '#391c10'); }
      [x0 - 1, x1 - aw + 1].forEach(x => { R(x, at, aw, fl - at, '#663a26'); R(x, at, aw, 1, '#8c5a3c'); R(x, at + 1, 1, fl - at - 1, '#7a4a31'); });
      R(x0 - 1, fl - 2, x1 - x0 + 2, 2, '#24130b'); R(x0 - 1, fl, x1 - x0 + 2, 1, '#0a0a0c'); }

    // the honeycomb of tube lights on the ceiling, and their reflection in the floor
    const glow = document.createElement('canvas'); glow.width = W; glow.height = H; const gg = glow.getContext('2d');
    const edges = []; HEX.centers.forEach(c => { for (let k = 0; k < 6; k++) { const a0 = k * Math.PI / 3, a1 = (k + 1) * Math.PI / 3;
      edges.push([{ X:c.X + Math.cos(a0) * HEX.R, Z:c.Z + Math.sin(a0) * HEX.R }, { X:c.X + Math.cos(a1) * HEX.R, Z:c.Z + Math.sin(a1) * HEX.R }]); } });
    const tube = (Yp, ctx, col, wf) => edges.forEach(([a, b]) => { for (let i = 0; i < 24; i++) { const t0 = i / 24, t1 = (i + 1) / 24;
      const A = P(a.X + (b.X - a.X) * t0, Yp, a.Z + (b.Z - a.Z) * t0), B = P(a.X + (b.X - a.X) * t1, Yp, a.Z + (b.Z - a.Z) * t1), Zm = a.Z + (b.Z - a.Z) * (t0 + t1) / 2;
      const n = Math.ceil(Math.hypot(B.x - A.x, B.y - A.y)) + 1, wd = wf(Zm); ctx.fillStyle = col;
      for (let j = 0; j <= n; j++) { const t = j / n; ctx.fillRect(Math.round(A.x + (B.x - A.x) * t - (wd - 1) / 2), Math.round(A.y + (B.y - A.y) * t - (wd - 1) / 2), wd, wd); } } });
    const mirror = FLOOR - (CEIL - FLOOR) - 0.02;
    g.globalAlpha = 0.06; tube(mirror, g, '#c9d2ff', () => 1); g.globalAlpha = 1;
    tube(CEIL - 0.02, g, '#f7f9ff', (Z) => Math.max(1, Math.round(F * 0.055 / Z)));
    tube(CEIL - 0.02, gg, '#bcc8ff', (Z) => Math.max(2, Math.round(F * 0.16 / Z)));
    gg.globalAlpha = 0.12; tube(mirror, gg, '#8f9cff', () => 2); gg.globalAlpha = 1;
    { const c = P(HEX.centers[0].X, FLOOR, HEX.centers[0].Z), rg = g.createRadialGradient(c.x, c.y, 2, c.x, c.y, 70); rg.addColorStop(0, 'rgba(190,200,255,.16)'); rg.addColorStop(1, 'rgba(190,200,255,0)');
      g.save(); g.translate(c.x, c.y); g.scale(1, 0.32); g.translate(-c.x, -c.y); g.fillStyle = rg; g.fillRect(c.x - 80, c.y - 80, 160, 160); g.restore(); }
    // the TV throws green light on the wall; the pool lamp throws a warm cone on the table
    gg.fillStyle = 'rgba(110,210,160,.5)'; gg.fillRect(tvRect.x - 3, tvRect.y - 3, tvRect.w + 6, tvRect.h + 6);
    { const Q = L.pool, Lm = L.lamp; const pg = pen(gg);
      pg.quad([P(Lm.X - 0.2, Lm.Y, Lm.Z - 0.65), P(Lm.X + 0.2, Lm.Y, Lm.Z - 0.65), P(Q.X1, Q.top, Q.Z0), P(Q.X0, Q.top, Q.Z0)], 'rgba(255,196,120,.16)');
      pg.quad([P(Q.X0, Q.top, Q.Z0), P(Q.X1, Q.top, Q.Z0), P(Q.X1, Q.top, Q.Z1), P(Q.X0, Q.top, Q.Z1)], 'rgba(255,214,150,.3)'); }

    // a rug under the rep: dark, with a gold border
    { const at = (pts) => pts.map(([X, Z]) => P(X, FLOOR, Z));
      quad(at([[-0.85, 2.4], [0.85, 2.4], [0.85, 3.6], [-0.85, 3.6]]), '#7d6431');
      quad(at([[-0.76, 2.47], [0.76, 2.47], [0.76, 3.53], [-0.76, 3.53]]), '#151417');
      const ins2 = at([[-0.66, 2.56], [0.66, 2.56], [0.66, 3.44], [-0.66, 3.44]]); g.strokeStyle = 'rgba(125,100,49,.6)'; g.lineWidth = 1; g.beginPath(); ins2.forEach((p, i) => i ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y)); g.closePath(); g.stroke(); }

    // ---- the front layer: things that stand in front of the car and the TV ----
    const fg = document.createElement('canvas'); fg.width = W; fg.height = H;
    const f = fg.getContext('2d'), fp = pen(f);

    // the pool table: dark wood, green felt, a few balls and a cue lying across it
    { const Q = L.pool, top = Q.top, ap = 0.22, v = P;
      fp.quad([v(Q.X0 - 0.12, FLOOR, Q.Z0 - 0.08), v(Q.X1 + 0.12, FLOOR, Q.Z0 - 0.08), v(Q.X1 + 0.12, FLOOR, Q.Z1 + 0.08), v(Q.X0 - 0.12, FLOOR, Q.Z1 + 0.08)], 'rgba(0,0,0,.42)');
      [[Q.X0 + 0.1, Q.Z1 - 0.1], [Q.X1 - 0.1, Q.Z1 - 0.1], [Q.X0 + 0.1, Q.Z0 + 0.1], [Q.X1 - 0.1, Q.Z0 + 0.1]].forEach(([X, Z]) => {
        const a = v(X, top - ap, Z), b = v(X, FLOOR, Z), lw = Math.max(2, F / Z * 0.13); fp.R(a.x - lw / 2, a.y, lw, b.y - a.y, '#2a160b'); fp.R(a.x - lw / 2, a.y, 1, b.y - a.y, '#4a2a17'); });
      fp.quad([v(Q.X1, top, Q.Z0), v(Q.X1, top, Q.Z1), v(Q.X1, top - ap, Q.Z1), v(Q.X1, top - ap, Q.Z0)], '#341b0e');
      fp.quad([v(Q.X0, top, Q.Z0), v(Q.X1, top, Q.Z0), v(Q.X1, top - ap, Q.Z0), v(Q.X0, top - ap, Q.Z0)], '#4a2814');
      fp.quad([v(Q.X0, top, Q.Z0), v(Q.X1, top, Q.Z0), v(Q.X1, top, Q.Z1), v(Q.X0, top, Q.Z1)], '#6a3a1f');
      const i0 = 0.13; fp.quad([v(Q.X0 + i0, top, Q.Z0 + i0), v(Q.X1 - i0, top, Q.Z0 + i0), v(Q.X1 - i0, top, Q.Z1 - i0), v(Q.X0 + i0, top, Q.Z1 - i0)], '#1f6d47');
      const i1 = 0.2; fp.quad([v(Q.X0 + i1, top, Q.Z0 + i1 + 0.3), v(Q.X1 - i1, top, Q.Z0 + i1 + 0.3), v(Q.X1 - i1, top, Q.Z1 - i1 - 0.3), v(Q.X0 + i1, top, Q.Z1 - i1 - 0.3)], '#2a8456');
      const zm = (Q.Z0 + Q.Z1) / 2;
      [[Q.X0 + i0, Q.Z0 + i0], [Q.X1 - i0, Q.Z0 + i0], [Q.X0 + i0, zm], [Q.X1 - i0, zm], [Q.X0 + i0, Q.Z1 - i0], [Q.X1 - i0, Q.Z1 - i0]].forEach(([X, Z]) => { const p = v(X, top, Z); fp.R(p.x - 1, p.y - 1, 2, 2, '#060606'); });
      [[-2.0, 5.35, '#f3f0e6'], [-2.32, 4.6, '#f2c21b'], [-1.85, 4.82, '#c9282d'], [-2.45, 5.3, '#1f4fb0'], [-2.18, 5.5, '#0b0b0b'], [-1.75, 4.35, '#e0662a']].forEach(([X, Z, c]) => {
        const p = v(X, top + 0.03, Z); fp.R(p.x, p.y - 1, 2, 2, c); fp.R(p.x, p.y - 1, 1, 1, 'rgba(255,255,255,.7)'); });
      { const a = v(Q.X0 + 0.35, top + 0.04, Q.Z0 + 0.3), b = v(Q.X1 - 0.3, top + 0.04, Q.Z1 - 0.45), n = Math.ceil(Math.hypot(b.x - a.x, b.y - a.y));
        for (let i = 0; i <= n; i++) fp.R(a.x + (b.x - a.x) * i / n, a.y + (b.y - a.y) * i / n, 1, 1, i < n * 0.35 ? '#3a2416' : i > n - 2 ? '#2a5ea8' : '#d9b98a'); }
    }
    // the billiard lamp over it, hung on two wires
    { const Lm = L.lamp, z0 = Lm.Z - 0.65, z1 = Lm.Z + 0.65, lw = 0.2, hy = Lm.Y + 0.14;
      fp.quad([P(Lm.X - lw, hy, z0), P(Lm.X + lw, hy, z0), P(Lm.X + lw, hy, z1), P(Lm.X - lw, hy, z1)], '#1d3a2b');
      fp.quad([P(Lm.X - lw, hy, z0), P(Lm.X + lw, hy, z0), P(Lm.X + lw, Lm.Y, z0), P(Lm.X - lw, Lm.Y, z0)], '#132a1f');
      fp.quad([P(Lm.X + lw, hy, z0), P(Lm.X + lw, hy, z1), P(Lm.X + lw, Lm.Y, z1), P(Lm.X + lw, Lm.Y, z0)], '#0f2219');
      const a = P(Lm.X - lw, Lm.Y, z0), b = P(Lm.X + lw, Lm.Y, z0); fp.R(a.x, a.y, b.x - a.x, 1, '#ffd9a0'); }

    // the rack: black iron pipe, floor flanges, a row of clothes on hangers, shoe boxes underneath
    const K = L.rack, pz = K.Z, ppm = F / pz;
    { const R = fp.R, fl = (X) => P(X, FLOOR, pz), tp = (X) => P(X, K.top, pz), pw = Math.max(2, Math.round(ppm * 0.045));
      [[K.X0 + 0.12, '#e0662a', '#b24c1c', 0], [K.X0 + 0.5, '#1d1d22', '#111114', 0], [K.X0 + 0.2, '#e0662a', '#b24c1c', 0.17]].forEach(([X, c, cd, up], i) => {
        const b = P(X, FLOOR + up, pz - 0.05), w = ppm * 0.34, h = ppm * 0.17; R(b.x, b.y - h, w, h, c); R(b.x, b.y - h, w, 1, 'rgba(255,255,255,.14)'); R(b.x + w - 2, b.y - h, 2, h, cd); R(b.x + 3, b.y - h * 0.6, w * 0.4, 2, i === 1 ? '#daae5d' : '#fff3e0'); });
      const GAR = [
        { kind:'hoodie', c:'#3a3c44' }, { kind:'tee', c:'#f1efe9', logo:'#e0662a' }, { kind:'jacket', c:'#3f5b7e' },
        { kind:'hoodie', c:'#e0662a', logo:'#fff3e0' }, { kind:'tee', c:'#16161a', logo:'#daae5d' }, { kind:'polo', c:'#2f4b3a' } ];
      const x0 = tp(K.X0).x + 5, x1 = tp(K.X1).x - 5, ty = tp(K.X0).y;
      GAR.forEach((gm, i) => {
        const cx = Math.round(x0 + (x1 - x0) * (i + 0.5) / GAR.length), c = rgb(gm.c), hi = `rgb(${mixc(c, [255, 255, 255], 0.18)})`, lo = `rgb(${mixc(c, [0, 0, 0], 0.35)})`, base = gm.c;
        const sh = Math.round(ppm * 0.21), len = Math.round(ppm * (gm.kind === 'jacket' ? 0.62 : gm.kind === 'polo' ? 0.56 : 0.6)), top = ty + 4;
        R(cx, ty, 1, 3, '#9aa0a8'); R(cx - sh + 2, top, sh * 2 - 3, 1, '#9aa0a8');
        for (let r = 0; r <= len; r++) {
          const sl = r < 3 ? sh - 3 + r : r < len * 0.42 ? sh + 3 : sh - 1, y = top + 1 + r;
          R(cx - sl, y, sl * 2 + 1, 1, base); R(cx - sl, y, 1, 1, '#0b0b0d'); R(cx + sl, y, 1, 1, '#0b0b0d'); R(cx - sl + 1, y, 1, 1, hi); R(cx + sl - 1, y, 1, 1, lo);
          if (r >= 3 && r < len * 0.42) { R(cx - sh + 1, y, 1, 1, lo); R(cx + sh - 1, y, 1, 1, lo); }
        }
        R(cx - (sh - 1), top + len + 1, (sh - 1) * 2 + 1, 1, '#0b0b0d');
        if (gm.kind === 'hoodie') { R(cx - 3, top + 1, 7, 3, lo); R(cx - 1, top + 4, 1, 5, '#d8d4c8'); R(cx + 1, top + 4, 1, 5, '#d8d4c8'); R(cx - 4, top + len - 6, 9, 3, lo); }
        if (gm.kind === 'jacket') { R(cx, top + 2, 1, len - 1, '#c9c6bd'); R(cx - 3, top + 1, 2, 4, hi); R(cx + 2, top + 1, 2, 4, lo); }
        if (gm.kind === 'polo') { R(cx - 2, top + 1, 5, 2, '#f1efe9'); R(cx, top + 3, 1, 4, lo); }
        if (gm.logo) R(cx - 2, top + Math.round(len * 0.3), 5, 3, gm.logo);
      });
      [K.X0, K.X1].forEach(X => { const a = tp(X), b = fl(X); R(a.x - pw / 2, a.y, pw, b.y - a.y, '#111115'); R(a.x - pw / 2, a.y, 1, b.y - a.y, '#4a4d55');
        R(b.x - pw, b.y - 2, pw * 2, 2, '#0d0d10'); R(b.x - pw, b.y - 2, pw * 2, 1, '#3a3d44'); R(a.x - pw / 2 - 1, a.y - 1, pw + 2, pw + 2, '#18181c'); });
      const a = tp(K.X0), b = tp(K.X1); R(a.x, a.y, b.x - a.x, pw, '#111115'); R(a.x, a.y, b.x - a.x, 1, '#5a5e67');
      const mid = P((K.X0 + K.X1) / 2, FLOOR + 0.18, pz); R(a.x, mid.y, b.x - a.x, 1, '#1a1a1f');
    }
    const rackBox = (() => { const a = P(K.X0, K.top, K.Z), b = P(K.X1, FLOOR, K.Z); return { x:a.x - 4, y:a.y - 4, w:b.x - a.x + 8, h:b.y - a.y + 6 }; })();
    return { bg, glow, fg, L, rackBox, tvRect };
  }

  // ---- the car: a white wedge supercar in side view, sitting flat on the floor, drawn smooth and high-res ----
  // Lengths in meters; x runs from the tail (0) to the nose (4.15), y up from the floor. Its own polished-floor reflection.
  const CAR_PAD = { l:0.35, r:0.3, up:1.42, down:0.7 };
  const paintCar = (s) => {
    const dpr = Math.min(3, window.devicePixelRatio || 2), u = s * dpr;
    const c = document.createElement('canvas'); c.width = Math.round((CAR_LEN + CAR_PAD.l + CAR_PAD.r) * u); c.height = Math.round((CAR_PAD.up + CAR_PAD.down) * u);
    const body = document.createElement('canvas'); body.width = c.width; body.height = Math.round(CAR_PAD.up * u);
    const g = body.getContext('2d'), gx = (x) => (x + CAR_PAD.l) * u, gy = (y) => (CAR_PAD.up - y) * u;
    const poly = (pts) => { g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(gx(x), gy(y)) : g.moveTo(gx(x), gy(y))); g.closePath(); };
    const outline = () => { g.beginPath();
      g.moveTo(gx(0.1), gy(0.22)); g.lineTo(gx(0.03), gy(0.4)); g.lineTo(gx(0), gy(0.78));
      g.quadraticCurveTo(gx(0), gy(0.93), gx(0.12), gy(0.94)); g.lineTo(gx(0.6), gy(0.97)); g.lineTo(gx(1.45), gy(1.03));
      g.quadraticCurveTo(gx(1.6), gy(1.075), gx(1.82), gy(1.08)); g.lineTo(gx(2.1), gy(1.074));
      g.lineTo(gx(2.97), gy(0.83)); g.lineTo(gx(3.98), gy(0.62));
      g.quadraticCurveTo(gx(4.13), gy(0.59), gx(4.15), gy(0.5)); g.lineTo(gx(4.13), gy(0.33));
      g.quadraticCurveTo(gx(4.1), gy(0.21), gx(3.94), gy(0.2)); g.lineTo(gx(0.22), gy(0.2)); g.closePath(); };
    const WHEELS = [[0.86, 0.355, 0.355], [3.3, 0.33, 0.33]];
    // the paint: bright on top, the dark floor and the purple light reflected low on the sides
    outline(); const pg = g.createLinearGradient(0, gy(1.08), 0, gy(0.2));
    [[0, '#ffffff'], [0.16, '#f6f7fa'], [0.34, '#ebebef'], [0.5, '#d3d4dc'], [0.64, '#b0b1bd'], [0.82, '#8a8b98'], [1, '#5c5d68']].forEach(([o, col]) => pg.addColorStop(o, col));
    g.fillStyle = pg; g.fill();
    g.save(); outline(); g.clip();
    { const sh = g.createLinearGradient(0, gy(0.82), 0, gy(0.69)); sh.addColorStop(0, 'rgba(255,255,255,0)'); sh.addColorStop(0.5, 'rgba(255,255,255,.85)'); sh.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = sh; g.fillRect(gx(0.15), gy(0.82), gx(3.95) - gx(0.15), gy(0.69) - gy(0.82)); }
    { const lo = g.createLinearGradient(0, gy(0.56), 0, gy(0.2)); lo.addColorStop(0, 'rgba(60,48,140,0)'); lo.addColorStop(1, 'rgba(60,48,140,.22)'); g.fillStyle = lo; g.fillRect(0, gy(0.56), body.width, gy(0.2) - gy(0.56)); }
    g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = Math.max(1, 0.012 * u); g.beginPath(); g.moveTo(gx(3.95), gy(0.53)); g.lineTo(gx(0.08), gy(0.6)); g.stroke();   // the side crease
    g.fillStyle = '#25262c'; g.fillRect(gx(1.2), gy(0.29), gx(2.9) - gx(1.2), gy(0.2) - gy(0.29));                                                  // the sill
    WHEELS.forEach(([x, y, r]) => { g.fillStyle = '#08080a'; g.beginPath(); g.arc(gx(x), gy(y), (r + 0.085) * u, 0, Math.PI * 2); g.fill();
      g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = Math.max(1, 0.01 * u); g.beginPath(); g.arc(gx(x), gy(y), (r + 0.095) * u, Math.PI * 1.05, Math.PI * 1.95); g.stroke(); });
    g.strokeStyle = 'rgba(30,32,40,.6)'; g.lineWidth = Math.max(1, 0.01 * u);
    [[[2.86, 0.83], [2.8, 0.3]], [[1.76, 0.86], [1.7, 0.3]]].forEach(([a, b]) => { g.beginPath(); g.moveTo(gx(a[0]), gy(a[1])); g.lineTo(gx(b[0]), gy(b[1])); g.stroke(); });   // door shut lines
    { poly([[1.7, 0.81], [1.22, 0.87], [1.19, 0.6], [1.45, 0.6]]); const ig = g.createLinearGradient(gx(1.2), 0, gx(1.7), 0); ig.addColorStop(0, '#0a0a0d'); ig.addColorStop(1, '#2c2d35'); g.fillStyle = ig; g.fill();   // the side intake
      g.strokeStyle = 'rgba(0,0,0,.6)'; for (let i = 1; i < 4; i++) { const y = 0.6 + i * 0.065; g.beginPath(); g.moveTo(gx(1.2), gy(y)); g.lineTo(gx(1.45 + i * 0.06), gy(y)); g.stroke(); } }
    g.restore();
    // glass: dark tint with one streak of light
    const glass = (pts) => { poly(pts); const gl = g.createLinearGradient(0, gy(1.06), 0, gy(0.85)); gl.addColorStop(0, '#323848'); gl.addColorStop(1, '#0b0d12'); g.fillStyle = gl; g.fill();
      g.save(); poly(pts); g.clip(); g.fillStyle = 'rgba(255,255,255,.16)'; g.beginPath(); g.moveTo(gx(2.5), gy(1.1)); g.lineTo(gx(2.7), gy(1.1)); g.lineTo(gx(2.25), gy(0.8)); g.lineTo(gx(2.05), gy(0.8)); g.closePath(); g.fill(); g.restore();
      poly(pts); g.strokeStyle = '#111216'; g.lineWidth = Math.max(1, 0.014 * u); g.stroke(); };
    glass([[2.84, 0.85], [2.12, 1.048], [1.8, 1.044], [1.82, 0.868]]); glass([[1.7, 1.04], [1.47, 1.012], [1.56, 0.885], [1.7, 0.878]]);
    g.strokeStyle = '#17181d'; g.lineWidth = Math.max(1, 0.022 * u); g.beginPath(); g.moveTo(gx(2.97), gy(0.83)); g.lineTo(gx(2.1), gy(1.074)); g.stroke();   // the A-pillar
    poly([[2.83, 0.86], [2.72, 0.935], [2.6, 0.935], [2.66, 0.86]]); g.fillStyle = '#15161b'; g.fill();                                                 // mirror
    // the wing on its pylon
    poly([[0.16, 0.94], [0.64, 0.97], [0.47, 1.17], [0.29, 1.17]]); { const wg = g.createLinearGradient(0, gy(1.17), 0, gy(0.94)); wg.addColorStop(0, '#f2f2f5'); wg.addColorStop(1, '#b8b9c3'); g.fillStyle = wg; g.fill(); }
    poly([[-0.22, 1.245], [0.95, 1.215], [0.98, 1.175], [-0.2, 1.185]]); { const wg = g.createLinearGradient(0, gy(1.25), 0, gy(1.17)); wg.addColorStop(0, '#ffffff'); wg.addColorStop(1, '#a9aab5'); g.fillStyle = wg; g.fill(); }
    // the chin, the tail, the lamps
    poly([[3.7, 0.23], [4.12, 0.27], [4.1, 0.2], [3.72, 0.19]]); g.fillStyle = '#16171c'; g.fill();
    poly([[0.03, 0.42], [0.25, 0.42], [0.22, 0.24], [0.1, 0.22]]); g.fillStyle = '#16171c'; g.fill();
    g.save(); g.shadowColor = '#ffb347'; g.shadowBlur = 0.1 * u; poly([[3.9, 0.565], [4.08, 0.535], [4.09, 0.475], [3.9, 0.5]]); g.fillStyle = '#ffae3c'; g.fill();
    g.shadowColor = '#ffe066'; g.shadowBlur = 0.16 * u; g.fillStyle = '#ffe36e'; g.beginPath(); g.ellipse(gx(4.11), gy(0.335), 0.03 * u, 0.04 * u, 0, 0, Math.PI * 2); g.fill();
    g.shadowColor = '#ff3b2f'; g.shadowBlur = 0.12 * u; poly([[0.0, 0.74], [0.07, 0.745], [0.07, 0.63], [0.01, 0.625]]); g.fillStyle = '#e33a2e'; g.fill(); g.restore();
    // the wheels: black tires, white five-hole rims
    WHEELS.forEach(([x, y, r]) => { const cx = gx(x), cy = gy(y), R = r * u, rr = R * 0.64;
      g.fillStyle = '#0d0d10'; g.beginPath(); g.arc(cx, cy, R, 0, Math.PI * 2); g.fill();
      const sw = g.createRadialGradient(cx, cy, rr, cx, cy, R); sw.addColorStop(0, '#1d1e23'); sw.addColorStop(1, '#09090b'); g.fillStyle = sw; g.beginPath(); g.arc(cx, cy, R * 0.97, 0, Math.PI * 2); g.fill();
      g.strokeStyle = 'rgba(255,255,255,.1)'; g.lineWidth = Math.max(1, 0.012 * u); g.beginPath(); g.arc(cx, cy, R * 0.9, Math.PI * 1.1, Math.PI * 1.6); g.stroke();
      const rg = g.createRadialGradient(cx - rr * 0.3, cy - rr * 0.35, rr * 0.1, cx, cy, rr); rg.addColorStop(0, '#ffffff'); rg.addColorStop(0.7, '#e9e9ec'); rg.addColorStop(1, '#b4b5bd');
      g.fillStyle = rg; g.beginPath(); g.arc(cx, cy, rr, 0, Math.PI * 2); g.fill(); g.strokeStyle = '#8f9099'; g.lineWidth = Math.max(1, 0.012 * u); g.stroke();
      for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * Math.PI * 2 / 5 + x, hx = cx + Math.cos(a) * rr * 0.56, hy = cy + Math.sin(a) * rr * 0.56;
        g.fillStyle = '#25262d'; g.beginPath(); g.arc(hx, hy, rr * 0.21, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#4b4c55'; g.beginPath(); g.arc(hx + rr * 0.04, hy + rr * 0.04, rr * 0.11, 0, Math.PI * 2); g.fill(); }
      g.fillStyle = '#d9d9de'; g.beginPath(); g.arc(cx, cy, rr * 0.2, 0, Math.PI * 2); g.fill(); g.fillStyle = '#2b2c33'; g.beginPath(); g.arc(cx, cy, rr * 0.07, 0, Math.PI * 2); g.fill();
      g.fillStyle = 'rgba(10,10,40,.2)'; g.beginPath(); g.arc(cx, cy, rr, 0, Math.PI); g.fill(); });
    // the hex lights catching the top edge
    g.strokeStyle = 'rgba(226,230,255,.95)'; g.lineWidth = Math.max(1, 0.014 * u); g.lineJoin = 'round'; g.beginPath();
    [[0, 0.8], [0.02, 0.9], [0.12, 0.94], [0.6, 0.97], [1.45, 1.03], [1.82, 1.08], [2.1, 1.074], [2.97, 0.83], [3.98, 0.62], [4.12, 0.58]].forEach(([x, y], i) => i ? g.lineTo(gx(x), gy(y)) : g.moveTo(gx(x), gy(y)));
    g.stroke(); g.beginPath(); g.moveTo(gx(-0.22), gy(1.245)); g.lineTo(gx(0.95), gy(1.215)); g.stroke();
    // onto the floor: a soft contact shadow, the reflection, then the car
    const m = c.getContext('2d'), gl = gy(0);
    const shadow = (cx, rx, ry, a) => { const sg = m.createRadialGradient(gx(cx), gl, 0, gx(cx), gl, rx * u); sg.addColorStop(0, `rgba(0,0,0,${a})`); sg.addColorStop(1, 'rgba(0,0,0,0)');
      m.save(); m.translate(gx(cx), gl); m.scale(1, ry / rx); m.translate(-gx(cx), -gl); m.fillStyle = sg; m.fillRect(gx(cx - rx), gl - rx * u, rx * 2 * u, rx * 2 * u); m.restore(); };
    const refl = document.createElement('canvas'); refl.width = c.width; refl.height = c.height - body.height; const rx = refl.getContext('2d');
    rx.translate(0, body.height); rx.scale(1, -1); rx.drawImage(body, 0, 0); rx.setTransform(1, 0, 0, 1, 0, 0);
    rx.globalCompositeOperation = 'destination-in'; const fade = rx.createLinearGradient(0, 0, 0, refl.height); fade.addColorStop(0, 'rgba(0,0,0,.4)'); fade.addColorStop(0.7, 'rgba(0,0,0,0)'); rx.fillStyle = fade; rx.fillRect(0, 0, refl.width, refl.height);
    m.drawImage(refl, 0, body.height);
    shadow(CAR_LEN / 2, CAR_LEN * 0.58, 0.16, 0.8); WHEELS.forEach(([x]) => shadow(x, 0.42, 0.07, 0.9));
    m.drawImage(body, 0, 0);
    return c;
  };

  // ---- the TV: SLAB 89, Video Library 0, 3rd quarter, the same run play over and over ----
  const makeTV = (c, wCss, hCss) => {
    const dpr = Math.min(3, window.devicePixelRatio || 2); c.width = Math.round(wCss * dpr); c.height = Math.round(hCss * dpr);
    const g = c.getContext('2d'), w = c.width, h = c.height;
    const FAR = 0.17, NEAR = 1.1, ppy = w / 22, LOOP = 6.4, TACKLE = 4.45;
    const sy = (fy) => h * (FAR + (NEAR - FAR) * fy), sc = (fy) => 0.6 + 0.4 * fy;
    const cl = (t) => t < 0 ? 0 : t > 1 ? 1 : t, ez = (t) => { t = cl(t); return t * t * (3 - 2 * t); };
    const lp = (a, b, t) => ({ x:a.x + (b.x - a.x) * t, y:a.y + (b.y - a.y) * t });
    const path = (K, t) => { if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t <= K[i][0]) { const [t0, a] = K[i - 1], [t1, b] = K[i], q = (t - t0) / (t1 - t0); return lp(a, b, q * 0.7 + ez(q) * 0.3); } return K[K.length - 1][1]; };
    const RB = [[0, { x:54.6, y:0.53 }], [1.0, { x:54.6, y:0.53 }], [1.45, { x:56.8, y:0.51 }], [1.95, { x:60.3, y:0.45 }], [2.6, { x:67, y:0.37 }], [3.3, { x:75, y:0.43 }], [4.0, { x:83, y:0.34 }], [TACKLE, { x:87.5, y:0.31 }]];
    const QB = [[0, { x:57.7, y:0.5 }], [1.0, { x:57.7, y:0.5 }], [1.35, { x:56.6, y:0.5 }], [2.6, { x:56.3, y:0.47 }], [4.6, { x:58.2, y:0.45 }]];
    const rb = (t) => path(RB, Math.min(t, TACKLE)), END = RB[RB.length - 1][1];
    const SL = { j:'#e8672a', p:'#17171b', hm:'#121215' }, VL = { j:'#3d7cc9', p:'#eceef2', hm:'#f4f5f7' };
    const OL = [0.36, 0.43, 0.5, 0.57, 0.64].map(y => ({ x:59.3, y })), DL = [0.39, 0.47, 0.55, 0.63].map(y => ({ x:60.8, y }));
    const LB = [{ x:64.5, y:0.32 }, { x:64, y:0.5 }, { x:64.5, y:0.69 }], WR = [{ x:59.3, y:0.1 }, { x:59.3, y:0.92 }], CB = [{ x:61.8, y:0.1 }, { x:61.8, y:0.92 }];
    const TE = { x:59.1, y:0.71 }, SAF = [{ x:72, y:0.36 }, { x:73, y:0.66 }];
    const crowd = Array.from({ length:260 }, (_, i) => ({ x:(hash(i, 7) % 1000) / 1000, y:(hash(i, 11) % 1000) / 1000, c:['#c9c3b5', '#e8672a', '#3d7cc9', '#2a2c36', '#8d8f99', '#e8672a'][hash(i, 3) % 6] }));
    const fs = Math.round(h * 0.105);
    return (t) => {
      const tt = Math.min(t, TACKLE + 0.7), cam = Math.min(89, Math.max(62, rb(tt).x + 1.5)), sx = (X, fy) => w / 2 + (X - cam) * ppy * sc(fy);
      // the stands, the field, the stripes, the lines
      g.fillStyle = '#151821'; g.fillRect(0, 0, w, h);
      crowd.forEach(p => { const x = (((p.x * w * 2 - cam * ppy * 0.6) % (w * 2)) + w * 2) % (w * 2) - w * 0.5, y = p.y * sy(0) * 0.92; g.fillStyle = p.c; g.fillRect(x, y, Math.max(1, dpr), Math.max(1, dpr)); });
      g.fillStyle = '#20242c'; g.fillRect(0, sy(0) - h * 0.03, w, h * 0.03);
      const quad = (pts, col) => { g.fillStyle = col; g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.fill(); };
      for (let X = Math.floor((cam - 30) / 5) * 5; X < cam + 30; X += 5)
        quad([[sx(X, 0), sy(0)], [sx(X + 5, 0), sy(0)], [sx(X + 5, 1), sy(1)], [sx(X, 1), sy(1)]], X >= 110 ? '#1f5a2a' : X >= 100 ? '#c4561f' : (X / 5) % 2 ? '#2f7f3d' : '#2a7436');
      g.fillStyle = 'rgba(255,255,255,.9)'; g.fillRect(0, sy(0) - dpr * 0.5, w, Math.max(1, dpr));
      for (let X = Math.ceil((cam - 30) / 5) * 5; X <= Math.min(110, cam + 30); X += 5) {
        g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = (X === 100 ? 2.4 : 0.9) * dpr; g.beginPath(); g.moveTo(sx(X, 0), sy(0)); g.lineTo(sx(X, 1), sy(1)); g.stroke();
        if (X % 10 === 0 && X > 0 && X < 100) { g.fillStyle = 'rgba(255,255,255,.7)'; g.font = `700 ${Math.round(h * 0.09)}px Barlow, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(X <= 50 ? X : 100 - X), sx(X, 0.8), sy(0.8)); }
      }
      { g.save(); g.translate(sx(105, 0.5), sy(0.5)); g.rotate(-Math.PI / 2); g.fillStyle = 'rgba(255,255,255,.9)'; g.font = `800 ${Math.round(h * 0.13)}px Barlow, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('SLAB', 0, 0); g.restore(); }
      const lineA = 1 - ez((t - 2.2) / 0.6);
      if (lineA > 0) { g.globalAlpha = lineA; [[60, '#3f7dff'], [70, '#ffd51c']].forEach(([X, col]) => { g.strokeStyle = col; g.lineWidth = 1.4 * dpr; g.beginPath(); g.moveTo(sx(X, 0), sy(0)); g.lineTo(sx(X, 1), sy(1)); g.stroke(); }); g.globalAlpha = 1; }
      // the players
      const P = [], lag = (k, d) => rb(tt - d);
      OL.forEach((p, i) => P.push({ ...lp(p, { x:p.x + 1.3, y:p.y }, ez((tt - 1) / 1.1)), T:SL, run:i }));
      DL.forEach((p, i) => { const eng = lp(p, { x:p.x - 0.3, y:p.y }, ez((tt - 1) / 0.8)); P.push({ ...lp(eng, lag(i, 1.3), ez((tt - 2.0) / 3.2) * 0.45), T:VL, run:i + 2 }); });
      LB.forEach((p, i) => { const r = lag(i, 0.55); P.push({ ...lp(p, { x:r.x - 1.6 - i * 0.6, y:r.y + (i - 1) * 0.07 }, ez((tt - 1.35) / 2.7)), T:VL, run:i + 5 }); });
      WR.forEach((p, i) => { const wr = lp(p, { x:p.x + 17, y:p.y + (i ? -0.1 : 0.1) }, ez((tt - 1) / 2.8)); P.push({ ...wr, T:SL, run:i + 8 });
        P.push({ ...lp(CB[i], { x:wr.x + 0.9, y:wr.y + 0.02 }, ez((tt - 1) / 0.7)), T:VL, run:i + 9 }); });
      P.push({ ...lp(TE, { x:62.5, y:0.64 }, ez((tt - 1) / 1.2)), T:SL, run:11 });
      P.push({ ...path(QB, tt), T:SL, run:12 });
      const fall = ez((t - TACKLE) / 0.35);
      P.push({ ...rb(tt), T:SL, run:13, rot:fall * 1.45, ball:t >= 1.4 });
      P.push({ ...lp(SAF[0], END, ez((tt - 1.3) / (TACKLE - 1.3))), x:lp(SAF[0], END, ez((tt - 1.3) / (TACKLE - 1.3))).x - fall * 0.5, T:VL, run:14, rot:-fall * 1.3 });
      P.push({ ...lp(SAF[1], { x:END.x + 0.8, y:END.y + 0.07 }, ez((tt - 1.3) / (TACKLE + 0.4 - 1.3))), T:VL, run:15 });
      const moving = (t > 1 && t < TACKLE + 0.6);
      P.sort((a, b) => a.y - b.y).forEach(p => {
        const x = sx(p.x, p.y), y = sy(p.y), s = h * 0.16 * sc(p.y);
        g.fillStyle = 'rgba(0,0,0,.28)'; g.beginPath(); g.ellipse(x + s * 0.1, y, s * 0.3, s * 0.07, 0, 0, Math.PI * 2); g.fill();
        g.save(); g.translate(x, y); g.rotate(p.rot || 0);
        const sw = moving ? Math.sin(t * 16 + p.run * 1.7) * s * 0.13 : 0;
        g.strokeStyle = p.T.p; g.lineWidth = s * 0.13; g.lineCap = 'round'; g.beginPath(); g.moveTo(-s * 0.06, -s * 0.45); g.lineTo(-s * 0.06 + sw, -s * 0.04); g.moveTo(s * 0.06, -s * 0.45); g.lineTo(s * 0.06 - sw, -s * 0.04); g.stroke();
        g.fillStyle = p.T.j; g.beginPath(); g.ellipse(0, -s * 0.8, s * 0.22, s * 0.09, 0, 0, Math.PI * 2); g.fill(); g.fillRect(-s * 0.17, -s * 0.84, s * 0.34, s * 0.42);
        g.fillStyle = p.T.hm; g.beginPath(); g.arc(0, -s * 0.98, s * 0.14, 0, Math.PI * 2); g.fill();
        if (p.ball || (p.run === 12 && t < 1.4)) { g.fillStyle = '#7a4320'; g.beginPath(); g.ellipse(s * 0.16, -s * 0.66, s * 0.1, s * 0.06, -0.4, 0, Math.PI * 2); g.fill(); }
        g.restore();
      });
      if (t < 1) { g.fillStyle = '#7a4320'; g.beginPath(); g.ellipse(sx(59.6, 0.5), sy(0.5) - h * 0.01, h * 0.012, h * 0.008, 0, 0, Math.PI * 2); g.fill(); }
      // the score bug
      g.font = `800 ${fs}px Barlow, sans-serif`; g.textBaseline = 'middle';
      const rowH = Math.round(fs * 1.32), pad = Math.round(fs * 0.45), swW = Math.round(fs * 0.34);
      const nameW = Math.max(g.measureText('SLAB').width, g.measureText('VIDEO LIBRARY').width), scW = g.measureText('89').width;
      const boxW = Math.round(swW + pad + nameW + pad * 1.6 + scW + pad), bx = Math.round(w * 0.035), by = Math.round(h - rowH * 2 - h * 0.05);
      g.fillStyle = 'rgba(10,11,16,.93)'; g.fillRect(bx, by, boxW, rowH * 2);
      [['SLAB', '89', '#e8672a', '#ffffff'], ['VIDEO LIBRARY', '0', '#3d7cc9', 'rgba(255,255,255,.72)']].forEach(([n, sc0, col, tc], i) => {
        const y = by + i * rowH + rowH / 2; g.fillStyle = col; g.fillRect(bx, by + i * rowH, swW, rowH);
        g.fillStyle = tc; g.textAlign = 'left'; g.fillText(n, bx + swW + pad, y); g.textAlign = 'right'; g.fillText(sc0, bx + boxW - pad, y); });
      g.fillStyle = 'rgba(255,255,255,.1)'; g.fillRect(bx, by + rowH, boxW, Math.max(1, dpr * 0.5));
      const qW = Math.round(g.measureText('7:42').width + pad * 2), qx = bx + boxW + Math.max(1, dpr);
      g.fillStyle = 'rgba(28,30,39,.95)'; g.fillRect(qx, by, qW, rowH * 2); g.textAlign = 'center';
      g.fillStyle = '#ffb35c'; g.fillText('3RD', qx + qW / 2, by + rowH / 2); g.fillStyle = '#ffffff'; g.fillText('7:42', qx + qW / 2, by + rowH * 1.5);
      // glass glare, and a quick cut back to the snap
      const gr = g.createLinearGradient(0, 0, w * 0.6, h); gr.addColorStop(0, 'rgba(255,255,255,.08)'); gr.addColorStop(0.5, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
      const fade = Math.max(cl((t - (LOOP - 0.4)) / 0.4), 1 - cl(t / 0.25)); if (fade > 0) { g.fillStyle = `rgba(0,0,0,${fade})`; g.fillRect(0, 0, w, h); }
    };
  };
  const TV_LOOP = 6.4;

  // ---- the neon sign: the SLAB logo in tubes, orange hexagon, warm white letters ----
  let logoImg = null;
  const logoReady = (() => { try { const v = getComputedStyle(document.documentElement).getPropertyValue('--slab-mask').trim(), m = v.match(/url\(["']?(.*?)["']?\)$/);
    if (!m) return Promise.resolve(null); const img = new Image(); img.src = m[1]; return img.decode().then(() => (logoImg = img)).catch(() => null); } catch (e) { return Promise.resolve(null); } })();
  const paintSign = (c, wCss, hCss) => {
    const dpr = Math.min(3, window.devicePixelRatio || 2); c.width = Math.round(wCss * dpr); c.height = Math.round(hCss * dpr);
    const g = c.getContext('2d'); if (!logoImg) return;
    const tint = (col) => { const t = document.createElement('canvas'); t.width = c.width; t.height = c.height; const x = t.getContext('2d'); x.drawImage(logoImg, 0, 0, c.width, c.height); x.globalCompositeOperation = 'source-in'; x.fillStyle = col; x.fillRect(0, 0, c.width, c.height); return t; };
    const orange = tint('#ff9a3c'), white = tint('#fff4e2'), core = tint('#fffaf2');
    const inner = [c.width * 0.13, c.height * 0.27, c.width * 0.73, c.height * 0.46];
    g.save(); g.beginPath(); g.rect(0, 0, c.width, c.height); g.rect(inner[0], inner[1], inner[2], inner[3]); g.clip('evenodd');
    g.shadowColor = '#ff7a1a'; g.shadowBlur = 6 * dpr; g.drawImage(orange, 0, 0); g.shadowBlur = 0; g.globalAlpha = 0.55; g.drawImage(core, 0, 0); g.restore();
    g.save(); g.beginPath(); g.rect(inner[0], inner[1], inner[2], inner[3]); g.clip();
    g.shadowColor = '#ffb366'; g.shadowBlur = 5 * dpr; g.drawImage(white, 0, 0); g.shadowBlur = 0; g.drawImage(core, 0, 0); g.restore();
  };

  // ---- the rep, facing you; with their ride if they have one ----
  const drawRep = (c, look, bob) => {
    const g = c.getContext('2d'); g.imageSmoothingEnabled = false; g.clearRect(0, 0, c.width, c.height);
    if (typeof hasRide === 'function' && hasRide(look) && typeof drawRiderFit === 'function') { drawRiderFit(c, look, { pose:'down-0', mood:'happy', cx:0, cw:RIDER_W, bob }); return; }
    g.drawImage(spriteCanvas(look, 'idle', 'happy'), Math.round(RIDER_OX - SPR_W / 2), RIDER_OY - SPR_H + 1 + (bob || 0));
  };

  function closeHomeBase(){
    if (!open || !open.el) return; const o = open; open = null;
    clearInterval(o.timer); cancelAnimationFrame(o.tvRaf.id); window.removeEventListener('keydown', o.onKey);
    o.el.classList.add('leaving'); setTimeout(() => o.el.remove(), 320);
    btn.focus({ preventScroll:true });
  }
  async function openHomeBase(opts){
    if (open) return;
    open = { pending:true };
    if (typeof closeProfile === 'function') closeProfile();
    await logoReady;
    const el = document.createElement('div'); el.className = 'hb'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Home base');
    phone.appendChild(el);
    const PW = el.clientWidth || 375, PH = el.clientHeight || 812, k = PW / W, H = Math.ceil(PH / k);
    const room = paintRoom(H), { L } = room, { P } = L;
    el.innerHTML = `<div class="hb-scene"></div><div class="hb-shade"></div>
      <div class="hb-top"><button type="button" class="hb-back" aria-label="Back to the Lab"><i class="ph ph-caret-left" aria-hidden="true"></i></button>
        <div class="hb-title">Home base<small>${bookEsc(meName())}'s warehouse</small></div></div>
      <div class="hb-panel" role="region" aria-label="Your locker"><div class="hb-panel-head"><div><b>Your locker</b><span>Tap a piece to put it on.</span></div><button type="button" class="hb-done">Done</button></div><div class="hb-creator"></div></div>`;
    const scene = el.querySelector('.hb-scene');
    const add = (c, cls, x, y, w, h) => { c.className = cls || ''; Object.assign(c.style, { left:x + 'px', top:y + 'px', width:w + 'px', height:h + 'px' }); scene.appendChild(c); return c; };
    add(room.bg, 'hb-bg', 0, 0, W * k, H * k);
    add(room.glow, 'hb-glow', 0, 0, W * k, H * k);
    // the sign, and its smear of light on the floor
    const S = L.sign, sw = F * S.w / BACK * k, shh = sw * 284 / 500, sc = P(S.X, S.Y, BACK);
    const sign = document.createElement('canvas'); paintSign(sign, sw, shh); add(sign, 'hb-sign hb-hd', sc.x * k - sw / 2, sc.y * k - shh / 2, sw, shh);
    const sref = document.createElement('canvas'); paintSign(sref, sw, shh); const sr = P(S.X, FLOOR - (S.Y - FLOOR), BACK); add(sref, 'hb-sign-refl hb-hd', sr.x * k - sw / 2, sr.y * k - shh / 2, sw, shh);
    // the game on the TV
    const tr = room.tvRect, tv = add(document.createElement('canvas'), 'hb-tv hb-hd', tr.x * k, tr.y * k, tr.w * k, tr.h * k), tvDraw = makeTV(tv, tr.w * k, tr.h * k);
    const tvRaf = { id:0 }, t0 = performance.now(); let last = 0;
    const tvTick = (now) => { if (now - last > 32) { last = now; tvDraw(((now - t0) / 1000) % TV_LOOP); } tvRaf.id = requestAnimationFrame(tvTick); };
    if (reduceMotion) tvDraw(3.4); else tvRaf.id = requestAnimationFrame(tvTick);
    // the car, parked under the sign
    let carBox = null;
    { const C = L.car, s = F / C.Z * k, tail = P(C.X - CAR_LEN / 2, FLOOR, C.Z), car = paintCar(s);
      const cx0 = tail.x * k - CAR_PAD.l * s, cy0 = tail.y * k - CAR_PAD.up * s;
      add(car, 'hb-car hb-hd', cx0, cy0, (CAR_LEN + CAR_PAD.l + CAR_PAD.r) * s, (CAR_PAD.up + CAR_PAD.down) * s);
      carBox = { car, s, at:(x, y) => ({ x:cx0 + (x + CAR_PAD.l) * s, y:cy0 + (CAR_PAD.up - y) * s }) }; }
    add(room.fg, 'hb-fg', 0, 0, W * k, H * k);
    // the rep, on the rug, and their reflection
    const feet = P(L.me.X, FLOOR, L.me.Z), rs = (F / L.me.Z) * 1.78 / 48 * k;
    const mk = () => { const c = document.createElement('canvas'); c.width = RIDER_W; c.height = RIDER_H; return c; };
    const refl = add(mk(), 'hb-me-refl', feet.x * k - RIDER_OX * rs, feet.y * k - (RIDER_H - RIDER_OY) * rs, RIDER_W * rs, RIDER_H * rs);
    const me = add(mk(), 'hb-me', feet.x * k - RIDER_OX * rs, feet.y * k - RIDER_OY * rs, RIDER_W * rs, RIDER_H * rs);
    let tick = 0, slotDraw = null;
    const redraw = () => { const bob = reduceMotion ? 0 : tick % 2; drawRep(me, ME.look, bob); drawRep(refl, ME.look, bob); if (slotDraw) slotDraw(tick); };
    // SLAB Slots: a little pixel slot machine on the floor at the bottom left; it glows like the rack when spins are waiting
    const slotEl = document.createElement('button'); slotEl.type = 'button'; slotEl.className = 'hb-slot';
    slotEl.innerHTML = '<span class="hb-badge" hidden></span>';
    const slotCv = document.createElement('canvas'); slotCv.width = W; slotCv.height = H; let slotHot = false;
    const slotBox = paintSlotMachine(slotCv, L, 0, false);
    Object.assign(slotEl.style, { left:slotBox.x * k + 'px', top:slotBox.y * k + 'px', width:slotBox.w * k + 'px', height:slotBox.h * k + 'px' });
    slotDraw = (t) => paintSlotMachine(slotCv, L, slotHot ? t : 0, slotHot);
    const showSlot = () => { if (slotEl.parentNode) return; Object.assign(slotCv.style, { left:'0px', top:'0px', width:W * k + 'px', height:H * k + 'px' }); slotCv.className = 'hb-slotcv';
      scene.insertBefore(slotCv, refl); scene.appendChild(slotEl); };
    if (!APP || (typeof slotOpen === 'function' && typeof SLOT !== 'undefined' && SLOT.state && SLOT.state.enabled)) showSlot();
    slotEl.addEventListener('click', () => { haptic('tap'); if (typeof slotOpen === 'function') { if (SLOT.miniRoll) SLOT.miniRoll(); slotOpen(); } });
    redraw();
    const timer = setInterval(() => { tick++; redraw(); }, 480);
    // the rack: a button over it, and the nudge
    const rb = room.rackBox, hit = document.createElement('button');
    hit.type = 'button'; hit.className = 'hb-rack-hit'; hit.setAttribute('aria-label', 'Open your clothes rack');
    Object.assign(hit.style, { left:rb.x * k + 'px', top:rb.y * k + 'px', width:rb.w * k + 'px', height:rb.h * k + 'px' });
    scene.appendChild(hit);
    const tip = document.createElement('div'); tip.className = 'hb-tip'; tip.textContent = 'Tap the rack to change your fit';
    const rc = (rb.x + rb.w / 2) * k, tx = Math.min(PW - 112, Math.max(112, rc)); Object.assign(tip.style, { left:tx + 'px', top:((rb.y + rb.h) * k + 26) + 'px' });
    tip.style.setProperty('--hb-tail', 'calc(50% + ' + Math.round(rc - tx) + 'px)');
    scene.appendChild(tip);
    // ---- tap the car: it honks (no sound: a double buzz, a shake) and its lights flash (Duncan 2026-12-17) ----
    if (carBox) {
      const { car, s, at } = carBox, glow = (x, y, r, col, cls) => { const p = at(x, y), d = document.createElement('i');
        d.className = 'hb-lamp ' + (cls || ''); Object.assign(d.style, { left:(p.x - r * s) + 'px', top:(p.y - r * s) + 'px', width:2 * r * s + 'px', height:2 * r * s + 'px', '--c':col });
        scene.appendChild(d); return d; };
      const lamps = [glow(4.08, 0.42, 0.34, 'rgba(255,240,190,.95)'), glow(4.0, 0.52, 0.22, 'rgba(255,190,80,.9)'), glow(0.04, 0.685, 0.24, 'rgba(255,50,40,.95)')];
      { const p = at(4.15, 0.42), b = document.createElement('i'); b.className = 'hb-lamp hb-beam';
        Object.assign(b.style, { left:p.x + 'px', top:(p.y - 0.5 * s) + 'px', width:3.2 * s + 'px', height:1 * s + 'px' }); scene.appendChild(b); lamps.push(b); }
      const p0 = at(-0.1, 1.15), p1 = at(4.2, 0.15), carHit = document.createElement('button');
      carHit.type = 'button'; carHit.className = 'hb-car-hit'; carHit.setAttribute('aria-label', 'Honk the car');
      Object.assign(carHit.style, { left:p0.x + 'px', top:p0.y + 'px', width:(p1.x - p0.x) + 'px', height:(p1.y - p0.y) + 'px' });
      scene.appendChild(carHit);
      let honking = false;
      carHit.addEventListener('click', () => {
        if (honking) return; honking = true;
        haptic('big'); setTimeout(() => haptic('big'), 190);
        car.classList.remove('honk'); void car.offsetWidth; car.classList.add('honk');
        lamps.forEach(l => { l.classList.remove('flash'); void l.offsetWidth; l.classList.add('flash'); });
        const bp = at(2.2, 1.35), say = document.createElement('div'); say.className = 'hb-honk'; say.textContent = 'BEEP BEEP';
        Object.assign(say.style, { left:bp.x + 'px', top:bp.y + 'px' }); scene.appendChild(say);
        setTimeout(() => { say.remove(); honking = false; }, 1300);
      });
    }
    // ---- tap the TV: it turns off (the picture folds into a line) or back on; the phone remembers ----
    {
      const tvOff = document.createElement('div'); tvOff.className = 'hb-tv-off'; tvOff.setAttribute('aria-hidden', 'true');
      Object.assign(tvOff.style, { left:tr.x * k + 'px', top:tr.y * k + 'px', width:tr.w * k + 'px', height:tr.h * k + 'px' });
      scene.insertBefore(tvOff, tv.nextSibling);
      // the pool lamp's two wires hang in front of the TV: hidden by a lit picture, seen across the dark screen
      // (the whole wire, ceiling to lamp, so it crosses the TV's frame and glow too, not just the screen)
      const wires = [];
      { const Lm = L.lamp; [Lm.Z - 0.5, Lm.Z + 0.5].forEach(Z => { const a = P(Lm.X, CEIL, Z), b = P(Lm.X, Lm.Y + 0.14, Z);
          const w = document.createElement('i'); w.className = 'hb-tv-wire'; w.setAttribute('aria-hidden', 'true');
          Object.assign(w.style, { left:Math.round(a.x) * k + 'px', top:a.y * k + 'px', width:Math.max(1, k) + 'px', height:(b.y - a.y) * k + 'px' });
          scene.insertBefore(w, tvOff.nextSibling); wires.push(w); }); }
      const tvHit = document.createElement('button'); tvHit.type = 'button'; tvHit.className = 'hb-tv-hit';
      Object.assign(tvHit.style, { left:tr.x * k + 'px', top:tr.y * k + 'px', width:tr.w * k + 'px', height:tr.h * k + 'px' });
      scene.appendChild(tvHit);
      const tvSet = (on, anim) => {
        tvHit.setAttribute('aria-label', on ? 'Turn the TV off' : 'Turn the TV on');
        tv.classList.toggle('tv-off', !on); tvOff.classList.toggle('on', !on); wires.forEach(w => w.classList.toggle('on', !on));
        tvOff.classList.remove('to-off', 'to-on'); if (anim) { void tvOff.offsetWidth; tvOff.classList.add(on ? 'to-on' : 'to-off'); }
        cancelAnimationFrame(tvRaf.id);
        if (on && !reduceMotion) tvRaf.id = requestAnimationFrame(tvTick); else if (on) tvDraw(3.4);
        try { localStorage.setItem('slab.hb.tv', on ? 'on' : 'off'); } catch (e) {}
      };
      let tvOn = true; try { tvOn = localStorage.getItem('slab.hb.tv') !== 'off'; } catch (e) {}
      if (!tvOn) tvSet(false, false);
      tvHit.addEventListener('click', () => { haptic('tap'); tvOn = !tvOn; tvSet(tvOn, true); });
    }
    // dressing: the view lifts so the rep stays in sight, and the locker grows out of the rack
    const panelTop = PH - Math.min(PH * 0.55, 470), topBar = el.querySelector('.hb-top'), barBottom = topBar.offsetTop + topBar.offsetHeight;
    const headY = feet.y * k - 50 * rs, feetY = feet.y * k;
    const lift = Math.max(0, Math.min(headY - barBottom - 10, feetY - panelTop + 26));
    el.style.setProperty('--hb-lift', -lift + 'px');
    el.style.setProperty('--hb-ox', ((rb.x + rb.w / 2) * k) + 'px'); el.style.setProperty('--hb-oy', ((rb.y + rb.h / 2) * k - lift - panelTop) + 'px');
    let creator = null;
    const dress = (on) => {
      el.classList.toggle('dressing', on);
      if (on && !creator) creator = mountCreator(el.querySelector('.hb-creator'), () => ME.look, (patch) => {
        Object.assign(ME.look, patch); saveMe(); redraw();
        try { applyMe(); } catch (e) {} try { if (typeof refreshStreetRide === 'function') refreshStreetRide(); } catch (e) {}
      }, { tab:'top' });
      if (on) { haptic('tap'); markGearSeen(); hbNotify(); } else hit.focus({ preventScroll:true });
    };
    hit.addEventListener('click', () => dress(true));
    hit.insertAdjacentHTML('beforeend', '<span class="hb-badge" hidden></span>');
    el.querySelector('.hb-done').addEventListener('click', () => dress(false));
    el.querySelector('.hb-back').addEventListener('click', closeHomeBase);
    const onKey = (e) => { if (e.key !== 'Escape') return; if (el.classList.contains('dressing')) dress(false); else closeHomeBase(); };
    window.addEventListener('keydown', onKey);
    open = { el, timer, onKey, tvRaf, slot:(spins, fresh) => {
      // a machine that shows up late (the slots state came in after the room opened)
      if (typeof SLOT !== 'undefined' && SLOT.state && SLOT.state.enabled) showSlot();
      slotHot = spins > 0; slotEl.classList.toggle('hot', slotHot); setBadge(slotEl.querySelector('.hb-badge'), spins);
      slotEl.setAttribute('aria-label', 'SLAB Slots' + (spins ? `, ${spins} spin${spins === 1 ? '' : 's'}` : ''));
      setBadge(hit.querySelector('.hb-badge'), fresh); slotDraw(tick); } };
    hbNotify();
    if (opts && opts.dress) setTimeout(() => dress(true), 350);
    setTimeout(() => el.querySelector('.hb-back').focus({ preventScroll:true }), 60);
  }
  window.openHomeBase = openHomeBase; window.closeHomeBase = closeHomeBase;

  // ---- the locker lives only here: the profile drops it ----
  if (typeof renderProfile === 'function') {
    const baseProfile = renderProfile;
    renderProfile = function(){
      baseProfile.apply(this, arguments);
      const cr = $('me-creator'); if (!cr) return;
      const h = cr.previousElementSibling; if (h && h.classList.contains('me-h')) h.remove();
      cr.remove();
    };
  }
});


// ============ COURSE ADS: TOP REPS SELL THEIR OWN COURSES ============
// After every lesson a Solo rep finishes, a top rep pitches their course: for now Zak Kornfeld. His neon sign, the
// line "Learn from real pitches how the best in the industry do it.", and Zak himself, talking. "What do I get?"
// flies the rep there: a jet through the clouds over "Loading...", the page reloads as Zak's version of the app
// (tools/game/visit.js), the plane picks back up, then it cuts to the rep getting out of a car on Zak's street and
// Zak introduces himself. His tour comes next (Alston will spec it). A "Back to my app" pill leaves the visit.
if ((SOLO_HOOD || (typeof VISIT !== 'undefined' && VISIT)) && typeof buildAvatarFrames === 'function') appSafe('course ads', () => {
  const ZK_LOGO = 'https://www.slabtraining.com/brands/zak/logo.png';
  document.head.insertAdjacentHTML('beforeend', `<style>
    .zk-ad{ position:absolute; inset:0; z-index:92; display:flex; align-items:flex-end; justify-content:center; padding:0 12px calc(env(safe-area-inset-bottom, 0px) + 14px);
      background:rgba(4,3,2,.62); -webkit-backdrop-filter:blur(3px); backdrop-filter:blur(3px); animation:zkFade .3s ease; }
    .zk-ad.leaving{ opacity:0; transition:opacity .25s ease; }
    @keyframes zkFade{ from{ opacity:0; } }
    .zk-card{ position:relative; width:100%; max-width:420px; padding:18px 18px 14px; border-radius:24px; color:#f4e9d4; text-align:center;
      background:radial-gradient(120% 70% at 50% 0%, rgba(255,122,26,.18), transparent 60%), linear-gradient(#1c1713, #120f0c);
      border:1px solid rgba(255,122,26,.42); box-shadow:0 24px 60px rgba(0,0,0,.6), 0 0 40px rgba(255,122,26,.12);
      animation:zkUp .45s var(--ease-out, cubic-bezier(.2,.8,.2,1)); }
    @keyframes zkUp{ from{ transform:translateY(40px); opacity:0; } }
    .zk-x{ position:absolute; right:10px; top:10px; width:34px; height:34px; border-radius:50%; border:0; cursor:pointer; display:grid; place-items:center;
      background:rgba(255,255,255,.07); color:rgba(244,233,212,.7); font-size:18px; }
    .zk-kick{ font:800 11px/1 'Barlow', sans-serif; letter-spacing:.2em; color:#ff9a4a; margin:2px 0 10px; }
    .zk-logo{ display:block; height:64px; max-width:86%; margin:0 auto 8px; object-fit:contain; filter:drop-shadow(0 0 14px rgba(255,122,26,.35)); }
    .zk-logo-txt{ font:800 30px/1 'Barlow Condensed', 'Barlow', sans-serif; letter-spacing:.06em; color:#ffb070; text-shadow:0 0 6px #ff7a1a, 0 0 18px rgba(255,122,26,.6); margin:4px 0 12px; }
    .zk-card h2{ margin:0 auto 14px; max-width:320px; font:800 21px/1.15 'Barlow', sans-serif; color:#fff7ea; }
    .zk-coach{ display:flex; align-items:flex-end; gap:6px; margin:0 0 14px; text-align:left; }
    .zk-face{ width:104px; height:95px; flex:none; margin-left:-6px; }
    .zk-say{ position:relative; flex:1; min-height:64px; margin-bottom:12px; padding:11px 13px; border-radius:16px 16px 16px 4px; background:#f4e9d4; color:#1b1510;
      font:700 14px/1.3 'Barlow', sans-serif; }
    .zk-say::before{ content:''; position:absolute; left:-7px; bottom:8px; border:7px solid transparent; border-right-color:#f4e9d4; border-left:0; }
    .zk-say b{ display:block; font:800 11px/1 'Barlow', sans-serif; letter-spacing:.12em; color:#c4561f; margin-bottom:5px; }
    .zk-go{ width:100%; height:50px; border:0; border-radius:14px; cursor:pointer; background:linear-gradient(#ff8a2e, #ff6a0a); color:#160f09;
      font:800 17px/1 'Barlow', sans-serif; letter-spacing:.01em; box-shadow:0 8px 22px rgba(255,106,10,.35), inset 0 1px 0 rgba(255,255,255,.35); }
    .zk-go:active{ transform:scale(.98); }
    .zk-later{ display:block; margin:8px auto 0; padding:8px 14px; border:0; background:none; cursor:pointer; color:rgba(244,233,212,.55); font:600 13.5px/1 'Barlow', sans-serif; }

    .vz-fly{ position:fixed; inset:0; z-index:2147483646; overflow:hidden; background:linear-gradient(#3f7fc2, #8fbfe8 58%, #dcebf8); animation:zkFade .35s ease; }
    .vz-fly.leaving{ opacity:0; transition:opacity .5s ease; }
    .vz-fly.cont{ animation:none; }
    .vz-cloud{ position:absolute; left:100%; height:calc(var(--w) * .34); width:var(--w); border-radius:999px; background:#fff; opacity:var(--o);
      filter:blur(var(--b)); animation:vzDrift var(--d) linear infinite; animation-delay:var(--dl); will-change:transform; }
    .vz-cloud::before, .vz-cloud::after{ content:''; position:absolute; background:inherit; border-radius:50%; }
    .vz-cloud::before{ width:48%; height:120%; left:14%; bottom:30%; }
    .vz-cloud::after{ width:38%; height:95%; left:48%; bottom:38%; }
    @keyframes vzDrift{ from{ transform:translateX(0); } to{ transform:translateX(calc(-100vw - var(--w) - 40px)); } }
    .vz-plane{ position:absolute; left:50%; top:38%; width:min(76vw, 330px); transform:translate(-50%, -50%); animation:vzBob 2.6s ease-in-out infinite; z-index:2; }
    .vz-plane svg{ display:block; width:100%; height:auto; filter:drop-shadow(0 10px 14px rgba(20,50,90,.28)); }
    @keyframes vzBob{ 0%, 100%{ transform:translate(-50%, -50%) rotate(-1.2deg); } 50%{ transform:translate(-50%, calc(-50% - 9px)) rotate(.6deg); } }
    .vz-near{ z-index:3; }
    .vz-load{ position:absolute; left:50%; top:calc(38% + min(19vw, 86px)); z-index:4; transform:translateX(-50%); padding:10px 18px 10px 22px; border-radius:999px;
      background:rgba(22,48,86,.72); -webkit-backdrop-filter:blur(6px); backdrop-filter:blur(6px); color:#fff; font:800 17px/1 'Barlow', sans-serif;
      letter-spacing:.16em; text-transform:uppercase; white-space:nowrap; box-shadow:0 8px 24px rgba(20,50,90,.25); }
    .vz-load span{ animation:vzDot 1.2s infinite; }
    .vz-load span:nth-child(2){ animation-delay:.2s; } .vz-load span:nth-child(3){ animation-delay:.4s; }
    @keyframes vzDot{ 0%, 20%{ opacity:.15; } 40%, 100%{ opacity:1; } }
    @media (prefers-reduced-motion: reduce){ .vz-cloud, .vz-plane, .vz-load span{ animation:none; } .vz-cloud{ left:auto; right:var(--r, 10%); } }

    .zk-intro{ position:absolute; left:10px; right:10px; z-index:92; bottom:calc(var(--zk-nav, 76px) + 10px); padding:14px 14px 12px; border-radius:22px; color:#f4e9d4;
      background:linear-gradient(#1f1914, #15110d); border:1px solid rgba(255,122,26,.42); box-shadow:0 18px 44px rgba(0,0,0,.6); animation:zkUp .45s var(--ease-out, ease-out); }
    .zk-intro.leaving{ opacity:0; transform:translateY(16px); transition:opacity .25s ease, transform .25s ease; }
    .zk-intro .zk-coach{ margin:0 0 10px; }
    .zk-intro .zk-face{ width:120px; height:110px; }
    .zk-row{ display:flex; align-items:center; justify-content:space-between; gap:10px; }
    .zk-step{ font:700 12px/1 'Barlow', sans-serif; color:rgba(244,233,212,.5); }
    .zk-next{ height:42px; padding:0 20px; border:0; border-radius:13px; cursor:pointer; background:linear-gradient(#ff8a2e, #ff6a0a); color:#160f09; font:800 15px/1 'Barlow', sans-serif; }
    .zk-home{ position:absolute; right:14px; z-index:40; display:inline-flex; align-items:center; gap:7px; height:40px; padding:0 15px 0 12px; border-radius:20px; cursor:pointer;
      background:rgba(18,15,12,.9); border:1px solid rgba(255,122,26,.45); color:#f4e9d4; font:700 13px/1 'Barlow', sans-serif; box-shadow:0 8px 22px rgba(0,0,0,.5); }
    .zk-home i{ color:#ff9a4a; font-size:16px; }
  </style>`);

  // ---- Zak's face, talking: the same 8-frame sheet his own app uses (blink, idle, mouth shapes) ----
  let frames = null; const ready = buildAvatarFrames(ZK_COACH_SHEET).then(f => (frames = f)).catch(() => null);
  const talker = (cv) => {
    const g = cv.getContext('2d'); let timers = [], typing = null;
    const draw = (i) => { g.clearRect(0, 0, cv.width, cv.height); if (frames && frames[i]) g.drawImage(frames[i], 0, 0); };
    const clear = () => { timers.forEach(clearTimeout); timers = []; clearInterval(typing); };
    const idle = () => { draw(0); if (reduceMotion) return; const blink = () => { draw(1); timers.push(setTimeout(() => { draw(0); timers.push(setTimeout(blink, 2600 + Math.random() * 3000)); }, 140)); }; timers.push(setTimeout(blink, 1600)); };
    return {
      idle, stop:clear,
      say(p, text, done){
        clear(); p.textContent = '';
        if (reduceMotion) { p.textContent = text; draw(0); idle(); if (done) done(); return; }
        let n = 0, f = 4;
        typing = setInterval(() => {
          n++; p.textContent = text.slice(0, n); const ch = text[n - 1] || '';
          if (/[.,!?:]/.test(ch)) draw(f = 4); else if (n % 3 === 0) { const o = f === 6 ? [5, 7, 4] : f === 7 ? [6, 5] : [5, 6, 6, 7]; draw(f = o[Math.floor(Math.random() * o.length)]); }
          if (n >= text.length) { clearInterval(typing); timers.push(setTimeout(() => { idle(); if (done) done(); }, 220)); }
        }, 26);
      } };
  };
  const logoHtml = `<img class="zk-logo" src="${ZK_LOGO}" alt="Zak Kornfeld" onerror="this.outerHTML='<div class=&quot;zk-logo-txt&quot;>ZAK KORNFELD</div>'">`;

  // ---- the plane: a white jet with Zak's orange stripe, flying through the clouds over "Loading..." ----
  const JET = `<svg viewBox="0 0 230 84" aria-hidden="true">
    <defs><linearGradient id="vzB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#eef1f5"/><stop offset="1" stop-color="#b8c2cd"/></linearGradient>
      <linearGradient id="vzW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dfe5ec"/><stop offset="1" stop-color="#a9b4c0"/></linearGradient></defs>
    <path d="M108 52 L140 52 L104 80 L88 80 Z" fill="url(#vzW)"/>
    <path d="M34 42 L16 8 L34 8 L60 40 Z" fill="url(#vzB)"/>
    <path d="M22 12 L34 12 L50 30 L40 30 Z" fill="#ff7a1a"/>
    <path d="M8 9 L42 6 L45 11 L11 13 Z" fill="#dfe5ec"/>
    <path d="M26 40 C 44 33, 158 31, 194 35 C 212 37, 224 43, 225 47 C 222 52, 206 54, 188 55 L 44 56 C 32 56, 24 50, 26 40 Z" fill="url(#vzB)"/>
    <path d="M40 48.5 L210 46 L215 49.5 L42 52 Z" fill="#ff7a1a"/>
    ${[96, 108, 120, 132, 144, 156, 168].map(x => `<rect x="${x}" y="38.5" width="6" height="5" rx="2.4" fill="#1f2c3b"/>`).join('')}
    <path d="M196 37.5 L210 40 L206 43.5 L194 42 Z" fill="#1f2c3b"/>
    <path d="M182 37 L182 53" stroke="#c7d0da" stroke-width=".8"/>
    <path d="M50 30 L88 30 C 95 30, 97 37, 90 39 L 52 39 C 45 39, 44 30, 50 30 Z" fill="#e6ebf0"/>
    <path d="M86 31 C 92 31, 94 37, 88 38.5" fill="none" stroke="#9aa6b3" stroke-width="1.6"/>
    <path d="M60 39 L66 42" stroke="#c7d0da" stroke-width="2"/>
    <path d="M30 52 C 60 57, 160 57, 200 53" fill="none" stroke="rgba(60,80,110,.25)" stroke-width="2"/>
  </svg>`;
  const flight = (cont) => {
    const el = document.createElement('div'); el.className = 'vz-fly' + (cont ? ' cont' : ''); el.setAttribute('role', 'status'); el.setAttribute('aria-label', 'Loading');
    const cloud = (near) => { const w = near ? 150 + Math.random() * 110 : 70 + Math.random() * 110, d = near ? 1.6 + Math.random() * 0.8 : 6 + Math.random() * 6;
      return `<div class="vz-cloud${near ? ' vz-near' : ''}" style="--w:${w | 0}px; --d:${d.toFixed(2)}s; --dl:-${(Math.random() * d).toFixed(2)}s; --o:${near ? (0.4 + Math.random() * 0.2).toFixed(2) : (0.55 + Math.random() * 0.4).toFixed(2)}; --b:${near ? 3 : 1}px; --r:${(Math.random() * 80) | 0}%; top:${near ? (20 + Math.random() * 60) | 0 : (4 + Math.random() * 88) | 0}%;"></div>`; };
    el.innerHTML = Array.from({ length:11 }, () => cloud(false)).join('') + `<div class="vz-plane">${JET}</div>` + Array.from({ length:3 }, () => cloud(true)).join('')
      + '<div class="vz-load">Loading<span>.</span><span>.</span><span>.</span></div>';
    document.body.appendChild(el);
    return el;
  };

  // ======== in the Solo rep's own app: the ad after every lesson ========
  if (SOLO_HOOD) {
    let shown = null;
    const go = () => {
      haptic('success');
      const fly = flight();
      try { sessionStorage.setItem('slab.visit', JSON.stringify({ to:'zak', stage:'arrive', at:Date.now() })); } catch (e) {}
      if (shown) { shown.remove(); shown = null; }
      setTimeout(() => location.reload(), reduceMotion ? 600 : 2600);
      return fly;
    };
    const showAd = () => {
      if (shown || document.querySelector('.hb, .vz-fly, .coach, #onboard, .lv-open') || (typeof dropoffRunning !== 'undefined' && dropoffRunning)) return;
      const el = document.createElement('div'); el.className = 'zk-ad'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-labelledby', 'zk-ad-h');
      el.innerHTML = `<div class="zk-card"><button type="button" class="zk-x" aria-label="Close"><i class="ph ph-x" aria-hidden="true"></i></button>
        <div class="zk-kick">TOP REP COURSE</div>${logoHtml}
        <h2 id="zk-ad-h">Learn from real pitches how the best in the industry do it.</h2>
        <div class="zk-coach"><canvas class="zk-face" width="${AVATAR_W}" height="${AVATAR_H}" aria-hidden="true"></canvas><div class="zk-say"><b>ZAK KORNFELD</b><p style="margin:0"></p></div></div>
        <button type="button" class="zk-go">What do I get?</button><button type="button" class="zk-later">Not now</button></div>`;
      $('phone').appendChild(el); shown = el;
      const face = talker(el.querySelector('.zk-face')), line = 'I’ve won two Golden Doors. Let me show you everything I know about selling pest control.';
      ready.then(() => { if (shown === el) { face.idle(); setTimeout(() => { if (shown === el) face.say(el.querySelector('.zk-say p'), line); }, 450); } });
      const close = () => { if (shown !== el) return; shown = null; face.stop(); window.removeEventListener('keydown', onKey); el.classList.add('leaving'); setTimeout(() => el.remove(), 260); };
      const onKey = (e) => { if (e.key === 'Escape') close(); };
      window.addEventListener('keydown', onKey);
      el.addEventListener('click', (e) => { if (e.target === el) close(); });
      el.querySelector('.zk-x').addEventListener('click', close);
      el.querySelector('.zk-later').addEventListener('click', close);
      el.querySelector('.zk-go').addEventListener('click', () => { face.stop(); window.removeEventListener('keydown', onKey); go(); });
      setTimeout(() => el.querySelector('.zk-go').focus({ preventScroll:true }), 80);
      haptic('tap');
    };
    window.showCourseAd = showAd;
    // a hidden test trigger: hold the XP pill for a second to see the ad without finishing a lesson
    { const pill = $('xp-pill');
      if (pill) { let hold = null;
        pill.style.webkitTouchCallout = 'none'; pill.style.webkitUserSelect = 'none'; pill.style.userSelect = 'none';
        const cancel = () => { clearTimeout(hold); hold = null; };
        pill.addEventListener('pointerdown', () => { cancel(); hold = setTimeout(() => { hold = null; haptic('success'); showAd(); }, 900); });
        ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => pill.addEventListener(ev, cancel));
        pill.addEventListener('contextmenu', (e) => e.preventDefault()); } }
    if (typeof completeLesson === 'function') {
      const baseComplete = completeLesson;
      completeLesson = function(){ const r = baseComplete.apply(this, arguments); setTimeout(showAd, 1600); return r; };
    }
  }

  // ======== on a visit to Zak's app: the landing, the drop-off, Zak says hi ========
  if (typeof VISIT !== 'undefined' && VISIT) {
    const phone = $('phone');
    const leave = () => { haptic('tap'); try { sessionStorage.removeItem('slab.visit'); } catch (e) {} flight(); setTimeout(() => location.reload(), reduceMotion ? 400 : 1600); };
    const home = document.createElement('button'); home.type = 'button'; home.className = 'zk-home';
    home.innerHTML = '<i class="ph ph-caret-left" aria-hidden="true"></i>Back to my app'; home.addEventListener('click', leave);
    const navH = () => { const nav = phone.querySelector('.navbar'); return nav ? nav.offsetHeight : 76; };
    const placeHome = () => { home.style.bottom = (navH() + 14) + 'px'; phone.style.setProperty('--zk-nav', navH() + 'px'); };
    const onLab = () => { const pg = $('page-courses'); home.style.display = pg && pg.classList.contains('visible') && !phone.querySelector('.zk-intro') ? '' : 'none'; };

    const intro = () => {
      const el = document.createElement('div'); el.className = 'zk-intro'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Zak Kornfeld');
      el.innerHTML = `<div class="zk-coach"><canvas class="zk-face" width="${AVATAR_W}" height="${AVATAR_H}" aria-hidden="true"></canvas><div class="zk-say"><b>ZAK KORNFELD</b><p style="margin:0"></p></div></div>
        <div class="zk-row"><span class="zk-step num"></span><button type="button" class="zk-next">Next</button></div>`;
      phone.appendChild(el); onLab();
      const LINES = [
        'Yo! I’m Zak Kornfeld. Welcome to my neighborhood.',
        'This is my version of SLAB. I’ve won two Golden Doors, and everything I know about selling pest control lives in here.',
        'Stick with me. I’ll show you around.',
      ];
      const face = talker(el.querySelector('.zk-face')), p = el.querySelector('.zk-say p'), next = el.querySelector('.zk-next'), step = el.querySelector('.zk-step');
      let i = 0;
      const show = () => { step.textContent = (i + 1) + ' of ' + LINES.length; next.textContent = i === LINES.length - 1 ? 'Let’s go' : 'Next'; face.say(p, LINES[i]); };
      next.addEventListener('click', () => { haptic('tap'); i++; if (i < LINES.length) show(); else { face.stop(); el.classList.add('leaving'); setTimeout(() => { el.remove(); onLab(); }, 260); } });
      ready.then(show);
      setTimeout(() => next.focus({ preventScroll:true }), 80);
    };

    // the driver's line, on Zak's street
    new MutationObserver((ms) => ms.forEach(m => m.addedNodes.forEach(n => { if (n.classList && n.classList.contains('st-carsay')) n.textContent = 'Here’s Zak’s neighborhood. He’s waiting on you.'; })))
      .observe(document.body, { childList:true, subtree:true });

    const arrive = VISIT.stage === 'arrive';
    try { sessionStorage.setItem('slab.visit', JSON.stringify(Object.assign({}, VISIT, { stage:'here' }))); } catch (e) {}
    if (arrive) { try { localStorage.setItem('slab.dropoff.v2', '1'); } catch (e) {} }   // the drop-off below is the visit's own; keep the start-up one from firing too
    const fly = arrive ? flight(true) : null;
    document.documentElement.classList.remove('visit-cover');
    const t0 = Date.now();
    const land = () => {
      if (!document.body.contains(home)) phone.appendChild(home);
      placeHome(); onLab();
      const pg = $('page-courses'); if (pg) new MutationObserver(onLab).observe(pg, { attributes:true, attributeFilter:['class'] });
      if (!arrive) return;
      const ok = typeof street !== 'undefined' && street.el && street.stops && street.stops.length && pg && pg.classList.contains('visible') && !street.busy;
      if ((!ok && Date.now() - t0 < 9000) || Date.now() - t0 < 2400) { setTimeout(land, 200); return; }
      fly.classList.add('leaving'); setTimeout(() => fly.remove(), 520);
      setTimeout(async () => {
        try { if (ok && typeof playDropoff === 'function') await playDropoff(true); } catch (e) {}
        setTimeout(intro, 500);
      }, 300);
    };
    setTimeout(land, 60);
    window.addEventListener('resize', placeHome);
  }
});


// ============ NO "NOT REGISTERED WITH A COMPANY" ============
// Solo reps have their own Lab now (the courses above), so nothing tells them they need a company (Alston 2026-12-11):
//   the banner under the progress card is gone; the Library stays shut (nothing in it for them yet) but says it's
//   coming soon; the leaderboard is just the global one, no locked My Company tab; the welcome sheet and the tour
//   walk through the Lab's three courses. Any other "not registered" toast says the lesson isn't open yet.
if (SOLO_HOOD) appSafe('no company talk', () => {
  const sb = $('solo-banner'); if (sb) sb.remove();
  document.head.insertAdjacentHTML('beforeend', '<style>html.solo #lb-scope{ display:none; }</style>');

  // the Library tab: this runs before the company lock (window capture comes first) and says it's coming,
  // unless the blitz calendar is on (tools/game/blitz.js; SLAB super admins only for now)
  window.addEventListener('click', (e) => {
    if (window.SOLO_LIBRARY) return;
    if (!e.target.closest || !e.target.closest('.navbtn[data-page="library"]')) return;
    e.preventDefault(); e.stopImmediatePropagation();
    haptic('tap'); showToast('The Library is coming soon', 'ph-book-open');
  }, true);
  if (typeof showToast === 'function') {
    const baseToast = showToast;
    showToast = function(msg, icon){
      if (typeof NO_COMPANY !== 'undefined' && msg === NO_COMPANY) return baseToast.call(this, 'This lesson isn’t open yet', icon);
      return baseToast.apply(this, arguments);
    };
  }

  // the welcome sheet: what's theirs, the Lab first
  if (typeof openSoloWelcome === 'function') openSoloWelcome = function(){
    closeSoloWelcome();
    try { localStorage.setItem(SOLO_SEEN, '1'); } catch (e) {}
    const wrap = document.createElement('div');
    wrap.className = 'ss-wrap solo-wrap'; wrap.id = 'solo-wrap';
    const item = (icon, title, text) => `<li><i class="ph-fill ${icon}" aria-hidden="true"></i><span><b>${title}</b>${text}</span></li>`;
    wrap.innerHTML = `<div class="ss-backdrop" data-close></div>
      <div class="streak-sheet solo-sheet" role="dialog" aria-modal="true" aria-labelledby="solo-h">
        <div class="ss-grab" aria-hidden="true"></div>
        <div class="solo-kick">WELCOME TO SLAB</div>
        <h2 class="solo-h" id="solo-h">Here’s what’s yours</h2>
        <p class="solo-p">Everything you need to start training today.</p>
        <ul class="solo-list">
          ${item('ph-map-trifold', 'The Lab', 'Three courses: Sales basics, Selling DIY and Switchovers.')}
          ${item('ph-headphones', 'Real pitches', 'Full days of top reps in the Vault, door by door.')}
          ${item('ph-chat-teardrop-text', 'Ask Marshall', 'Objections, price, what to say. Ask anything.')}
          ${item('ph-play-circle', 'Marshall’s videos', 'On his page in the Vault.')}
          ${item('ph-trophy', 'Global leaderboard', 'Every SLAB rep, ranked by XP.')}
        </ul>
        <button class="btn btn-primary" id="solo-tour" type="button">Show me around</button>
        <button class="btn btn-quiet" type="button" data-close>Not now</button>
      </div>`;
    $('phone').appendChild(wrap);
    requestAnimationFrame(() => wrap.classList.add('show'));
    wrap.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', () => closeSoloWelcome()));
    $('solo-tour').addEventListener('click', () => { closeSoloWelcome(); setTimeout(runTour, 380); });
  };

  // the tour: the Lab and its courses, no company talk
  if (typeof TOUR !== 'undefined' && typeof tourGo === 'function') TOUR.splice(0, TOUR.length,
    { sel:'#xp-pill', go: () => tourGo('courses'), text:'This is your XP. Lessons, the Vault and every question you ask Marshall add to it, and more XP unlocks more gear.' },
    { sel:'#so-courses', go: () => tourGo('courses'), text:'The Lab has three courses: Sales basics, Selling DIY and Switchovers. Pick one here and your manager drives you over.' },
    { sel:'#vx .vx-reps', go: typeof tourVault === 'function' ? tourVault : () => tourGo('recordings'), text:'This is the Vault: real pitches, full days of top reps knocking doors. Pick a rep and listen door by door while you drive. Marshall’s page has his videos too.' },
    { sel:'.nav-marshall', go: () => tourGo('courses'), text:'Tap Marshall to ask him anything: objections, price, what to say at the door.' },
    { sel:'#page-leaderboard .lb-list, #leaderboard', go: () => tourGo('leaderboard'), text:'Every SLAB rep, ranked by XP. See where you stack up.' },
    { sel:'#hb-btn', go: () => tourGo('courses'), text:'Home base is your warehouse. Change your fit on the rack anytime.' },
  );
});


// ============ BODY LANGUAGE IS PRO ============
// Alston 2026-12-11: any rep can ride out to the beach and look around. Tapping one of its lessons asks a Free rep to
// start SLAB Pro, before they walk up to the door. (With plans off, everyone counts as Pro and the lessons just open.)
if (SOLO_HOOD && typeof onHouseTap === 'function') appSafe('beach paywall', () => {
  const baseTap = onHouseTap;
  onHouseTap = function(st){
    if (soloCourse && soloCourse.paid && !street.busy && typeof planIsPro === 'function' && !planIsPro() && stopStatus(st) !== 'locked') {
      haptic('wrong'); closePopups();
      if (typeof openGoPro === 'function') openGoPro(`${soloCourse.title} comes with SLAB Pro.`);
      return;
    }
    return baseTap.apply(this, arguments);
  };
});


// ============ LIFE ON THE BEACH ============
// Alston 2026-12-11: the beach is busy. Out on the water waves build, roll in and crash up the sand, and surfers ride
// them; now and then dolphins jump, and once in a while a shark's fin cruises by. On the sand: a volleyball game,
// people working out (jumping jacks, push-ups, squats), a jogger on the wet sand, people tanning on their towels.
// The people are the reps' own sprites in swimwear: board shorts, bare shoulders or a tank.
if (SOLO_HOOD && typeof renderStreet === 'function' && typeof spriteCanvas === 'function') appSafe('beach life', () => {
  const hsh = (a, b) => (((a | 0) * 73856093) ^ ((b | 0) * 19349663)) >>> 0;
  const wob = (sv) => 1.6 * Math.sin(sv / 9) + 0.8 * Math.sin(sv / 4.3 + 1);
  const SHORTS = ['#e0705a', '#3d8fb0', '#f2c94a', '#5bb08a', '#7d5ba6', '#1f2430', '#f08fb0'], TANKS = ['#ffffff', '#e0705a', '#4fb3b5', '#f2d985', '#f08fb0'];
  const HAIR = ['short', 'buzz', 'fade', 'messy', 'curly', 'afro', 'waves', 'locs', 'long', 'bob', 'pony', 'bun'];
  const lookFor = (i) => { const h = hsh(i * 7 + 3, 41), hair = HAIR[(h >>> 3) % HAIR.length], fem = ['long', 'bob', 'pony', 'bun'].includes(hair);
    return { skin:h % 8, eyes:(h >>> 7) % 2, eyeStyle:'dot', hair, hairColor:(h >>> 9) % 7, face:'none', top:'tank', bare:!fem && (h >>> 12) % 3 !== 0,
      tk:TANKS[(h >>> 13) % TANKS.length], hat:'none', pants:'shorts', bs:SHORTS[(h >>> 15) % SHORTS.length], shoes:'slippers', extra:(h >>> 18) % 4 === 0 ? 'glasses' : 'none', ride:'none' }; };
  // a beach sprite: the sprite's shorts and tank, recolored while it's drawn (the look carries the colors, so each
  // combination caches on its own)
  const person = (look, pose) => {
    const kS = PANTS.shorts, kT = TOPS.tank;
    PANTS.shorts = look.bs || kS; TOPS.tank = { body:look.bare ? (SKINS[look.skin] || SKINS[2]) : (look.tk || '#ffffff'), sleeve:'none' };
    try { return spriteCanvas(look, pose, 'happy'); } finally { PANTS.shorts = kS; TOPS.tank = kT; }
  };
  document.head.insertAdjacentHTML('beforeend', '<style>.so-bl{ position:absolute; left:0; top:0; image-rendering:pixelated; pointer-events:none; }</style>');

  let timer = 0, els = [];
  const stop = () => { clearInterval(timer); timer = 0; els.forEach(e => e.remove()); els = []; };
  const baseRender = renderStreet;
  renderStreet = function(){
    baseRender.apply(this, arguments);
    stop();
    if (SO_TK !== 'beach' || !window.SO_BEACH || !street.ground) return;
    const wrap = $('path-wrap'); if (!wrap) return;
    const S = street.S, G = SO_ROAD.geo(), LY = SO_BEACH.layout(), WL = SO_BEACH.WL;
    const pt = (sv, off) => { const p = SO_ROAD.roadAt(sv, off, G); return { x:p.u - p.v + street.X0, y:(p.u + p.v) / 2 + street.Y0, u:p.u, v:p.v, th:p.th }; };
    const mk = (w, h, z) => { const c = document.createElement('canvas'); c.width = w; c.height = h; c.className = 'so-bl'; c.setAttribute('aria-hidden', 'true');
      c.style.width = Math.round(w * S) + 'px'; c.style.height = Math.round(h * S) + 'px'; if (z != null) c.style.zIndex = z; wrap.appendChild(c); els.push(c); return c; };
    const at = (el, x, y, ox, oy, extra) => { el.style.transform = 'translate(' + Math.round((x - ox) * S) + 'px, ' + Math.round((y - oy) * S) + 'px)' + (extra || ''); };
    const zAt = (q) => objZ(q.u, q.v);
    const blit = (c, src, flip, rot) => { const g = c.getContext('2d'); g.clearRect(0, 0, c.width, c.height); g.save();
      if (rot) { g.translate(c.width / 2, c.height / 2); g.rotate(rot); g.drawImage(src, -src.width / 2, -src.height / 2); }
      else { if (flip) { g.translate(c.width, 0); g.scale(-1, 1); } g.drawImage(src, 0, 0); }
      g.restore(); };
    const anims = [];

    // ---- the neighborhood: the volleyball court in the first yard (where Zak's pickleball court is), and people in the
    // yards between the huts, lounging on beach chairs under big umbrellas or lifting. Nothing on the sand ----
    const VX = street.verts, NS = street.stops.length, PD = window.SO_PALM || { fx:26, fy:105 };
    const toUV = (x, y) => { const a = x - street.X0, b = 2 * (y - street.Y0); return { u:(b + a) / 2, v:(b - a) / 2 }; };
    const R = (g, x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
    const place = (c, u, v, ox, oy, dz) => { const q = isoPt(u, v); c.style.zIndex = objZ(u, v) + (dz || 1); at(c, q.x, q.y, ox, oy); return q; };
    const standUV = (u, v, look, pose, flip) => { const c = mk(SPR_W, SPR_H), q = place(c, u, v, SPR_W / 2, SPR_H - 2); blit(c, person(look, pose), flip); return { c, q, look, flip }; };
    let who = 0;
    const allTrees = () => [...wrap.querySelectorAll('canvas.st-tree')].filter(t => t.style.display !== 'none').map(t => ({ t, ...toUV(parseFloat(t.style.left) / S + PD.fx, parseFloat(t.style.top) / S + PD.fy) }));

    // the court
    const c0 = VX[0], cu = { u0:c0.u + 16, u1:c0.u + 146, v0:c0.v - 98, v1:c0.v - 34 }, cmid = (cu.u0 + cu.u1) / 2, cvm = (cu.v0 + cu.v1) / 2;
    { const cs = [[cu.u0, cu.v0], [cu.u1, cu.v0], [cu.u0, cu.v1], [cu.u1, cu.v1]].map(([u, v]) => isoPt(u, v)), x0 = Math.min(...cs.map(q => q.x)), x1 = Math.max(...cs.map(q => q.x)), y0 = Math.min(...cs.map(q => q.y)), y1 = Math.max(...cs.map(q => q.y));
      allTrees().forEach(o => { const q = isoPt(o.u, o.v);
        if (o.u > cu.u0 - 12 && o.u < cu.u1 + 12 && o.v > cu.v0 - 12 && o.v < cu.v1 + 30) o.t.style.display = 'none'; }); }
    { const g = street.ground.getContext('2d'), P = (u, v, c) => { const q = isoPt(u, v); R(g, Math.round(q.x), Math.round(q.y), 1, 1, c); };
      for (let u = cu.u0 - 3; u <= cu.u1 + 3; u += 0.5) for (let v = cu.v0 - 3; v <= cu.v1 + 3; v += 0.5) {
        const inC = u >= cu.u0 && u <= cu.u1 && v >= cu.v0 && v <= cu.v1, h = hsh(Math.round(u * 2), Math.round(v * 2));
        if (!inC) { P(u, v, h % 3 ? '#e2c98f' : '#d6ba7e'); continue; }
        const line = u - cu.u0 < 1 || cu.u1 - u < 1 || v - cu.v0 < 1 || cu.v1 - v < 1 || Math.abs(u - cmid) < 0.6;
        P(u, v, line ? '#2f6fa8' : h % 7 === 0 ? '#e6cf98' : h % 5 === 0 ? '#fbf0cf' : '#f3e2b4'); } }
    { const a = isoPt(cmid, cu.v0 - 2), b = isoPt(cmid, cu.v1 + 2), x0 = Math.floor(Math.min(a.x, b.x)) - 2, y0 = Math.floor(Math.min(a.y, b.y)) - 28;
      const net = mk(Math.ceil(Math.abs(a.x - b.x)) + 5, Math.ceil(Math.abs(a.y - b.y)) + 31); net.style.zIndex = objZ(cmid, cvm) + 1; at(net, x0, y0, 0, 0);
      const g = net.getContext('2d'), P = (x, y, c) => R(g, Math.round(x - x0), Math.round(y - y0), 1, 1, c);
      for (let t = 0; t <= 1; t += 0.01) { const x = a.x + (b.x - a.x) * t, y = a.y + (b.y - a.y) * t;
        for (let z = 15; z <= 25; z++) if (z >= 24 || z === 15 || (Math.round(x) + z) % 2 === 0) P(x, y - z, z >= 24 ? '#f4f1ea' : '#2a2a30'); }
      [a, b].forEach(q => { for (let z = 0; z <= 26; z++) { P(q.x, q.y - z, '#e8e4da'); P(q.x + 1, q.y - z, '#a8a294'); } }); }
    const team = [[cu.u0 + 26, cvm - 15, false], [cu.u0 + 46, cvm + 15, false], [cu.u1 - 26, cvm + 15, true], [cu.u1 - 46, cvm - 15, true]].map(([u, v, flip]) => ({ ...standUV(u, v, lookFor(who++), 'side-0', flip), hit:0 }));
    { const ball = mk(7, 7, 0), shB = mk(7, 3, 0);
      { const g = ball.getContext('2d'); for (let y = 0; y < 7; y++) for (let x = 0; x < 7; x++) { const dx = x - 3, dy = y - 3, r = Math.hypot(dx, dy); if (r > 3.4) continue;
          R(g, x, y, 1, 1, dx + dy > 2 ? '#c9c2b0' : (Math.abs(dx - dy) < 1 ? '#f2c94a' : Math.abs(dx + dy * 0.3) < 0.8 ? '#3d8fb0' : '#f8f4ea')); }
        const h = shB.getContext('2d'); R(h, 1, 0, 5, 3, 'rgba(80,58,30,.3)'); R(h, 0, 1, 7, 1, 'rgba(80,58,30,.3)'); }
      let from = 0, to = 2, t0 = 0;
      anims.push((t) => {
        if (!t0) t0 = t;
        const f = Math.min(1, (t - t0) / 1250), A = team[from].q, B = team[to].q;
        const gx = A.x + (B.x - A.x) * f, gy = A.y + (B.y - A.y) * f, hy = 40 + 46 * Math.sin(Math.PI * f);
        at(ball, gx, gy - hy, 3.5, 3.5); ball.style.zIndex = Math.max(+team[from].c.style.zIndex, +team[to].c.style.zIndex) + 2;
        at(shB, gx, gy, 3.5, 1.5); shB.style.zIndex = objZ(cmid, cvm);
        team.forEach(p => { const up = t < p.hit; if (p.up !== up) { p.up = up; blit(p.c, person(p.look, up ? 'win' : 'side-0'), p.flip); } });
        if (f >= 1) { team[to].hit = t + 320; from = to; to = (to < 2 ? 2 : 0) + ((t / 997) | 0) % 2; t0 = t; }
      }); }

    // open spots in the yards: off the walks, clear of the huts and their decks, the court, the palms and the props
    const segs = []; for (let k = -1; k < NS; k++) if (VX[k] && VX[k + 1]) segs.push([VX[k], VX[k + 1]]);
    const dSeg = (u, v, [a, b]) => { const du = b.u - a.u, dv = b.v - a.v, l2 = du * du + dv * dv || 1, t = Math.max(0, Math.min(1, ((u - a.u) * du + (v - a.v) * dv) / l2)); return Math.hypot(u - a.u - du * t, v - a.v - dv * t); };
    const trees = allTrees();
    const props = [...wrap.querySelectorAll('canvas')].filter(c => c.style.left && !/st-ground|st-tree|so-bl/.test(c.className) && parseFloat(c.style.width) / S < 70)
      .map(c => toUV(parseFloat(c.style.left) / S + parseFloat(c.style.width) / S / 2, parseFloat(c.style.top) / S + parseFloat(c.style.height) / S));
    const blocked = (u, v, r) => {
      if (segs.some(sg => dSeg(u, v, sg) < 12 + r)) return true;
      if (street.stops.some(st => u > st.ub - 8 - r && u < st.U + 24 + r && v > st.vb - 8 - r && v < st.V + 24 + r)) return true;
      if (u > cu.u0 - 14 - r && u < cu.u1 + 14 + r && v > cu.v0 - 14 - r && v < cu.v1 + 14 + r) return true;
      const q = isoPt(u, v); if (q.x < 34 || q.x > street.WW - 34) return true;
      if (SO_ROAD.toRoad(u, v, G).off < ROAD_HALF + 26 + r) return true;
      if (trees.some(o => Math.hypot(o.u - u, o.v - v) < 8 + r) || props.some(o => Math.hypot(o.u - u, o.v - v) < 12 + r)) return true;
      return false; };
    const us = street.stops.flatMap(st => [st.ub, st.U]), vs = street.stops.flatMap(st => [st.vb, st.V]);
    // each open spot with how much room it has around it
    const roomAt = (u, v) => { if (blocked(u, v, 8)) return 0; let r = 8; while (r < 40 && !blocked(u, v, r + 4)) r += 4; return r; };
    const cands = [];
    for (let u = Math.min(...us) - 40; u <= Math.max(...us) + 40; u += 6) for (let v = Math.min(...vs) - 40; v <= Math.max(...vs) + 40; v += 6) { const r = roomAt(u, v); if (r) cands.push({ u, v, r }); }
    const taken = [], far = (c, d) => taken.every(o => Math.hypot(o.u - c.u, o.v - c.v) > d);

    // a beach chair, someone stretched out on it, head up on the raised back
    const CHAIR = [['#e0705a', '#f6f1e6'], ['#3d8fb0', '#f6f1e6'], ['#f2c94a', '#4fb3b5'], ['#5bb08a', '#f6f1e6'], ['#f08fb0', '#ffffff']];
    const lounger = (u, v, look, cols, flip) => {
      const c = mk(68, 44), g = c.getContext('2d'); place(c, u, v, 34, 41);
      if (flip) { g.translate(68, 0); g.scale(-1, 1); }
      R(g, 2, 41, 62, 2, 'rgba(80,58,30,.22)');
      [3, 28, 50].forEach(x => { R(g, x, 33, 2, 8, '#e9e6de'); R(g, x + 1, 33, 1, 8, '#bdb8ac'); });
      for (let k = 0; k <= 15; k++) { const x = 50 + k, y = 30 - Math.round(k * 1.4); R(g, x, y, 1, 4, Math.floor(k / 3) % 2 ? cols[0] : cols[1]); R(g, x, y + 4, 1, 1, '#a9a498'); }
      for (let x = 1; x <= 50; x++) { R(g, x, 29, 1, 4, Math.floor(x / 4) % 2 ? cols[0] : cols[1]); R(g, x, 33, 1, 1, '#a9a498'); }
      g.save(); g.translate(33, 20); g.rotate(Math.PI / 2 - 0.22); g.drawImage(person(look, 'down-0'), -SPR_W / 2, -SPR_H / 2); g.restore();
      return c; };
    // a big beach umbrella
    const umbrella = (u, v, cols) => {
      const c = mk(64, 64), g = c.getContext('2d'); place(c, u, v, 32, 62, 3);
      for (let y = -4; y <= 4; y++) for (let x = -24; x <= 24; x++) if ((x / 24) * (x / 24) + (y / 4.5) * (y / 4.5) <= 1) R(g, 38 + x, 58 + y, 1, 1, 'rgba(80,58,30,.2)');
      R(g, 31, 14, 2, 49, '#f4f1ea'); R(g, 32, 14, 1, 49, '#cfcac0');
      for (let x = -30; x <= 30; x++) { const hc = Math.round(13 * Math.sqrt(Math.max(0, 1 - (x / 30.5) * (x / 30.5)))), col = Math.floor((x + 32) / 6) % 2 ? cols[0] : cols[1];
        for (let z = 0; z <= hc; z++) R(g, 32 + x, 19 - z, 1, 1, z === 0 ? mix(col, '#282828', 0.3) : z === hc ? mix(col, '#ffffff', 0.25) : col);
        if (((x + 32) % 6) < 3) R(g, 32 + x, 20, 1, 1, mix(col, '#282828', 0.3)); }
      R(g, 31, 4, 2, 3, '#f4f1ea');
      return c; };
    const RR = (g, x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
    const limb = (g, a, b, w, c) => { const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) * 2) + 1;
      for (let i = 0; i <= n; i++) { const x = a[0] + (b[0] - a[0]) * i / n, y = a[1] + (b[1] - a[1]) * i / n; RR(g, Math.round(x - w / 2), Math.round(y - w / 2), w, w, c); } };
    const OUT = '#1d1612';
    // a weight plate, seen from the side, outlined like the sprites
    const plate = (g, cx, cy, r) => { for (let y = -r - 1; y <= r + 1; y++) for (let x = -r - 1; x <= r + 1; x++) { const d = Math.hypot(x, y); if (d > r + 0.6) continue;
        RR(g, Math.round(cx + x), Math.round(cy + y), 1, 1, d > r - 0.5 ? OUT : d < 1.2 ? '#c9ccd1' : (x + y < -r * 0.6 ? '#4a4a54' : '#2c2c33')); } };
    // the bench press: the rep's side-view sprite laid flat on their back, lower legs hanging off the end to the sand,
    // pressing the bar up from the chest and bringing it back down
    const bench = (u, v, look) => {
      const W = 64, H = 52, X = 10, Y = 48, c = mk(W, H), g = c.getContext('2d'); place(c, u, v, 32, 46);
      const side = person(look, 'side-0'), knock = person(look, 'knockside-2');
      anims.push((t) => { const f = (1 - Math.cos(t / 1600 * 2 * Math.PI)) / 2;       // 0 at the chest, 1 locked out
        g.clearRect(0, 0, W, H); g.imageSmoothingEnabled = false;
        RR(g, 4, Y - 3, 52, 2, 'rgba(80,58,30,.25)');
        // the rack behind the head and the bench under the body
        [X - 7, X - 3].forEach(x => { RR(g, x, 6, 3, Y - 8, OUT); RR(g, x + 1, 7, 1, Y - 10, '#b8bcc2'); });
        RR(g, X - 8, 10, 8, 3, OUT); RR(g, X - 7, 11, 6, 1, '#8d9298');
        [X + 4, X + 34].forEach(x => { RR(g, x, Y - 12, 4, 8, OUT); RR(g, x + 1, Y - 12, 2, 7, '#4a4a54'); });
        RR(g, X - 1, Y - 13, 42, 5, OUT); RR(g, X, Y - 12, 40, 3, '#3a3a44'); RR(g, X, Y - 12, 40, 1, '#5a5a66');
        // the body, flat on its back (sprite rows run head to toe along the bench, face up), cut at the knee
        g.save(); g.translate(X, Y); g.rotate(-Math.PI / 2); g.beginPath(); g.rect(0, 0, 36, 40); g.clip(); g.drawImage(side, 0, 0); g.restore();
        // the lower legs, upright, feet on the sand past the end of the bench
        g.drawImage(side, 13, 37, 9, 13, X + 34, Y - 17, 9, 13);
        // the pressing arm: the sprite's own forearm and hand, rising straight up off the chest
        const L = Math.round(3 + 11 * f), ax = X + 20, chest = Y - 24;
        for (let k = 0; k < L; k++) g.drawImage(knock, 25, 20, 1, 6, ax, chest - k, 6, 1);           // a slice of the sleeve, run upward
        RR(g, ax - 1, chest - L, 1, L + 1, OUT); RR(g, ax + 6, chest - L, 1, L + 1, OUT);
        g.save(); g.translate(ax, chest - L); g.rotate(-Math.PI / 2); g.drawImage(knock, 26, 20, 8, 6, 0, 0, 8, 6); g.restore();
        plate(g, ax + 3, chest - L - 6, 6); });
      return c; };
    // squats: an overhead squat, both arms up holding the bar, sitting down and standing back up
    const squat = (u, v, look) => {
      const W = 46, H = 60, c = mk(W, H), g = c.getContext('2d'); place(c, u, v, 23, 57);
      const win = person(look, 'win');
      // both arms up: the sprite's raised arm, mirrored onto the other side
      const up = document.createElement('canvas'); up.width = 36; up.height = 52; { const q = up.getContext('2d'); q.drawImage(win, 0, 0);
        q.save(); q.beginPath(); q.rect(0, 0, 18, 52); q.clip(); q.clearRect(0, 0, 18, 52); q.translate(36, 0); q.scale(-1, 1); q.drawImage(win, 0, 0); q.restore(); }
      anims.push((t) => { const f = (1 - Math.cos(t / 2000 * 2 * Math.PI)) / 2, d = Math.round(9 * f), ox = 5, oy = 6;
        g.clearRect(0, 0, W, H); g.imageSmoothingEnabled = false;
        RR(g, ox + 6, oy + 49, 24, 2, 'rgba(80,58,30,.25)');
        // legs: squashed down and knees out as they sit, the shoes staying put on the sand
        const lw = Math.round(36 * (1 + 0.012 * d)), lx = ox + Math.round((36 - lw) / 2);
        g.drawImage(up, 0, 46, 36, 6, lx, oy + 46, lw, 6);
        g.drawImage(up, 0, 36, 36, 10, lx, oy + 36 + d, lw, 10 - d);
        // the upper body, lowered with them
        g.drawImage(up, 0, 0, 36, 36, ox, oy + d, 36, 36);
        // the bar overhead in both hands, a plate at each end
        const by = oy + d + 3;
        RR(g, ox - 3, by - 1, 42, 3, OUT); RR(g, ox - 2, by, 40, 1, '#b8bcc2');
        plate(g, ox - 3, by, 6); plate(g, ox + 39, by, 6); });
      return c; };

    // one thing going on in each yard down the street, in its roomiest spot
    const KINDS = ['lounge', 'bench', 'lounge', 'squat'];
    for (let k = 1, n = 0; k < NS - 1; k++) {
      const a = street.stops[k], b = street.stops[k + 1], mu = (a.ub + a.U + b.ub + b.U) / 4, mv = (a.vb + a.V + b.vb + b.V) / 4;
      let best = null, bs = -1e9;
      cands.forEach(c => { if (c.r < 16 || !far(c, 80)) return; const sc = c.r * 2 - Math.hypot(c.u - mu, c.v - mv) * 0.5; if (sc > bs) { bs = sc; best = c; } });
      if (!best) continue;
      taken.push(best);
      const h = hsh(k, 77), cols = CHAIR[h % CHAIR.length], kd = KINDS[n++ % KINDS.length];
      if (kd === 'bench') bench(best.u, best.v, lookFor(who++));
      else if (kd === 'squat') squat(best.u, best.v, lookFor(who++));
      else { lounger(best.u, best.v, lookFor(who++), cols, false); umbrella(best.u + 16, best.v - 16, cols); }
    }

    // ---- things in the sand: sand castles, beach balls, a pail and shovel, crabs scuttling about ----
    const paintCrab = (g, fr) => {
      R(g, 3, 9, 10, 1, 'rgba(80,58,30,.3)');
      [[4, 5], [6, 5], [9, 5], [11, 5]].forEach(([x, y], i) => { const up = (i + fr) % 2; R(g, x - (x < 8 ? 1 : -1), y + 2 + up, 1, 2 - up, '#b8401f'); });
      R(g, 4, 4, 8, 4, '#e2552f'); R(g, 5, 3, 6, 1, '#e2552f'); R(g, 5, 4, 5, 1, '#f07a4e'); R(g, 4, 7, 8, 1, '#b8401f');
      R(g, 6, 1, 1, 2, '#b8401f'); R(g, 9, 1, 1, 2, '#b8401f'); R(g, 6, 0, 1, 1, '#1d1d21'); R(g, 9, 0, 1, 1, '#1d1d21');
      R(g, 1, 2 + fr, 3, 2, '#e2552f'); R(g, 1, 2 + fr, 1, 1, '#f07a4e'); R(g, 12, 2 + (1 - fr), 3, 2, '#e2552f'); R(g, 14, 2 + (1 - fr), 1, 1, '#f07a4e');
    };
    const SAND = '#e8c98e', SANDL = '#f6deaa', SANDD = '#c6a46a', SANDDD = '#a88a56';
    const deco = (kind, u, v, h) => {
      if (kind === 'crab') { const c = mk(16, 10), g = c.getContext('2d'), q = isoPt(u, v), ph = h % 5000; c.style.zIndex = objZ(u, v) + 1;
        anims.push((t) => { const tt = (t + ph) % 5000, on = tt < 1800, mv = on ? Math.sin(tt / 1800 * Math.PI * 2) * 7 : 0, fr = on ? Math.floor(t / 90) % 2 : 0;
          g.clearRect(0, 0, 16, 10); paintCrab(g, fr); at(c, q.x + mv, q.y, 8, 9); }); return; }
      if (kind === 'ball') { const c = mk(14, 14), g = c.getContext('2d'); place(c, u, v, 7, 12);
        const SEG = ['#e0482a', '#f6f1e6', '#2a7ad8', '#f2c94a', '#f6f1e6', '#5bb08a'], rot = (h % 6);
        for (let y = 0; y < 14; y++) for (let x = 0; x < 14; x++) { const dx = x - 7, dy = y - 6, r = Math.hypot(dx, dy);
          if (y === 12 && Math.abs(dx) < 5) R(g, x, y, 1, 1, 'rgba(80,58,30,.3)');
          if (r > 5.6) continue;
          let col = r < 1.4 ? '#f6f1e6' : SEG[(Math.floor((Math.atan2(dy, dx) + Math.PI) / (Math.PI / 3)) + rot) % 6];
          if (dx + dy > 4) col = mix(col, '#1d1d21', 0.22); if (dx + dy < -5) col = mix(col, '#ffffff', 0.3); R(g, x, y, 1, 1, col); }
        return; }
      if (kind === 'pail') { const c = mk(18, 16), g = c.getContext('2d'); place(c, u, v, 9, 14); const pc = h % 2 ? '#3d8fb0' : '#e0482a', pl = h % 2 ? '#6fb6d4' : '#f07a5e';
        R(g, 1, 14, 16, 1, 'rgba(80,58,30,.28)');
        for (let y = 6; y <= 13; y++) { const w = 3 + Math.round((y - 6) * 0.15); R(g, 6 - w, y, w * 2 + 1, 1, pc); R(g, 6 - w, y, 1, 1, pl); }
        R(g, 2, 5, 9, 1, pl); R(g, 3, 5, 7, 1, SAND); R(g, 4, 4, 5, 1, SAND);
        for (let x = 2; x <= 10; x++) R(g, x, 2 + Math.round(Math.abs(x - 6) * 0.5), 1, 1, '#e8e4da');
        for (let y = 0; y <= 9; y++) R(g, 14 - Math.round(y * 0.15), y, 1, 1, '#f2c94a');
        R(g, 12, 10, 4, 3, '#f2c94a'); R(g, 12, 13, 4, 1, SANDD); return; }
      // a sand castle: a mound, walls and towers with crenellations, a door, a flag (or just two towers)
      const big = kind === 'castle', c = mk(32, 30), g = c.getContext('2d'); place(c, u, v, 16, 28);
      R(g, 2, 28, 30, 1, 'rgba(80,58,30,.25)');
      for (let x = 1; x <= 30; x++) { const hgt = Math.round(3 * Math.sqrt(Math.max(0, 1 - ((x - 15.5) / 15) ** 2))); R(g, x, 27 - hgt, 1, hgt + 1, x < 14 ? SANDL : x < 22 ? SAND : SANDD); }
      const block = (x0, x1, y0, y1, cren) => { for (let x = x0; x <= x1; x++) R(g, x, y0, 1, y1 - y0, x < x0 + (x1 - x0) * 0.35 ? SANDL : x > x1 - 1 ? SANDDD : x > x0 + (x1 - x0) * 0.7 ? SANDD : SAND);
        if (cren) for (let x = x0; x <= x1; x += 2) R(g, x, y0 - 2, 1, 2, x < (x0 + x1) / 2 ? SANDL : SANDD); };
      if (big) { block(7, 24, 15, 25, true); block(3, 9, 9, 25, true); block(22, 28, 9, 25, true); block(12, 19, 6, 15, true);
        R(g, 14, 20, 4, 5, '#8c6c40'); R(g, 15, 19, 2, 1, '#8c6c40'); R(g, 15, 0, 1, 6, '#6e5c44'); R(g, 16, 0, 4, 3, h % 2 ? '#e0482a' : '#2a7ad8');
        [[5, 14], [24, 14], [14, 10]].forEach(([x, y]) => R(g, x, y, 2, 2, SANDDD)); R(g, 9, 22, 2, 1, '#fff4dc'); R(g, 21, 23, 2, 1, '#f4b8c8'); }
      else { block(6, 13, 14, 25, true); block(17, 25, 11, 25, true); block(13, 17, 19, 25, false); R(g, 20, 17, 2, 2, SANDDD); R(g, 9, 21, 2, 1, '#fff4dc'); }
    };
    const DECO = ['castle', 'ball', 'crab', 'pail', 'castle2', 'crab', 'ball', 'crab'];
    const shuffled = cands.filter(c => c.r >= 10).map(c => ({ ...c, h:hsh(Math.round(c.u * 3), Math.round(c.v * 7)) })).sort((a, b) => a.h - b.h);
    let nd = 0;
    shuffled.forEach(c => { if (nd >= Math.round(NS * 1.6) || !far(c, 52)) return; taken.push(c); deco(DECO[nd++ % DECO.length], c.u, c.v, c.h); });

    // on the ground itself: little sand hills and pebbles, then the whole beach in the sunset's warm light
    { const gc = street.ground, gx = gc.getContext('2d'), GW = gc.width, GH = gc.height, im = gx.getImageData(0, 0, GW, GH), d = im.data;
      const isSand = (i) => Math.abs(d[i] - 234) < 22 && Math.abs(d[i + 1] - 214) < 22 && Math.abs(d[i + 2] - 164) < 28;
      const put = (x, y, rgb, a) => { x = Math.round(x); y = Math.round(y); if (x < 0 || y < 0 || x >= GW || y >= GH) return; const i = (y * GW + x) * 4; d[i] += (rgb[0] - d[i]) * a; d[i + 1] += (rgb[1] - d[i + 1]) * a; d[i + 2] += (rgb[2] - d[i + 2]) * a; };
      let nh = 0;
      shuffled.slice().reverse().forEach(c => { if (nh >= NS || !far(c, 30)) return; const q = isoPt(c.u, c.v), i0 = (Math.round(q.y) * GW + Math.round(q.x)) * 4; if (!isSand(i0)) return;
        taken.push(c); nh++; const rx = 9 + c.h % 6, ry = 4 + (c.h >>> 4) % 2;
        for (let y = -ry - 1; y <= ry + 1; y++) for (let x = -rx - 1; x <= rx + 1; x++) { const e = (x / rx) ** 2 + (y / ry) ** 2; if (e > 1.15) continue;
          if (e > 0.85) { if (x + y * 2 > 0) put(q.x + x, q.y + y, [168, 132, 84], 0.35); continue; }
          const k = (-x / rx - y / ry) * 0.5; put(q.x + x, q.y + y, k > 0.1 ? [255, 244, 214] : k < -0.25 ? [176, 140, 92] : [240, 222, 176], k > 0.1 ? 0.45 : k < -0.25 ? 0.4 : 0.15); } });
      const PEB = [[154, 143, 130], [125, 116, 106], [180, 170, 156], [140, 120, 104]];
      for (let y = 0; y < GH; y += 1) for (let x = 0; x < GW; x += 1) { const hh = hsh(x * 7, y * 13); if (hh % 520) continue; const i = (y * GW + x) * 4; if (!isSand(i)) continue;
        const n = 1 + (hh >>> 10) % 3; for (let k = 0; k < n; k++) { const px2 = x + ((hh >>> (12 + k * 3)) % 5) - 2, py2 = y + ((hh >>> (14 + k * 2)) % 3) - 1, col = PEB[(hh >>> (5 + k)) % 4];
          put(px2, py2, col, 1); if ((hh >>> (20 + k)) & 1) put(px2 + 1, py2, col, 0.8); put(px2, py2 + 1, [120, 96, 62], 0.3); } }
      for (let y = 0; y < GH; y++) { const kk = 0.1 + 0.16 * Math.pow(Math.max(0, 1 - y / Math.min(GH, 700)), 1.4);
        for (let x = 0; x < GW; x++) { const i = (y * GW + x) * 4; d[i] += (246 - d[i]) * kk; d[i + 1] += (146 - d[i + 1]) * kk; d[i + 2] += (104 - d[i + 2]) * kk; } }
      gx.putImageData(im, 0, 0); }

    // ---- a guy fishing for sharks at the far left corner of the beach: back to us, a heavy surf rod held up high, the line out
    // past the breakers, his cooler and a spare rod in a sand spike beside him. Every so often something big takes it ----
    { const E = SO_ROAD.ends(G); let fsv = E.a + 30;
      for (let sv = E.a; sv < E.b; sv += 2) { if (pt(sv, WL + 15).x >= 30) { fsv = sv; break; } }
      const q = pt(fsv, WL + 15), z = zAt(q) + 1, FW = 120, FH = 100, ox = 22, oy = 96;
      const c = mk(FW, FH, z), g = c.getContext('2d'); at(c, q.x, q.y, ox, oy);
      const look = { ...lookFor(9), bare:false, tk:'#7d8a6a', hat:'cap', bs:'#4a5a6a' }, body = person(look, 'up-0');
      const room = Math.max(30, Math.min(60, q.y - 6));
      window.SO_FISH = { x:q.x, y:q.y, top:q.y - room - 2 };
      const butt = [33, 76], tip0 = [74, oy - room], end = [112, oy - room + 30];
      let fight = 0, nextF = 9000 + Math.random() * 8000, t00 = 0;
      const curve = (a, b, ctl, col, w) => { for (let i = 0; i <= 60; i++) { const s = i / 60, x = (1 - s) * (1 - s) * a[0] + 2 * (1 - s) * s * ctl[0] + s * s * b[0], y = (1 - s) * (1 - s) * a[1] + 2 * (1 - s) * s * ctl[1] + s * s * b[1]; R(g, Math.round(x), Math.round(y), w, w, col); } };
      anims.push((t) => {
        if (!t00) t00 = t; const tl = t - t00;
        if (!fight && tl > nextF) fight = tl;
        let k = 0; if (fight) { const ft = (tl - fight) / 3800; if (ft >= 1) { fight = 0; nextF = tl + 16000 + Math.random() * 14000; } else k = Math.sin(Math.PI * ft) * (0.7 + 0.3 * Math.sin(tl / 90)); }
        g.clearRect(0, 0, FW, FH);
        R(g, 8, oy - 1, 30, 3, 'rgba(80,58,30,.28)');
        // the cooler and the spare rod in its spike
        R(g, 42, oy - 9, 14, 9, '#f4f1ea'); R(g, 42, oy - 9, 14, 3, '#3d8fb0'); R(g, 54, oy - 9, 2, 9, '#c9c5bb'); R(g, 47, oy - 11, 4, 2, '#3d8fb0'); R(g, 41, oy, 16, 1, 'rgba(80,58,30,.3)');
        R(g, 62, oy - 12, 2, 12, '#e8e4da'); limb(g, [63, oy - 12], [86, oy - 70 + 20], 1, '#2a2a30'); R(g, 62, oy - 16, 2, 4, '#1d1d21');
        // him, and the rod he's holding, bending harder when something's on
        g.drawImage(body, 4, oy - 50);
        const tip = [tip0[0] + 10 * k, tip0[1] + 22 * k], ctl = [(butt[0] + tip[0]) / 2 + 2 + 6 * k, (butt[1] + tip[1]) / 2 - 4 + 6 * k];
        curve(butt, tip, ctl, '#2a2a30', 1); R(g, butt[0] - 1, butt[1] - 1, 3, 4, '#1d1d21'); R(g, butt[0] + 2, butt[1] - 5, 3, 3, '#c9ccd1');
        // the line out to the water: slack with a sag, pulled tight when he's fighting it
        const e = [end[0] + 4 * Math.sin(tl / 160) * k, end[1]];
        const lc = [(tip[0] + e[0]) / 2, Math.max(tip[1], e[1]) + 10 * (1 - k)];
        curve(tip, e, lc, 'rgba(240,240,236,.85)', 1);
        if (k > 0.15) { for (let a = 0; a < 14; a++) { const an = a / 14 * 2 * Math.PI, r = 2 + 4 * k + (a % 2) * 2; R(g, Math.round(e[0] + Math.cos(an) * r), Math.round(e[1] + Math.sin(an) * r * 0.45 - (a % 3) * k * 2), 1, 1, 'rgba(255,240,226,.9)'); }
          if (k > 0.5) [[0, -5], [1, -4], [2, -3], [-1, -3], [3, -2], [-2, -2], [0, -4], [1, -3], [0, -3]].forEach(([dx, dy]) => R(g, Math.round(e[0] - 6 + dx), Math.round(e[1] + dy), 1, 1, '#54626e')); }
        else for (let x = -2; x <= 2; x++) R(g, Math.round(e[0]) + x, Math.round(e[1]) + 1, 1, 1, 'rgba(255,240,226,.6)');
      });
    }
    // gulls: now and then one, two or three fly over, flapping
    { const GULL = [['.WW.....WW.', 'W..W.B.W..W', '....BBB....'], ['...........', '.WWWWBWWWW.', 'W...BBB...W']];
      const COL = { W:'#d9d1cf', B:'#fff3ea' }, TIPC = '#4a4450';
      const gfr = GULL.map(rows => { const cv = document.createElement('canvas'); cv.width = 11; cv.height = 3; const g = cv.getContext('2d');
        rows.forEach((row, y) => { for (let x = 0; x < 11; x++) if (row[x] !== '.') R(g, x, y, 1, 1, (row[x] === 'W' && (x < 2 || x > 8)) ? TIPC : COL[row[x]]); }); return cv; });
      let flock = [], nextG = 3000 + Math.random() * 5000, g0 = 0;
      anims.push((t) => {
        if (!g0) g0 = t; const tl = t - g0;
        if (!flock.length && tl > nextG) { const dir = Math.random() < 0.5 ? 1 : -1, n = 1 + Math.floor(Math.random() * 3), y0 = 10 + Math.random() * 70, sc = 1.6 + Math.random() * 0.8;
          for (let i = 0; i < n; i++) { const el = mk(11, 3, 2000000); el.style.width = Math.round(11 * S * sc) + 'px'; el.style.height = Math.round(3 * S * sc) + 'px';
            flock.push({ el, dir, x:dir > 0 ? -20 - i * 16 : street.WW + 20 + i * 16, y:y0 + i * 7 - (i % 2) * 12, ph:i * 120 + Math.random() * 200, sc, fr:-1 }); }
          nextG = tl + 10000 + Math.random() * 14000; }
        flock = flock.filter(o => { o.x += o.dir * 0.85; const fr = Math.floor((t + o.ph) / 230) % 2;
          if (fr !== o.fr) { o.fr = fr; const g = o.el.getContext('2d'); g.clearRect(0, 0, 11, 3); g.drawImage(gfr[fr], 0, 0); }
          at(o.el, o.x, o.y + Math.sin((t + o.ph) / 700) * 3, 5.5, 1.5, o.dir < 0 ? ' scaleX(-1)' : '');
          if (o.x < -40 || o.x > street.WW + 40) { o.el.remove(); return false; } return true; });
      });
    }

    // ---- the water: waves, surfers, dolphins, sharks ----
    const gcv = street.ground, Wc = gcv.width, top = Math.min(gcv.height, 360);
    const XS = [], YS = [], WS = [], SS = [];
    let ymax = 0;
    for (let y = 0; y < top; y++) for (let x = 0; x < Wc; x++) {
      const a = x - street.X0, b = 2 * (y - street.Y0), r = SO_ROAD.toRoad((b + a) / 2, (b - a) / 2, G), w = r.off - WL + wob(r.s);
      if (w > -130 && w < 16) { XS.push(x); YS.push(y); WS.push(w); SS.push(r.s); if (y > ymax) ymax = y; }
    }
    const wave = mk(Wc, ymax + 1, 2); at(wave, 0, 0, 0, 0);
    const wg = wave.getContext('2d'), img = wg.createImageData(Wc, ymax + 1), D = img.data, N = XS.length;
    const SURF = ['....h....', '...hhs...', '....s....', '.sWWWWWs.', '...WWW...', '...WWW...', '..W...W..', '.W.....W.', 'BBBBBBBBBBB', '.BBBBBBBBB.'];
    const DOL = ['........d......', '.......dd......', 'd..dddddddddd..', 'dddddddddddde..', 'd..bbbbbbbbbbdd', '.....bbbbbb....'];
    const FIN = ['..g....', '..gg...', '..ggg..', '.gggg..', '.ggggg.', 'gggggg.'];
    const Z = 3;
    const blk = (x, y, c) => { for (let a = 0; a < Z; a++) for (let b = 0; b < Z; b++) px(x + a, y + b, c[0], c[1], c[2], 1); };
    // where the water meets the sand in each column of the screen: sea life keeps well out from it, up toward the horizon
    const SHY = new Array(Wc).fill(0);
    for (let x = 0; x < Wc; x++) { let y = 0; for (; y < top; y++) { const a = x - street.X0, b = 2 * (y - street.Y0), r = SO_ROAD.toRoad((b + a) / 2, (b - a) / 2, G); if (r.off - WL + wob(r.s) > -4) break; } SHY[x] = y; }
    const shy = (x) => SHY[Math.max(0, Math.min(Wc - 1, Math.round(x)))];
    const okX = (min) => { const xs = []; for (let x = 40; x < Wc - 40; x++) if (shy(x) >= min) xs.push(x); return xs; };
    const DY = (x) => Math.max(30, Math.round(shy(x) * 0.42)), SY = (x) => Math.max(22, Math.round(shy(x) * 0.38));
    const farOut = (h, o0, o1, ymin) => { for (let k = 0; k < 14; k++) { const hh = hsh(h, k), sv = LY.jog.a + 50 + hh % Math.max(1, LY.jog.b - LY.jog.a - 100), off = o0 - (hh >>> 7) % (o0 - o1), q = pt(sv, off);
        if (q.y >= ymin && q.x > 40 && q.x < Wc - 40) return { sv, off }; } return null; };
    const px = (x, y, r, g, b, a) => { x = Math.round(x); y = Math.round(y); if (x < 0 || y < 0 || x >= Wc || y > ymax) return; const i = (y * Wc + x) * 4;
      const a0 = D[i + 3] / 255, an = a + a0 * (1 - a); if (an <= 0) return; D[i] = (r * a + D[i] * a0 * (1 - a)) / an; D[i + 1] = (g * a + D[i + 1] * a0 * (1 - a)) / an; D[i + 2] = (b * a + D[i + 2] * a0 * (1 - a)) / an; D[i + 3] = an * 255; };
    const tmpl = (rows, x, y, cols, flip) => { const h = rows.length, w = rows[0].length;
      rows.forEach((row, ry) => { for (let rx = 0; rx < w; rx++) { const ch = row[flip ? w - 1 - rx : rx], c = cols[ch]; if (c) px(x - (w >> 1) + rx, y - h + 1 + ry, c[0], c[1], c[2], 1); } }); };
    const T = 6200, NW = 2, splashes = [], BOARDS = [[242, 201, 74], [79, 179, 181], [224, 112, 90], [246, 241, 230]];
    let dol = [], nextDol = 4000, shark = null, nextShark = 9000, t00 = 0;
    const tick = () => {
      if (document.hidden || !document.contains(wave)) return;
      const t = performance.now(); if (!t00) t00 = t; const tl = t - t00;
      D.fill(0);
      // waves
      for (let i = 0; i < NW; i++) {
        const ph = (tl / T + i / NW), p = ph % 1, cyc = Math.floor(ph), base = -4 - 72 * Math.pow(1 - p, 1.15), fade = Math.min(1, p / 0.15);
        for (let j = 0; j < N; j++) {
          const w = WS[j], sv = SS[j], wc = base + 1.6 * Math.sin(sv / 13 + cyc * 1.7 + i * 2), d = w - wc;
          if (p < 0.7) {
            const gr = 0.4 + 0.6 * p / 0.7;           // the swell stands up as it comes in
            if (d > -1.6 * gr - 0.5 && d < 1.6 * gr + 0.5) px(XS[j], YS[j], 255, 232, 208, 0.97 * fade);
            else if (d > 0 && d < 3 + 6 * gr) px(XS[j], YS[j], 52, 54, 108, (0.3 + 0.3 * gr) * fade);
            else if (d < 0 && d > -3 - 5 * gr) px(XS[j], YS[j], 236, 168, 136, 0.35 * fade);
          } else if (p < 0.84) {
            const k = (p - 0.7) / 0.14, band = 3 + 11 * k;
            if (d > -band && d < 3 && hsh(j, (tl / 120) | 0) % 6) px(XS[j], YS[j], 255, 238, 220, 0.97);
            else if (d >= 3 && d < 7) px(XS[j], YS[j], 52, 54, 108, 0.4);
          } else {
            const q = (p - 0.84) / 0.16, front = -8 + 21 * Math.sin(Math.PI * Math.min(1, q * 1.3)), fq = 1 - q;
            if (w > Math.max(-14, front - 20) && w < front) { if (w > front - 1.5) px(XS[j], YS[j], 255, 242, 228, fq); else if (hsh(j, cyc) % 5 < 3) px(XS[j], YS[j], 250, 226, 206, 0.8 * fq); else px(XS[j], YS[j], 230, 190, 170, 0.5 * fq); }
          }
        }
      }
      // dolphins: a jump now and then, sometimes two
      if (tl > nextDol && !dol.length && LY.jog) {
        const h = hsh(tl | 0, 9), dir = h & 1 ? 1 : -1, xs = okX(56);
        if (xs.length) { const x0 = xs[h % xs.length] - dir * 22; dol.push({ x0, dir, t0:tl }); if ((h >>> 9) % 3 === 0) dol.push({ x0:x0 - dir * 24, dir, t0:tl + 300 }); }
        nextDol = tl + 6000 + (h >>> 12) % 7000;
      }
      dol = dol.filter(o => {
        const f = (tl - o.t0) / 1400, xe = o.x0 + o.dir * 46; if (f < 0) return true; if (f > 1) { splashes.push({ x:xe, y:DY(xe), t0:tl }); return false; }
        if (!o.out) { o.out = true; splashes.push({ x:o.x0, y:DY(o.x0), t0:tl }); }
        const qx = o.x0 + o.dir * 46 * f, q = { x:qx, y:DY(qx) }, h = Math.min(40, q.y - 4) * Math.sin(Math.PI * f), ang = -0.95 * Math.cos(Math.PI * f), ca = Math.cos(ang), sa = Math.sin(ang);
        DOL.forEach((row, ry) => { for (let rx = 0; rx < row.length; rx++) { const ch = row[o.dir < 0 ? row.length - 1 - rx : rx]; if (ch === '.') continue;
          const lx = (rx - 7) * o.dir, ly = ry - 3, X = lx * ca - ly * sa * o.dir, Y = lx * sa * o.dir + ly * ca;
          const c = ch === 'b' ? [207, 219, 226] : ch === 'e' ? [26, 20, 32] : [95, 127, 150]; blk(Math.round(q.x + X * o.dir * Z), Math.round(q.y - h + Y * Z), c); } });
        return true; });
      // a shark's fin, cruising by
      if (!shark && tl > nextShark) { const h = hsh(tl | 0, 31), dir = h & 1 ? 1 : -1, xs = okX(50);
        if (xs.length > 40) { const a = xs[0], b = xs[xs.length - 1]; shark = { s0:dir > 0 ? a : b, s1:dir > 0 ? b : a, dir, t0:tl, dur:Math.max(6000, (b - a) * 40) }; } else nextShark = tl + 20000; }
      if (shark) { const f = (tl - shark.t0) / shark.dur;
        if (f >= 1) { shark = null; nextShark = tl + 16000 + (hsh(tl | 0, 3) % 14000); }
        else { const sx = shark.s0 + (shark.s1 - shark.s0) * f, q = { x:Math.round(sx), y:Math.round(SY(sx)) }, bob = Math.round(Math.sin(tl / 300));
          if (q.y >= 20) {
            for (let k = 1; k < 26; k++) for (let w2 = 0; w2 < 2; w2++) { px(q.x - shark.dir * (6 + k), q.y + Math.round(k * 0.4) + w2, 255, 226, 204, 0.65 - k * 0.024); px(q.x - shark.dir * (6 + k), q.y - Math.round(k * 0.25) + w2, 255, 226, 204, 0.5 - k * 0.019); }
            FIN.forEach((row, ry) => { for (let rx = 0; rx < row.length; rx++) { const ch = row[shark.dir < 0 ? row.length - 1 - rx : rx]; if (ch !== '.') blk(q.x + (rx - 3) * Z, q.y + bob + (ry - FIN.length + 1) * Z, rx > 3 === shark.dir > 0 ? [70, 82, 94] : [96, 110, 122]); } });
            for (let x = -10; x <= 10; x++) px(q.x + x, q.y + bob + 2, 255, 230, 210, 0.7); } } }
      // splashes
      for (let k = splashes.length - 1; k >= 0; k--) { const sp = splashes[k], f = (tl - sp.t0) / 450; if (f > 1) { splashes.splice(k, 1); continue; }
        for (let a = 0; a < 24; a++) { const an = a / 24 * 2 * Math.PI, r = 2 + 12 * f; px(sp.x + Math.cos(an) * r, sp.y + Math.sin(an) * r * 0.5 - 3 * Math.sin(Math.PI * f) * (a % 2), 255, 238, 220, 0.9 * (1 - f)); } }
      wg.putImageData(img, 0, 0);
      anims.forEach(fn => fn(t));
    };
    tick();
    if (!reduceMotion) timer = setInterval(tick, 50);
  };
  const hexToRgb = (c) => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
});

// ============ SOLO: THE WESTERN TOWN'S LIFE (MENTALITY) ============
// Alston 2026-12-16: cowboys with six-shooters on their hips walking the street, the sheriff (star on his vest) making
// his rounds, tumbleweeds blowing through, and out in the desert across the street rattlers coiled and buzzing and
// armadillos nosing along. Any rep's look can wear hat:'cowboy' (a Stetson), gun:true (gun belt) and badge:true.
if (SOLO_HOOD && typeof renderStreet === 'function' && typeof composeSprite === 'function') appSafe('western life', () => {
  // the Stetson, the gun belt and the badge, drawn into the sprite's grid
  const baseCompose = composeSprite;
  composeSprite = function(look, pose, mood){
    if (!look || (look.hat !== 'cowboy' && !look.gun && !look.badge)) return baseCompose.apply(this, arguments);
    const grid = baseCompose.call(this, look.hat === 'cowboy' ? { ...look, hat:'none' } : look, pose, mood);
    const H = grid.length, W = grid[0].length, put = (x, y, c) => { if (x >= 0 && y >= 0 && x < W && y < H) grid[y][x] = c; };
    const rowX = (y) => { let a = -1, b = -1; for (let x = 0; x < W; x++) if (grid[y] && grid[y][x]) { if (a < 0) a = x; b = x; } return [a, b]; };
    let top = 0; while (top < H && rowX(top)[0] < 0) top++;
    const back = /^up/.test(pose || '');
    if (look.hat === 'cowboy') {
      const [a, b] = rowX(Math.min(H - 1, top + 4)), cx = (a + b) / 2, hc = look.hatColor || '#6a4a2e', hd = look.hatDark || '#4a321e', band = look.hatBand || '#2a1e16';
      const y0 = Math.max(0, top - 3);
      for (let y = y0; y <= y0 + 4; y++) { const hw = y === y0 ? 4 : 6; for (let x = Math.round(cx - hw); x <= Math.round(cx + hw); x++) put(x, y, y === y0 + 3 ? band : x > cx + 2 ? hd : hc); put(Math.round(cx - hw) - 1, y, '#1a1420'); put(Math.round(cx + hw) + 1, y, '#1a1420'); }
      for (let x = Math.round(cx - 5); x <= Math.round(cx + 5); x++) put(x, y0 - 1, '#1a1420');
      put(Math.round(cx), y0, hd);     // the crease
      const by = y0 + 5;
      for (let x = Math.round(cx - 11); x <= Math.round(cx + 11); x++) { put(x, by, hd); put(x, by + 1, '#1a1420'); }
      [-1, 1].forEach(sd => { const xe = Math.round(cx + sd * 11); put(xe, by - 1, hd); put(xe + sd, by - 1, '#1a1420'); put(xe + sd, by - 2, '#1a1420'); put(xe, by - 2, '#1a1420'); put(xe + sd, by, '#1a1420'); });
    }
    // the belt: the first row of the pants, across
    let belt = -1; for (let y = Math.floor(H * 0.62); y < Math.floor(H * 0.75); y++) { const [a, b] = rowX(y); if (a >= 0 && b - a < 18) { belt = y; break; } }
    if (look.gun && belt > 0) { const [a, b] = rowX(belt + 1);
      for (let x = a + 1; x < b; x++) put(x, belt, x === Math.round((a + b) / 2) ? '#d9c07a' : '#4a321e');
      const hx = back ? a - 1 : b;      // the holster on the hip
      for (let y = belt + 1; y <= belt + 5; y++) { put(hx, y, '#3a2616'); put(hx + 1, y, y === belt + 5 ? '#1a1420' : '#5e3e24'); put(hx + 2, y, '#1a1420'); }
      put(hx, belt - 1, '#8a8a92'); put(hx + 1, belt - 1, '#b8b8c0'); put(hx + 1, belt - 2, '#5a4030'); put(hx, belt - 2, '#1a1420'); put(hx + 2, belt - 1, '#1a1420'); }
    if (look.badge && !back && belt > 0) { const [a, b] = rowX(belt - 8), bx = Math.round(a + (b - a) * 0.32), by = belt - 9;
      put(bx, by - 1, '#f6d46a'); put(bx - 1, by, '#f6d46a'); put(bx, by, '#fff2b0'); put(bx + 1, by, '#f6d46a'); put(bx - 1, by + 1, '#d8a83a'); put(bx + 1, by + 1, '#d8a83a'); }
    return grid;
  };

  const hsh = (a, b) => (((a | 0) * 73856093) ^ ((b | 0) * 19349663)) >>> 0;
  const VESTS = ['#4a3424', '#2a2a2e', '#6a4a30', '#5a2e24', '#3e4a3a'], SHIRTS = ['#e9e2cf', '#c9b48a', '#a85a4a', '#7a8aa0', '#d8c8a8'], HATS = [['#6a4a2e', '#4a321e'], ['#2a2420', '#1a1614'], ['#b8986a', '#8a7048'], ['#7a5a3e', '#5a3e28']];
  const HAIR = ['short', 'buzz', 'messy', 'waves', 'fade', 'curly'];
  const cowboy = (i) => { const h = hsh(i * 11 + 5, 77), hc = HATS[(h >>> 4) % HATS.length];
    return { skin:h % 8, eyes:(h >>> 7) % 2, eyeStyle:'dot', hair:HAIR[(h >>> 3) % HAIR.length], hairColor:(h >>> 9) % 7, face:['stubble', 'goatee', 'none', 'stubble'][(h >>> 11) % 4],
      top:'vest', vb:VESTS[(h >>> 13) % VESTS.length], vs:SHIRTS[(h >>> 15) % SHIRTS.length], hat:'cowboy', hatColor:hc[0], hatDark:hc[1], pants:(h >>> 17) % 3 ? 'jeans' : 'khaki', shoes:'boots', extra:'none', ride:'none', gun:true }; };
  const SHERIFF = { skin:2, eyes:0, eyeStyle:'dot', hair:'short', hairColor:5, face:'stubble', top:'vest', vb:'#2a2a2e', vs:'#e9e2cf', hat:'cowboy', hatColor:'#2a2420', hatDark:'#1a1614',
    pants:'black', shoes:'boots', extra:'none', ride:'none', gun:true, badge:true };
  const person = (look, pose) => { const kV = TOPS.vest; TOPS.vest = { ...kV, body:look.vb || kV.body, sleeveColor:look.vs || kV.sleeveColor };
    try { return spriteCanvas(look, pose, 'happy'); } finally { TOPS.vest = kV; } };

  // the critters, in pixels
  const pix = (w, h, fn) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); fn((x, y, col) => { g.fillStyle = col; g.fillRect(x, y, 1, 1); }); return c; };
  // a rattler coiled, head up on an S of neck, the rattle standing up behind (frame 1 buzzes it and flicks the tongue,
  // frame 2 sways the head)
  const SNAKE_ROWS = ['..ooo.............', '.oMMMo............', '.oMeMLo...........', '..ooMLo...........', '....oMLo..........', '....oMLo..........',
    '...ooMMoooo.......', '.ooLLDLLDLLoo.....', 'oLLDMMMDMMMLLLo...', 'oMDMMMDMMMDMMMo...', '.oMMDMMMDMMMMo....', '..oooooooooooo....'];
  const SNC = { o:'#3a2a18', L:'#c8a878', M:'#a8865a', D:'#5a4024', e:'#1a1420' };
  const SNAKE = (fr) => pix(18, 12, (P) => {
    SNAKE_ROWS.forEach((row, y) => [...row].forEach((ch, x) => { if (ch === '.') return; const hx = fr === 2 && y < 4 ? 1 : 0; P(x + hx, y, SNC[ch]); }));
    if (fr === 1) { P(0, 3, '#d23a3a'); P(0, 4, '#d23a3a'); }
    const rx = fr === 1 ? 15 : 14; [[rx, 7, '#7a5a36'], [rx, 6, '#e2d2a2'], [rx, 5, '#c8b888'], [rx, 4, '#e2d2a2'], [rx - 1, 7, '#3a2a18']].forEach(([x, y, c]) => P(x, y, c)); });
  const DILLO = (fr) => pix(18, 10, (P) => {
    for (let y = 0; y <= 6; y++) for (let x = 3; x <= 13; x++) { const d = ((x - 8) / 5.5) ** 2 + ((y - 6) / 5.5) ** 2; if (d > 1 || y > 6) continue;
      P(x, y + 1, d > 0.8 ? '#4a3a2e' : y === 6 ? '#7a6656' : (x % 2 ? '#a89078' : '#8a7462')); }
    for (let x = 0; x <= 3; x++) P(x, 6 + (x < 2 ? 1 : 0), x < 2 ? '#6a5848' : '#8a7462');           // the tail
    P(14, 4, '#c9a88a'); P(15, 5, '#c9a88a'); P(16, 5, '#d8b898'); P(14, 5, '#b8987a'); P(15, 6, '#b8987a'); P(17, 6, '#e2c2a2'); P(14, 3, '#b8987a'); P(13, 2, '#b8987a'); P(15, 4, '#1a1420');
    const a = fr ? 1 : 0; P(5 + a, 8, '#6a5848'); P(5 + a, 9, '#4a3a2e'); P(10 - a, 8, '#6a5848'); P(10 - a, 9, '#4a3a2e'); P(12 + a, 8, '#6a5848'); P(12 + a, 9, '#4a3a2e'); });
  const WEED = pix(15, 15, (P) => { for (let k = 0; k < 120; k++) { const a = k * 2.399, r = 1.5 + (k * 37 % 50) / 9;
      const x = Math.round(7 + Math.cos(a) * Math.min(6.5, r)), y = Math.round(7 + Math.sin(a) * Math.min(6.5, r)); P(x, y, ['#a8864e', '#8a6a3a', '#c9a86a', '#6e5430'][k % 4]); } });

  document.head.insertAdjacentHTML('beforeend', '<style>.so-wl{ position:absolute; left:0; top:0; image-rendering:pixelated; pointer-events:none; }</style>');
  let timer = 0, els = [];
  const stop = () => { clearInterval(timer); timer = 0; els.forEach(e => e.remove()); els = []; };
  const baseRender = renderStreet;
  renderStreet = function(){
    baseRender.apply(this, arguments);
    stop();
    if (SO_TK !== 'western' || !street.ground || !window.SO_ROAD) return;
    const wrap = $('path-wrap'); if (!wrap) return;
    const S = street.S, G = SO_ROAD.geo(), E = SO_ROAD.ends(G);
    const pt = (sv, off) => { const p = SO_ROAD.roadAt(sv, off, G); return { x:p.u - p.v + street.X0, y:(p.u + p.v) / 2 + street.Y0, u:p.u, v:p.v }; };
    const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; c.className = 'so-wl'; c.setAttribute('aria-hidden', 'true');
      c.style.width = Math.round(w * S) + 'px'; c.style.height = Math.round(h * S) + 'px'; wrap.appendChild(c); els.push(c); return c; };
    const at = (el, q, ox, oy, dz) => { el.style.transform = 'translate(' + Math.round((q.x - ox) * S) + 'px, ' + Math.round((q.y - oy) * S) + 'px)'; el.style.zIndex = objZ(q.u, q.v) + (dz || 1); };
    const blit = (c, src, flip, rot) => { const g = c.getContext('2d'); g.imageSmoothingEnabled = false; g.clearRect(0, 0, c.width, c.height); g.save();
      if (rot != null) { g.translate(c.width / 2, c.height / 2); g.rotate(rot); g.drawImage(src, -src.width / 2, -src.height / 2); }
      else { if (flip) { g.translate(c.width, 0); g.scale(-1, 1); } g.drawImage(src, 0, 0); }
      g.restore(); };
    // only the stretch of street that's on screen
    const onScreen = (sv) => { const q = pt(sv, 0); return q.x > 10 && q.x < street.WW - 10; };
    let sa = E.a, sb = E.b; while (sa < sb && !onScreen(sa)) sa += 4; while (sb > sa && !onScreen(sb)) sb -= 4;
    if (sb - sa < 60) return;
    const anims = [];

    // the walkers: cowboys up and down the street and the boardwalk, the sheriff slower, each stopping now and then
    const walkers = [[cowboy(1), -9, 0.9], [cowboy(2), 8, 1.1], [SHERIFF, -4, 0.7], [cowboy(3), 12, 1.0]];
    walkers.forEach(([look, off, sp], i) => {
      const c = mk(SPR_W, SPR_H), w = { look, off, sp, sv:sa + (sb - sa) * (0.15 + 0.23 * i), dir:i % 2 ? -1 : 1, rest:0, f:-1, fl:null };
      anims.push((t, dt) => {
        if (t < w.rest) { if (w.f !== 9) { w.f = 9; blit(c, person(look, 'down-0'), false); } }
        else { w.sv += w.dir * w.sp * dt / 60;
          if (w.sv > sb - 6 || w.sv < sa + 6) { w.dir *= -1; w.sv = Math.max(sa + 6, Math.min(sb - 6, w.sv)); }
          else if (hsh(i, (t / 1000) | 0) % 997 === 0 && !w.waited) { w.rest = t + 1800 + (i * 400); w.waited = true; }
          if (((t / 1000) | 0) % 7 === 0) w.waited = false;
          const fr = ((w.sv / 5) | 0) % 2, fl = w.dir < 0;
          if (fr !== w.f || fl !== w.fl) { w.f = fr; w.fl = fl; blit(c, person(look, fr ? 'side-1' : 'side-0'), fl); } }
        at(c, pt(w.sv, w.off), SPR_W / 2, SPR_H - 2, 2);
      });
    });

    // tumbleweeds blowing through, left to right, bouncing and spinning
    [0, 1].forEach(k => {
      const c = mk(15, 15), wd = { sv:sa - 40 - k * 220, off:-6 - k * 22, sp:1.8 + k * 0.6 };
      anims.push((t, dt) => {
        wd.sv += wd.sp * dt / 60; if (wd.sv > sb + 20) { wd.sv = sa - 30 - (hsh(k, t | 0) % 200); wd.off = -RHW - 30 + (hsh(t | 0, k) % 50); }
        const q = pt(wd.sv, wd.off), hop = Math.abs(Math.sin(wd.sv / 9)) * 6;
        blit(c, WEED, false, Math.round(wd.sv / 7 / (Math.PI / 2)) * (Math.PI / 2)); at(c, { ...q, y:q.y - hop }, 7.5, 13, 3);
      });
    });

    // out in the desert across the street: rattlers coiled, and armadillos nosing along
    const desert = (k) => sa + (sb - sa) * k;
    const RHW = 21;
    [[0.22, -RHW - 26], [0.68, -RHW - 48], [0.9, -RHW - 18]].forEach(([k, off], i) => {
      const c = mk(18, 12), q = pt(desert(k), off), fr = [SNAKE(0), SNAKE(1), SNAKE(2)], ph = i * 1700; let last = -1;
      at(c, q, 9, 11, 1);
      anims.push((t) => { const tt = (t + ph) % 5200, f = tt < 1400 ? (((t / 70) | 0) % 2 ? 1 : 0) : tt < 2200 ? 2 : 0; if (f !== last) { last = f; blit(c, fr[f], i % 2 === 1); } });
    });
    [[0.4, -RHW - 34, 1], [0.82, -RHW - 60, -1]].forEach(([k, off, d0], i) => {
      const c = mk(18, 10), fr = [DILLO(0), DILLO(1)], a = { sv:desert(k), dir:d0, pause:0, f:-1, fl:null };
      anims.push((t, dt) => {
        if (t > a.pause) { a.sv += a.dir * 0.35 * dt / 60; if (Math.abs(a.sv - desert(k)) > 40) a.dir *= -1;
          if (hsh(i + 9, (t / 500) | 0) % 13 === 0) a.pause = t + 900; }
        const f = t > a.pause ? ((t / 160) | 0) % 2 : 0, fl = a.dir < 0;
        if (f !== a.f || fl !== a.fl) { a.f = f; a.fl = fl; blit(c, fr[f], fl); }
        at(c, pt(a.sv, off), 9, 9, 1);
      });
    });

    let last = performance.now();
    const tick = () => { const t = performance.now(), dt = Math.min(200, t - last); last = t; anims.forEach(fn => fn(t, dt)); };
    tick();
    if (!reduceMotion) timer = setInterval(tick, 50);
  };
});

// ============ SOLO: THE BAYOU'S LIFE (WORKING YOUR AREA) ============
// Alston 2026-12-16: out on the swamp across the road, gators cruising with their wakes and others lying low with just
// their eyes up, frogs on lily pads puffing and hopping, a white egret wading and spearing for fish, a fisherman
// poling his pirogue along, and dragonflies darting over the water.
if (SOLO_HOOD && typeof renderStreet === 'function' && typeof spriteCanvas === 'function') appSafe('bayou life', () => {
  const hsh = (a, b) => (((a | 0) * 73856093) ^ ((b | 0) * 19349663)) >>> 0;
  const pix = (w, h, fn) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); fn((x, y, col) => { g.fillStyle = col; g.fillRect(x, y, 1, 1); }); return c; };
  const fromRows = (rows, pal, fn) => pix(rows[0].length, rows.length, (P) => { rows.forEach((r, y) => [...r].forEach((ch, x) => { if (pal[ch]) P(x, y, pal[ch]); })); if (fn) fn(P); });
  // a gator swimming: low in the water, snout, eye bumps, the ridged back and tail, a V of wake behind
  const GATOR = [0, 1].map(f => pix(48, 13, (P) => {
    const wl = 8, prof = (x) => x < 3 ? 1.2 : x < 11 ? 1.6 + (x - 3) * 0.12 : x < 17 ? 3 : x < 19 ? 2.6 : x < 33 ? 3.8 : Math.max(0.6, 3.4 - (x - 33) * 0.22);
    for (let x = 0; x < 46; x++) { const sway = x > 32 ? Math.round(Math.sin((x - 32) / 5 + f * Math.PI) * (x - 32) / 9) : 0, h = prof(x), top = Math.round(wl - h) + sway;
      for (let y = top; y <= wl + sway; y++) P(x, y, y === top ? '#1e2614' : y === top + 1 ? '#8e9e60' : y > wl + sway - 1 ? '#2a3418' : (x + y) % 4 === 0 ? '#4a582e' : '#62703c');
      if (x > 18 && x < 44 && x % 3 === 0) { P(x, top - 1, '#2a3418'); if (x < 32) P(x, top - 2, '#1e2614'); } }
    [[12, '#d8c040'], [15, '#d8c040']].forEach(([x, c]) => { P(x, wl - 4, '#2a3418'); P(x, wl - 5, '#1e2614'); P(x - 1, wl - 4, '#2a3418'); P(x, wl - 4, c); P(x + 1, wl - 4, '#101010'); });
    P(1, wl - 2, '#1e2614'); P(2, wl - 2, '#1e2614');                       // nostrils
    for (let x = 3; x < 10; x += 2) P(x, wl, '#f0ead8');                       // teeth along the jaw
    for (let x = 0; x < 48; x++) { if ((x + f) % 3) P(x, wl + 1, x < 6 ? '#d8ece4' : '#a8c8bc'); const sp = Math.floor((x - 2) / 7); if (x > 4 && (x + f) % 4 < 2) { P(x, wl + 2 + Math.min(2, sp), '#86aaa2'); } } }));
  // a gator lying low: two eyes and the nostrils, a ring spreading round them now and then
  const LURK = [0, 1, 2].map(f => pix(16, 7, (P) => {
    [[3, 2], [4, 2], [7, 2], [8, 2]].forEach(([x, y]) => P(x, y, '#4a582e')); P(3, 3, '#62703c'); P(8, 3, '#62703c'); P(4, 2, '#d8c040'); P(8, 2, '#d8c040');
    P(13, 3, '#4a582e'); P(14, 3, '#4a582e'); for (let x = 2; x <= 14; x++) P(x, 4, '#62703c');
    if (f) { const r = f * 2 + 3; for (let a = 0; a < 40; a++) { const an = a / 40 * Math.PI * 2, x = Math.round(8 + Math.cos(an) * r * 1.4), y = Math.round(4 + Math.sin(an) * r * 0.45); if (x >= 0 && x < 16 && y >= 0 && y < 7) P(x, y, f === 1 ? '#a8c8bc' : '#7e9a90'); } } }));
  // a frog on a lily pad: sitting, throat puffed, mid-hop
  const FROG = [0, 1, 2].map(f => pix(12, 12, (P) => {
    for (let y = -2; y <= 2; y++) for (let x = -5; x <= 5; x++) if ((x / 5.5) ** 2 + (y / 2.4) ** 2 <= 1 && !(x > 0 && Math.abs(y) < 0.6)) P(6 + x, 9 + y, x + y < -3 ? '#6aa040' : '#4a7a2a');
    const up = f === 2 ? 5 : 0, by = 7 - up;
    [[4, by], [5, by], [6, by], [7, by], [3, by + 1], [4, by + 1], [5, by + 1], [6, by + 1], [7, by + 1], [8, by + 1], [4, by - 1], [7, by - 1]].forEach(([x, y]) => P(x, y, '#5e9a34'));
    P(4, by - 1, '#2a2a20'); P(7, by - 1, '#2a2a20'); P(4, by - 2, '#8ac050'); P(7, by - 2, '#8ac050');
    if (f === 1) { P(5, by + 1, '#e8e0a0'); P(6, by + 1, '#e8e0a0'); P(5, by + 2, '#d8d090'); P(6, by + 2, '#d8d090'); }
    if (f === 2) { P(2, by + 2, '#5e9a34'); P(9, by + 2, '#5e9a34'); P(1, by + 3, '#5e9a34'); P(10, by + 3, '#5e9a34'); } else { P(3, by + 2, '#4a8028'); P(8, by + 2, '#4a8028'); } }));
  // the egret: white, an S neck, yellow bill, black legs in the water; frame 1 spears down
  const EGRET = [0, 1].map(f => pix(14, 24, (P) => {
    const W = '#f6f4ee', S2 = '#d8d6d0', B = '#e8b830', K = '#1a1a1a';
    for (let y = 12; y <= 17; y++) for (let x = 4; x <= 10; x++) if (((x - 7) / 3.6) ** 2 + ((y - 14.5) / 3) ** 2 <= 1) P(x, y, y > 15 || x > 9 ? S2 : W);
    P(10, 13, W); P(11, 14, W); P(12, 15, S2);         // the tail
    for (let y = 18; y <= 23; y++) { P(6, y, K); P(8, y, K); }
    for (let x = 3; x <= 11; x++) P(x, 23, '#86aaa2');
    if (!f) { [[4, 11], [4, 10], [3, 9], [3, 8], [4, 7], [5, 6], [5, 5], [4, 4]].forEach(([x, y]) => P(x, y, W)); P(3, 3, W); P(4, 3, W); P(5, 3, W); P(4, 2, W); P(3, 3, K); [[2, 3], [1, 3], [0, 4]].forEach(([x, y]) => P(x, y, B)); }
    else { [[4, 12], [3, 13], [2, 14], [2, 15], [1, 16], [1, 17]].forEach(([x, y]) => P(x, y, W)); P(0, 18, W); P(1, 18, K); P(0, 19, B); P(0, 20, B); P(0, 21, '#a8c8bc'); P(1, 21, '#a8c8bc'); } }));
  // the pirogue: a long flat boat, low at both ends
  const BOAT = pix(52, 7, (P) => { for (let x = 0; x < 52; x++) { const end = Math.min(x, 51 - x), lift = end < 4 ? Math.ceil((4 - end) * 0.8) : 0;
      for (let y = lift; y <= 4; y++) P(x, y, y === lift ? '#8a6a44' : y === 4 ? '#3e2c1c' : '#6a4a2e'); }
    for (let x = 5; x < 47; x++) P(x, 1, '#4a3420'); for (let x = 0; x < 52; x++) { P(x, 5, '#a8c8bc'); if (x % 3) P(x, 6, '#7e9a90'); } });

  document.head.insertAdjacentHTML('beforeend', '<style>.so-bay{ position:absolute; left:0; top:0; image-rendering:pixelated; pointer-events:none; }</style>');
  let timer = 0, els = [];
  const stop = () => { clearInterval(timer); timer = 0; els.forEach(e => e.remove()); els = []; };
  const baseRender = renderStreet;
  renderStreet = function(){
    baseRender.apply(this, arguments);
    stop();
    if (SO_TK !== 'bayou' || !street.ground || !window.SO_ROAD) return;
    const wrap = $('path-wrap'); if (!wrap) return;
    const S = street.S, G = SO_ROAD.geo(), E = SO_ROAD.ends(G), RHW = 21;
    const pt = (sv, off) => { const p = SO_ROAD.roadAt(sv, off, G); return { x:p.u - p.v + street.X0, y:(p.u + p.v) / 2 + street.Y0, u:p.u, v:p.v }; };
    const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; c.className = 'so-bay'; c.setAttribute('aria-hidden', 'true');
      c.style.width = Math.round(w * S) + 'px'; c.style.height = Math.round(h * S) + 'px'; wrap.appendChild(c); els.push(c); return c; };
    const at = (el, q, ox, oy, dz) => { el.style.transform = 'translate(' + Math.round((q.x - ox) * S) + 'px, ' + Math.round((q.y - oy) * S) + 'px)'; el.style.zIndex = objZ(q.u, q.v) + (dz || 1); };
    const blit = (c, src, flip) => { const g = c.getContext('2d'); g.imageSmoothingEnabled = false; g.clearRect(0, 0, c.width, c.height); g.save(); if (flip) { g.translate(c.width, 0); g.scale(-1, 1); } g.drawImage(src, 0, 0); g.restore(); };
    const onScreen = (sv) => { const q = pt(sv, 0); return q.x > 10 && q.x < street.WW - 10; };
    let sa = E.a, sb = E.b; while (sa < sb && !onScreen(sa)) sa += 4; while (sb > sa && !onScreen(sb)) sb -= 4;
    if (sb - sa < 60) return;
    const A = (k) => sa + (sb - sa) * k, anims = [];

    // gators cruising up and down the swamp
    [[0.2, -RHW - 30, 0.32, 1], [0.75, -RHW - 62, 0.24, -1]].forEach(([k, off, sp, d0], i) => {
      const c = mk(48, 13), g = { sv:A(k), dir:d0, f:-1, fl:null };
      anims.push((t, dt) => { g.sv += g.dir * sp * dt / 60; if (g.sv > sb - 20 || g.sv < sa + 20) g.dir *= -1;
        const f = ((t / 420) | 0) % 2, fl = g.dir > 0; if (f !== g.f || fl !== g.fl) { g.f = f; g.fl = fl; blit(c, GATOR[f], fl); }
        at(c, pt(g.sv, off), 24, 9, 1); });
    });
    // and gators lying low, just eyes and nostrils, a ring now and then
    [[0.45, -RHW - 18], [0.92, -RHW - 40], [0.08, -RHW - 50]].forEach(([k, off], i) => {
      const c = mk(16, 7), q = pt(A(k), off); let last = -1; at(c, q, 8, 4, 1);
      anims.push((t) => { const tt = (t + i * 2300) % 6000, f = tt < 500 ? 1 : tt < 1000 ? 2 : 0; if (f !== last) { last = f; blit(c, LURK[f], i % 2 === 1); } });
    });
    // frogs on lily pads near the bank, puffing their throats and hopping in place
    [[0.3, -RHW - 10], [0.58, -RHW - 12], [0.84, -RHW - 9], [0.14, -RHW - 14]].forEach(([k, off], i) => {
      const c = mk(12, 12); at(c, pt(A(k), off), 6, 10, 1); let last = -1;
      anims.push((t) => { const tt = (t + i * 1900) % 4200, f = tt < 1200 ? (((tt / 300) | 0) % 2) : tt > 3600 && tt < 3900 ? 2 : 0; if (f !== last) { last = f; blit(c, FROG[f], i % 2 === 1); } });
    });
    // gators among the shacks too: only where the yard is open water (dark, not duckweed or boardwalk), clear of the
    // trees; some lying low, some swimming short laps
    { const gd = street.ground.getContext('2d').getImageData(0, 0, street.ground.width, street.ground.height), GW = street.ground.width, GH = street.ground.height;
      const wet = (x, y) => { x = Math.round(x); y = Math.round(y); if (x < 0 || y < 0 || x >= GW || y >= GH) return false; const i = (y * GW + x) * 4; return gd.data[i + 1] > gd.data[i] + 5; };
      const clear = (x, y, hw) => { for (let dx = -hw; dx <= hw; dx += 2) for (let dy = -4; dy <= 4; dy += 2) if (!wet(x + dx, y + dy)) return false; return true; };
      const trees = [...wrap.querySelectorAll('canvas.st-tree')].map(t => ({ x:parseFloat(t.style.left) / S + 22, y:parseFloat(t.style.top) / S + 67 }));
      const free = (x, y) => trees.every(o => Math.hypot(o.x - x, (o.y - y) * 2) > 26);
      const toUV0 = (px, py) => { const a = px - street.X0, b = 2 * (py - street.Y0); return { u:(b + a) / 2, v:(b - a) / 2 }; };
      const pastRoad = (x, y) => { const q = toUV0(x, y); return SO_ROAD.toRoad(q.u, q.v, G).off > RHW + 24; };
      let placed = 0;
      street.stops.forEach((st, k) => {
        const base = isoPt(st.U + 40, st.V - 20);
        for (let tr = 0; tr < 80; tr++) { const h = hsh(k * 97 + tr, 5), x = base.x + (h % 200) - 100, y = base.y + ((h >>> 8) % 140) - 70;
          if (!pastRoad(x, y) || !clear(x, y, 24) || !free(x, y)) continue;
          const nth = placed++, swim = nth % 3 !== 2, lap = clear(x + 16, y + 8, 24) && clear(x - 16, y - 8, 24) ? 16 : 0;
          const toUV = (px, py) => { const a = px - street.X0, b = 2 * (py - street.Y0); return { u:(b + a) / 2, v:(b - a) / 2 }; };
          if (swim) { const c = mk(48, 13), g2 = { t:0, dir:k % 4 ? 1 : -1, f:-1, fl:null };
            anims.push((t, dt) => { g2.t += g2.dir * dt / 6000; if (g2.t > 1 || g2.t < -1) { g2.dir *= -1; g2.t = Math.max(-1, Math.min(1, g2.t)); }
              const f = ((t / 420) | 0) % 2, fl = g2.dir > 0; if (f !== g2.f || fl !== g2.fl) { g2.f = f; g2.fl = fl; blit(c, GATOR[f], fl); }
              const px = x + g2.t * lap, py = y + g2.t * lap / 2, uv = toUV(px, py); at(c, { x:px, y:py, ...uv }, 24, 9, 1); }); }
          else { const c = mk(16, 7), uv = toUV(x, y); at(c, { x, y, ...uv }, 8, 4, 1); let last = -1;
            anims.push((t) => { const tt = (t + k * 1300) % 6400, f = tt < 500 ? 1 : tt < 1000 ? 2 : 0; if (f !== last) { last = f; blit(c, LURK[f], k % 4 === 0); } }); }
          break; } }); }
    // the egret wading, spearing a fish every so often
    { const c = mk(14, 24); at(c, pt(A(0.62), -RHW - 24), 7, 23, 1); let last = -1;
      anims.push((t) => { const tt = t % 5200, f = tt > 4300 && tt < 4900 ? 1 : 0; if (f !== last) { last = f; blit(c, EGRET[f], false); } }); }
    // a fisherman poling his pirogue along
    { const look = { skin:3, eyes:0, eyeStyle:'dot', hair:'short', hairColor:2, face:'stubble', top:'crew', hat:'bucket', pants:'khaki', shoes:'boots', extra:'none', ride:'none' };
      const boat = mk(52, 7), man = mk(SPR_W, 40), pole = mk(20, 40), b = { sv:A(0.35), dir:1, fl:null };
      const pg = pole.getContext('2d');
      anims.push((t, dt) => { b.sv += b.dir * 0.22 * dt / 60; if (b.sv > A(0.8) || b.sv < A(0.15)) b.dir *= -1;
        const off = -RHW - 46, q = pt(b.sv, off), fl = b.dir < 0;
        if (fl !== b.fl) { b.fl = fl; blit(boat, BOAT, fl); const sp = spriteCanvas(look, 'side-0', 'happy'), mg = man.getContext('2d'); mg.clearRect(0, 0, SPR_W, 40);
          mg.save(); if (fl) { mg.translate(SPR_W, 0); mg.scale(-1, 1); } mg.drawImage(sp, 0, 0, SPR_W, 40, 0, 0, SPR_W, 40); mg.restore(); }
        const sw = Math.sin(t / 700) * 4; pg.clearRect(0, 0, 20, 40);
        for (let y = 0; y < 40; y++) { const x = Math.round(10 + (fl ? -1 : 1) * (sw * (1 - y / 40) + (y - 20) * 0.18)); pg.fillStyle = y > 34 ? '#5a4a38' : '#9a7a52'; pg.fillRect(x, y, 1, 1); }
        at(boat, q, 26, 4, 1); at(man, q, SPR_W / 2 + (fl ? -6 : 6), 37, 2); at(pole, q, 10 + (fl ? 10 : -10), 34, 3); });
    }
    // dragonflies darting over the water
    const fly = pix(5, 3, (P) => { P(2, 1, '#2a6ab0'); P(1, 1, '#3a8ad0'); P(3, 1, '#2a6ab0'); P(4, 1, '#1a4a80'); P(1, 0, '#cfe4f0'); P(3, 0, '#cfe4f0'); P(1, 2, '#cfe4f0'); P(3, 2, '#cfe4f0'); });
    [0, 1, 2].forEach(i => { const c = mk(5, 3); blit(c, fly, false); const k0 = 0.2 + i * 0.28, off0 = -RHW - 14 - i * 9;
      anims.push((t) => { const ph = t / 1000 + i * 2.1, jump = Math.floor(ph / 1.3), j = hsh(jump, i), dx = ((j % 100) / 100 - 0.5) * 50, dy = (((j >>> 8) % 100) / 100 - 0.5) * 18;
        const q = pt(A(k0) + dx + Math.sin(ph * 9) * 1.5, off0 + dy); at(c, { ...q, y:q.y - 10 - Math.sin(ph * 6) * 2 }, 2, 1, 4); }); });

    let last = performance.now();
    const tick = () => { const t = performance.now(), dt = Math.min(200, t - last); last = t; anims.forEach(fn => fn(t, dt)); };
    tick();
    if (!reduceMotion) timer = setInterval(tick, 50);
  };
});

// ============ SOLO: THE LAKE'S LIFE (CLOSING) ============
// Alston 2026-12-16: on the lake a canoe paddling across, a mother duck and her ducklings, a loon that dives and comes up
// somewhere else, fish jumping; someone fishing off the end of the dock; a deer grazing on the verge by the road.
if (SOLO_HOOD && typeof renderStreet === 'function' && typeof spriteCanvas === 'function') appSafe('lake life', () => {
  const hsh = (a, b) => (((a | 0) * 73856093) ^ ((b | 0) * 19349663)) >>> 0;
  const pix = (w, h, fn) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); fn((x, y, col) => { g.fillStyle = col; g.fillRect(x, y, 1, 1); }); return c; };
  // the canoe: red, pointed ends up, a paddler kneeling in it (frames: paddle left side, right side)
  const CANOE = pix(58, 8, (P) => { for (let x = 0; x < 58; x++) { const e = Math.min(x, 57 - x), lift = e < 5 ? Math.ceil((5 - e) * 0.7) : 0;
      for (let y = lift; y <= 4; y++) P(x, y, y === lift ? '#d8584a' : y === 4 ? '#6a1e18' : '#b03a2e'); }
    for (let x = 6; x < 52; x++) P(x, 1, '#7a2a22'); for (let x = 2; x < 56; x++) { if (x % 3) P(x, 5, '#bcd8ea'); if (x % 4 === 1) P(x, 6, '#8ab0c8'); } });
  const DUCK = (big, f) => pix(big ? 10 : 6, big ? 8 : 5, (P) => { if (big) {
      for (let x = 1; x <= 8; x++) for (let y = 4; y <= 6; y++) P(x, y, y === 6 ? '#5a4632' : x > 6 ? '#6a5640' : '#8a7458');
      P(1, 3, '#2e6a3a'); P(2, 3, '#2e6a3a'); P(1, 2, '#2e6a3a'); P(2, 2, '#3e8a4a'); P(1, 1, '#2e6a3a'); P(0, 2, '#e8b830'); P(1, 2, '#101010'); P(8, 3, '#6a5640');
      P(3, 4, '#f4f1ea'); for (let x = 0; x < 10; x++) if ((x + f) % 3) P(x, 7, '#bcd8ea');
    } else { for (let x = 1; x <= 4; x++) P(x, 2, '#c9a84a'); for (let x = 1; x <= 4; x++) P(x, 3, '#a8883a'); P(1, 1, '#c9a84a'); P(0, 1, '#d88a30'); P(1, 1, '#2a2a20'); for (let x = 0; x < 6; x++) if ((x + f) % 2) P(x, 4, '#bcd8ea'); } });
  const LOON = pix(12, 7, (P) => { for (let x = 2; x <= 10; x++) for (let y = 3; y <= 5; y++) P(x, y, (x + y) % 2 && y < 5 ? '#f4f1ea' : '#1a1a1e');
    P(1, 2, '#1a1a1e'); P(2, 2, '#1a1a1e'); P(1, 1, '#1a1a1e'); P(2, 1, '#2a3a3a'); P(0, 2, '#3a3a3e'); P(1, 1, '#c8302a'); P(2, 3, '#f4f1ea'); P(3, 3, '#1a1a1e');
    for (let x = 0; x < 12; x++) if (x % 2) P(x, 6, '#bcd8ea'); });
  const FISH = pix(7, 4, (P) => { [[1, 1], [2, 1], [3, 1], [4, 1], [2, 2], [3, 2], [4, 2], [1, 2]].forEach(([x, y]) => P(x, y, '#b8c4c0')); P(2, 1, '#8a9a94'); P(0, 0, '#8a9a94'); P(0, 3, '#8a9a94'); P(5, 1, '#d8e0dc'); P(5, 2, '#9aa8a4'); P(4, 1, '#101010'); });
  const DEER = (f) => pix(18, 16, (P) => { const B = '#a0703e', D = '#7a5230', L = '#e8d8b8';
    for (let x = 4; x <= 12; x++) for (let y = 6; y <= 9; y++) P(x, y, y === 9 ? D : y === 6 ? '#b8844a' : B); P(4, 6, L); P(3, 6, L); P(3, 7, L);
    [[5, 0], [6, 1], [11, 1], [12, 0]].forEach(([x, dx], k) => { for (let y = 10; y <= 14; y++) P(x + (y === 14 && f && k > 1 ? 1 : 0), y, k % 2 ? D : B); P(x, 15, '#2a2018'); });
    if (f) { for (let k = 0; k < 4; k++) { P(13 + k, 8 + Math.floor(k * 0.9), B); P(13 + k, 9 + Math.floor(k * 0.9), D); } P(16, 12, B); P(17, 12, '#2a2018'); P(16, 11, '#a06a3a'); }
    else { for (let y = 2; y <= 6; y++) { P(12, y, B); P(13, y, D); } P(13, 1, B); P(14, 1, B); P(15, 2, B); P(15, 1, D); P(16, 2, '#2a2018'); P(14, 1, '#101010'); P(12, 0, '#8a5a30'); P(11, 0, D); P(13, 0, '#6a4428'); } });

  document.head.insertAdjacentHTML('beforeend', '<style>.so-lk{ position:absolute; left:0; top:0; image-rendering:pixelated; pointer-events:none; }</style>');
  let timer = 0, els = [];
  const stop = () => { clearInterval(timer); timer = 0; els.forEach(e => e.remove()); els = []; };
  const baseRender = renderStreet;
  renderStreet = function(){
    baseRender.apply(this, arguments);
    stop();
    if (SO_TK !== 'lake' || !street.ground || !window.SO_ROAD || !window.SO_LAKE) return;
    const wrap = $('path-wrap'); if (!wrap) return;
    const S = street.S, G = SO_ROAD.geo(), E = SO_ROAD.ends(G), LK = window.SO_LAKE, LW = LK.LW;
    const pt = (sv, off) => { const p = SO_ROAD.roadAt(sv, off, G); return { x:p.u - p.v + street.X0, y:(p.u + p.v) / 2 + street.Y0, u:p.u, v:p.v }; };
    const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; c.className = 'so-lk'; c.setAttribute('aria-hidden', 'true');
      c.style.width = Math.round(w * S) + 'px'; c.style.height = Math.round(h * S) + 'px'; wrap.appendChild(c); els.push(c); return c; };
    const at = (el, q, ox, oy, dz) => { el.style.transform = 'translate(' + Math.round((q.x - ox) * S) + 'px, ' + Math.round((q.y - oy) * S) + 'px)'; el.style.zIndex = objZ(q.u, q.v) + (dz || 1); };
    const blit = (c, src, flip) => { const g = c.getContext('2d'); g.imageSmoothingEnabled = false; g.clearRect(0, 0, c.width, c.height); g.save(); if (flip) { g.translate(c.width, 0); g.scale(-1, 1); } g.drawImage(src, 0, 0); g.restore(); };
    const onScreen = (sv) => { const q = pt(sv, 0); return q.x > 10 && q.x < street.WW - 10; };
    let sa = E.a, sb = E.b; while (sa < sb && !onScreen(sa)) sa += 4; while (sb > sa && !onScreen(sb)) sb -= 4;
    if (sb - sa < 60) return;
    const A = (k) => sa + (sb - sa) * k, anims = [];

    // the canoe and its paddler
    { const look = { skin:5, eyes:1, eyeStyle:'dot', hair:'pony', hairColor:3, face:'none', top:'crew', hat:'none', pants:'khaki', shoes:'sneaker', extra:'none', ride:'none' };
      const boat = mk(58, 8), man = mk(SPR_W, 30), b = { sv:A(0.2), dir:1, fl:null, fr:-1 };
      anims.push((t, dt) => { b.sv += b.dir * 0.3 * dt / 60; if (b.sv > A(0.85) || b.sv < A(0.1)) b.dir *= -1;
        const q = pt(b.sv, -LW - 44), fl = b.dir < 0, fr = ((t / 600) | 0) % 2;
        if (fl !== b.fl || fr !== b.fr) { b.fl = fl; b.fr = fr; blit(boat, CANOE, fl); const sp = spriteCanvas(look, fr ? 'win' : 'side-0', 'happy'), mg = man.getContext('2d'); mg.clearRect(0, 0, SPR_W, 30);
          mg.save(); if (fl) { mg.translate(SPR_W, 0); mg.scale(-1, 1); } mg.drawImage(sp, 0, 0, SPR_W, 30, 0, 0, SPR_W, 30);
          // the paddle, dipping one side then the other
          mg.fillStyle = '#8a6a44'; for (let k = 0; k < 16; k++) mg.fillRect(fr ? 8 + k * 0.4 : 26 - k * 0.4, 14 + k, 1, 1); mg.fillStyle = '#c8a070'; mg.fillRect(fr ? 13 : 19, 28, 3, 2); mg.restore(); }
        at(boat, q, 29, 5, 1); at(man, q, SPR_W / 2, 26, 2); }); }
    // a mother duck and three ducklings in a line
    { const ma = [DUCK(true, 0), DUCK(true, 1)], ki = [DUCK(false, 0), DUCK(false, 1)], cs = [mk(10, 8), mk(6, 5), mk(6, 5), mk(6, 5)], dk = { sv:A(0.55), dir:-1, fl:null, f:-1 };
      anims.push((t, dt) => { dk.sv += dk.dir * 0.12 * dt / 60; if (dk.sv > A(0.75) || dk.sv < A(0.3)) dk.dir *= -1;
        const fl = dk.dir > 0, f = ((t / 500) | 0) % 2; if (fl !== dk.fl || f !== dk.f) { dk.fl = fl; dk.f = f; blit(cs[0], ma[f], fl); for (let k = 1; k < 4; k++) blit(cs[k], ki[(f + k) % 2], fl); }
        at(cs[0], pt(dk.sv, -LW - 16), 5, 7, 1); for (let k = 1; k < 4; k++) at(cs[k], pt(dk.sv - dk.dir * k * 9, -LW - 16 - Math.sin(t / 700 + k) * 1.5), 3, 4, 1); }); }
    // the loon: swims, dives, comes up somewhere else
    { const c = mk(12, 7), l = { sv:A(0.35), off:-LW - 28 }; blit(c, LOON, false); let shown = true;
      anims.push((t) => { const tt = t % 9000; const under = tt > 6000 && tt < 7600;
        if (under !== !shown) { shown = !under; c.style.opacity = under ? '0' : '1'; if (!under) { const h = hsh((t / 9000) | 0, 3); l.sv = A(0.15 + (h % 60) / 100); l.off = -LW - 14 - (h >>> 8) % 40; blit(c, LOON, h & 1); } }
        if (!under) { l.sv += (tt < 6000 ? 0.02 : 0); at(c, pt(l.sv, l.off), 6, 6, 1); } }); }
    // fish jumping: an arc out of the water and a ring where it went back in
    { const c = mk(7, 4), ring = mk(24, 9); const rg = ring.getContext('2d'); let jump = null;
      anims.push((t) => { const k = (t / 4200) | 0, tt = t % 4200;
        if (!jump || jump.k !== k) { const h = hsh(k, 11); jump = { k, sv:A(0.12 + (h % 76) / 100), off:-LW - 10 - (h >>> 8) % 60, fl:!!(h & 1) }; blit(c, FISH, jump.fl); }
        const q = pt(jump.sv, jump.off);
        if (tt < 700) { const f = tt / 700, dx = (jump.fl ? -1 : 1) * (f - 0.5) * 14; c.style.opacity = '1'; at(c, { ...q, x:q.x + dx, y:q.y - Math.sin(Math.PI * f) * 14 }, 3.5, 2, 2); }
        else c.style.opacity = '0';
        rg.clearRect(0, 0, 24, 9); if (tt > 650 && tt < 1700) { const f = (tt - 650) / 1050, r = 2 + f * 9; rg.fillStyle = 'rgba(214,236,246,' + (0.9 - f * 0.8) + ')';
          for (let a = 0; a < 48; a++) { const an = a / 48 * Math.PI * 2; rg.fillRect(Math.round(12 + Math.cos(an) * r), Math.round(4.5 + Math.sin(an) * r * 0.35), 1, 1); } }
        at(ring, { ...q, x:q.x + (jump.fl ? -7 : 7) }, 12, 4.5, 1); }); }
    // someone fishing off the end of the dock
    { const look = { skin:2, eyes:0, eyeStyle:'dot', hair:'short', hairColor:4, face:'stubble', top:'crew', hat:'bucket', pants:'jeans', shoes:'boots', extra:'none', ride:'none' };
      const c = mk(SPR_W, SPR_H), rod = mk(30, 30), q = pt(LK.dock, LK.dockEnd + 12); blit(c, spriteCanvas(look, 'side-0', 'happy'), true); at(c, q, SPR_W / 2, SPR_H - 2, 3);
      const rg = rod.getContext('2d');
      anims.push((t) => { const bob = Math.sin(t / 500) > 0.92 ? 2 : 0; rg.clearRect(0, 0, 30, 30); rg.fillStyle = '#3a2a1a'; for (let k = 0; k < 16; k++) rg.fillRect(14 - k, 14 - Math.round(k * 0.7), 1, 1);
        rg.fillStyle = 'rgba(240,240,240,.7)'; for (let y = 3; y < 24 + bob; y++) rg.fillRect(0, y, 1, 1); rg.fillStyle = '#d8302a'; rg.fillRect(0, 24 + bob, 2, 2);
        at(rod, { ...q, x:q.x - 12, y:q.y - 24 }, 0, 0, 4); }); }
    // a deer on the verge, grazing, now and then lifting its head
    { const c = mk(18, 16), q = pt(A(0.28), -RH_LAKE()), fr = [DEER(0), DEER(1)]; let last = -1; at(c, q, 9, 15, 1);
      anims.push((t) => { const f = (t % 7000) < 4600 ? 1 : 0; if (f !== last) { last = f; blit(c, fr[f], false); } }); }

    // ---- the yards: canoes pulled up, cornhole and spikeball games on open lawn ----
    const gd = street.ground.getContext('2d').getImageData(0, 0, street.ground.width, street.ground.height), GW = street.ground.width, GH = street.ground.height;
    const lawnPx = (x, y) => { x = Math.round(x); y = Math.round(y); if (x < 0 || y < 0 || x >= GW || y >= GH) return false; const i = (y * GW + x) * 4, d = gd.data; return d[i + 1] > d[i] + 8 && d[i + 1] > d[i + 2] + 8; };
    const toUV = (x, y) => { const a = x - street.X0, b = 2 * (y - street.Y0); return { u:(b + a) / 2, v:(b - a) / 2 }; };
    const Q = (x, y) => ({ x, y, ...toUV(x, y) });
    const trees = [...wrap.querySelectorAll('canvas.st-tree')].map(t => ({ x:parseFloat(t.style.left) / S + 22, y:parseFloat(t.style.top) / S + 67 }));
    const props = [...wrap.querySelectorAll('.st-prop, .st-dog, .st-bench, .st-pond')].map(e => ({ x:parseFloat(e.style.left) / S + parseFloat(e.style.width) / S / 2, y:parseFloat(e.style.top) / S + parseFloat(e.style.height) / S }));
    const used = [];
    // an open patch: lawn all round (a few needles allowed), off the houses' lots, clear of trees, props and other games
    const open = (x, y, rx, ry) => { let ok = 0, n = 0;
      for (let dx = -rx; dx <= rx; dx += 3) for (let dy = -ry; dy <= ry; dy += 2) { n++; if (lawnPx(x + dx, y + dy)) ok++; }
      if (ok < n * 0.93) return false;
      const q = toUV(x, y), m = Math.max(rx, ry * 2) / 2;
      if (street.stops.some(st => q.u > st.ub - 10 - m && q.u < st.U + 30 + m && q.v > st.vb - 10 - m && q.v < st.V + 30 + m)) return false;
      if (SO_ROAD.toRoad(q.u, q.v, G).off < ROAD_HALF + 70) return false;
      if (trees.some(o => Math.abs(o.x - x) < rx + 8 && Math.abs(o.y - y) < ry + 10) || props.some(o => Math.abs(o.x - x) < rx + 10 && Math.abs(o.y - y) < ry + 10)) return false;
      return !used.some(o => Math.abs(o.x - x) < rx + o.rx + 10 && Math.abs(o.y - y) < ry + o.ry + 10); };
    const spots = (rx, ry, want, spread) => { const out = [];
      for (let y = 40; y < GH - 20 && out.length < want; y += 6) for (let x = rx + 20; x < Math.min(GW, street.WW) - rx - 20 && out.length < want; x += 8) {
        if (out.some(o => Math.abs(o.y - y) < spread)) continue;
        if (open(x, y, rx, ry)) { const o = { x, y, rx, ry }; out.push(o); used.push(o); } }
      return out; };
    const SKINS = 8, HAIRS = ['short', 'buzz', 'fade', 'messy', 'curly', 'waves', 'long', 'bob', 'pony', 'bun'], TOPS2 = ['tee', 'polo', 'crew', 'oxford', 'zip'], HATS2 = ['none', 'none', 'cap', 'back', 'bucket'];
    let who = 0;
    const player = () => { const h = hsh(who++ * 13 + 7, 59), hair = HAIRS[(h >>> 3) % HAIRS.length];
      return { skin:h % SKINS, eyes:(h >>> 7) % 2, eyeStyle:'dot', hair, hairColor:(h >>> 9) % 7, face:'none', top:TOPS2[(h >>> 12) % TOPS2.length], hat:['long', 'bob', 'pony', 'bun'].includes(hair) ? 'none' : HATS2[(h >>> 15) % HATS2.length],
        pants:'shorts', shoes:'sneaker', extra:(h >>> 18) % 5 === 0 ? 'shades' : 'none', ride:'none' }; };
    const stand = (x, y, look, pose, flip) => { const c = mk(SPR_W, SPR_H), q = Q(x, y); at(c, q, SPR_W / 2, SPR_H - 2, 2); blit(c, spriteCanvas(look, pose, 'happy'), flip); return { c, q, look, pose, flip, up:false }; };
    const pose = (p, up, base) => { if (p.up === up) return; p.up = up; blit(p.c, spriteCanvas(p.look, up ? 'win' : base || p.pose, 'happy'), p.flip); };

    // canoes turned over on the grass and pulled up on the shore
    const CANOE_UP = (hull, rib) => pix(40, 9, (P) => { for (let x = 0; x < 40; x++) { const e = Math.min(x, 39 - x), top = e < 6 ? 6 - Math.round(e * 0.8) : 1;
        for (let y = top; y <= 6; y++) P(x, y, y === top ? rib : y === 6 ? '#2a2018' : y < 4 ? hull : 'rgba(0,0,0,0)');
        for (let y = top + 1; y < 6; y++) P(x, y, y <= 3 ? hull : '#1e1a16'); }
      for (let x = 3; x < 37; x++) { P(x, 7, 'rgba(20,30,15,0.35)'); if (x > 5 && x < 34) P(x, 8, 'rgba(20,30,15,0.2)'); } });
    const HULLS = [['#b03a2e', '#d8584a'], ['#3e7a4a', '#5e9a64'], ['#d8a838', '#f0c860'], ['#2e5a8a', '#4a7aaa']];
    const lay = (x, y, k, flip) => { const c = mk(40, 9); blit(c, CANOE_UP(...HULLS[k % HULLS.length]), flip); at(c, Q(x, y), 20, 7, 1); };
    [[0.45, 0], [0.52, 1]].forEach(([k, i]) => { const q = pt(A(k), -(LK.SH + 3)); lay(q.x, q.y, i + (k > 0.5 ? 2 : 0), i === 1); });
    spots(22, 6, 3, 260).forEach((o, i) => lay(o.x, o.y, i + 1, i % 2 === 1));

    // cornhole: two boards, a player at each, bags arcing over, stacking up on the board
    const BOARD = (c1, c2) => pix(16, 9, (P) => { for (let y = 0; y < 8; y++) for (let x = 0; x < 14; x++) { const xx = x + Math.round(y * 0.25); P(xx, y, y === 7 ? '#3a2a1a' : x === 0 || x === 13 ? c2 : c1); }
      [[4, 2], [5, 2], [4, 3], [5, 3]].forEach(([x, y]) => P(x + 1, y, '#1a1410')); P(1, 8, '#3a2a1a'); P(13, 8, '#3a2a1a'); });
    const BAGS = ['#c8302a', '#2a5aa8'];
    spots(52, 14, 2, 300).forEach((o, gi) => {
      const xa = o.x - 30, xb = o.x + 30, y0 = o.y, boards = [mk(16, 9), mk(16, 9)];
      blit(boards[0], BOARD(gi ? '#2a5aa8' : '#c8302a', '#f4f1ea'), false); blit(boards[1], BOARD(gi ? '#2a5aa8' : '#c8302a', '#f4f1ea'), true);
      at(boards[0], Q(xa, y0), 8, 7, 1); at(boards[1], Q(xb, y0), 8, 7, 1);
      const p = [stand(xa - 12, y0 + 6, player(), 'side-0', false), stand(xb + 12, y0 + 6, player(), 'side-0', true)];
      const layer = mk(90, 50), lg = layer.getContext('2d'), LX = o.x - 45, LY = y0 - 42; at(layer, Q(o.x, y0 + 8), 45, 50, 3);
      const piles = [[], []];
      anims.push((t) => { const turn = (t / 1500) | 0, tt = t % 1500, from = turn % 2, to = 1 - from, h = hsh(turn, gi + 3);
        if (tt < 60 && piles[to].length > 5) piles[to].length = 0;
        lg.clearRect(0, 0, 90, 50);
        piles.forEach((pl, b) => pl.forEach(([dx, dy, col]) => { lg.fillStyle = col; lg.fillRect(Math.round((b ? xb : xa) - LX + dx), Math.round(y0 - 4 - LY + dy), 3, 2); }));
        pose(p[from], tt < 300); pose(p[to], false);
        if (tt < 900) { const f = tt / 900, sx = (from ? xb + 6 : xa - 6), tx = (to ? xb : xa) + ((h % 7) - 3), x = sx + (tx - sx) * f, y = (y0 - 18) + (y0 - 4 - (y0 - 18)) * f - Math.sin(Math.PI * f) * 16;
          lg.fillStyle = BAGS[from]; lg.fillRect(Math.round(x - LX), Math.round(y - LY), 3, 2); }
        else if (tt < 960 && !piles[to].done) { piles[to].push([((h % 7) - 3), -((h >>> 4) % 3), BAGS[from]]); piles[to].done = true; }
        if (tt > 960) piles[to].done = false;
      });
    });

    // spikeball: four around the net, the ball off the net from one to the next
    spots(40, 18, 2, 300).forEach((o, gi) => {
      const net = mk(20, 9), cx = o.x, cy = o.y;
      blit(net, pix(20, 9, (P) => { for (let x = 0; x < 20; x++) for (let y = 0; y < 7; y++) { const d = ((x - 9.5) / 9.5) ** 2 + ((y - 3) / 3.2) ** 2; if (d > 1) continue; P(x, y, d > 0.7 ? '#1a1a1e' : (x + y) % 2 ? '#f2d020' : '#e0b810'); }
        [[3, 6], [16, 6], [9, 7]].forEach(([x, y]) => { P(x, y, '#1a1a1e'); P(x, y + 1, '#1a1a1e'); }); }), false);
      at(net, Q(cx, cy), 10, 4, 1);
      const pl = [stand(cx - 30, cy + 4, player(), 'side-0', false), stand(cx - 13, cy - 14, player(), 'down-0', false), stand(cx + 13, cy - 14, player(), 'down-0', true), stand(cx + 30, cy + 4, player(), 'side-0', true)];     // nobody in front of the net
      const ball = mk(4, 4); blit(ball, pix(4, 4, (P) => { [[1, 0], [2, 0], [0, 1], [1, 1], [2, 1], [3, 1], [0, 2], [1, 2], [2, 2], [3, 2], [1, 3], [2, 3]].forEach(([x, y]) => P(x, y, (x + y) % 3 ? '#f2d020' : '#e0a010')); }), false);
      const hand = (k) => ({ x:pl[k].q.x, y:pl[k].q.y - 22 });
      anims.push((t) => { const rally = (t / 1300) | 0, tt = t % 1300, from = rally % 4, to = (from + 1 + (hsh(rally, gi) % 3)) % 4, a = hand(from), b = hand(to), n = { x:cx, y:cy - 4 };
        let x, y; if (tt < 520) { const f = tt / 520; x = a.x + (n.x - a.x) * f; y = a.y + (n.y - a.y) * f - Math.sin(Math.PI * f) * 6; }
        else { const f = (tt - 520) / 780; x = n.x + (b.x - n.x) * f; y = n.y + (b.y - n.y) * f - Math.sin(Math.PI * f) * 20; }
        const q = Q(x, y + 30); ball.style.transform = 'translate(' + Math.round((x - 2) * S) + 'px, ' + Math.round((y - 2) * S) + 'px)'; ball.style.zIndex = objZ(q.u, q.v) + 5;
        pl.forEach((p, k) => pose(p, (k === from && tt < 200) || (k === to && tt > 1150))); });
    });

    let last = performance.now();
    const tick = () => { const t = performance.now(), dt = Math.min(200, t - last); last = t; anims.forEach(fn => fn(t, dt)); };
    tick();
    if (!reduceMotion) timer = setInterval(tick, 50);
  };
  const RH_LAKE = () => (window.SO_LAKE ? window.SO_LAKE.SH - 4 : 26);
});

// ============ AREA OUTFITS ============
// Alston 2026-12-16: finish your first lesson in Mentality, Working your area or Closing and you get that
// neighborhood's outfit for good: the outlaw (long tweed coat over a pinstripe vest, flat-brim hat, revolver),
// the hillbilly (camo shirt and overalls, camo bush hat with a feather, banjo, a piece of grass to chew) and the
// fisherman (blue shirt and tackle vest, cap and shades, fishing pole). Drawn by the slot-gear painter in
// slots.js (it recolors the rep's own shirt, legs and feet), kept in look.limited like the slot and holiday pieces.
if (typeof GEAR !== 'undefined' && typeof SLOT_DRAW !== 'undefined' && typeof SLOT_IDS !== 'undefined' && typeof LIMITED !== 'undefined') appSafe('area outfits', () => {
  const AREA_SETS = {
    mind:    { name:'The Outlaw',    hood:'Mentality',         wear:{ top:'ar_outlaw',   hat:'ar_outlawhat', pants:'ar_outlawjeans', shoes:'ar_outlawboots', extra:'ar_revolver' } },
    area:    { name:'The Hillbilly', hood:'Working your area', wear:{ top:'ar_overalls', hat:'ar_camohat',   pants:'ar_overalljeans', shoes:'ar_hillboots', extra:'ar_banjo' }, more:['ar_grass'] },
    closing: { name:'The Fisherman', hood:'Closing',           wear:{ top:'ar_fishvest', hat:'ar_fishcap',   pants:'ar_cargo', shoes:'ar_fishboots', extra:'ar_rod' } },
  };
  const PIECES = [
    ['top', 'ar_outlaw', 'Outlaw coat', 'mind'], ['hat', 'ar_outlawhat', 'Outlaw hat', 'mind'], ['pants', 'ar_outlawjeans', 'Outlaw jeans', 'mind'], ['shoes', 'ar_outlawboots', 'Outlaw boots', 'mind'], ['extra', 'ar_revolver', 'Revolver', 'mind', 'hand'],
    ['top', 'ar_overalls', 'Camo overalls', 'area'], ['hat', 'ar_camohat', 'Camo bush hat', 'area'], ['pants', 'ar_overalljeans', 'Overall jeans', 'area'], ['shoes', 'ar_hillboots', 'Hillbilly boots', 'area'], ['extra', 'ar_banjo', 'Banjo', 'area', 'hand'], ['extra', 'ar_grass', 'Piece of grass', 'area', 'mouth'],
    ['top', 'ar_fishvest', 'Fishing vest', 'closing'], ['hat', 'ar_fishcap', 'Fishing cap and shades', 'closing'], ['pants', 'ar_cargo', 'Cargo pants', 'closing'], ['shoes', 'ar_fishboots', 'Fishing boots', 'closing'], ['extra', 'ar_rod', 'Fishing pole', 'closing', 'hand'],
  ];
  PIECES.forEach(([slot, id, name, course, part]) => {
    if (!GEAR[slot]) return;
    GEAR[slot].push({ id, name, xp:0, limited:'area', ...(part ? { part } : {}) });
    LIMITED[id] = { season:'area', slot, course }; SLOT_IDS.add(id);
  });
  const areaBaseHint = limitedHint;
  limitedHint = function(id){ const L = LIMITED[id]; return L && L.season === 'area' ? `Finish your first ${AREA_SETS[L.course].hood} lesson` : areaBaseHint(id); };

  // ---- drawing ----
  const px = (g, x, y, c) => { g.fillStyle = c; g.fillRect(x, y, 1, 1); };
  const span = (g, y, x0, x1, c) => { g.fillStyle = c; g.fillRect(x0, y, x1 - x0 + 1, 1); };
  const art = (g, x0, y0, rows, pal) => rows.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== '.') px(g, x0 + x, y0 + y, pal[ch]); }));
  const line = (g, x0, y0, x1, y1, c) => { const n = Math.max(1, Math.abs(x1 - x0), Math.abs(y1 - y0));
    for (let i = 0; i <= n; i++) px(g, Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n), typeof c === 'function' ? c(i, n) : c); };
  const O = '#140c0c';
  let view = 'front';   // set by the shirt painter, read by the legs (the fit painters don't get the pose)
  const tweed = (x, y) => (x * 5 + y * 3) % 7 === 0 ? '#6c6f76' : (x + y) % 2 ? '#4e5157' : '#43464c';
  const CAMO = ['#6f6b48', '#4e4b33', '#8b7f58', '#3b3a27', '#5f5c3e'];
  const camo = (x, y) => CAMO[((Math.floor((x + 40) / 3) * 7349 + Math.floor((y + 40 + ((x + 40) % 3 === 0 ? 1 : 0)) / 2) * 3571) >>> 0) % 5];
  const DEN = '#4672b0', den = '#355d95';

  Object.assign(SLOT_DRAW.TOPS, {
    // long tweed coat, open over a pinstripe vest and a black scarf, a gun belt with a brass buckle
    ar_outlaw(x, y, skin, t, pose){
      view = slotView(pose);
      if (view === 'back') return x === 17 && y >= 29 ? '#33353a' : tweed(x, y);
      if (view === 'side') { if (y <= 24 && x >= 19 && x <= 21) return '#16161a'; if (x >= 20 && y >= 25 && y <= 33) return x === 21 && (y === 28 || y === 31) ? '#101014' : x % 2 ? '#4b5163' : '#3a3f4c'; return tweed(x, y); }
      const c = Math.abs(x - 17.5);
      if (y === 34 && c < 6) return c < 1 ? '#c9a040' : '#4a2e1a';
      if (c < 4.5) {
        if (y <= 27 && c <= (27 - y) * 0.5 + 0.5) return y === 24 && c < 1 ? '#2a2a30' : '#16161a';
        if (y <= 23) return '#c9c6cc';
        if (c < 1 && (y === 29 || y === 31 || y === 33)) return '#101014';
        return x % 3 === 0 ? '#4b5163' : '#3a3f4c';
      }
      if (c < 5.5 && y <= 31) return '#5d6067';
      return tweed(x, y);
    },
    // sleeveless camo shirt under denim overalls
    ar_overalls(x, y, skin, t, pose){
      view = slotView(pose);
      if (view === 'side') { if (x >= 15 && x <= 18 && y >= 25) return skin; if (x >= 19 && y >= 27) return y === 29 && x >= 20 ? den : DEN; if ((x === 19 || x === 20) && y < 27) return DEN; return camo(x, y); }
      if ((x <= 9 || x >= 26) && y >= 25) return skin;
      if (view === 'back') { if (y >= 30) return DEN; const a = 12 + (y - 22) * 0.75, b = 23 - (y - 22) * 0.75; return Math.abs(x - a) < 1.1 || Math.abs(x - b) < 1.1 ? DEN : camo(x, y); }
      if (y >= 27 && x >= 12 && x <= 23) { if ((x === 13 || x === 22) && y === 28) return '#d9b048'; if (x >= 15 && x <= 20 && y >= 29 && y <= 31) return y === 29 ? '#5a82bd' : den; return DEN; }
      if ((x === 12 || x === 13 || x === 22 || x === 23) && y < 27) return DEN;
      return camo(x, y);
    },
    // light blue shirt, sleeves rolled, under a tan vest full of pockets and tackle
    ar_fishvest(x, y, skin, t, pose){
      view = slotView(pose);
      const V = '#b8a882', v = '#a39470', F = '#8e805e', SH = '#a9c4dc';
      if (view === 'side') { if (x >= 15 && x <= 18) return y >= 32 ? skin : y === 31 ? '#8fadc8' : SH; if (x >= 19 && y >= 28 && y <= 31) return y === 28 ? F : v; return V; }
      if (x <= 9 || x >= 26) return y >= 32 ? skin : y === 31 ? '#8fadc8' : SH;
      if (view === 'back') return y <= 22 ? SH : (x + y) % 2 ? V : '#a89872';
      if (y === 22 && x >= 15 && x <= 20) return '#c4d6e8';
      if ((y <= 27 && x >= 16 && x <= 19) || (x === 17 || x === 18)) return (x === 17 && y % 3 === 0) ? '#e8eef4' : SH;
      if (y === 27) return ({ 12:'#e0602a', 14:'#3a6ac8', 21:'#4aa058', 23:'#e8c040' })[x] || V;
      if (y >= 28 && y <= 33 && ((x >= 11 && x <= 15) || (x >= 20 && x <= 24))) return y === 28 || y === 31 ? F : v;
      if (y >= 23 && y <= 25 && ((x >= 12 && x <= 14) || (x >= 21 && x <= 23))) return y === 23 ? F : v;
      return V;
    },
  });
  // pants and shoes are pieces of their own, worn with anything: recolor the rep's legs and feet, keeping the shading.
  // The outlaw coat's tails hang over whatever pants are on, and it brings its black gloves.
  const PANTS = {
    ar_outlawjeans:(x, y) => (y >= 44 ? '#5f5c61' : '#6e6b70'),
    ar_overalljeans:(x, y) => (y >= 44 ? '#2e5080' : (x === 12 || x === 23) && y <= 41 ? den : DEN),
    ar_cargo:(x, y, v) => { const pocket = v === 'side' ? x >= 15 && x <= 17 : (x <= 12 || x >= 23); return y >= 44 ? '#b09c76' : pocket && y >= 38 && y <= 41 ? (y === 38 ? '#968260' : '#a8936e') : '#c2ad86'; },
  };
  const SHOES = {
    ar_outlawboots:(top) => (top ? '#3a2e26' : '#1c1612'),
    ar_hillboots:(top) => (top ? '#a0703e' : '#6b4426'),
    ar_fishboots:(top) => (top ? '#c89a62' : '#9a6e3e'),
  };
  const legCache = new Map(), legBase = spriteCanvas;
  spriteCanvas = function(look, pose, mood, flash){
    const pants = look && PANTS[look.pants], shoes = look && SHOES[look.shoes], coat = look && look.top === 'ar_outlaw';
    if (!pants && !shoes && !coat) return legBase(look, pose, mood, flash);
    const key = JSON.stringify([look, pose, mood, !!flash]); let c = legCache.get(key); if (c) return c;
    const plain = { ...look }; if (pants) plain.pants = 'black'; if (shoes) plain.shoes = 'sneaker';
    const a = legBase(plain, pose, mood, flash), v = slotView(pose);
    const pxd = (cv) => cv.getContext('2d').getImageData(0, 0, SPR_W, SPR_H).data, A = pxd(a);
    const differ = (B) => (i) => A[i] !== B[i] || A[i + 1] !== B[i + 1] || A[i + 2] !== B[i + 2];
    const legs = differ(pxd(legBase({ ...plain, pants:plain.pants === 'khaki' ? 'black' : 'khaki' }, pose, mood, flash)));
    const feetBy = ['gold', 'runner', 'boots'].map(sh => differ(pxd(legBase({ ...plain, shoes:sh }, pose, mood, flash))));
    const feet = (i) => feetBy.some(f => f(i));
    const topRow = {}; for (let y = 0; y < SPR_H; y++) for (let x = 0; x < SPR_W; x++) { const i = (y * SPR_W + x) * 4; if (feet(i) && topRow[x] === undefined) topRow[x] = y; }
    c = document.createElement('canvas'); c.width = SPR_W; c.height = SPR_H; const g = c.getContext('2d'); g.drawImage(a, 0, 0);
    const img = g.getImageData(0, 0, SPR_W, SPR_H), D = img.data;
    const paint = (mask, colorAt) => {
      let ref = 0, n = 0; for (let i = 0; i < A.length; i += 4) if (mask(i)) { ref += A[i] + A[i + 1] + A[i + 2]; n++; }
      ref /= Math.max(1, n);
      for (let y = 0; y < SPR_H; y++) for (let x = 0; x < SPR_W; x++) { const i = (y * SPR_W + x) * 4; if (!mask(i)) continue;
        const col = colorAt(x, y); if (!col) continue;
        const sh = Math.max(0.55, Math.min(1.25, (A[i] + A[i + 1] + A[i + 2]) / ref));
        D[i] = Math.min(255, parseInt(col.slice(1, 3), 16) * sh); D[i + 1] = Math.min(255, parseInt(col.slice(3, 5), 16) * sh); D[i + 2] = Math.min(255, parseInt(col.slice(5, 7), 16) * sh); D[i + 3] = 255; }
    };
    const tail = (x, y) => coat && y <= 43 && (v === 'front' ? (x <= 12 || x >= 23) : v === 'side' ? x <= 15 : true);
    if (pants || coat) paint((i) => legs(i) && !feet(i), (x, y) => tail(x, y) ? tweed(x, y) : pants ? pants(x, y, v) : null);
    if (shoes) paint(feet, (x, y) => shoes(topRow[x] === y));
    if (coat) { const skin = differ(pxd(legBase({ ...plain, skin:plain.skin === 0 ? 3 : 0 }, pose, mood, flash))); paint((i) => skin(i) && Math.floor(i / 4 / SPR_W) >= 28, () => '#1a1a1e'); }
    g.putImageData(img, 0, 0);
    if (legCache.size > 300) legCache.clear(); legCache.set(key, c);
    return c;
  };
  Object.assign(SLOT_DRAW.HATS, {
    ar_outlawhat(g, pose){
      const v = slotView(pose), K = '#1d1d22', k = '#2b2b31';
      span(g, 0, 12, 23, O);
      for (let y = 1; y <= 5; y++) { span(g, y, 11, 24, O); span(g, y, 12, 23, y === 1 ? k : K); }
      span(g, 4, 12, 23, '#0b0b0e'); span(g, 5, 12, 23, '#0b0b0e');
      if (v === 'front') { px(g, 17, 1, O); px(g, 18, 1, O); }
      const a = v === 'side' ? 5 : 2, b = v === 'side' ? 34 : 33;
      span(g, 6, a, b, O); span(g, 7, a, b, k); span(g, 8, a + 1, b - 1, K); span(g, 9, a + 1, b - 1, O);
    },
    ar_camohat(g, pose){
      const v = slotView(pose);
      span(g, 0, 12, 23, O);
      for (let y = 1; y <= 5; y++) { span(g, y, 11, 24, O); for (let x = 12; x <= 23; x++) px(g, x, y, y === 4 ? '#3a2a1a' : camo(x, y)); }
      const a = v === 'side' ? 6 : 4, b = v === 'side' ? 32 : 31;
      span(g, 6, a, b, O); for (let x = a + 1; x < b; x++) px(g, x, 7, camo(x, 7)); px(g, a, 7, O); px(g, b, 7, O);
      span(g, 8, a + 3, b - 3, O); [a + 1, a + 2, b - 2, b - 1].forEach(x => px(g, x, 8, camo(x, 8))); [a + 1, a + 2, b - 2, b - 1].forEach(x => px(g, x, 9, O));
      if (v === 'back') return;
      const fx = v === 'side' ? 14 : 23;   // a white feather in the band
      [[0, 4, '#bdb8ae'], [1, 3, '#f1eee6'], [1, 2, '#f1eee6'], [2, 1, '#f1eee6'], [2, 0, '#f1eee6'], [3, -1, '#dcd8cf'], [2, 3, '#dcd8cf']].forEach(([dx, y, c]) => px(g, fx + dx, y + 1, c));
    },
    ar_fishcap(g, pose){
      const v = slotView(pose), C = '#bcae8a', c = '#cfc2a0', B = '#a89a76';
      span(g, 0, 12, 23, O);
      for (let y = 1; y <= 5; y++) { span(g, y, 11, 24, O); span(g, y, 12, 23, y === 1 ? c : C); }
      if (v === 'back') { span(g, 5, 15, 20, O); return; }
      if (v === 'side') { span(g, 6, 18, 31, O); span(g, 6, 19, 30, B); span(g, 7, 20, 31, O); }
      else { span(g, 6, 8, 27, O); span(g, 6, 9, 26, B); span(g, 7, 9, 26, O); span(g, 3, 16, 19, '#5e7a4a'); px(g, 17, 3, '#e8e0c8'); }
      // the shades
      if (v === 'side') { span(g, 13, 13, 20, O); for (let y = 13; y <= 15; y++) span(g, y, 21, 25, '#1c2228'); px(g, 22, 13, '#6a8aa0'); return; }
      span(g, 13, 8, 27, O);
      [11, 19].forEach(x0 => { for (let y = 13; y <= 15; y++) span(g, y, x0, x0 + 4, '#1c2228'); px(g, x0 + 1, 13, '#6a8aa0'); px(g, x0 + 2, 13, '#4a6478'); });
    },
  });
  const GUN = { K:O, M:'#8b8f97', m:'#5d6168', W:'#6b4326' };
  const banjo = (g, cx, cy, r, nx, ny, flat) => {
    line(g, cx, cy, nx, ny, O); line(g, cx + 1, cy, nx + 1, ny, O);
    line(g, cx, cy - 1, nx, ny - 1, (i, n) => i % 3 === 0 && i > r ? '#d8d0c0' : '#6e4628');
    art(g, nx - 1, ny - 3, ['.KKK', 'KHHK', 'KHHK', '.KK.'], { K:O, H:'#3a2616' }); px(g, nx - 2, ny - 2, '#c8ccd2'); px(g, nx + 3, ny - 1, '#c8ccd2');
    for (let y = -r - 1; y <= r + 1; y++) for (let x = -r - 1; x <= r + 1; x++) {
      const d = (x / (flat || 1)) ** 2 + y ** 2;
      if (d <= r * r) px(g, cx + x, cy + y, d > (r - 1.2) ** 2 ? '#9aa0a8' : '#efebe0'); else if (d <= (r + 1) ** 2) px(g, cx + x, cy + y, O);
    }
    if (!flat) { px(g, cx, cy + 1, '#7a5030'); px(g, cx + 1, cy + 1, '#7a5030'); }
  };
  const grass = (g, x0, y0, x1, y1) => { line(g, x0, y0, x1, y1, (i) => i % 2 ? '#6a8a32' : '#8fb04a'); px(g, x1 + 1, y1 - 1, '#d4c070'); px(g, x1 + 1, y1, '#c0aa58'); };
  Object.assign(SLOT_DRAW.EXTRAS, {
    ar_revolver(g, pose){
      const v = slotView(pose);
      if (v === 'side') { art(g, 17, 32, ['.KKKKKKKK', 'KMMMmmmmK', 'KWWKKKKK.', 'KWWK.....', '.KK......'], GUN); return; }
      art(g, 5, 35, ['.KKKKK', 'KMMMMK', 'KmMMmK', 'KMMMMK', '.KKmK.', '..KmK.', '..KmK.', '..KmK.', '..KmK.', '...K..'], GUN);
    },
    ar_banjo(g, pose){
      const v = slotView(pose);
      if (v === 'back') { line(g, 9, 27, 3, 15, O); line(g, 8, 27, 2, 15, '#6e4628'); art(g, 1, 12, ['KKK', 'KHK', 'KKK'], { K:O, H:'#3a2616' }); return; }
      if (v === 'side') { banjo(g, 22, 30, 4, 33, 24, 0.45); return; }
      banjo(g, 12, 30, 5, 31, 23);
    },
    ar_grass(g, pose){
      const v = slotView(pose);
      if (v === 'back') return;
      if (v === 'side') { grass(g, 25, 18, 33, 14); return; }
      grass(g, 19, 18, 29, 13);
    },
    ar_rod(g, pose){
      const v = slotView(pose), R = '#2a2a30';
      if (v === 'side') { line(g, 18, 33, 35, 4, R); line(g, 15, 37, 17, 34, '#c8a070'); art(g, 16, 36, ['KK', 'MK'], { K:O, M:'#a0a6ae' }); return; }
      line(g, 8, 33, 2, 1, R); line(g, 8, 36, 8, 39, '#c8a070'); art(g, 9, 36, ['KK', 'MK'], { K:O, M:'#a0a6ae' });
      g.fillStyle = 'rgba(240,240,240,0.7)'; g.fillRect(1, 2, 1, 8);
    },
  });

  // ---- earning them ----
  const courseOf = new Map();
  const lessonCourse = (id) => {
    if (!courseOf.size && typeof PRO_COURSES !== 'undefined') PRO_COURSES.forEach(c => c.units.forEach(u => (u.lessons || []).forEach(l => courseOf.set(l.id, c.id))));
    return courseOf.get(id);
  };
  const setIds = (key) => [...Object.values(AREA_SETS[key].wear), ...(AREA_SETS[key].more || [])];
  const outfitLook = (key) => { const s = AREA_SETS[key]; return { ...ME.look, ...s.wear, ...(s.more ? { extras:[s.wear.extra, ...s.more] } : {}) }; };
  const queue = [];
  let showing = false;
  const next = () => { if (showing || !queue.length) return; reveal(queue.shift()); };
  function reveal(key){
    const s = AREA_SETS[key]; showing = true;
    const w = document.createElement('div'); w.className = 'arf';
    w.innerHTML = `<div class="arf-card" role="dialog" aria-label="New outfit"><span class="arf-k">NEW OUTFIT</span><div class="arf-pic"></div>
      <div class="arf-name">${s.name}</div><div class="arf-note">You finished your first ${s.hood} lesson. It’s in your locker for good.</div>
      <button class="arf-go" type="button">WEAR IT</button><button class="arf-later" type="button">Later</button></div>`;
    const c = document.createElement('canvas'); c.width = 80; c.height = 116; w.querySelector('.arf-pic').appendChild(c);
    try { drawSprite(c, outfitLook(key), { crop:'full' }); } catch (e) {}
    const close = () => { w.remove(); showing = false; setTimeout(next, 400); };
    w.querySelector('.arf-later').onclick = close;
    w.querySelector('.arf-go').onclick = () => {
      Object.assign(ME.look, outfitLook(key)); if (!s.more) delete ME.look.extras; saveMe();
      try { applyMe(); refreshStreetRide(); } catch (e) {}
      try { showToast('Wearing: ' + s.name); } catch (e) {}
      close();
    };
    document.body.appendChild(w);
    requestAnimationFrame(() => w.classList.add('on'));
  }
  // Each street's card shows once per account (Alston 2026-12-16): the streets already shown are kept on the phone, and
  // a rep who owns a set already counts as shown. Pieces that went missing come back quietly.
  const shownKey = 'slab.areaFitsShown.' + ((typeof APP !== 'undefined' && APP && APP.me && APP.me.id) || 'demo');
  const shown = () => { try { const v = JSON.parse(localStorage.getItem(shownKey) || '[]'); return new Set(Array.isArray(v) ? v : []); } catch (e) { return new Set(); } };
  const markShown = (key) => { const s = shown(); if (s.has(key)) return; s.add(key); try { localStorage.setItem(shownKey, JSON.stringify([...s])); } catch (e) {} };
  const grant = (key, show) => {
    if (!ME || !ME.look) return;
    const have = new Set(ME.look.limited || []); let added = false;
    setIds(key).forEach(id => { if (!have.has(id)) { have.add(id); added = true; } });
    if (!added) { markShown(key); return; }
    ME.look.limited = [...have]; saveMe();
    if (show && !shown().has(key)) { markShown(key); queue.push(key); setTimeout(next, 1600); }
  };
  const baseComplete = completeLesson;
  completeLesson = function(subRef){
    const r = baseComplete.apply(this, arguments);
    try { const k = subRef && lessonCourse(subRef.id); if (AREA_SETS[k]) grant(k, true); } catch (e) {}
    return r;
  };
  // reps who finished one before this shipped get theirs on the next open
  setTimeout(() => { try { ((typeof APP !== 'undefined' && APP && APP.doneLessons) || []).forEach(id => { const k = lessonCourse(id); if (AREA_SETS[k]) grant(k, true); }); } catch (e) {} }, 4000);

  const st = document.createElement('style');
  st.textContent = `
  .arf{ position:fixed; inset:0; z-index:9000; display:grid; place-items:center; background:rgba(8,8,10,.72); opacity:0; transition:opacity .25s; }
  .arf.on{ opacity:1; }
  .arf-card{ width:min(300px, 84vw); padding:18px 18px 14px; background:#141416; border:2px solid #daae5d; border-radius:8px; box-shadow:4px 4px 0 #0b0b0d; text-align:center; color:#f3f2ee; transform:scale(.9); transition:transform .3s cubic-bezier(.2,1.4,.4,1); }
  .arf.on .arf-card{ transform:none; }
  .arf-k{ display:inline-block; padding:3px 8px; border-radius:4px; background:#daae5d; color:#141416; font:700 10px/1.2 'Courier Prime', monospace; letter-spacing:.14em; }
  .arf-pic{ display:grid; place-items:center; margin:12px auto 6px; width:120px; height:150px; border-radius:6px; background:radial-gradient(circle at 50% 60%, #2c2a24, #141416 70%); }
  .arf-pic canvas{ width:96px; height:139px; image-rendering:pixelated; }
  .arf-name{ font:800 22px/1.1 'Barlow', sans-serif; margin-bottom:4px; }
  .arf-note{ font:500 13px/1.35 'Barlow', sans-serif; color:#b8b3a7; margin:0 6px 14px; }
  .arf-go{ display:block; width:100%; padding:12px; border:2px solid #0b0b0d; border-radius:6px; background:#daae5d; color:#141416; font:800 14px/1 'Barlow', sans-serif; letter-spacing:.06em; cursor:pointer; }
  .arf-later{ margin-top:8px; padding:6px 10px; border:0; background:none; color:#8a867c; font:600 12.5px/1 'Barlow', sans-serif; cursor:pointer; }
  @media (prefers-reduced-motion: reduce){ .arf, .arf-card{ transition:none; } }`;
  document.head.appendChild(st);
  window.SO_AREA_FITS = { reveal, grant, AREA_SETS };
});

// ============ COMING SOON LESSONS ============
// A company's numbered course can be planned longer than its videos so far (features.plannedLessons: Ace has 20, with
// 8, 12 and 18-20 still being filmed, Alston 2026-12-15). The app adds a "Module 8 · Coming soon" stand-in in each
// missing spot (src/game/boot.ts, soon:true): it sits in its numbered place on the street, never opens, is stepped
// over on the path (finishing 7 unlocks 9), and is left out of progress and the summer pass-off. Adding the real
// "Module 8" video later takes the spot by itself.
if (APP && typeof categories !== 'undefined' && categories.some(c => c.subs.some(s => s.soon))) appSafe('coming soon lessons', () => {
  // the path steps over them: whatever was opened next, the first real lesson after it is the one up next
  const step = () => {
    const all = categories.flatMap(c => c.subs);
    all.forEach((s, i) => {
      if (!s.soon || s.status !== 'active') return;
      s.status = 'locked';
      const nx = all.slice(i + 1).find(x => !x.soon && x.status === 'locked');
      if (nx && !all.some(x => !x.soon && x.status === 'active')) nx.status = 'active';
    });
  };
  const baseComplete = completeLesson;
  completeLesson = function(subRef){ const r = baseComplete.apply(this, arguments); step(); renderCourse(); return r; };
  // progress counts the real lessons only
  const baseProgress = updateProgressUI;
  updateProgressUI = function(){
    const subs = categories.map(c => c.subs);
    categories.forEach(c => { c.subs = c.subs.filter(x => !x.soon); });
    try { return baseProgress.apply(this, arguments); } finally { categories.forEach((c, i) => { c.subs = subs[i]; }); }
  };
  // the summer pass-off doesn't wait on lessons that aren't out yet
  if (typeof smNeeds === 'function') {
    const baseNeeds = smNeeds;
    smNeeds = function(){ const n = baseNeeds.apply(this, arguments); n.lessons = n.lessons.filter(s => !s.soon); return n; };
  }
  // "Up next" after a lesson names the next real one
  const baseResult = showResult;
  showResult = function(){
    const r = baseResult.apply(this, arguments);
    const nx = document.querySelector('#lv-body .lv-next b');
    if (nx) { const all = categories.flatMap(c => c.subs), i = all.indexOf(lesson.ref), n = all.slice(i + 1).find(s => !s.soon); if (n) nx.textContent = n.title; else nx.parentElement.remove(); }
    return r;
  };
  // a tap on a stand-in says so
  const baseTap = onHouseTap;
  onHouseTap = function(s){
    if (s && s.ref && s.ref.soon) {
      if (street.busy) return;
      closePopups();
      showToast((s.ref.title.split(' · ')[0] || 'This lesson') + ' is coming soon', 'ph-hourglass-medium');
      haptic('tap');
      return;
    }
    return baseTap.apply(this, arguments);
  };
  step();
});

// ---- Full screen for lesson and Vault videos ----
// Drive's own pop-out button leaves the app, and its player is small inside a phone-wide box. This adds a
// Full screen button that turns the playing video sideways to fill the phone. Only CSS changes, so the
// video keeps playing where it was.
if (APP) appSafe('video full screen', () => {
  const css = document.createElement('style');
  css.textContent = `
    .vfs-btn{ display:inline-flex; align-items:center; gap:6px; margin:10px 0 0; padding:8px 14px; border-radius:999px; border:1px solid rgba(255,255,255,.14); background:rgba(255,255,255,.06); color:#EDEAE2; font:600 13px/1 'Barlow', sans-serif; }
    .vfs-btn i{ font-size:16px; }
    .app-vid-top .vfs-btn{ margin:0; }
    .lv-deck{ width:100%; margin:12px 0 0; background:rgba(255,255,255,.08); color:#EDEAE2; border:1px solid rgba(255,255,255,.14); }
    .vfs-on{ position:fixed !important; z-index:300; left:50%; top:50%; width:100vh; height:100vw; width:100dvh; transform:translate(-50%,-50%) rotate(90deg); aspect-ratio:auto !important; border-radius:0 !important; border:0 !important; margin:0 !important; background:#000; display:block !important; }
    .vfs-on iframe:not([src*="drive.google.com"]){ position:absolute !important; top:0; bottom:0; left:env(safe-area-inset-top, 0px); width:calc(100% - env(safe-area-inset-top, 0px) - env(safe-area-inset-bottom, 0px)) !important; height:100% !important; aspect-ratio:auto !important; }
    .vfs-x{ position:absolute; z-index:2; top:12px; left:calc(env(safe-area-inset-top, 0px) + 12px); width:40px; height:40px; border-radius:50%; border:0; background:rgba(237,234,226,.92); color:#0b0b0d; font-size:20px; display:grid; place-items:center; }`;
  document.head.appendChild(css);

  // Drive's player crops the video in a phone-narrow frame, and in a frame under about 500px tall its controls
  // break apart: the scroll bar jumps to the top and the pause button hangs off the bottom. So it is laid out
  // at least FRAME_W x FRAME_H and shrunk to fit. In a lesson that leaves a black band above and below a 16:9
  // video: the top one is cut off and the bottom one holds the controls, clear of the picture.
  const FRAME_W = 640, FRAME_H = 600;
  const BAND = (FRAME_H - FRAME_W * 9 / 16) / 2;
  const WIDE = 1.7;   // narrower than about 16:9, the video fills the top band too, so nothing is cut
  const isDrive = (frame) => /drive\.google\.com\/file/.test(frame.src);
  const shape = (frame) => {   // the video's shape, from its Drive thumbnail
    const id = (frame.src.match(/\/file\/d\/([\w-]+)/) || [])[1]; if (!id || frame.dataset.shape) return;
    frame.dataset.shape = 'wide';
    const img = new Image();
    img.onload = () => { if (img.naturalWidth / img.naturalHeight < WIDE) { frame.dataset.shape = 'tall'; fit(frame); } };
    img.src = `https://drive.google.com/thumbnail?id=${id}&sz=w320`;
  };
  const fit = (frame) => {
    if (!frame.isConnected || !isDrive(frame)) return;
    shape(frame);
    const box = frame.parentElement;
    const place = (left, top, w, h, k) => { frame.style.cssText = `position:absolute;left:${left};top:${top}px;width:${w};height:${h}px;aspect-ratio:auto;border:0;transform:scale(${k});transform-origin:0 0;`; };
    if (box.classList.contains('vfs-on')) {
      const k = Math.min(1, box.clientHeight / FRAME_H);
      place('env(safe-area-inset-top, 0px)', 0, `calc((100% - env(safe-area-inset-top, 0px) - env(safe-area-inset-bottom, 0px)) / ${k})`, box.clientHeight / k, k);
      return;
    }
    if (box.classList.contains('lv-real')) {
      const cut = frame.dataset.shape === 'tall' ? 0 : BAND;
      box.style.aspectRatio = `${FRAME_W} / ${FRAME_H - cut}`;
      const W = box.clientWidth; if (!W) return;
      const k = W / FRAME_W;
      place('0', -cut * k, FRAME_W + 'px', FRAME_H, k);
      return;
    }
    // the Vault player: the whole space under its title bar
    box.style.position = 'relative';
    const W = box.clientWidth, H = box.clientHeight; if (!W || !H) return;
    const k = Math.min(1, W / FRAME_W, H / FRAME_H);
    place('0', 0, W / k + 'px', H / k, k);
  };
  const fitAll = () => document.querySelectorAll('.lv-real iframe, .app-vid-box iframe').forEach(fit);
  addEventListener('resize', fitAll);

  const exit = (host) => {
    host.classList.remove('vfs-on');
    const f = host.querySelector('iframe'); if (f) fit(f);
    const x = host.querySelector('.vfs-x'); if (x) x.remove();
  };
  const enter = (host) => {
    if (!host.querySelector('iframe')) return;
    host.classList.add('vfs-on');
    fit(host.querySelector('iframe'));
    const x = document.createElement('button');
    x.type = 'button'; x.className = 'vfs-x'; x.setAttribute('aria-label', 'Exit full screen');
    x.innerHTML = '<i class="ph ph-x" aria-hidden="true"></i>';
    x.onclick = (e) => { e.stopPropagation(); exit(host); };
    host.appendChild(x);
  };
  const button = (host) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'vfs-btn';
    b.innerHTML = '<i class="ph ph-monitor-play" aria-hidden="true"></i>Full screen';
    b.onclick = () => enter(host);
    return b;
  };
  // Add the button once a video frame lands in a lesson or Vault player
  const add = (frame) => {
    fit(frame); requestAnimationFrame(() => fit(frame)); setTimeout(() => fit(frame), 400);
    const lessonBox = frame.closest('.lv-real');
    if (lessonBox) {
      const next = lessonBox.nextElementSibling;
      if (!(next && next.classList.contains('vfs-btn'))) lessonBox.after(button(lessonBox));
      return;
    }
    const vaultBox = frame.closest('.app-vid-box');
    if (vaultBox) {
      const top = vaultBox.parentElement && vaultBox.parentElement.querySelector('.app-vid-top');
      if (top && !top.querySelector('.vfs-btn')) top.insertBefore(button(vaultBox), top.querySelector('.app-vid-x'));
    }
  };
  new MutationObserver((list) => {
    for (const m of list) for (const n of m.addedNodes) {
      if (n.nodeType !== 1) continue;
      if (n.tagName === 'IFRAME') add(n);
      else if (n.querySelectorAll) n.querySelectorAll('iframe').forEach(add);
    }
  }).observe(document.body, { childList: true, subtree: true });
});
