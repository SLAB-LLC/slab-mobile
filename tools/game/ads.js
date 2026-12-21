// ============ ADS FOR FREE REPS, AND WHAT PRO HANDS OUT ============
// Free reps see ads; Pro reps and company reps never do. The ads are SLAB's own and sponsor spots, managed on
// the website at /ads (slabtech sql/pro-perks-and-ads-migration.sql) and loaded at start-up as APP.ads.
//   - a card on the leaderboard and in the Vault
//   - an ad break before a Vault day starts (at most one every 8 minutes; skippable after 5 seconds)
//   - a 15-second ad a rep chooses to watch for +1 coach question or +1 Slots spin (the server caps both)
// Pro reps get their perks when the app opens: 2 streak freezes a month, and a daily spin for solo Pro.

const ADS = (APP && Array.isArray(APP.ads)) ? APP.ads : [];
// with nothing running on the website, Free reps still get SLAB's own Pro ad
const AD_FALLBACK = { id:null, sponsor:null, title:'Go Pro', body:'No ads, the full Vault, Car Mode and as many coach questions as you want.', cta:'Try Pro free', url:'pro', image:null, weight:1 };
const adsOn = () => !!APP && !!PLAN && !planIsPro();
const AD_BREAK_GAP = 8 * 60 * 1000, AD_SKIP_AFTER = 5, AD_REWARD_SECONDS = 15;
let adLastId = null, adLastBreak = 0;
const adCounted = {};

// where: the spot asking (board, reel, lesson, quiz, break, reward). An ad with placements set on /ads
// only shows in those spots; with none set it shows anywhere. A spot no ad wants gets SLAB's Pro ad.
const adFits = (a, where) => !where || !Array.isArray(a.placements) || !a.placements.length || a.placements.includes(where);
function adPick(where){
  const fit = ADS.filter(a => adFits(a, where));
  const pool = fit.length > 1 ? fit.filter(a => a.id !== adLastId) : fit.length ? fit : [AD_FALLBACK];
  let r = Math.random() * pool.reduce((s, a) => s + (a.weight || 1), 0), pick = pool[0];
  for (const a of pool) { r -= (a.weight || 1); if (r <= 0) { pick = a; break; } }
  adLastId = pick.id;
  return pick;
}
// a view counts once a minute per ad, however often the screen redraws
function adView(ad){
  if (!ad.id) return;
  const now = Date.now(); if (adCounted[ad.id] && now - adCounted[ad.id] < 60000) return;
  adCounted[ad.id] = now; appSend('adSeen', { id: ad.id });
}
function adTap(ad){
  haptic('tap');
  if (ad.id) appSend('adSeen', { id: ad.id, click:true });
  if (ad.url === 'pro') openGoPro('Pro has no ads.');
  else if (ad.url) appSend('adOpen', { url: ad.url });
}
const adWho = (ad) => ad.sponsor ? esc(ad.sponsor) : 'SLAB';
// the sponsor's first letter in a coin; SLAB's own ads get the wordmark
const adCoin = (ad) => `<span class="ad-coin${ad.sponsor ? '' : ' slab'}" aria-hidden="true">${ad.sponsor ? esc(String(ad.sponsor).trim().charAt(0).toUpperCase()) : 'S'}</span>`;
// a sponsor's own color (ad.accent, a #rrggbb hex) re-tints its card and ad break; SLAB's ads keep the orange
function adStyle(ad){
  const m = /^#?([0-9a-f]{6})$/i.exec(String(ad.accent || '').trim()); if (!m) return '';
  const n = parseInt(m[1], 16), c = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  const mix = (t) => c.map(v => Math.round(v + (255 - v) * t));
  const hex = (a) => '#' + a.map(v => v.toString(16).padStart(2, '0')).join('');
  const lum = (0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]) / 255;
  return ` style="--ad-hot:#${m[1]};--ad-hot2:${hex(mix(.35))};--ad-rgb:${c.join(',')};--ad-rgb2:${mix(.35).join(',')};--ad-top:${hex(mix(.18))};--ad-soft:${hex(mix(.55))};--ad-on:${lum > .55 ? '#0b0b0d' : '#fff'}"`;
}
const adArrow = '<svg class="ad-arr" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h9M8.5 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
// a ring that fills over opts.seconds (stroke-dashoffset 100 -> 0 on a pathLength-100 circle)
const adRing = (cls) => `<svg class="${cls}" viewBox="0 0 40 40" aria-hidden="true"><circle class="t" cx="20" cy="20" r="17" pathLength="100"/><circle class="f" cx="20" cy="20" r="17" pathLength="100"/></svg>`;

document.head.insertAdjacentHTML('beforeend', `<style>
  :root{ --ad-hot:#F4711E; --ad-hot2:#ffb25e; --ad-ink:#0b0b0d; --ad-rgb:244,113,30; --ad-rgb2:255,178,94; --ad-top:#f68b47; --ad-soft:#fabf9a; --ad-on:#0b0b0d; }
  /* ---- the card: a little billboard ---- */
  .ad-card{ position:relative; isolation:isolate; display:block; width:100%; margin:16px 0; padding:0 0 14px; border-radius:18px; background:linear-gradient(180deg, #151517, #0f0f11); color:#f2f0e9; text-align:left; overflow:hidden; box-shadow:0 12px 32px rgba(0,0,0,.38); }
  .ad-card::before{ content:''; position:absolute; inset:0; z-index:3; border-radius:inherit; padding:1px; pointer-events:none;
    background:linear-gradient(140deg, rgba(var(--ad-rgb),.9), rgba(var(--ad-rgb),.12) 35%, rgba(255,255,255,.07) 65%, rgba(var(--ad-rgb2),.6));
    -webkit-mask:linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite:xor; mask-composite:exclude; }
  .ad-card .k{ display:flex; align-items:center; gap:8px; padding:11px 12px 10px 14px; }
  .ad-tag{ flex:none; padding:3px 6px 2px; border-radius:5px; background:var(--ad-hot); color:var(--ad-on); font:700 9.5px/1.1 'Barlow', sans-serif; letter-spacing:.14em; }
  .ad-coin{ flex:none; display:grid; place-items:center; width:22px; height:22px; border-radius:50%; background:#26262a; color:#fff; border:1px solid rgba(255,255,255,.16); font:700 11px/1 'Barlow Condensed', sans-serif; }
  .ad-coin.slab{ background:var(--ad-ink); color:var(--ad-hot); border-color:rgba(var(--ad-rgb),.6); }
  .ad-who{ flex:1; min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font:700 12.5px/1.2 'Barlow', sans-serif; color:#f2f0e9; }
  .ad-off{ flex:none; display:flex; align-items:center; gap:4px; border:1px solid rgba(255,255,255,.14); border-radius:999px; padding:6px 10px; background:rgba(255,255,255,.04); color:rgba(255,255,255,.7); font:700 10.5px/1 'Barlow', sans-serif; letter-spacing:.06em; cursor:pointer; }
  .ad-off .ph{ font-size:11px; color:var(--ad-hot); }
  .ad-hero{ position:relative; display:flex; align-items:flex-end; min-height:132px; margin:0 12px; padding:14px; border-radius:13px; overflow:hidden;
    background:radial-gradient(120% 95% at 88% 0%, rgba(var(--ad-rgb),.6), transparent 58%), radial-gradient(80% 70% at 0% 100%, rgba(var(--ad-rgb2),.18), transparent 60%), repeating-linear-gradient(135deg, rgba(255,255,255,.035) 0 9px, transparent 9px 18px), #1a120c; }
  .ad-hero img{ position:absolute; inset:0; width:100%; height:100%; object-fit:cover; }
  /* a card with a picture: the whole picture, whatever its shape, with the headline under it (never over the art) */
  .ad-hero.img{ display:block; min-height:0; padding:0; border-radius:0; background:none; }
  .ad-hero.img::before{ display:none; }
  .ad-hero.img img{ position:static; display:block; width:auto; height:auto; max-width:100%; max-height:min(420px, 56vh); margin:0 auto; border-radius:13px; object-fit:contain; }
  .ad-hero.img h3{ max-width:none; margin:12px 2px 0; text-shadow:none; }
  .ad-hero::before{ content:''; position:absolute; top:0; bottom:0; left:-60%; width:45%; z-index:2; pointer-events:none; background:linear-gradient(100deg, transparent, rgba(255,255,255,.16), transparent); transform:skewX(-18deg); animation:adShine 5.5s ease-in-out infinite; }
  .ad-hero h3{ position:relative; z-index:1; margin:0; max-width:92%; font:700 27px/0.98 'Barlow Condensed', sans-serif; letter-spacing:.005em; text-transform:uppercase; color:#fff; text-shadow:0 2px 14px rgba(0,0,0,.45); }
  .ad-hero.pro{ background:radial-gradient(90% 120% at 100% 0%, #ffd29a, transparent 55%), linear-gradient(135deg, #F4711E, #ff9a3d); }
  .ad-hero.pro h3{ color:var(--ad-ink); text-shadow:none; }
  .ad-hero.pro .ad-crown{ position:absolute; right:-6px; top:-10px; font-size:118px; color:rgba(11,11,13,.13); transform:rotate(14deg); }
  .ad-card p.ad-body{ margin:11px 14px 0; font:400 13.5px/1.42 'Barlow', sans-serif; color:rgba(242,240,233,.72); }
  .ad-card .go, .ad-foot .go, .ad-cta{ position:relative; overflow:hidden; display:flex; align-items:center; justify-content:center; gap:8px; border:0; cursor:pointer; background:linear-gradient(180deg, var(--ad-top), var(--ad-hot)); color:var(--ad-on); font:700 15px/1 'Barlow', sans-serif; box-shadow:0 6px 18px rgba(var(--ad-rgb),.28), inset 0 1px 0 rgba(255,255,255,.35); }
  .ad-card .go{ width:calc(100% - 28px); margin:12px 14px 0; border-radius:12px; padding:13px 14px; }
  .ad-card .go::after, .ad-foot .go.ready::after, .ad-cta::after{ content:''; position:absolute; top:0; bottom:0; left:-70%; width:50%; background:linear-gradient(100deg, transparent, rgba(255,255,255,.45), transparent); transform:skewX(-20deg); animation:adShine 3.6s ease-in-out infinite 1.2s; }
  .ad-arr{ width:15px; height:15px; flex:none; }
  .ad-card .go:active, .ad-foot .go:active, .ad-cta:active, .ad-opt:active{ transform:scale(.98); }
  @keyframes adShine{ 0%,55%{ left:-70%; } 85%,100%{ left:130%; } }

  /* ---- the strip ---- */
  .ad-strip{ position:relative; display:flex; align-items:stretch; margin:0 0 14px; border-radius:14px; background:linear-gradient(90deg, rgba(var(--ad-rgb),.16), rgba(255,255,255,.03) 70%); box-shadow:inset 0 0 0 1px rgba(var(--ad-rgb),.45); overflow:hidden; transition:height .3s ease, margin .3s ease, opacity .25s ease; }
  .ad-strip.gone{ height:0 !important; margin:0; opacity:0; }
  .ad-strip-go{ flex:1; min-width:0; display:flex; align-items:center; gap:10px; padding:8px 4px 8px 8px; border:0; background:none; color:#f2f0e9; text-align:left; cursor:pointer; }
  .ad-strip .th{ flex:none; width:58px; height:40px; border-radius:9px; overflow:hidden; background:#000; }
  .ad-strip .th img{ width:100%; height:100%; object-fit:cover; display:block; }
  .ad-strip .th.none{ display:grid; place-items:center; background:rgba(var(--ad-rgb),.18); }
  .ad-strip .th.none .ph-fill{ font-size:20px; color:var(--ad-hot); }
  .ad-strip .tx{ flex:1; min-width:0; }
  .ad-strip small{ display:block; font:700 9.5px/1.2 'Barlow', sans-serif; letter-spacing:.14em; text-transform:uppercase; color:var(--ad-soft); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  .ad-strip b{ display:-webkit-box; -webkit-box-orient:vertical; -webkit-line-clamp:2; margin-top:2px; font:700 14px/1.2 'Barlow', sans-serif; overflow:hidden; }
  .ad-strip .cta{ flex:none; display:grid; place-items:center; width:32px; height:32px; border-radius:50%; background:var(--ad-hot); color:var(--ad-on); }
  .ad-strip-x{ flex:none; width:40px; border:0; background:none; color:rgba(255,255,255,.55); cursor:pointer; display:grid; place-items:center; }
  .ad-strip-x .ph{ font-size:15px; }

  /* ---- the leaderboard's rotating bar ---- */
  .ad-rail{ position:relative; margin:0 0 16px; }
  .ad-track{ display:flex; align-items:stretch; overflow-x:auto; scroll-snap-type:x mandatory; scrollbar-width:none; padding-bottom:6px; overscroll-behavior-x:contain; }
  .ad-track::-webkit-scrollbar{ display:none; }
  .ad-slide{ position:relative; flex:0 0 100%; scroll-snap-align:start; scroll-snap-stop:always; display:flex; min-height:118px; }
  .ad-slide.td .td-strip{ margin:0; height:100%; }
  .ad-slide.ad{ border-radius:16px; overflow:hidden; box-shadow:inset 0 0 0 1px rgba(var(--ad-rgb),.6), 0 5px 0 rgba(0,0,0,.45); }
  .ad-sl-go{ position:relative; flex:1; display:flex; flex-direction:column; justify-content:flex-end; align-items:flex-start; gap:4px; padding:12px 14px; border:0; color:#fff; text-align:left; cursor:pointer; overflow:hidden;
    background:radial-gradient(120% 95% at 88% 0%, rgba(var(--ad-rgb),.6), transparent 58%), repeating-linear-gradient(135deg, rgba(255,255,255,.035) 0 9px, transparent 9px 18px), #16110d; }
  .ad-sl-go img{ position:absolute; inset:0; width:100%; height:100%; object-fit:cover; }
  .ad-sl-go.img::after{ content:''; position:absolute; inset:0; background:linear-gradient(0deg, rgba(0,0,0,.88), rgba(0,0,0,.2) 70%, rgba(0,0,0,.05)); }
  .ad-sl-go.pro{ background:radial-gradient(90% 120% at 100% 0%, #ffd29a, transparent 55%), linear-gradient(135deg, #F4711E, #ff9a3d); color:var(--ad-ink); }
  .ad-sl-go .ad-crown{ position:absolute; right:30px; top:-12px; font-size:96px; color:rgba(11,11,13,.13); transform:rotate(14deg); }
  .ad-sl-go > *:not(img){ position:relative; z-index:1; }
  .ad-sl-go .tag{ position:absolute; top:10px; left:12px; padding:3px 7px 2px; border-radius:5px; background:rgba(0,0,0,.55); color:var(--ad-soft); font:700 9.5px/1.2 'Barlow', sans-serif; letter-spacing:.14em; text-transform:uppercase; max-width:70%; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  .ad-sl-go.pro .tag{ background:rgba(11,11,13,.16); color:var(--ad-ink); }
  .ad-sl-go b{ display:-webkit-box; -webkit-box-orient:vertical; -webkit-line-clamp:2; overflow:hidden; max-width:92%; font:700 22px/1 'Barlow Condensed', sans-serif; text-transform:uppercase; text-shadow:0 2px 12px rgba(0,0,0,.4); }
  .ad-sl-go.pro b{ text-shadow:none; }
  .ad-sl-go .cta{ display:inline-flex; align-items:center; gap:6px; margin-top:4px; padding:7px 11px; border-radius:999px; background:var(--ad-hot); color:var(--ad-on); font:700 12px/1 'Barlow', sans-serif; }
  .ad-sl-go.pro .cta{ background:var(--ad-ink); color:#F4711E; }
  .ad-sl-go .cta .ad-arr{ width:12px; height:12px; }
  .ad-slide .ad-strip-x{ position:absolute; top:6px; right:6px; z-index:2; width:30px; height:30px; border-radius:50%; background:rgba(0,0,0,.5); color:#fff; }
  .ad-dots{ display:flex; justify-content:center; gap:6px; margin-top:4px; }
  .ad-dots i{ width:6px; height:6px; border-radius:3px; background:rgba(255,255,255,.2); transition:width .25s, background .25s; }
  .ad-dots i.on{ width:16px; background:#F4711E; }

  /* ---- the ad after the last free reel ---- */
  .vx-card.ad-reel{ isolation:isolate; display:flex; background:#07070a; color:#fff; }
  .ad-reel .ad-bg{ position:absolute; inset:-60px; }
  .ad-reel::after{ content:''; position:absolute; inset:0; z-index:-1; pointer-events:none; background:radial-gradient(120% 80% at 50% 50%, transparent 50%, rgba(0,0,0,.6)); }
  .ar-in{ position:relative; z-index:1; flex:1; display:flex; flex-direction:column; justify-content:center; align-items:center; gap:12px; padding:calc(150px + env(safe-area-inset-top)) 22px calc(90px + env(safe-area-inset-bottom)); text-align:center; }
  .ar-top{ display:flex; align-items:center; gap:8px; }
  /* the picture is the flex item itself: it shrinks to the room left, keeps its shape and is never cropped */
  .ar-pic{ display:block; flex:0 1 auto; width:auto; height:auto; max-width:100%; min-height:96px; object-fit:contain; border-radius:16px; box-shadow:0 20px 50px rgba(0,0,0,.6), 0 0 0 1px rgba(255,255,255,.1); }
  @media (max-height:700px){ .ar-in{ gap:8px; } .ad-reel .ar-pic ~ h2{ font-size:28px; } .ar-pic ~ .ar-end span{ display:none; } }
  .ar-in > *:not(.ar-pic), .ad-mid > *:not(.pic){ flex-shrink:0; }
  .ar-crown{ font-size:56px; color:var(--ad-hot); filter:drop-shadow(0 6px 20px rgba(var(--ad-rgb),.55)); }
  .ad-reel h2{ margin:0; font:700 36px/0.95 'Barlow Condensed', sans-serif; text-transform:uppercase; text-wrap:balance; text-shadow:0 4px 30px rgba(var(--ad-rgb),.35); }
  .ad-reel p{ margin:0; max-width:320px; font:400 15.5px/1.45 'Barlow', sans-serif; color:rgba(255,255,255,.78); }
  .ar-go{ position:relative; overflow:hidden; display:flex; align-items:center; justify-content:center; gap:8px; width:100%; max-width:340px; border:0; border-radius:14px; padding:16px 12px; background:linear-gradient(180deg, var(--ad-top), var(--ad-hot)); color:var(--ad-on); font:700 16px/1 'Barlow', sans-serif; box-shadow:0 6px 18px rgba(var(--ad-rgb),.28); cursor:pointer; }
  .ar-end{ display:grid; justify-items:center; gap:4px; margin-top:8px; padding-top:14px; border-top:1px solid rgba(255,255,255,.12); width:100%; max-width:340px; }
  .ar-end b{ font:700 13px/1.2 'Barlow', sans-serif; letter-spacing:.12em; text-transform:uppercase; color:#F4711E; }
  .ar-end span{ font:400 13px/1.4 'Barlow', sans-serif; color:rgba(255,255,255,.6); }
  .ar-end button{ display:inline-flex; align-items:center; gap:6px; margin-top:6px; border:1px solid rgba(244,113,30,.6); border-radius:999px; padding:8px 14px; background:none; color:#fff; font:700 13px/1 'Barlow', sans-serif; cursor:pointer; }
  .ar-end button .ph-fill{ font-size:14px; color:#F4711E; }

  /* ---- the full-screen ad ---- */
  .ad-full{ position:absolute; inset:0; z-index:90; isolation:isolate; display:flex; flex-direction:column; overflow:hidden; background:#07070a; color:#fff; opacity:0; transform:scale(1.03); transition:opacity .25s ease, transform .4s cubic-bezier(.2,.8,.2,1); }
  .ad-full.show{ opacity:1; transform:none; }
  .ad-bg{ position:absolute; inset:-60px; z-index:-2; background:radial-gradient(55% 40% at 20% 18%, rgba(var(--ad-rgb),.42), transparent 70%), radial-gradient(50% 38% at 85% 78%, rgba(var(--ad-rgb2),.22), transparent 70%), #07070a; animation:adDrift 9s ease-in-out infinite alternate; }
  .ad-bg.img{ background-size:cover; background-position:center; filter:blur(30px) brightness(.42) saturate(1.35); animation:none; }
  .ad-full::after{ content:''; position:absolute; inset:0; z-index:-1; pointer-events:none; background:repeating-linear-gradient(0deg, rgba(255,255,255,.028) 0 1px, transparent 1px 3px), radial-gradient(120% 80% at 50% 50%, transparent 55%, rgba(0,0,0,.55)); }
  @keyframes adDrift{ from{ transform:translate3d(-14px,-10px,0) scale(1); } to{ transform:translate3d(16px,14px,0) scale(1.08); } }
  .ad-top{ display:flex; align-items:center; justify-content:space-between; gap:12px; padding:calc(14px + env(safe-area-inset-top)) 16px 12px; }
  .ad-top .who{ display:flex; align-items:center; gap:8px; min-width:0; font:700 12.5px/1.2 'Barlow', sans-serif; color:rgba(255,255,255,.86); }
  .ad-top .who span:last-child{ overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
  .ad-skip{ flex:none; display:flex; align-items:center; gap:8px; min-height:38px; border:1px solid rgba(255,255,255,.24); border-radius:999px; padding:4px 6px 4px 14px; background:rgba(0,0,0,.45); -webkit-backdrop-filter:blur(8px); backdrop-filter:blur(8px); color:#fff; font:700 12.5px/1 'Barlow', sans-serif; letter-spacing:.04em; font-variant-numeric:tabular-nums; cursor:pointer; }
  .ad-skip:disabled{ cursor:default; color:rgba(255,255,255,.75); }
  .ad-skip .n{ position:relative; display:grid; place-items:center; width:28px; height:28px; font:700 12px/1 'Barlow', sans-serif; }
  .ad-skip .n svg{ position:absolute; inset:0; width:100%; height:100%; }
  .ad-skip.open{ padding:4px 14px; background:#fff; color:var(--ad-ink); border-color:#fff; animation:adPop .35s cubic-bezier(.2,1.6,.4,1); }
  .ad-skip.x{ padding:0; width:38px; justify-content:center; }
  .ad-skip.x .ph{ font-size:17px; color:#fff; }
  .ad-ring .t, .ad-ring2 .t{ fill:none; stroke:rgba(255,255,255,.16); stroke-width:3.5; }
  .ad-ring .f, .ad-ring2 .f{ fill:none; stroke:var(--ad-hot); stroke-width:3.5; stroke-linecap:round; stroke-dasharray:100; stroke-dashoffset:100; transform:rotate(-90deg); transform-origin:center; transition:stroke-dashoffset 1s linear; }
  .ad-bar{ height:3px; margin:0 16px; border-radius:2px; overflow:hidden; background:rgba(255,255,255,.1); }
  .ad-bar i{ display:block; height:100%; width:0; border-radius:2px; background:linear-gradient(90deg, var(--ad-hot), var(--ad-hot2)); box-shadow:0 0 12px rgba(var(--ad-rgb),.8); transition:width 1s linear; }
  .ad-mid{ flex:1; display:flex; flex-direction:column; justify-content:center; align-items:center; gap:14px; padding:18px 24px; text-align:center; min-height:0; }
  /* any shape of picture shows whole: it takes the room the text and buttons leave, and is never cropped */
  .ad-mid .pic{ display:block; flex:0 1 auto; width:auto; height:auto; max-width:100%; min-height:96px; object-fit:contain; border-radius:18px; box-shadow:0 22px 60px rgba(0,0,0,.6), 0 0 0 1px rgba(255,255,255,.1); animation:adFloat 6s ease-in-out infinite; }
  .ad-mid.img{ gap:12px; padding:14px 20px; }
  .ad-mid.img h2{ font-size:34px; }
  .ad-mid .eyebrow{ display:inline-flex; align-items:center; gap:6px; padding:5px 10px 4px; border-radius:999px; border:1px solid rgba(var(--ad-rgb),.5); background:rgba(var(--ad-rgb),.12); color:var(--ad-soft); font:700 10.5px/1 'Barlow', sans-serif; letter-spacing:.16em; text-transform:uppercase; }
  .ad-mid h2{ margin:0; font:700 46px/0.95 'Barlow Condensed', sans-serif; letter-spacing:.005em; text-transform:uppercase; text-wrap:balance; text-shadow:0 4px 30px rgba(var(--ad-rgb),.35); animation:adRise .5s cubic-bezier(.2,.8,.2,1) both .08s; }
  .ad-mid p{ margin:0; max-width:320px; font:400 16px/1.45 'Barlow', sans-serif; color:rgba(255,255,255,.78); animation:adRise .5s cubic-bezier(.2,.8,.2,1) both .16s; }
  .ad-mid.pro h2{ color:var(--ad-hot); }
  .ad-mid .crown{ font-size:54px; color:var(--ad-hot); filter:drop-shadow(0 6px 20px rgba(var(--ad-rgb),.55)); animation:adFloat 4s ease-in-out infinite; }
  @keyframes adFloat{ 0%,100%{ transform:translateY(0); } 50%{ transform:translateY(-6px); } }
  @keyframes adRise{ from{ opacity:0; transform:translateY(12px); } to{ opacity:1; transform:none; } }
  @keyframes adPop{ 0%{ transform:scale(.85); } 100%{ transform:scale(1); } }
  .ad-foot{ display:grid; gap:10px; padding:0 18px calc(20px + env(safe-area-inset-bottom)); }
  .ad-foot .go{ border-radius:14px; padding:17px 12px; font-size:16px; }
  .ad-foot .go:disabled{ background:rgba(255,255,255,.08); color:rgba(255,255,255,.55); box-shadow:inset 0 0 0 1px rgba(255,255,255,.1); cursor:default; }
  .ad-foot .alt{ display:flex; align-items:center; justify-content:center; gap:8px; border:1px solid rgba(255,255,255,.2); border-radius:14px; padding:14px 12px; background:rgba(255,255,255,.04); color:#fff; font:700 14.5px/1 'Barlow', sans-serif; cursor:pointer; }
  .ad-foot .no{ display:flex; align-items:center; justify-content:center; gap:6px; border:0; background:none; padding:8px; color:rgba(255,255,255,.62); font:600 13px/1.2 'Barlow', sans-serif; cursor:pointer; }
  .ad-foot .no .ph-fill{ font-size:14px; color:var(--ad-hot); }
  .ad-foot .err{ min-height:16px; margin:0; font-size:13px; color:#ff8a7a; text-align:center; }
  .ad-next{ display:flex; align-items:center; gap:10px; padding:11px 12px; border-radius:14px; background:rgba(255,255,255,.05); border:1px solid rgba(255,255,255,.1); text-align:left; }
  .ad-next .pl{ flex:none; display:grid; place-items:center; width:34px; height:34px; border-radius:50%; background:#fff; }
  .ad-next .pl .ph-fill{ font-size:15px; color:var(--ad-ink); margin-left:2px; }
  .ad-next small{ display:block; font:700 9.5px/1.2 'Barlow', sans-serif; letter-spacing:.16em; text-transform:uppercase; color:rgba(255,255,255,.5); }
  .ad-next b{ display:block; margin-top:2px; font:700 14px/1.2 'Barlow', sans-serif; color:#fff; }
  /* the reward: a loot tile that fills, then pops */
  .ad-loot{ position:relative; display:flex; align-items:center; gap:14px; padding:12px 16px 12px 12px; border-radius:16px; background:linear-gradient(180deg, rgba(255,255,255,.07), rgba(255,255,255,.03)); border:1px solid rgba(255,255,255,.12); text-align:left; transition:border-color .3s, box-shadow .3s, background .3s; }
  .ad-loot .orb{ position:relative; flex:none; display:grid; place-items:center; width:58px; height:58px; }
  .ad-loot .orb svg{ position:absolute; inset:0; width:100%; height:100%; }
  .ad-loot .orb .ph-fill{ font-size:24px; color:rgba(255,255,255,.55); transition:color .3s, transform .3s; }
  .ad-loot small{ display:block; font:700 10px/1.2 'Barlow', sans-serif; letter-spacing:.16em; text-transform:uppercase; color:rgba(255,255,255,.55); }
  .ad-loot b{ display:block; margin-top:3px; font:700 26px/1 'Barlow Condensed', sans-serif; letter-spacing:.02em; text-transform:uppercase; }
  .ad-loot .sec{ margin-left:auto; font:700 22px/1 'Barlow Condensed', sans-serif; font-variant-numeric:tabular-nums; color:rgba(255,255,255,.5); }
  .ad-loot.ready{ border-color:rgba(var(--ad-rgb),.85); background:linear-gradient(180deg, rgba(var(--ad-rgb),.22), rgba(var(--ad-rgb),.08)); box-shadow:0 0 0 4px rgba(var(--ad-rgb),.12), 0 10px 30px rgba(var(--ad-rgb),.25); animation:adLoot .55s cubic-bezier(.2,1.6,.4,1); }
  .ad-loot.ready .orb .ph-fill{ color:var(--ad-hot); transform:scale(1.15); }
  .ad-loot.ready small{ color:var(--ad-soft); }
  .ad-loot.ready .sec{ color:var(--ad-hot); }
  @keyframes adLoot{ 0%{ transform:scale(.94); } 60%{ transform:scale(1.04); } 100%{ transform:scale(1); } }
  .ad-burst{ position:absolute; left:41px; top:50%; width:6px; height:6px; margin:-3px; border-radius:50%; background:var(--ad-hot2); pointer-events:none; animation:adBurst .7s ease-out forwards; }
  @keyframes adBurst{ from{ transform:translate(0,0) scale(1); opacity:1; } to{ transform:translate(var(--x),var(--y)) scale(.3); opacity:0; } }

  /* ---- Slots: watch for a spin ---- */
  .ad-spin{ display:flex; align-items:center; justify-content:center; gap:10px; width:100%; margin:12px 0 0; border:2px solid #FF6C00; border-radius:6px; padding:10px 10px 10px 12px; background:#0b0b0d; color:#FF6C00; font:700 13px/1 'Courier Prime', monospace; letter-spacing:.08em; box-shadow:3px 3px 0 #FF6C00; cursor:pointer; }
  .ad-spin:active{ transform:translate(2px,2px); box-shadow:1px 1px 0 #FF6C00; }
  .ad-spin .ph-fill{ font-size:14px; color:#FF6C00; }
  .ad-spin em{ font-style:normal; padding:5px 7px 4px; border-radius:3px; background:#FF6C00; color:#0b0b0d; }
  .ad-spin:disabled{ opacity:.5; }

  /* ---- the coach is out of questions ---- */
  .ad-offer{ display:grid; gap:10px; margin-top:8px; }
  .ad-opt{ display:flex; align-items:center; gap:12px; width:100%; border:1px solid var(--border, #2b2a27); border-radius:16px; padding:13px 14px; background:var(--surface-2, #1f1f22); color:var(--text, #f2f0e9); text-align:left; cursor:pointer; }
  .ad-opt .ic{ flex:none; display:grid; place-items:center; width:42px; height:42px; border-radius:12px; background:rgba(255,255,255,.07); }
  .ad-opt .ic .ph-fill{ font-size:20px; color:var(--text, #fff); }
  .ad-opt .tx{ flex:1; min-width:0; }
  .ad-opt b{ display:block; font:700 15.5px/1.2 'Barlow', sans-serif; }
  .ad-opt small{ display:block; margin-top:3px; font:400 12.5px/1.3 'Barlow', sans-serif; color:var(--text-dim, #a39d90); }
  .ad-pips{ flex:none; display:flex; gap:4px; }
  .ad-pips i{ width:8px; height:8px; border-radius:50%; background:rgba(255,255,255,.16); }
  .ad-pips i.on{ background:var(--ad-hot); box-shadow:0 0 8px rgba(var(--ad-rgb),.6); }
  .ad-opt.pro{ border:0; background:linear-gradient(135deg, #F4711E, #ff9a3d); color:var(--ad-ink); box-shadow:0 10px 26px rgba(var(--ad-rgb),.3); }
  .ad-opt.pro .ic{ background:rgba(11,11,13,.14); }
  .ad-opt.pro .ic .ph-fill, .ad-opt.pro .ad-arr{ color:var(--ad-ink); }
  .ad-opt.pro small{ color:rgba(11,11,13,.72); }

  @media (prefers-reduced-motion: reduce){
    .ad-full{ transition:none; transform:none; } .ad-bar i, .ad-ring .f, .ad-ring2 .f{ transition:none; }
    .ad-hero::before, .ad-card .go::after, .ad-foot .go.ready::after, .ad-cta::after, .ad-bg, .ad-mid .pic, .ad-mid .crown, .ad-mid h2, .ad-mid p, .ad-loot.ready, .ad-skip.open, .ad-burst{ animation:none; }
  }
</style>`);

// ---- the card ----
function adCardHTML(ad, where){
  const pro = ad.url === 'pro';
  return `<div class="ad-card" data-ad-where="${where}"${adStyle(ad)}><div class="k"><span class="ad-tag">${ad.sponsor ? 'SPONSORED' : 'AD'}</span>${adCoin(ad)}<span class="ad-who">${adWho(ad)}</span><button class="ad-off" type="button" data-ad-off>Remove ads <i class="ph ph-x" aria-hidden="true"></i></button></div>
    <div class="ad-hero${ad.image ? ' img' : ''}${pro && !ad.image ? ' pro' : ''}">${ad.image ? `<img src="${esc(ad.image)}" alt="" loading="lazy">` : ''}${pro && !ad.image ? '<i class="ph-fill ph-crown-simple ad-crown" aria-hidden="true"></i>' : ''}<h3>${esc(ad.title)}</h3></div>
    ${ad.body ? `<p class="ad-body">${esc(ad.body)}</p>` : ''}
    ${ad.url ? `<button class="go" type="button" data-ad-go>${esc(ad.cta)}${adArrow}</button>` : ''}</div>`;
}
// a slim strip with an X, for spots where a full card is too much (top of the leaderboard)
function adStripHTML(ad, where){
  return `<div class="ad-strip" data-ad-where="${where}"${adStyle(ad)} role="group" aria-label="Ad">
    <button class="ad-strip-go" type="button" data-ad-go>${ad.image ? `<span class="th"><img src="${esc(ad.image)}" alt="" loading="lazy"></span>` : `<span class="th none">${ad.url === 'pro' ? '<i class="ph-fill ph-crown-simple" aria-hidden="true"></i>' : adCoin(ad)}</span>`}
      <span class="tx"><small>${ad.sponsor ? 'Sponsored · ' + adWho(ad) : 'Ad · SLAB'}</small><b>${esc(ad.title)}</b></span>
      ${ad.url ? `<span class="cta" aria-label="${esc(ad.cta)}">${adArrow}</span>` : ''}</button>
    <button class="ad-strip-x" type="button" data-ad-x aria-label="Hide this ad for today"><i class="ph ph-x" aria-hidden="true"></i></button></div>`;
}
const adToday = () => new Date().toLocaleDateString('en-CA');
const adHidden = (where) => { try { return localStorage.getItem('slab.adHidden.' + where) === adToday(); } catch (e) { return false; } };

// Puts an ad in a spot. host + position are insertAdjacentElement's ('beforeend', 'afterend', ...).
// opts.strip: the slim strip with an X (hidden for the rest of the day once closed) instead of the card.
// Other screens call this for their own spots, e.g. adMount(el, 'lesson', 'beforeend').
const adSlots = {};   // where -> the ad showing there; it changes every 45 seconds, not on every redraw
function adMount(host, where, position, opts){
  opts = opts || {};
  document.querySelectorAll(`[data-ad-where="${where}"]`).forEach(n => n.remove());
  if (!host || !adsOn() || (opts.strip && adHidden(where))) return null;
  let slot = adSlots[where];
  if (!slot || Date.now() - slot.at > 45000) slot = adSlots[where] = { ad: adPick(where), at: Date.now() };
  const ad = slot.ad, t = document.createElement('template');
  t.innerHTML = (opts.strip ? adStripHTML(ad, where) : adCardHTML(ad, where)).trim();
  const card = t.content.firstElementChild;
  host.insertAdjacentElement(position, card);
  const go = card.querySelector('[data-ad-go]'); if (go) go.onclick = (e) => { e.stopPropagation(); if (ad.url) adTap(ad); };
  const off = card.querySelector('[data-ad-off]'); if (off) off.onclick = (e) => { e.stopPropagation(); haptic('tap'); openGoPro('Pro has no ads.'); };
  const x = card.querySelector('[data-ad-x]'); if (x) x.onclick = (e) => {
    e.stopPropagation(); haptic('tap');
    try { localStorage.setItem('slab.adHidden.' + where, adToday()); } catch (er) {}
    card.style.height = card.offsetHeight + 'px'; requestAnimationFrame(() => card.classList.add('gone'));
    setTimeout(() => card.remove(), 320);
  };
  adView(ad);
  return card;
}
// ---- the leaderboard's rotating bar: Throwdown Thursday and the ads take turns at the top ----
// (Duncan, 2026-12-14: no card under the list; one bar at the top that rotates.) tools/game/throwdown.js
// hands its box over with adRailTD(); ads come from ADS. Closing an ad hides the ads for the day; the
// Throwdown box stays. Pro reps see only the Throwdown box, so nothing rotates.
const AD_RAIL_EVERY = 6000;
const adRail = { td:null, tdTap:null, ads:null, i:0, touched:0, key:'' };
function adRailAds(){
  if (!adsOn() || adHidden('board')) return [];
  if (!adRail.ads) {   // a fixed order for the session, heavier ads first-ish
    const fit = ADS.filter(a => adFits(a, 'board'));
    const list = (fit.length ? fit : [AD_FALLBACK]).slice().sort((a, b) => Math.random() * (b.weight || 1) - Math.random() * (a.weight || 1));
    adRail.ads = list.slice(0, 3);
  }
  return adRail.ads;
}
function adSlideHTML(ad, k){
  const pro = ad.url === 'pro';
  return `<div class="ad-slide ad" data-k="${k}"${adStyle(ad)}><button class="ad-sl-go${ad.image ? ' img' : ''}${pro && !ad.image ? ' pro' : ''}" type="button" data-ad-go>
    ${ad.image ? `<img src="${esc(ad.image)}" alt="" loading="lazy">` : ''}${pro && !ad.image ? '<i class="ph-fill ph-crown-simple ad-crown" aria-hidden="true"></i>' : ''}
    <span class="tag">${ad.sponsor ? 'Sponsored · ' + adWho(ad) : 'Ad · SLAB'}</span><b>${esc(ad.title)}</b>${ad.url ? `<span class="cta">${esc(ad.cta)}${adArrow}</span>` : ''}</button>
    <button class="ad-strip-x" type="button" data-ad-x aria-label="Hide ads here for today"><i class="ph ph-x" aria-hidden="true"></i></button></div>`;
}
function adRailRender(){
  const head = document.querySelector('#page-leaderboard .page-head'); if (!head) return;
  const ads = adRailAds(), key = (adRail.td ? 'td|' : '') + ads.map(a => a.id || 'pro').join('|');
  let rail = $('ad-rail');
  if (!adRail.td && !ads.length) { if (rail) rail.remove(); adRail.key = ''; return; }
  if (!rail || key !== adRail.key) {
    if (rail) rail.remove();
    adRail.key = key; adRail.i = 0;
    const n = (adRail.td ? 1 : 0) + ads.length;
    head.insertAdjacentHTML('afterend', `<div class="ad-rail${n > 1 ? ' multi' : ''}" id="ad-rail"><div class="ad-track" id="ad-track">${adRail.td ? '<div class="ad-slide td" data-k="0" id="ad-slide-td"></div>' : ''}${ads.map((a, k) => adSlideHTML(a, k + (adRail.td ? 1 : 0))).join('')}</div>${n > 1 ? `<div class="ad-dots" aria-hidden="true">${Array.from({ length:n }, (_, k) => `<i${k ? '' : ' class="on"'}></i>`).join('')}</div>` : ''}</div>`);
    rail = $('ad-rail');
    const track = $('ad-track');
    rail.querySelectorAll('.ad-slide.ad').forEach(sl => {
      const ad = ads[+sl.dataset.k - (adRail.td ? 1 : 0)];
      sl.querySelector('[data-ad-go]').onclick = (e) => { e.stopPropagation(); if (ad.url) adTap(ad); };
      sl.querySelector('[data-ad-x]').onclick = (e) => {
        e.stopPropagation(); haptic('tap');
        try { localStorage.setItem('slab.adHidden.board', adToday()); } catch (er) {}
        adRailRender();
      };
    });
    const mark = () => {
      const k = Math.round(track.scrollLeft / Math.max(1, track.clientWidth)); if (k === adRail.i && rail.dataset.seen) return;
      adRail.i = k; rail.dataset.seen = '1';
      rail.querySelectorAll('.ad-dots i').forEach((d, x) => d.classList.toggle('on', x === k));
      const sl = track.children[k]; if (sl && sl.classList.contains('ad')) adView(ads[k - (adRail.td ? 1 : 0)]);
    };
    track.addEventListener('scroll', () => { clearTimeout(mark.t); mark.t = setTimeout(mark, 120); }, { passive:true });
    ['touchstart', 'pointerdown'].forEach(ev => track.addEventListener(ev, () => { adRail.touched = Date.now(); }, { passive:true }));
    setTimeout(mark, 200);
  }
  const td = $('ad-slide-td');
  if (td && adRail.td) {
    td.innerHTML = adRail.td;
    const b = $('td-strip'); if (b && adRail.tdTap) b.addEventListener('click', adRail.tdTap);
  }
}
// Throwdown Thursday's box goes in the bar (html '' or null: no box)
function adRailTD(html, onTap){ adRail.td = html || null; adRail.tdTap = onTap || null; adRailRender(); }
setInterval(() => {
  const rail = $('ad-rail'), track = $('ad-track');
  if (!rail || !track || !rail.classList.contains('multi') || document.hidden || !rail.offsetParent || Date.now() - adRail.touched < 9000) return;
  if ($('td-strip') && $('td-strip').classList.contains('deny')) return;
  const n = track.children.length, k = (adRail.i + 1) % n;
  track.scrollTo({ left: k * track.clientWidth, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}, AD_RAIL_EVERY);
const adBaseBoard = renderLeaderboard;
renderLeaderboard = function(changed){
  adBaseBoard(changed);
  adRailRender();
};
// ---- the end of the reels: Free reps scroll a short feed (only the free days' clips), so an ad closes it out ----
// (Duncan, 2026-12-17: no card in the Vault's Days tab; an ad after the last reel instead.)
function adReelHTML(ad){
  const pro = ad.url === 'pro';
  return `<section class="vx-card ad-reel" id="ad-reel"${adStyle(ad)}>
    <div class="ad-bg${ad.image ? ' img' : ''}"${ad.image ? ` style="background-image:url('${esc(ad.image)}')"` : ''}></div>
    <div class="ar-in">
      <div class="ar-top"><span class="ad-tag">${ad.sponsor ? 'SPONSORED' : 'AD'}</span>${adCoin(ad)}<span class="ad-who">${adWho(ad)}</span></div>
      ${ad.image ? `<img class="ar-pic" src="${esc(ad.image)}" alt="">` : pro ? '<i class="ph-fill ph-crown-simple ar-crown" aria-hidden="true"></i>' : ''}
      <h2>${esc(ad.title)}</h2>${ad.body ? `<p>${esc(ad.body)}</p>` : ''}
      ${ad.url ? `<button class="ar-go" type="button" data-ad-go>${esc(ad.cta)}${adArrow}</button>` : ''}
      <div class="ar-end"><b>That’s every free reel</b><span>Pro opens every day in the Vault, with every reel cut from them.</span>${pro ? '' : '<button type="button" data-ad-pro><i class="ph-fill ph-crown-simple" aria-hidden="true"></i>See Pro</button>'}</div>
    </div></section>`;
}
let adReelIO = null;
function adReelMount(){
  const feed = $('vx-feed'); if (!feed) return;
  const old = $('ad-reel'); if (old) old.remove();
  if (adReelIO) { adReelIO.disconnect(); adReelIO = null; }
  if (!adsOn() || !feed.querySelector('.vx-card[data-q]')) return;
  const ad = adPick('reel'), t = document.createElement('template');
  t.innerHTML = adReelHTML(ad).trim();
  const card = t.content.firstElementChild;
  const none = feed.querySelector('.vx-none'); if (none) feed.insertBefore(card, none); else feed.appendChild(card);
  const go = card.querySelector('[data-ad-go]'); if (go) go.onclick = (e) => { e.stopPropagation(); adTap(ad); };
  const pro = card.querySelector('[data-ad-pro]'); if (pro) pro.onclick = (e) => { e.stopPropagation(); haptic('tap'); openGoPro('Pro opens every reel.'); };
  // the reel before it keeps playing unless we stop it; count the view once it's on screen
  adReelIO = new IntersectionObserver((es) => es.forEach(e => { if (e.isIntersecting && e.intersectionRatio > .6) {
    if (typeof vxReelStop === 'function') vxReelStop();
    if (typeof vxActive !== 'undefined') vxActive = -1;
    document.querySelectorAll('#vx-feed .vx-card.playing').forEach(el => el.classList.remove('playing'));
    adView(ad);
  } }), { root:feed, threshold:[.6] });
  adReelIO.observe(card);
}
const adBaseFeed = vxRenderFeed;
vxRenderFeed = function(first, keepFrom){
  adBaseFeed(first, keepFrom);
  adReelMount();
};

// ---- the full-screen ad: a break before the Vault, or one a rep chose to watch for a reward ----
// opts.seconds: how long before the button works; opts.reward: the label of what watching earns (can't be skipped)
// opts.loot / opts.icon: what the reward tile shows (e.g. '+1 spin', 'ph-star'); opts.next: what plays after a break
function adBreak(opts){
  return new Promise((resolve) => {
    const ad = adPick(opts.reward ? 'reward' : 'break'), secs = opts.seconds, pro = ad.url === 'pro';
    const el = document.createElement('div');
    el.className = 'ad-full'; el.id = 'ad-full'; const tint = /style="([^"]*)"/.exec(adStyle(ad)); if (tint) el.style.cssText = tint[1]; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Advertisement');
    const art = ad.image ? `<img class="pic" src="${esc(ad.image)}" alt="">` : pro ? '<i class="ph-fill ph-crown-simple crown" aria-hidden="true"></i>' : '';
    el.innerHTML = `<div class="ad-bg${ad.image ? ' img' : ''}"${ad.image ? ` style="background-image:url('${esc(ad.image)}')"` : ''}></div>
      <div class="ad-top"><span class="who">${adCoin(ad)}<span>${ad.sponsor ? 'Sponsored · ' + adWho(ad) : 'Ad · SLAB'}</span></span>${opts.reward
        ? `<button class="ad-skip x" id="ad-cancel" type="button" aria-label="Cancel, no reward"><i class="ph ph-x" aria-hidden="true"></i></button>`
        : `<button class="ad-skip" id="ad-skip" type="button" disabled aria-label="Skip in ${secs} seconds"><span class="l">Skip in</span><span class="n">${adRing('ad-ring')}<span id="ad-n">${secs}</span></span></button>`}</div>
      <div class="ad-bar"><i id="ad-bar"></i></div>
      <div class="ad-mid${pro ? ' pro' : ''}${ad.image ? ' img' : ''}">${art}<span class="eyebrow">${ad.sponsor ? 'Presented by ' + adWho(ad) : 'From SLAB'}</span><h2>${esc(ad.title)}</h2>${ad.body ? `<p>${esc(ad.body)}</p>` : ''}</div>
      <div class="ad-foot">${opts.reward
        ? `<div class="ad-loot" id="ad-loot"><span class="orb">${adRing('ad-ring2')}<i class="ph-fill ${opts.icon || 'ph-star'}" aria-hidden="true"></i></span><span><small id="ad-loot-k">Watch to earn</small><b>${esc(opts.loot || opts.reward)}</b></span><span class="sec" id="ad-sec">${secs}s</span></div>
           <button class="go" id="ad-claim" type="button" disabled>Keep watching</button>
           ${ad.url ? `<button class="alt" id="ad-go" type="button">${esc(ad.cta)}${adArrow}</button>` : ''}<p class="err" id="ad-err" role="alert"></p>`
        : `${opts.next ? `<div class="ad-next"><span class="pl"><i class="ph-fill ph-play" aria-hidden="true"></i></span><span><small>Up next</small><b>${esc(opts.next)}</b></span></div>` : ''}
           ${ad.url ? `<button class="go" id="ad-go" type="button">${esc(ad.cta)}${adArrow}</button>` : ''}
           <button class="no" id="ad-off" type="button"><i class="ph-fill ph-crown-simple" aria-hidden="true"></i>Pro has no ads</button>`}</div>`;
    $('phone').appendChild(el);
    const ring = el.querySelector('.ad-ring .f, .ad-ring2 .f');
    requestAnimationFrame(() => requestAnimationFrame(() => {
      el.classList.add('show');
      el.querySelector('#ad-bar').style.transitionDuration = secs + 's'; el.querySelector('#ad-bar').style.width = '100%';
      if (ring) { ring.style.transitionDuration = secs + 's'; ring.style.strokeDashoffset = '0'; }
    }));
    adView(ad);
    let left = secs, done = false;
    const finish = (result) => { if (done) return; done = true; clearInterval(timer); el.classList.remove('show'); setTimeout(() => el.remove(), 260); resolve(result); };
    const ready = () => {
      const loot = el.querySelector('#ad-loot'), c = el.querySelector('#ad-claim');
      loot.classList.add('ready'); el.querySelector('#ad-loot-k').textContent = 'Unlocked'; el.querySelector('#ad-sec').textContent = '';
      c.textContent = opts.reward; c.disabled = false; c.classList.add('ready');
      if (!window.matchMedia || !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        for (let k = 0; k < 12; k++) { const d = document.createElement('i'); d.className = 'ad-burst'; const a = k / 12 * Math.PI * 2, r = 34 + (k % 3) * 10; d.style.setProperty('--x', Math.cos(a) * r + 'px'); d.style.setProperty('--y', Math.sin(a) * r + 'px'); loot.appendChild(d); setTimeout(() => d.remove(), 800); }
      }
      haptic('tap');
    };
    const timer = setInterval(() => {
      left--;
      if (opts.reward) {
        if (left > 0) el.querySelector('#ad-sec').textContent = left + 's'; else { clearInterval(timer); ready(); }
      } else {
        const s = el.querySelector('#ad-skip');
        if (left > 0) { el.querySelector('#ad-n').textContent = left; s.setAttribute('aria-label', `Skip in ${left} seconds`); }
        else { s.innerHTML = 'Skip ad' + adArrow; s.disabled = false; s.classList.add('open'); s.setAttribute('aria-label', 'Skip ad'); clearInterval(timer); }
      }
    }, 1000);
    const go = el.querySelector('#ad-go'); if (go) go.onclick = () => adTap(ad);
    if (opts.reward) {
      el.querySelector('#ad-cancel').onclick = () => { haptic('tap'); finish(false); };
      el.querySelector('#ad-claim').onclick = () => {
        const c = el.querySelector('#ad-claim'); c.disabled = true; haptic('tap');
        Promise.resolve(opts.claim()).then(() => finish(true)).catch(e => { c.disabled = false; el.querySelector('#ad-err').textContent = (e && e.message) || 'Something went wrong. Try again.';
          // a refusal that won't change (the day's cap): let them out
          c.textContent = 'Close'; c.classList.remove('ready'); c.onclick = () => finish(false); });
      };
    } else {
      el.querySelector('#ad-skip').onclick = () => { haptic('tap'); finish(true); };
      el.querySelector('#ad-off').onclick = () => { haptic('tap'); finish(false); openGoPro('Pro has no ads.'); };
    }
  });
}

// an ad break before a Vault day starts (a day a Free rep can't open goes to the Go Pro sheet instead)
const adBaseOpenDay = vxOpenDay;
vxOpenDay = function(rid, n, t){
  const free = typeof proDayOpen !== 'function' || proDayOpen(rid);
  if (!adsOn() || !free || $('ad-full') || Date.now() - adLastBreak < AD_BREAK_GAP) return adBaseOpenDay(rid, n, t);
  adLastBreak = Date.now();
  let next = null; try { const r = typeof vxRep === 'function' && vxRep(rid), who = r && (r.name ? r : (VX.people || []).find(p => p.id === r.who)); const day = r && r.days && r.days[0]; next = who && who.name ? `${String(who.name).split(' ')[0]}’s day${day && day.date ? ' · ' + day.date : ''}` : null; } catch (e) {}
  adBreak({ seconds: AD_SKIP_AFTER, next }).then(play => { if (play) adBaseOpenDay(rid, n, t); });
};

// ---- watch an ad for a reward ----
function adReward(kind){
  const label = kind === 'spin' ? 'Take my spin' : 'Take my question';
  return adBreak({ seconds: AD_REWARD_SECONDS, reward: label, loot: kind === 'spin' ? '+1 spin' : '+1 question', icon: kind === 'spin' ? 'ph-star' : 'ph-chats-circle', claim: () => appCall('adReward', { kind }) }).then(ok => {
    if (!ok) return false;
    haptic('success');
    if (kind === 'spin') { showToast('+1 spin', 'ph-star'); if (typeof slotRefresh === 'function') slotRefresh(true); }
    else showToast('1 more question. Ask away.', 'ph-chats-circle');
    return true;
  });
}

// the coach ran out of questions for today: offer an ad for one more
function adCoachOffer(adsLeft){
  if ($('ad-wrap') || $('pl-wrap')) return;
  const wrap = document.createElement('div');
  wrap.className = 'ss-wrap'; wrap.id = 'ad-wrap';
  wrap.innerHTML = `<div class="ss-backdrop" data-close></div><div class="streak-sheet" role="dialog" aria-modal="true"><div class="ss-grab" aria-hidden="true"></div>
    <h2>${chadOn() ? 'Chad’s done for today' : 'That’s today’s question'}</h2>
    <p class="ss-sub">The free plan gets ${chadOn() ? 'three questions with Chad' : 'one coach question'} a day. ${adsLeft > 0 ? 'Watch a quick ad for one more, or go Pro and ask as much as you want.' : 'You’ve used today’s ad bonuses too. Pro reps ask as much as they want.'}</p>
    <div class="ad-offer">${adsLeft > 0 ? `<button class="ad-opt" id="ad-c-watch" type="button"><span class="ic"><i class="ph-fill ph-play" aria-hidden="true"></i></span><span class="tx"><b>Watch a 15-second ad</b><small>+1 question · ${adsLeft} left today</small></span><span class="ad-pips" aria-hidden="true">${Array.from({ length: Math.max(3, adsLeft) }, (_, k) => `<i${k < adsLeft ? ' class="on"' : ''}></i>`).join('')}</span></button>` : ''}
      <button class="ad-opt pro" id="ad-c-pro" type="button"><span class="ic"><i class="ph-fill ph-crown-simple" aria-hidden="true"></i></span><span class="tx"><b>Try Pro free</b><small>Ask as much as you want. No ads.</small></span>${adArrow}</button></div></div>`;
  $('phone').appendChild(wrap);
  requestAnimationFrame(() => wrap.classList.add('show'));
  const close = () => { wrap.classList.remove('show'); setTimeout(() => wrap.remove(), 320); };
  wrap.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', close));
  const w = wrap.querySelector('#ad-c-watch'); if (w) w.onclick = () => { haptic('tap'); close(); adReward('coach'); };
  wrap.querySelector('#ad-c-pro').onclick = () => { haptic('tap'); close(); setTimeout(() => openGoPro(chadOn() ? 'Pro reps get Marshall, with no daily limit.' : 'Pro reps ask the coach as much as they want.'), 340); };
}
const adBaseCoach = appCoachReply;
appCoachReply = function(text){
  return adBaseCoach(text).then(res => {
    if (res && res.limited && adsOn()) setTimeout(() => adCoachOffer(Number(res.adsLeft) || 0), 1200);
    return res;
  });
};

// SLAB Slots: a Free rep can watch an ad for a spin
const adBaseSlots = slotRender;
slotRender = function(){
  adBaseSlots();
  const note = $('sl-trade-note'); if (!note) return;
  let b = $('ad-spin');
  if (!adsOn()) { if (b) b.remove(); return; }
  if (!b) {
    note.insertAdjacentHTML('afterend', '<button class="ad-spin" id="ad-spin" type="button"><i class="ph-fill ph-play" aria-hidden="true"></i>WATCH AN AD <em>+1 SPIN</em></button>');
    b = $('ad-spin');
    b.onclick = () => { if (SLOT.busy) return; haptic('tap'); adReward('spin'); };
  }
  b.disabled = !!SLOT.busy;
};

// ---- Pro perks: handed out when the app opens, and again when it comes back after a while ----
let proPerksAt = 0;
function proPerks(){
  if (!APP || !PLAN || PLAN.plan !== 'pro' || Date.now() - proPerksAt < 30 * 60 * 1000) return;
  proPerksAt = Date.now();
  appCall('proPerks').then(list => {
    if (!Array.isArray(list) || !list.length) return;
    list.forEach((g, i) => setTimeout(() => showToast(String(g.label || 'Pro perk'), g.kind === 'spin' ? 'ph-star' : 'ph-crown-simple'), i * 2800));
    if (typeof slotRefresh === 'function') slotRefresh(true);
  }).catch(() => {});
}
if (APP) {
  setTimeout(proPerks, 4000);
  const adBaseForeground = window.__planForeground;
  window.__planForeground = () => { if (adBaseForeground) adBaseForeground(); proPerks(); };
}
