// ============ SOLO: THE BLITZ CALENDAR (TOP OF THE LIBRARY) ============
// Alston 2026-12-14: Solo reps get a calendar of upcoming blitzes at the top of the Library. Companies buy spots on it
// (SLAB sells them; Duncan owns billing and where the rows come from). The Library tab opens for Solo reps now, and
// for them the calendar is the whole page (the Book Library and the company shelf are company things).
//
// Where the rows come from, in order: APP.blitzes (the app config, once the backend sends it), then window.SLAB_BLITZES.
// With neither, a few made-up SAMPLE blitzes fill it, marked SAMPLE in the header, so the UI can be seen and tested.
// One row:
//   { id, company, color:'#hex', logoUrl?, city, state, start:'YYYY-MM-DD', end:'YYYY-MM-DD',
//     industry?, spots?, pay?, housing?:bool, featured?:bool, blurb?, url? }
// featured: the company bought the top spot. Featured blitzes list first and get a gold edge.
// "I'm interested" calls window.SLAB_BLITZ_INTEREST(blitz) when it exists (the native side, later); until then it
// opens blitz.url if there is one, otherwise says sign-ups open soon.
// Alston 2026-12-14: live for SLAB super admins only (they see it after switching their account to "No company (solo)").
// Everyone else on Solo still gets "The Library is coming soon" (solo.js). Drop the superAdmin check to open it to all Solo reps.
const SOLO_BLITZ = !!(APP && APP.me && APP.me.solo && APP.me.superAdmin) && !(APP.brand && APP.brand.skin);
if (SOLO_BLITZ) appSafe('blitz calendar', () => {
  window.SOLO_LIBRARY = true;   // bridge.js's Solo lock lets the Library tab through
  document.querySelectorAll('.navbtn[data-page="library"]').forEach(b => { b.classList.remove('solo-lock', 'lib-lock'); b.removeAttribute('aria-label'); });

  const DAY = 864e5;
  const ymd = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const parse = (s) => { const [y, m, d] = String(s).split('-').map(Number); return new Date(y, m - 1, d); };
  const MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const short = (d) => MON[d.getMonth()].slice(0, 3) + ' ' + d.getDate();
  const span = (b) => b.s.getMonth() === b.e.getMonth() && b.s.getFullYear() === b.e.getFullYear()
    ? `${short(b.s)}–${b.e.getDate()}` : `${short(b.s)} – ${short(b.e)}`;
  const today = new Date(); today.setHours(0, 0, 0, 0);

  // ---- the rows ----
  const sample = () => {
    const at = (days) => ymd(new Date(today.getTime() + days * DAY));
    return [
      { id:'s1', company:'Ridgeline Pest', color:'#F4711E', city:'Phoenix', state:'AZ', start:at(3), end:at(16), industry:'Pest', spots:12, pay:'Avg $1,400/wk', housing:true, featured:true, blurb:'Two weeks of fresh Phoenix suburbs. Apartments covered, rides to the area every morning.' },
      { id:'s2', company:'Gulfside Home Services', color:'#2FB3A6', city:'Tampa', state:'FL', start:at(9), end:at(30), industry:'Pest', spots:8, pay:'Avg $1,200/wk', housing:true, blurb:'Three weeks on the Gulf side. New reps paired with a top-10 closer for the first week.' },
      { id:'s3', company:'Lone Star Shield', color:'#5B8DEF', city:'San Antonio', state:'TX', start:at(14), end:at(24), industry:'Pest', spots:6, pay:'Avg $1,100/wk', housing:false, blurb:'Ten days, mostly new construction. Bring your own ride.' },
      { id:'s4', company:'Saguaro Pest Defense', color:'#C46BD8', city:'Tucson', state:'AZ', start:at(22), end:at(45), industry:'Pest', spots:15, pay:'Avg $1,500/wk', housing:true, featured:true, blurb:'The big winter push. Housing, a gym pass and a bonus for the top three each week.' },
      { id:'s5', company:'Palmetto Pest', color:'#E5C34B', city:'Orlando', state:'FL', start:at(38), end:at(52), industry:'Pest', spots:10, pay:'Avg $1,250/wk', housing:true, blurb:'Two weeks in Orlando suburbs, warm weather all the way.' },
    ];
  };
  const real = (APP.blitzes && APP.blitzes.length ? APP.blitzes : null) || (window.SLAB_BLITZES && window.SLAB_BLITZES.length ? window.SLAB_BLITZES : null);
  const isSample = !real;
  const ALL = (real || sample())
    .map(b => ({ ...b, s:parse(b.start), e:parse(b.end), color:/^#[0-9a-f]{6}$/i.test(b.color || '') ? b.color : '#F4711E' }))
    .filter(b => !isNaN(b.s) && !isNaN(b.e) && b.e >= b.s && b.e >= today)
    .sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || a.s - b.s);
  const on = (b, d) => d >= b.s && d <= b.e;
  const initials = (n) => String(n).split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase();
  const logo = (b, cls) => b.logoUrl
    ? `<span class="${cls}" style="--bc:${b.color}"><img src="${esc(b.logoUrl)}" alt=""></span>`
    : `<span class="${cls}" style="--bc:${b.color}" aria-hidden="true">${esc(initials(b.company))}</span>`;

  // ---- styles: the Solo Library's pixel face, cards like the rest of the dark UI ----
  document.head.insertAdjacentHTML('beforeend', `<style>
  html.solo #page-library .page-head{ text-align:center; margin-bottom:16px; }
  html.solo #page-library .page-title{ font:400 24px/1.3 'Press Start 2P', ui-monospace, monospace; letter-spacing:.06em; margin-right:-.06em; color:#F4711E; text-shadow:3px 3px 0 #000; }
  html.solo #page-library .ace-search, html.solo #page-library #lib-entry, html.solo #page-library #ace-body{ display:none !important; }
  .bz{ background:var(--surface); border:3px solid #0b0b0e; border-radius:14px; box-shadow:inset 0 0 0 2px #26262c, 0 8px 20px rgba(0,0,0,.45); padding:14px 12px 12px; }
  .bz-top{ display:flex; align-items:center; gap:8px; margin:0 2px 12px; }
  .bz-kick{ flex:1; font:400 10px/1.4 'Press Start 2P', ui-monospace, monospace; letter-spacing:.06em; color:var(--text); }
  .bz-kick small{ display:block; margin-top:5px; font:500 12px/1.3 'Barlow', sans-serif; letter-spacing:0; color:var(--text-dim); }
  .bz-sample{ flex:none; padding:4px 6px; border-radius:4px; background:#26262c; color:var(--text-dim); font:700 9.5px/1 'Courier Prime', monospace; letter-spacing:.14em; }
  .bz-month{ display:flex; align-items:center; justify-content:space-between; margin:0 0 8px; }
  .bz-month b{ font:400 11px/1 'Press Start 2P', ui-monospace, monospace; color:#F4711E; letter-spacing:.04em; text-shadow:2px 2px 0 #000; }
  .bz-nav{ width:36px; height:36px; border:0; border-radius:10px; background:#26262c; color:var(--text); display:grid; place-items:center; font-size:16px; cursor:pointer; }
  .bz-nav:disabled{ opacity:.3; cursor:default; }
  .bz-dow, .bz-week{ display:grid; grid-template-columns:repeat(7, 1fr); }
  .bz-dow span{ text-align:center; font:700 10px/1 'Courier Prime', monospace; letter-spacing:.1em; color:var(--text-dim); padding:4px 0 6px; }
  .bz-week{ position:relative; min-height:52px; }
  .bz-day{ position:relative; border:0; background:none; padding:5px 0 0; height:52px; color:var(--text); font:600 13px/1 'Barlow', sans-serif; text-align:center; cursor:pointer; border-radius:8px; }
  .bz-day.out{ color:rgba(242,240,233,.22); }
  .bz-day.past{ color:rgba(242,240,233,.35); }
  .bz-day .n{ display:inline-grid; place-items:center; width:24px; height:22px; border-radius:6px; }
  .bz-day.today .n{ background:#F4711E; color:#111; box-shadow:2px 2px 0 #000; }
  .bz-day.sel{ background:rgba(255,255,255,.07); }
  .bz-bars{ position:absolute; left:0; right:0; top:34px; pointer-events:none; }
  .bz-bar{ position:absolute; height:5px; border-radius:2px; background:var(--bc); box-shadow:0 1px 0 rgba(0,0,0,.6); }
  .bz-bar.l{ border-top-left-radius:0; border-bottom-left-radius:0; }
  .bz-bar.r{ border-top-right-radius:0; border-bottom-right-radius:0; }
  .bz-more{ position:absolute; top:-1px; font:700 8px/1 'Courier Prime', monospace; color:var(--text-dim); }
  .bz-list-h{ display:flex; align-items:baseline; justify-content:space-between; margin:16px 2px 8px; font:700 11px/1 'Barlow', sans-serif; letter-spacing:.14em; color:var(--text-dim); }
  .bz-list-h button{ border:0; background:none; color:#F4711E; font:700 11px/1 'Barlow', sans-serif; letter-spacing:.1em; cursor:pointer; padding:4px 0; }
  .bz-card{ display:flex; align-items:center; gap:12px; width:100%; margin:0 0 8px; padding:11px 12px; border:0; border-radius:12px; background:#1f1f24; color:var(--text); text-align:left; cursor:pointer; box-shadow:inset 3px 0 0 var(--bc); }
  .bz-card.feat{ background:linear-gradient(180deg, #2a2213, #1f1b12); box-shadow:inset 3px 0 0 var(--bc), inset 0 0 0 1px var(--amber-line); }
  .bz-logo{ flex:none; width:40px; height:40px; border-radius:10px; display:grid; place-items:center; overflow:hidden; background:var(--bc); color:#111; font:400 11px/1 'Press Start 2P', ui-monospace, monospace; box-shadow:2px 2px 0 #000; }
  .bz-logo img{ width:100%; height:100%; object-fit:cover; }
  .bz-mid{ flex:1; min-width:0; }
  .bz-name{ display:block; font:700 15px/1.2 'Barlow', sans-serif; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  .bz-feat{ display:inline-block; margin:0 0 5px; padding:3px 5px; border-radius:4px; background:var(--amber); color:#14161b; font:700 8.5px/1 'Courier Prime', monospace; letter-spacing:.12em; }
  .bz-meta{ margin-top:3px; font:500 12.5px/1.3 'Barlow', sans-serif; color:var(--text-dim); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  .bz-when{ flex:none; text-align:right; font:700 12px/1.25 'Barlow', sans-serif; color:var(--text); }
  .bz-when small{ display:block; font-weight:500; color:var(--text-dim); }
  .bz-empty{ padding:18px 8px; text-align:center; font:500 13px/1.4 'Barlow', sans-serif; color:var(--text-dim); }
  .bz-sheet .bz-hero{ display:flex; align-items:center; gap:12px; margin:0 0 14px; }
  .bz-sheet .bz-logo{ width:52px; height:52px; font-size:13px; }
  .bz-sheet h2{ margin:0; font-size:24px; line-height:1.1; }
  .bz-sheet .bz-where{ margin-top:4px; font:500 14px/1.3 'Barlow', sans-serif; color:var(--text-dim); }
  .bz-facts{ display:grid; grid-template-columns:1fr 1fr; gap:8px; margin:0 0 14px; }
  .bz-fact{ padding:10px 11px; border-radius:10px; background:#1f1f24; }
  .bz-fact small{ display:block; font:700 9.5px/1 'Courier Prime', monospace; letter-spacing:.14em; color:var(--text-dim); margin-bottom:5px; }
  .bz-fact b{ font:700 14px/1.2 'Barlow', sans-serif; }
  .bz-blurb{ margin:0 0 16px; font:500 14px/1.45 'Barlow', sans-serif; color:var(--text); }
  </style>`);

  // ---- the markup, first thing on the Library page ----
  const page = $('page-library'); if (!page) return;
  const head = page.querySelector('.page-head');
  const box = document.createElement('section');
  box.className = 'bz'; box.id = 'bz'; box.setAttribute('aria-label', 'Blitz calendar');
  if (head) head.after(box); else page.prepend(box);

  const first = new Date(today.getFullYear(), today.getMonth(), 1);
  const lastEnd = ALL.reduce((m, b) => b.e > m ? b.e : m, today);
  // you can page from this month out to the last blitz's month (at least two months ahead)
  const mi = Math.max(lastEnd.getFullYear() * 12 + lastEnd.getMonth(), first.getFullYear() * 12 + first.getMonth() + 2);
  const maxMonth = new Date(Math.floor(mi / 12), mi % 12, 1);
  let view = new Date(first), sel = null;

  const weekBars = (days) => {
    // lanes for the blitzes that touch this week: 3 rows of bars, then "+N"
    const ws = days[0], we = days[6], lanes = [], out = [];
    let hidden = 0;
    ALL.filter(b => b.s <= we && b.e >= ws).sort((a, b) => a.s - b.s || (b.e - b.s) - (a.e - a.s)).forEach(b => {
      const c0 = Math.max(0, Math.round((b.s - ws) / DAY)), c1 = Math.min(6, Math.round((b.e - ws) / DAY));
      let lane = lanes.findIndex(end => end < c0);
      if (lane < 0) { lane = lanes.length; lanes.push(-1); }
      lanes[lane] = c1;
      if (lane > 2) { hidden++; return; }
      const cls = (b.s < ws ? ' l' : '') + (b.e > we ? ' r' : '');
      out.push(`<i class="bz-bar${cls}" style="--bc:${b.color}; left:calc(${c0} * 100% / 7 + ${b.s < ws ? 0 : 4}px); width:calc(${c1 - c0 + 1} * 100% / 7 - ${(b.s < ws ? 0 : 4) + (b.e > we ? 0 : 4)}px); top:${lane * 7}px"></i>`);
    });
    if (hidden) out.push(`<span class="bz-more" style="right:3px; top:21px">+${hidden}</span>`);
    return `<div class="bz-bars" aria-hidden="true">${out.join('')}</div>`;
  };

  const card = (b) => `<button class="bz-card${b.featured ? ' feat' : ''}" type="button" data-bz="${esc(String(b.id))}" style="--bc:${b.color}">
      ${logo(b, 'bz-logo')}
      <span class="bz-mid">
        ${b.featured ? '<span class="bz-feat">FEATURED</span>' : ''}<span class="bz-name">${esc(b.company)}</span>
        <span class="bz-meta">${esc([b.city, b.state].filter(Boolean).join(', '))}${b.spots ? ` · ${b.spots} spots` : ''}${b.housing ? ' · Housing' : ''}</span>
      </span>
      <span class="bz-when">${span(b)}<small>${Math.round((b.e - b.s) / DAY) + 1} days</small></span>
    </button>`;

  const render = () => {
    const y = view.getFullYear(), m = view.getMonth();
    const start = new Date(y, m, 1 - new Date(y, m, 1).getDay());
    const monthEnd = new Date(y, m + 1, 0);
    const weeks = [];
    for (let w = 0; w < 6; w++) {
      const days = Array.from({ length:7 }, (_, i) => new Date(start.getTime() + (w * 7 + i) * DAY + 3600e3)).map(d => { d.setHours(0, 0, 0, 0); return d; });
      if (w > 3 && days[0] > monthEnd) break;
      weeks.push(`<div class="bz-week">${days.map(d => {
        const k = ymd(d), n = ALL.filter(b => on(b, d)).length;
        const cls = (d.getMonth() !== m ? ' out' : '') + (d < today ? ' past' : '') + (+d === +today ? ' today' : '') + (sel === k ? ' sel' : '');
        return `<button class="bz-day${cls}" type="button" data-day="${k}" aria-label="${MON[d.getMonth()]} ${d.getDate()}${n ? `, ${n} blitz${n > 1 ? 'es' : ''}` : ''}"${sel === k ? ' aria-pressed="true"' : ''}><span class="n">${d.getDate()}</span></button>`;
      }).join('')}${weekBars(days)}</div>`);
    }
    const mStart = new Date(y, m, 1);
    const list = sel
      ? ALL.filter(b => on(b, parse(sel)))
      : ALL.filter(b => b.s <= monthEnd && b.e >= mStart);
    const selD = sel && parse(sel);
    box.innerHTML = `
      <div class="bz-top">
        <div class="bz-kick">BLITZ CALENDAR<small>Upcoming blitzes from companies hiring now</small></div>
        ${isSample ? '<span class="bz-sample">SAMPLE</span>' : ''}
      </div>
      <div class="bz-month">
        <button class="bz-nav" type="button" data-step="-1" aria-label="Previous month"${+view <= +first ? ' disabled' : ''}><i class="ph-fill ph-caret-left" aria-hidden="true"></i></button>
        <b aria-live="polite">${MON[m].toUpperCase()} ${y}</b>
        <button class="bz-nav" type="button" data-step="1" aria-label="Next month"${+view >= +maxMonth ? ' disabled' : ''}><i class="ph-fill ph-caret-right" aria-hidden="true"></i></button>
      </div>
      <div class="bz-dow" aria-hidden="true">${['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(d => `<span>${d}</span>`).join('')}</div>
      ${weeks.join('')}
      <div class="bz-list-h"><span>${sel ? `${MON[selD.getMonth()].toUpperCase()} ${selD.getDate()}` : `IN ${MON[m].toUpperCase()}`}</span>${sel ? '<button type="button" data-clear>SHOW MONTH</button>' : ''}</div>
      ${list.length ? list.map(card).join('') : `<div class="bz-empty">${sel ? 'No blitzes that day.' : 'No blitzes on the calendar this month yet.'}</div>`}`;
  };

  box.addEventListener('click', (e) => {
    const step = e.target.closest('[data-step]'), day = e.target.closest('[data-day]'), c = e.target.closest('[data-bz]');
    if (step && !step.disabled) {
      haptic('tap'); sel = null;
      view = new Date(view.getFullYear(), view.getMonth() + Number(step.dataset.step), 1);
      render(); return;
    }
    if (day) {
      haptic('tap');
      const d = parse(day.dataset.day);
      if (d.getMonth() !== view.getMonth()) view = new Date(d.getFullYear(), d.getMonth(), 1);
      sel = sel === day.dataset.day ? null : day.dataset.day;
      render(); return;
    }
    if (e.target.closest('[data-clear]')) { haptic('tap'); sel = null; render(); return; }
    if (c) { const b = ALL.find(x => String(x.id) === c.dataset.bz); if (b) { haptic('tap'); openBlitz(b); } }
  });

  // ---- one blitz: the bottom sheet the Solo welcome uses ----
  const closeBlitz = () => {
    const w = $('bz-wrap'); if (!w) return;
    w.classList.remove('show'); setTimeout(() => w.remove(), 320);
  };
  const openBlitz = (b) => {
    closeBlitz();
    const wrap = document.createElement('div');
    wrap.className = 'ss-wrap'; wrap.id = 'bz-wrap';
    const fact = (k, v) => v ? `<div class="bz-fact"><small>${k}</small><b>${esc(String(v))}</b></div>` : '';
    wrap.innerHTML = `<div class="ss-backdrop" data-close></div>
      <div class="streak-sheet bz-sheet" role="dialog" aria-modal="true" aria-labelledby="bz-h" style="--bc:${b.color}">
        <div class="ss-grab" aria-hidden="true"></div>
        ${b.featured ? '<div class="solo-kick">FEATURED BLITZ</div>' : '<div class="solo-kick">BLITZ</div>'}
        <div class="bz-hero">${logo(b, 'bz-logo')}<div><h2 id="bz-h">${esc(b.company)}</h2><div class="bz-where">${esc([b.city, b.state].filter(Boolean).join(', '))}</div></div></div>
        <div class="bz-facts">
          ${fact('DATES', span(b))}
          ${fact('LENGTH', `${Math.round((b.e - b.s) / DAY) + 1} days`)}
          ${fact('SPOTS', b.spots)}
          ${fact('PAY', b.pay)}
          ${fact('HOUSING', b.housing === undefined ? '' : b.housing ? 'Provided' : 'On your own')}
          ${fact('INDUSTRY', b.industry)}
        </div>
        ${b.blurb ? `<p class="bz-blurb">${esc(b.blurb)}</p>` : ''}
        <button class="btn btn-primary" type="button" data-in>I’m interested</button>
        <button class="btn btn-quiet" type="button" data-close>Close</button>
      </div>`;
    $('phone').appendChild(wrap);
    requestAnimationFrame(() => wrap.classList.add('show'));
    wrap.querySelectorAll('[data-close]').forEach(x => x.addEventListener('click', closeBlitz));
    wrap.querySelector('[data-in]').addEventListener('click', () => {
      haptic('tap');
      if (typeof window.SLAB_BLITZ_INTEREST === 'function') { window.SLAB_BLITZ_INTEREST(b); closeBlitz(); return; }
      if (b.url && /^https:\/\//.test(b.url)) { window.open(b.url, '_blank'); return; }
      showToast('Blitz sign-ups open soon', 'ph-calendar-check');
    });
  };

  render();
  // switching tabs closes an open blitz sheet
  document.querySelectorAll('.navbtn').forEach(b => b.addEventListener('click', () => { closeBlitz(); }));
});
