// ============ VISITS: A SOLO REP TRIES A TOP REP'S APP ============
// The course ads (tools/game/solo.js) send a Solo rep to see a top rep's own version of the app; for now that is
// Zak Kornfeld's. The visit lasts this session (sessionStorage 'slab.visit'). It runs before anything reads the
// config, and turns the Solo rep's config into the top rep's: his skin, neon sign, street, coach and "coming soon"
// placeholders, the same as his own company (slabtech sql/zak-app-config.sql). Leaving clears it and reloads.
// While the page reloads into the visit, a sky-blue cover hides it until the plane scene picks back up.
const ZK_COACH_SHEET = 'data:image/webp;base64,__ZAK_COACH_WEBP__';
const VISIT = (() => { try {
  const v = JSON.parse(sessionStorage.getItem('slab.visit') || 'null'), A = window.SLAB_APP;
  if (!v || v.to !== 'zak' || !A || !A.me || !A.me.solo) return null;
  A.me = Object.assign({}, A.me, { solo:false, companyName:'Zak Kornfeld' });
  A.features = Object.assign({}, A.features, { placeholders:true, companyLessons:true, library:true, vaultUnlockXp:0, chatUnlockXp:0 });
  A.brand = Object.assign({}, A.brand, { cobrand:'SLAB x ZAK', accent:'#FF7A1A', logoUrl:'https://www.slabtraining.com/brands/zak/logo.png',
    background:'#120F0C', light:false, ink:'#F4E9D4', skin:'zak', tabs:{},
    coach:{ name:'Zak', fullName:'Zak Kornfeld', sprite:ZK_COACH_SHEET, vaultTag:'2x Golden Door Winner', vaultFirst:true },
    streetSign:{ street:'Kornfeld St', cross:'Slab Ave' }, gear:{ name:'Zak', letters:'ZK', primary:'#FF7A1A', dark:'#1B1713' } });
  A.labOpen = false; A.lessons = [];
  if (v.stage === 'arrive') {
    document.documentElement.classList.add('visit-cover');
    const st = document.createElement('style');
    st.textContent = 'html.visit-cover::after{ content:""; position:fixed; inset:0; z-index:2147483647; background:linear-gradient(#3f7fc2, #8fbfe8 58%, #dcebf8); }';
    document.head.appendChild(st);
  }
  return v;
} catch (e) { return null; } })();

// ---- the look since sign-in ----
// The app builds the page's start data once per sign-in, the rep's look with it. A reload inside that session (the
// Zak ad, Back to my app) brought back the look from sign-in and lost what was earned or changed since; the next save
// wrote that older look over the newer one, and a finished street handed its outfit out again (Alston 2026-12-16).
// Every save also keeps the look in sessionStorage, which lasts as long as this page session; a reload starts from it.
(() => { try {
  const A = window.SLAB_APP; if (!A || !A.me || !A.me.id) return;
  const kept = JSON.parse(sessionStorage.getItem('slab.look.' + A.me.id) || 'null');
  if (kept && typeof kept === 'object' && !Array.isArray(kept)) A.me.look = Object.assign({}, A.me.look || {}, kept);
} catch (e) {} })();

// ---- progress since sign-in ----
// The same goes for finished lessons, beaten bosses and XP: APP.doneLessons, APP.bossWins and APP.me.xp are read
// from the server once per sign-in. A reload inside that session (the Zak ad after a lesson, Back to my app) put a
// lesson passed a minute ago back to not passed, though the server had it (Zach, Free, Sales Basics 1, 2026-12-20).
// bridge.js keeps what the server confirmed since sign-in in sessionStorage; a reload adds it back here.
// XP only counts while the start data is the same one it was saved against (a fresh sign-in brings newer numbers).
(() => { try {
  const A = window.SLAB_APP; if (!A || !A.me || !A.me.id) return;
  window.__slabBootXp = A.me.xp;
  const kept = JSON.parse(sessionStorage.getItem('slab.progress.' + A.me.id) || 'null');
  if (!kept || typeof kept !== 'object') return;
  const add = (list, more) => { const out = Array.isArray(list) ? list.slice() : []; (Array.isArray(more) ? more : []).forEach(x => { if (typeof x === 'string' && !out.includes(x)) out.push(x); }); return out; };
  A.doneLessons = add(A.doneLessons, kept.lessons);
  A.bossWins = add(A.bossWins, kept.bosses);
  if (typeof kept.xp === 'number' && kept.bootXp === A.me.xp) A.me.xp = kept.xp;
} catch (e) {} })();
