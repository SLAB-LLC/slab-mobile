// ============ LAB BOSSES: XP FROM THE COMPANY, AND ACE'S THREE OPTIONAL FIGHTS ============
// A boss win pays what the company set (features.xp.bossFirstWin / bossRematch; the server grants that amount),
// so the win card says the same number instead of the built-in 40 / 10.
if (APP && APP.features) {
  if (APP.features.bossXp > 0) BOSS_XP = APP.features.bossXp;
  if (APP.features.bossRematchXp > 0) BOSS_REMATCH_XP = APP.features.bossRematchXp;
}

// Alston, 2026-12-16: Ace's Lab has three boss fights, one at the end of At the Door (Brenda the Brush-Off),
// Closing (Sheila the Stall) and Completing the Sale (Frank the Fine Print). They're optional: a first win pays
// Ace's boss XP (100), but nothing waits on them. Lessons unlock in order without them (the path is lessons only),
// the rookie Vault opens on lessons alone (vaultgate.js), and the summer pass-off leaves them out.
const ACE_LAB_BOSSES = { 'At the Door':'Intro', 'Closing':'Closing', 'Completing the Sale':'Contract' };
if (APP && APP.brand && APP.brand.isAce && !APP.me.solo && typeof BOSSES !== 'undefined') appSafe('ace lab bosses', () => {
  Object.entries(ACE_LAB_BOSSES).forEach(([unit, key]) => { if (!BOSSES[unit] && BOSSES[key]) BOSSES[unit] = BOSSES[key]; });
  if (typeof smNeeds === 'function') {
    const baseNeeds = smNeeds;
    smNeeds = function(){ const n = baseNeeds.apply(this, arguments); n.bosses = []; return n; };
  }
});
